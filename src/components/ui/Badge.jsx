const badgeVariants = {
  default:
    'bg-bg-elevated/80 text-text-secondary border border-border-subtle hover:border-border-default hover:text-text-primary',
  violet:
    'bg-accent-violet/15 text-violet-200 border border-accent-violet/35',
  blue:
    'bg-accent-blue/15 text-blue-200 border border-accent-blue/35',
  cyan:
    'bg-accent-cyan/12 text-cyan-200 border border-accent-cyan/30',
  gold:
    'bg-amber-400/12 text-amber-200 border border-amber-400/35',
  outline:
    'bg-transparent text-text-secondary border border-border-default',
};

export function Badge({ children, variant = 'default', mono = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors duration-150 ${
        mono ? 'font-mono tracking-tight' : ''
      } ${badgeVariants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
