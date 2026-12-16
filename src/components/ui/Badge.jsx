const badgeVariants = {
  default:
    'bg-bg-secondary text-text-primary border border-border-default',
  accent:
    'bg-bg-sage text-evergreen border border-sage-muted',
  terracotta:
    'bg-terracotta/20 text-evergreen border border-terracotta/50',
  sand:
    'bg-bg-sand text-evergreen border border-beige',
  moss:
    'bg-moss text-text-light border border-moss',
  outline:
    'bg-transparent text-text-secondary border border-border-strong',
};

export function Badge({ children, variant = 'default', mono = false, className = '' }) {
  const resolvedVariant = badgeVariants[variant] ? variant : 'default';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
        mono ? 'font-mono tracking-tight' : ''
      } ${badgeVariants[resolvedVariant]} ${className}`}
    >
      {children}
    </span>
  );
}
