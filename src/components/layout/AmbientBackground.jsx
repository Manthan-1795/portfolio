import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Full-page atmospheric backdrop with subtle scroll-linked parallax orbs.
 * Lightweight GPU-composited transforms; static wash on mobile.
 */
export function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const topOrbY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const midOrbY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const bottomOrbY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid masked softly */}
      <div className="absolute inset-0 bg-soft-grid opacity-55 [mask-image:radial-gradient(ellipse_at_50%_20%,black_30%,transparent_80%)]" />

      {/* Fine noise texture */}
      <div className="absolute inset-0 bg-fine-noise" />

      {/* Primary Hero/Top Blue-Violet Orb with scroll parallax */}
      <motion.div
        style={{ y: topOrbY }}
        animate={{
          x: [0, 22, -12, 0],
          scale: [1, 1.05, 0.98, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.22),rgba(139,92,246,0.16)_45%,transparent_72%)] blur-3xl hidden sm:block"
      />

      {/* Secondary Left Cyan-Indigo Orb with counter-parallax */}
      <motion.div
        style={{ y: midOrbY }}
        animate={{
          x: [0, -18, 14, 0],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[30%] -left-40 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.13),rgba(99,102,241,0.13)_50%,transparent_74%)] blur-3xl hidden sm:block"
      />

      {/* Lower-Page Violet-Blue Ambient Glow */}
      <motion.div
        style={{ y: bottomOrbY }}
        animate={{
          x: [0, 16, -16, 0],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-12%] right-[8%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.16),rgba(59,130,246,0.12)_50%,transparent_75%)] blur-3xl hidden sm:block"
      />

      {/* Lightweight static mobile ambient wash */}
      <div className="absolute inset-x-0 top-0 h-[380px] bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.16),rgba(139,92,246,0.1)_45%,transparent_75%)] sm:hidden" />
    </div>
  );
}
