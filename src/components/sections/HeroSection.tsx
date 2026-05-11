'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Parallax background effect
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;

      gsap.to(container, {
        x: x * 20,
        y: y * 20,
        duration: 0.8,
        overwrite: 'auto',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const words = ['DRIVE', 'IN', 'STYLE'];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-luxury-dark flex items-center justify-center">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(0, 217, 255, 0.1) 25%, rgba(0, 217, 255, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 217, 255, 0.1) 75%, rgba(0, 217, 255, 0.1) 76%, transparent 77%, transparent),
                           linear-gradient(90deg, transparent 24%, rgba(0, 217, 255, 0.1) 25%, rgba(0, 217, 255, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 217, 255, 0.1) 75%, rgba(0, 217, 255, 0.1) 76%, transparent 77%, transparent)`,
            backgroundSize: '80px 80px',
            animation: 'slide 20s linear infinite',
          }}
        />
      </div>

      {/* Animated Gradient Orbs */}
      <motion.div
        animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-20 right-20 w-96 h-96 bg-luxury-neon-purple opacity-20 blur-3xl rounded-full"
      />

      <motion.div
        animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
        transition={{ duration: 25, repeat: Infinity, delay: 2 }}
        className="absolute bottom-20 left-20 w-96 h-96 bg-luxury-neon-blue opacity-20 blur-3xl rounded-full"
      />

      {/* Content Container */}
      <div ref={containerRef} className="relative z-10 text-center px-4 md:px-8">
        {/* Logo Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-4 flex justify-center"
        >
          <img
            src="/images/logo/logo.png"
            alt="DRIVE IN STYLE Logo"
            className="h-48 w-auto"
          />
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl font-black mb-3 bg-gradient-to-r from-luxury-neon-lime via-luxury-neon-cyan to-luxury-neon-blue bg-clip-text text-transparent tracking-tighter"
        >
          DRIVE IN STYLE
        </motion.h1>

        {/* Top Accent */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-4 flex items-center justify-center gap-2"
        >
          <div className="h-px w-8 bg-gradient-to-r from-transparent to-luxury-neon-cyan" />
          <span className="text-luxury-neon-cyan tracking-[0.3em] text-sm">
            PREMIUM AUTOMOTIVE CUSTOMIZATION
          </span>
          <div className="h-px w-8 bg-gradient-to-l from-transparent to-luxury-neon-cyan" />
        </motion.div>

        {/* Main Title */}
        <motion.div
          ref={titleRef}
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="mb-4"
        >
          <div className="text-6xl md:text-8xl lg:text-9xl font-bold font-display tracking-tighter">
            {words.map((word, i) => (
              <div key={i} className="inline-block mr-4">
                {word.split('').map((letter, j) => (
                  <motion.span
                    key={j}
                    variants={letterVariants}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Subtitle with Gradient */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mb-8"
        >
          <p className="text-xl md:text-2xl text-luxury-accent-gray max-w-2xl mx-auto leading-relaxed">
            Luxury. Power. Presence.
          </p>
          <div className="mt-4 h-1 w-24 mx-auto bg-gradient-to-r from-luxury-neon-blue via-luxury-neon-purple to-luxury-neon-pink" />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col md:flex-row gap-6 items-center justify-center mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 217, 255, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 md:px-12 py-4 md:py-5 bg-luxury-neon-blue text-luxury-dark font-bold rounded-lg hover-lift font-display tracking-wide cursor-pointer"
          >
            EXPLORE SERVICES
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, borderColor: '#9d4edd' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 md:px-12 py-4 md:py-5 border-2 border-luxury-neon-purple text-luxury-neon-purple font-bold rounded-lg hover-lift font-display tracking-wide transition-all cursor-pointer"
          >
            VIEW GALLERY
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="text-center mt-8">
          <button
            onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
            className="inline-flex flex-col items-center cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span className="text-luxury-neon-cyan text-xs md:text-sm mb-3 tracking-widest font-bold block">SCROLL DOWN</span>
            <svg
              className="w-6 h-6 text-luxury-neon-cyan"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Animated Background Lines */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          backgroundImage: `linear-gradient(45deg, transparent 40%, rgba(0, 217, 255, 0.1) 50%, transparent 60%)`,
          backgroundSize: '200% 200%',
        }}
      />
    </section>
  );
}
