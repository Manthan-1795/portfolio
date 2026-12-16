import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Lightweight desktop-only cursor ambient halo.
 * Disabled on touch/coarse-pointer devices and when user prefers reduced motion.
 */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);

  const springX = useSpring(cursorX, { stiffness: 280, damping: 30 });
  const springY = useSpring(cursorY, { stiffness: 280, damping: 30 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const handleMove = (event) => {
      cursorX.set(event.clientX - 160);
      cursorY.set(event.clientY - 160);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.09),rgba(34,211,238,0.04)_45%,transparent_70%)]"
    />
  );
}
