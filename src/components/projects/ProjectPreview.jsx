import {
  SlidersHorizontal,
  Sparkles,
  BookOpen,
  PlayCircle,
  Search,
  Lock,
} from 'lucide-react';

const tagMap = {
  'electro-flux': 'Industrial B2B',
  'prompt-doctor': 'AI Prompt Diagnostics',
  libranet: 'Library Management',
  'e-learn': 'Online Learning',
};

/**
 * Rich earthy project preview.
 * Renders a real screenshot when `image` is provided, or a curated light/deep-moss wireframe.
 */
export function ProjectPreview({ projectId, image, title }) {
  if (image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border-default bg-bg-secondary">
        <img
          src={image}
          alt={`${title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover/card:scale-[1.015]"
        />
      </div>
    );
  }

  const tag = tagMap[projectId] ?? 'Web Application';
  const isDarkPreview = projectId === 'prompt-doctor' || projectId === 'e-learn';

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border p-4 sm:p-5 flex flex-col justify-between transition-transform duration-300 ease-out group-hover/card:scale-[1.01] ${
        isDarkPreview
          ? 'border-evergreen/60 bg-evergreen text-text-light'
          : 'border-beige bg-bg-sand text-evergreen'
      }`}
    >
      {/* Minimal Header */}
      <div
        className={`flex items-center justify-between border-b pb-2.5 ${
          isDarkPreview ? 'border-moss' : 'border-beige'
        }`}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className={`h-2 w-2 rounded-full ${isDarkPreview ? 'bg-sage-muted' : 'bg-sage-accent'}`} />
          <span className={`h-2 w-2 rounded-full ${isDarkPreview ? 'bg-sage-muted' : 'bg-sage-accent'}`} />
          <span className="h-2 w-2 rounded-full bg-terracotta" />
        </div>
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
            isDarkPreview ? 'text-sage-muted' : 'text-text-secondary'
          }`}
        >
          {tag}
        </span>
      </div>

      {/* Domain-Specific Minimal Visuals */}
      {projectId === 'electro-flux' && (
        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between rounded-lg border border-border-default bg-bg-card px-3.5 py-2.5">
            <span className="inline-flex items-center gap-2 font-medium text-evergreen">
              <SlidersHorizontal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Equipment Catalogue
            </span>
            <span className="font-mono text-[10px] text-text-muted">Compare · Enquire</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Electromagnets', 'Separators', 'Feeders'].map((cat) => (
              <div
                key={cat}
                className="rounded-lg border border-border-default bg-bg-card px-2.5 py-2 text-center font-mono text-[10px] text-text-secondary truncate"
              >
                {cat}
              </div>
            ))}
          </div>
        </div>
      )}

      {projectId === 'prompt-doctor' && (
        <div className="space-y-2.5 text-xs">
          <div className="rounded-lg border border-moss bg-moss/70 px-3.5 py-2.5 font-mono text-[11px] text-text-light truncate">
            <span className="text-terracotta">&gt;</span> Diagnose prompt structure &amp; clarity
          </div>
          <div className="flex items-center justify-between rounded-lg border border-moss bg-moss/90 px-3.5 py-2.5">
            <span className="inline-flex items-center gap-2 font-medium text-text-light">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              Weaknesses &amp; Prescriptions
            </span>
            <span className="font-mono text-[10px] text-sage-muted">Groq 120B</span>
          </div>
        </div>
      )}

      {projectId === 'libranet' && (
        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between rounded-lg border border-border-default bg-bg-card px-3.5 py-2.5 text-text-secondary">
            <span className="inline-flex items-center gap-2">
              <Search className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Search Book Catalogue
            </span>
            <span className="font-mono text-[10px] text-text-muted">14-Day Loan</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Inventory', 'Borrowing', 'Returns'].map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-border-default bg-bg-card px-2 py-2 font-mono text-[10px] text-text-secondary"
              >
                <BookOpen className="h-3 w-3 text-accent" aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {projectId === 'e-learn' && (
        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between rounded-lg border border-moss bg-moss/90 px-3.5 py-2.5">
            <span className="inline-flex items-center gap-2 font-medium text-text-light">
              <PlayCircle className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              Video Lessons
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-beige">
              <Lock className="h-3 w-3 text-terracotta" aria-hidden="true" />
              Time-Bound
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-moss bg-moss/70 px-3.5 py-2 font-mono text-[10px] text-sage-muted">
            <span>Admin &amp; Student Portals</span>
            <span className="text-text-light">Enrollments</span>
          </div>
        </div>
      )}
    </div>
  );
}
