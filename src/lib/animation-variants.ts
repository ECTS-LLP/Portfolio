import type { Variants, Transition } from 'framer-motion';

// Optimized spring configurations for 60fps performance
export const springConfigs = {
  // Standard spring for most animations
  default: {
    type: 'spring' as const,
    stiffness: 100,
    damping: 15,
    mass: 1,
  },
  // Snappy spring for interactive elements
  snappy: {
    type: 'spring' as const,
    stiffness: 300,
    damping: 25,
    mass: 0.8,
  },
  // Gentle spring for larger elements
  gentle: {
    type: 'spring' as const,
    stiffness: 60,
    damping: 20,
    mass: 1.2,
  },
  // Bouncy spring for playful interactions
  bouncy: {
    type: 'spring' as const,
    stiffness: 400,
    damping: 10,
    mass: 0.5,
  },
} satisfies Record<string, Transition>;

// Shared animation variants used across components
export const sharedAnimationVariants = {
  // Container with staggered children
  containerVariants: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
        duration: 0.4,
      },
    },
  } satisfies Variants,

  // Card reveal animation
  cardVariants: {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: springConfigs.default,
    },
  } satisfies Variants,

  // Fade in from top
  fadeInVariants: {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  } satisfies Variants,

  // Page load animation
  pageLoadVariants: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  } satisfies Variants,

  // Scale fade in
  scaleFadeVariants: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: springConfigs.default,
    },
  } satisfies Variants,

  // Slide in from left
  slideInLeftVariants: {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: springConfigs.default,
    },
  } satisfies Variants,

  // Slide in from right
  slideInRightVariants: {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: springConfigs.default,
    },
  } satisfies Variants,
};

// Hover animation variants for interactive elements
export const hoverVariants = {
  // Subtle scale for cards
  cardHover: {
    rest: {
      scale: 1,
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
    hover: {
      scale: 1.02,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)',
      transition: springConfigs.snappy,
    },
  } satisfies Variants,

  // Button press feedback
  buttonPress: {
    rest: { scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.98 },
  } satisfies Variants,

  // Icon rotation on hover
  iconRotate: {
    rest: { rotate: 0 },
    hover: {
      rotate: 15,
      transition: springConfigs.bouncy,
    },
  } satisfies Variants,

  // Lift effect for cards
  liftUp: {
    rest: { y: 0, boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' },
    hover: {
      y: -4,
      boxShadow: '0 12px 20px rgba(0, 0, 0, 0.15)',
      transition: springConfigs.snappy,
    },
  } satisfies Variants,
};

// Reduced motion variants for accessibility
export const reducedMotionVariants = {
  containerVariants: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.01 } },
  } satisfies Variants,

  cardVariants: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.01 } },
  } satisfies Variants,

  fadeInVariants: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.01 } },
  } satisfies Variants,
};

// Viewport options for whileInView
export const viewportOptions = {
  default: { once: true, margin: '-100px' },
  eager: { once: true, margin: '-50px' },
  lazy: { once: true, margin: '-200px' },
};
