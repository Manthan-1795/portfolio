import { motion } from 'framer-motion';
import { motionTokens } from '../../design-system/tokens';

export function AnimatedReveal({
  children,
  className = '',
  delay = 0,
  y = 14,
  as = 'div',
}) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={motionTokens.viewport}
      transition={{
        duration: motionTokens.duration.slow,
        delay,
        ease: motionTokens.ease.outExpo,
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function StaggerGroup({ children, className = '', stagger = 0.06 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={motionTokens.viewport}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: motionTokens.duration.slow,
            ease: motionTokens.ease.outExpo,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
