const GITHUB_USERNAME = 'Manthan-1795';
const CACHE_KEY = 'mk_portfolio_github_v1';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

function readCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.timestamp !== 'number' || !parsed.data) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        data,
      })
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

function formatEvent(event) {
  const repoName = event.repo?.name?.replace(`${GITHUB_USERNAME}/`, '') ?? 'repository';
  const repoUrl = event.repo?.name ? `https://github.com/${event.repo.name}` : `https://github.com/${GITHUB_USERNAME}`;

  switch (event.type) {
    case 'PushEvent': {
      const commitCount = event.payload?.size ?? event.payload?.commits?.length ?? 1;
      return {
        id: event.id,
        action: `Pushed ${commitCount} ${commitCount === 1 ? 'commit' : 'commits'} to`,
        repo: repoName,
        repoUrl,
        createdAt: event.created_at,
      };
    }
    case 'CreateEvent': {
      const refType = event.payload?.ref_type ?? 'repository';
      return {
        id: event.id,
        action: `Created ${refType} in`,
        repo: repoName,
        repoUrl,
        createdAt: event.created_at,
      };
    }
    case 'PullRequestEvent': {
      const action = event.payload?.action ?? 'updated';
      return {
        id: event.id,
        action: `${action.charAt(0).toUpperCase() + action.slice(1)} pull request in`,
        repo: repoName,
        repoUrl,
        createdAt: event.created_at,
      };
    }
    case 'WatchEvent':
      return {
        id: event.id,
        action: 'Starred',
        repo: repoName,
        repoUrl,
        createdAt: event.created_at,
      };
    case 'ForkEvent':
      return {
        id: event.id,
        action: 'Forked',
        repo: repoName,
        repoUrl,
        createdAt: event.created_at,
      };
    default:
      return {
        id: event.id,
        action: 'Updated',
        repo: repoName,
        repoUrl,
        createdAt: event.created_at,
      };
  }
}

export async function fetchGitHubActivity({ forceRefresh = false } = {}) {
  const cached = readCache();
  const isCacheFresh = cached && Date.now() - cached.timestamp < CACHE_TTL_MS;

  if (!forceRefresh && isCacheFresh) {
    return { ...cached.data, fromCache: true };
  }

  const headers = {
    Accept: 'application/vnd.github+json',
  };

  try {
    const [profileRes, reposRes, eventsRes] = await Promise.all([
      window.fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
      window.fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=6&type=owner`,
        { headers }
      ),
      window.fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=10`, {
        headers,
      }),
    ]);

    const rateLimited =
      profileRes.status === 403 ||
      reposRes.status === 403 ||
      profileRes.headers.get('x-ratelimit-remaining') === '0';

    if (rateLimited) {
      if (cached) {
        return { ...cached.data, fromCache: true, rateLimited: true };
      }
      const resetHeader = profileRes.headers.get('x-ratelimit-reset');
      const resetTime = resetHeader ? new Date(Number(resetHeader) * 1000).toLocaleTimeString() : null;
      throw new Error(
        resetTime
          ? `GitHub API rate limit reached. Try again after ${resetTime}.`
          : 'GitHub API rate limit reached. Please view repositories directly on GitHub.'
      );
    }

    if (!profileRes.ok || !reposRes.ok) {
      throw new Error('Unable to load GitHub data right now.');
    }

    const profileData = await profileRes.json();
    const reposData = await reposRes.json();
    const eventsData = eventsRes.ok ? await eventsRes.json() : [];

    const normalized = {
      profile: {
        login: profileData.login,
        name: profileData.name || GITHUB_USERNAME,
        avatarUrl: profileData.avatar_url,
        htmlUrl: profileData.html_url,
        publicRepos: profileData.public_repos ?? 0,
        followers: profileData.followers ?? 0,
      },
      repos: Array.isArray(reposData)
        ? reposData
            .filter((repo) => !repo.fork)
            .slice(0, 6)
            .map((repo) => ({
              id: repo.id,
              name: repo.name,
              description: repo.description,
              language: repo.language,
              stars: repo.stargazers_count ?? 0,
              forks: repo.forks_count ?? 0,
              pushedAt: repo.pushed_at,
              htmlUrl: repo.html_url,
            }))
        : [],
      events: Array.isArray(eventsData) ? eventsData.slice(0, 5).map(formatEvent) : [],
    };

    writeCache(normalized);
    return { ...normalized, fromCache: false };
  } catch (error) {
    if (cached) {
      return { ...cached.data, fromCache: true, staleWarning: error.message };
    }
    throw error;
  }
}
