import { motion } from 'framer-motion';
import { motionTokens } from '../../design-system/tokens';

const surfaceMap = {
  ivory: 'bg-bg-card border-border-default text-text-primary',
  sage: 'bg-bg-sage border-sage-muted/80 text-text-primary',
  sand: 'bg-bg-sand border-beige text-text-primary',
  moss: 'bg-moss border-evergreen/40 text-text-light',
};

export function Card({
  children,
  className = '',
  interactive = false,
  surface = 'ivory',
  padding = 'p-6',
  as = 'div',
  ...props
}) {
  const surfaceClasses = surfaceMap[surface] ?? surfaceMap.ivory;
  const baseClasses = `group/card relative rounded-2xl border shadow-[var(--shadow-card)] ${surfaceClasses} ${padding}`;

  if (interactive) {
    const MotionComponent = motion[as] ?? motion.div;
    return (
      <MotionComponent
        whileHover={{ y: -3 }}
        transition={motionTokens.spring.gentle}
        className={`${baseClasses} transition-[border-color,box-shadow] duration-200 ease-out hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] ${className}`}
        {...props}
      >
        {children}
      </MotionComponent>
    );
  }

  const StaticComponent = as;
  return (
    <StaticComponent className={`${baseClasses} ${className}`} {...props}>
      {children}
    </StaticComponent>
  );
}
