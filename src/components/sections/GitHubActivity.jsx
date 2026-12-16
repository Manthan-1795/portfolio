import { useCallback, useEffect, useState } from 'react';
import {
  Github,
  Star,
  GitFork,
  ExternalLink,
  RefreshCw,
  GitCommitHorizontal,
  AlertCircle,
  FolderGit2,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { AnimatedReveal } from '../ui/AnimatedReveal';
import { fetchGitHubActivity } from '../../services/github';
import { profile } from '../../data/profile';

function formatRelativeDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function GitHubActivity() {
  const [state, setState] = useState({
    status: 'loading', // 'loading' | 'success' | 'error'
    data: null,
    error: null,
  });
  const [refreshing, setRefreshing] = useState(false);

  const githubProfileUrl =
    profile.socials.find((s) => s.key === 'github')?.href ?? 'https://github.com/Manthan-1795';

  const loadData = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setState((prev) => ({ ...prev, status: 'loading', error: null }));
    }

    try {
      const data = await fetchGitHubActivity({ forceRefresh });
      setState({ status: 'success', data, error: null });
    } catch (err) {
      setState({
        status: 'error',
        data: null,
        error: err?.message || 'Unable to load GitHub activity.',
      });
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData(false);
  }, [loadData]);

  const isEmpty =
    state.status === 'success' &&
    state.data &&
    state.data.repos.length === 0 &&
    state.data.events.length === 0;

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="scroll-mt-20 relative py-20 sm:py-28"
    >
      <Container className="space-y-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            id="github-heading"
            eyebrow="06 / Open Source & Activity"
            title="Live GitHub Activity"
            description="Real-time public repositories and recent commit activity fetched directly from the GitHub API."
          />

          <div className="flex flex-wrap items-center gap-2.5">
            {state.status === 'success' && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => loadData(true)}
                disabled={refreshing}
                aria-label="Refresh GitHub data"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                Refresh
              </Button>
            )}
            <Button
              variant="secondary"
              size="sm"
              href={githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              @Manthan-1795
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Loading State */}
        {state.status === 'loading' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
            {Array.from({ length: 6 }).map((_, idx) => (
              <Card key={idx} className="space-y-4 animate-pulse">
                <div className="h-5 w-1/2 rounded bg-white/10" />
                <div className="space-y-2">
                  <div className="h-3.5 w-full rounded bg-white/5" />
                  <div className="h-3.5 w-4/5 rounded bg-white/5" />
                </div>
                <div className="flex gap-2 pt-2">
                  <div className="h-6 w-16 rounded-full bg-white/10" />
                  <div className="h-6 w-12 rounded-full bg-white/5" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Error / Rate Limit Fallback State */}
        {state.status === 'error' && (
          <Card className="flex flex-col items-start justify-between gap-4 border-amber-500/30 bg-bg-card sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="font-display text-base font-semibold text-text-primary">
                  GitHub feed temporarily unavailable
                </h3>
                <p className="text-sm text-text-secondary">{state.error}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="secondary" size="sm" onClick={() => loadData(true)}>
                Try Again
              </Button>
              <Button
                variant="primary"
                size="sm"
                href={githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open GitHub
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        )}

        {/* Empty State */}
        {isEmpty && (
          <Card className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <FolderGit2 className="h-8 w-8 text-text-muted" aria-hidden="true" />
            <p className="font-display text-base font-medium text-text-primary">
              No public repositories or recent events found.
            </p>
            <Button
              variant="secondary"
              size="sm"
              href={githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit GitHub Profile
            </Button>
          </Card>
        )}

        {/* Success State */}
        {state.status === 'success' && state.data && !isEmpty && (
          <AnimatedReveal className="space-y-8">
            {/* Profile Summary Strip */}
            <Card padding="p-4 sm:p-5" className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                {state.data.profile.avatarUrl && (
                  <img
                    src={state.data.profile.avatarUrl}
                    alt={`${state.data.profile.name} GitHub avatar`}
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full border border-border-default object-cover"
                    loading="lazy"
                  />
                )}
                <div>
                  <p className="font-display text-base font-semibold text-text-primary">
                    {state.data.profile.name}
                  </p>
                  <p className="font-mono text-xs text-text-muted">
                    @{state.data.profile.login}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="violet" mono>
                  {state.data.profile.publicRepos} Public Repos
                </Badge>
                <Badge variant="cyan" mono>
                  {state.data.profile.followers} Followers
                </Badge>
                {state.data.rateLimited && (
                  <Badge variant="outline" mono>
                    Cached (Rate Limit Fallback)
                  </Badge>
                )}
              </div>
            </Card>

            {/* Public Repositories Grid */}
            {state.data.repos.length > 0 && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {state.data.repos.map((repo) => (
                  <Card
                    key={repo.id}
                    interactive
                    className="flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={repo.htmlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display text-base font-semibold text-text-primary transition-colors hover:text-accent-cyan break-words"
                        >
                          {repo.name}
                        </a>
                        <ExternalLink
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-text-muted"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-sm leading-relaxed text-text-secondary line-clamp-3">
                        {repo.description || 'No description provided.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3 text-xs text-text-muted">
                      <div className="flex items-center gap-3">
                        {repo.language && (
                          <Badge variant="default" mono>
                            {repo.language}
                          </Badge>
                        )}
                        <span className="inline-flex items-center gap-1" title="Stars">
                          <Star className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                          {repo.stars}
                        </span>
                        <span className="inline-flex items-center gap-1" title="Forks">
                          <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                          {repo.forks}
                        </span>
                      </div>
                      {repo.pushedAt && (
                        <span className="font-mono text-[11px]">
                          {formatRelativeDate(repo.pushedAt)}
                        </span>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {/* Recent Public Events */}
            {state.data.events.length > 0 && (
              <Card className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-text-primary">
                    Recent Repository Activity
                  </h3>
                  <span className="font-mono text-xs text-text-muted">Public Events</span>
                </div>
                <ul className="divide-y divide-border-subtle">
                  {state.data.events.map((event) => (
                    <li
                      key={event.id}
                      className="flex flex-col justify-between gap-2 py-2.5 text-sm sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-2.5 text-text-secondary">
                        <GitCommitHorizontal
                          className="h-4 w-4 shrink-0 text-accent-violet"
                          aria-hidden="true"
                        />
                        <span>
                          {event.action}{' '}
                          <a
                            href={event.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-text-primary hover:text-accent-cyan"
                          >
                            {event.repo}
                          </a>
                        </span>
                      </div>
                      <span className="font-mono text-xs text-text-muted">
                        {formatRelativeDate(event.createdAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </AnimatedReveal>
        )}
      </Container>

      <div className="section-divider mt-20 sm:mt-24" aria-hidden="true" />
    </section>
  );
}
