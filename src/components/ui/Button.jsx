import { motion } from 'framer-motion';
import { motionTokens } from '../../design-system/tokens';

const variants = {
  primary:
    'bg-gradient-to-r from-accent-violet via-accent-indigo to-accent-blue text-white border border-white/15 shadow-[0_6px_24px_-6px_rgba(99,102,241,0.55)] hover:shadow-[0_10px_30px_-4px_rgba(139,92,246,0.7)] hover:brightness-110',
  secondary:
    'bg-bg-card/90 text-text-primary border border-border-default hover:bg-bg-elevated hover:border-accent-blue/45 hover:shadow-[0_4px_20px_-6px_rgba(59,130,246,0.3)]',
  outline:
    'bg-transparent text-text-primary border border-border-default hover:border-accent-violet/60 hover:bg-accent-violet/10',
  ghost:
    'bg-transparent text-text-secondary border border-transparent hover:text-text-primary hover:bg-white/[0.06]',
};

const sizes = {
  sm: 'min-h-9 px-3.5 py-1.5 text-xs gap-1.5 rounded-xl',
  md: 'min-h-11 px-5 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'min-h-12 px-6 py-3 text-base gap-2.5 rounded-xl',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  const baseClasses =
    'group/btn inline-flex items-center justify-center font-medium tracking-tight transition-[background-color,border-color,box-shadow,color,filter] duration-200 ease-out disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none';

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  const motionProps = disabled
    ? {}
    : {
        whileHover: { y: -2 },
        whileTap: { scale: 0.97 },
        transition: { duration: motionTokens.duration.fast, ease: motionTokens.ease.outExpo },
      };

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...props}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={classes}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  );
}
