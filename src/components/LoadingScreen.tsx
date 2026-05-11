'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 bg-luxury-dark z-50 flex items-center justify-center"
    >
      <div className="relative w-32 h-32">
        {/* Animated Circle */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 border-2 border-transparent border-t-luxury-neon-blue border-r-luxury-neon-purple rounded-full"
        />

        {/* Inner Circle */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 border-2 border-transparent border-b-luxury-neon-cyan rounded-full"
        />

        {/* Center Logo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [0.8, 1.1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-center"
          >
            <div className="text-2xl font-bold gradient-text">DIS</div>
            <div className="text-xs tracking-widest mt-2 text-luxury-neon-cyan">LOADING</div>
          </motion.div>
        </div>
      </div>

      {/* Progress Bar */}
      <motion.div
        className="absolute bottom-10 h-1 bg-gradient-to-r from-transparent via-luxury-neon-blue to-transparent"
        initial={{ width: 0 }}
        animate={{ width: '80%' }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
      />
    </motion.div>
  );
}
