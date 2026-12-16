import { useRef } from 'react';
import { motion } from 'framer-motion';
import { motionTokens } from '../../design-system/tokens';

export function Card({
  children,
  className = '',
  interactive = false,
  spotlight = true,
  spotlightColor = 'rgba(139, 92, 246, 0.12), rgba(59, 130, 246, 0.06) 45%, transparent 72%',
  padding = 'p-6',
  as = 'div',
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!spotlight || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  const baseClasses = `group/card relative overflow-hidden rounded-2xl bg-bg-card/90 backdrop-blur-sm border border-border-subtle shadow-[var(--shadow-card)] ${padding}`;

  if (interactive) {
    const MotionComponent = motion[as] ?? motion.div;
    return (
      <MotionComponent
        ref={cardRef}
        onMouseMove={handleMouseMove}
        whileHover={{ y: -4 }}
        transition={motionTokens.spring.gentle}
        className={`${baseClasses} transition-[border-color,box-shadow,background-color] duration-250 ease-out hover:border-accent-violet/45 hover:bg-bg-elevated/90 hover:shadow-[var(--shadow-card-hover)] ${className}`}
        {...props}
      >
        {spotlight && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 hidden sm:block"
            style={{
              background: `radial-gradient(380px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${spotlightColor})`,
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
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
