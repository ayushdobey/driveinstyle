'use client';

import { motion } from 'framer-motion';
import { ANIMATIONS, EASING, COLORS, DURATIONS } from '@/utils/animations';

/**
 * Animation Showcase Component
 * Demonstrates all animation capabilities of the framework
 * Used for development and reference
 */

export default function AnimationShowcase() {
  const examples = [
    {
      title: 'Fade In',
      animation: { opacity: [0, 1] },
      duration: DURATIONS.NORMAL,
    },
    {
      title: 'Slide Up',
      animation: { y: [50, 0], opacity: [0, 1] },
      duration: DURATIONS.NORMAL,
    },
    {
      title: 'Scale In',
      animation: { scale: [0.8, 1], opacity: [0, 1] },
      duration: DURATIONS.NORMAL,
    },
    {
      title: 'Rotate',
      animation: { rotate: 360 },
      duration: DURATIONS.VERY_SLOW,
    },
    {
      title: 'Pulse',
      animation: { scale: [1, 1.1, 1] },
      duration: DURATIONS.NORMAL,
    },
    {
      title: 'Float',
      animation: { y: [0, -20, 0] },
      duration: DURATIONS.VERY_SLOW,
    },
  ];

  return (
    <div className="hidden md:block p-8 bg-luxury-slate rounded-lg">
      <h3 className="text-xl font-bold mb-6">Animation Showcase</h3>

      <div className="grid grid-cols-3 gap-6">
        {examples.map((example, i) => (
          <motion.div
            key={i}
            animate={example.animation}
            transition={{
              duration: example.duration,
              repeat: Infinity,
              ease: EASING.EASE_IN_OUT,
            }}
            className="w-20 h-20 bg-luxury-neon-blue rounded-lg flex items-center justify-center"
          />
        ))}
      </div>

      <p className="text-sm text-luxury-accent-gray mt-6">
        Remove this component or hide it before deployment
      </p>
    </div>
  );
}
