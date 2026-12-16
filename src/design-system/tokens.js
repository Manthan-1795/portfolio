/**
 * Centralized Design System & Bottom-to-Top Motion Tokens
 */

export const colors = {
  bg: {
    primary: '#E5EBD9',
    sage: '#D2DDC3',
    sand: '#F0E4D2',
    card: '#F5F3E9',
    secondary: '#EAE6D7',
  },
  greens: {
    sageMuted: '#A8B995',
    sageAccent: '#8FA47B',
    olive: '#758765',
    moss: '#455641',
    evergreen: '#29352B',
  },
  supporting: {
    terracotta: '#C58D70',
    beige: '#D9C8AD',
    border: '#C3CFB6',
  },
  text: {
    primary: '#29352B',
    secondary: '#52604E',
    muted: '#77816F',
    light: '#F5F3E9',
  },
};

export const motionTokens = {
  ease: {
    outExpo: [0.16, 1, 0.3, 1],
    standard: [0.4, 0, 0.2, 1],
  },
  duration: {
    fast: 0.18,
    base: 0.3,
    reveal: 0.72,
  },
  spring: {
    snappy: { type: 'spring', stiffness: 380, damping: 32 },
    gentle: { type: 'spring', stiffness: 240, damping: 28 },
  },
  viewport: {
    once: true,
    amount: 0.16,
  },
};
