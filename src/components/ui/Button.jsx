import { motion } from 'framer-motion';
import { motionTokens } from '../../design-system/tokens';

const variants = {
  primary:
    'bg-accent text-text-light font-medium border border-accent shadow-xs hover:bg-accent-hover hover:border-accent-hover',
  secondary:
    'bg-bg-card text-text-primary border border-border-strong hover:bg-bg-sand hover:border-moss',
  outline:
    'bg-transparent text-text-primary border border-accent/70 hover:bg-bg-sage/60 hover:border-moss',
  ghost:
    'bg-transparent text-text-secondary border border-transparent hover:text-text-primary hover:bg-bg-sage/50',
};

const sizes = {
  sm: 'min-h-9 px-3.5 py-1.5 text-xs gap-1.5 rounded-lg',
  md: 'min-h-11 px-5 py-2.5 text-sm gap-2 rounded-lg',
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
    'group/btn inline-flex items-center justify-center font-medium tracking-tight transition-[background-color,border-color,color,box-shadow] duration-200 ease-out disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none';

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  const motionProps = disabled
    ? {}
    : {
        whileHover: { y: -2 },
        whileTap: { scale: 0.98 },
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
