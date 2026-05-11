// Animation timing constants
export const ANIMATION_TIMINGS = {
  FAST: 0.3,
  NORMAL: 0.6,
  SLOW: 0.9,
  VERY_SLOW: 1.2,
};

export const DURATIONS = ANIMATION_TIMINGS;

// Easing functions
export const EASING = {
  EASE_OUT: 'easeOut',
  EASE_IN: 'easeIn',
  EASE_IN_OUT: 'easeInOut',
  EASE_BACK: 'back.out(1.7)',
  EASE_ELASTIC: 'elastic.out(1, 0.5)',
};

// Color palettes
export const COLORS = {
  NEON_BLUE: '#00d9ff',
  NEON_PURPLE: '#9d4edd',
  NEON_PINK: '#ff006e',
  NEON_CYAN: '#00f5ff',
  LUXURY_DARK: '#0a0a0a',
  LUXURY_BLACK: '#0f0f0f',
  LUXURY_SLATE: '#1a1a1a',
  GUNMETAL: '#2a2a3e',
  ACCENT_WHITE: '#f5f5f5',
  ACCENT_GRAY: '#b0b0b0',
};

// Gradient definitions
export const GRADIENTS = {
  CYAN_TO_BLUE: `linear-gradient(135deg, ${COLORS.NEON_CYAN} 0%, ${COLORS.NEON_BLUE} 100%)`,
  BLUE_TO_PURPLE: `linear-gradient(135deg, ${COLORS.NEON_BLUE} 0%, ${COLORS.NEON_PURPLE} 100%)`,
  PURPLE_TO_PINK: `linear-gradient(135deg, ${COLORS.NEON_PURPLE} 0%, ${COLORS.NEON_PINK} 100%)`,
  FULL_SPECTRUM: `linear-gradient(135deg, ${COLORS.NEON_BLUE} 0%, ${COLORS.NEON_PURPLE} 50%, ${COLORS.NEON_PINK} 100%)`,
};

// Common animations
export const ANIMATIONS = {
  FADE_IN: { opacity: [0, 1] },
  SLIDE_UP: { y: [50, 0], opacity: [0, 1] },
  SLIDE_DOWN: { y: [-50, 0], opacity: [0, 1] },
  SLIDE_LEFT: { x: [100, 0], opacity: [0, 1] },
  SLIDE_RIGHT: { x: [-100, 0], opacity: [0, 1] },
  SCALE_IN: { scale: [0.8, 1], opacity: [0, 1] },
  PULSE: { scale: [1, 1.05, 1] },
  FLOAT: { y: [0, -10, 0] },
  GLOW_PULSE: {
    boxShadow: [
      `0 0 20px ${COLORS.NEON_BLUE}`,
      `0 0 40px ${COLORS.NEON_BLUE}`,
      `0 0 20px ${COLORS.NEON_BLUE}`,
    ],
  },
};

// Viewport settings for animations
export const VIEWPORT_SETTINGS = {
  ONCE: { once: true },
  REPEAT: { once: false },
  THRESHOLD: { amount: 0.3 },
};

// Text animation variants
export const TEXT_VARIANTS = {
  CONTAINER: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  },
  ITEM: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  },
};

// Response delays for interactive elements
export const RESPONSE_DELAYS = {
  INSTANT: 0,
  QUICK: 0.1,
  NORMAL: 0.2,
  MEDIUM: 0.3,
};

// Utility function to generate random glow color
export function getRandomGlowColor(): string {
  const colors = [
    COLORS.NEON_BLUE,
    COLORS.NEON_PURPLE,
    COLORS.NEON_CYAN,
    COLORS.NEON_PINK,
  ];
  const selected = colors[Math.floor(Math.random() * colors.length)];
  return selected || COLORS.NEON_BLUE;
}

// Utility to create shadow glow
export function createGlowShadow(color: string = COLORS.NEON_BLUE): string {
  return `0 0 20px rgba(${hexToRgb(color)}), inset 0 0 20px rgba(${hexToRgb(color)}, 0.1)`;
}

// Convert hex to RGB
export function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result && result[1] && result[2] && result[3]) {
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    return `${r}, ${g}, ${b}`;
  }
  return '0, 217, 255';
}

// Parallax transform
export function getParallaxTransform(
  scrollYProgress: number,
  distance: number
): string {
  return `translateY(${scrollYProgress * distance}px)`;
}
