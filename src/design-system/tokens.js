/**
 * Centralized Design System & Motion Tokens
 */

export const colors = {
  bg: {
    primary: '#0B1020',
    secondary: '#11182B',
    card: '#171F35',
    elevated: '#1E2844',
  },
  text: {
    primary: '#F8FAFC',
    secondary: '#AAB4C8',
    muted: '#7C88A1',
  },
  accent: {
    violet: '#8B5CF6',
    indigo: '#6366F1',
    blue: '#3B82F6',
    cyan: '#22D3EE',
    lavender: '#C4B5FD',
  },
};

export const motionTokens = {
  ease: {
    outExpo: [0.16, 1, 0.3, 1],
    standard: [0.4, 0, 0.2, 1],
  },
  duration: {
    fast: 0.16,
    base: 0.28,
    slow: 0.5,
  },
  spring: {
    snappy: { type: 'spring', stiffness: 400, damping: 30 },
    gentle: { type: 'spring', stiffness: 240, damping: 26 },
  },
  viewport: {
    once: true,
    amount: 0.14,
  },
};

export const sectionVariants = {
  revealUp: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  },
  revealScale: {
    hidden: { opacity: 0, scale: 0.97, y: 14 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  },
};
