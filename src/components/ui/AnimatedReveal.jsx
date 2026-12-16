import { motion } from 'framer-motion';
import { motionTokens } from '../../design-system/tokens';

/**
 * Consistent bottom-to-top scroll reveal (y: 40 -> 0, opacity: 0 -> 1).
 * Triggers once when ~16% of the element enters the viewport.
 */
export function AnimatedReveal({
  children,
  className = '',
  delay = 0,
  y = 40,
  as = 'div',
}) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={motionTokens.viewport}
      transition={{
        duration: motionTokens.duration.reveal,
        delay,
        ease: motionTokens.ease.outExpo,
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

export const ScrollReveal = AnimatedReveal;

export function StaggerGroup({ children, className = '', stagger = 0.09 }) {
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
        hidden: { opacity: 0, y: 38 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: motionTokens.duration.reveal,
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
