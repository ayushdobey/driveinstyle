'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const gallery = [
  { id: 1, title: 'Premium Audio System', category: 'Audio', color: 'blue', size: 'large', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.19.46_PM.jpeg' },
  { id: 2, title: 'Professional Amplifier', category: 'Audio', color: 'blue', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.19.46_PM_(1).jpeg' },
  { id: 3, title: 'High-Power Subwoofer', category: 'Audio', color: 'blue', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.19.47_PM.jpeg' },
  { id: 4, title: 'Crystal Clear Speakers', category: 'Audio', color: 'purple', size: 'large', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.19.48_PM.jpeg' },
  { id: 5, title: 'Premium Seat Covers', category: 'Interior', color: 'orange', size: 'large', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.19.59_PM.jpeg' },
  { id: 6, title: 'Dashboard Lights', category: 'Lighting', color: 'cyan', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.19.58_PM.jpeg' },
  { id: 7, title: 'Dash Cam System', category: 'Security', color: 'blue', size: 'small', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.01_PM_(1).jpeg' },
  { id: 8, title: 'GPS Tracker', category: 'Accessories', color: 'gray', size: 'small', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.01_PM_(2).jpeg' },
  { id: 9, title: 'Advanced Security System', category: 'Security', color: 'purple', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.01_PM_(3).jpeg' },
  { id: 10, title: 'Premium Leather Interior', category: 'Interior', color: 'orange', size: 'large', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.01_PM.jpeg' },
  { id: 11, title: 'LED Strip Lighting', category: 'Lighting', color: 'cyan', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.00_PM.jpeg' },
  { id: 12, title: 'Ambient Cabin Lights', category: 'Lighting', color: 'cyan', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.00_PM_(1).jpeg' },
  { id: 13, title: 'Smart Lighting Control', category: 'Lighting', color: 'blue', size: 'small', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.00_PM_(2).jpeg' },
  { id: 14, title: 'Neon Underglow Kit', category: 'Lighting', color: 'purple', size: 'large', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.01_PM_(1).jpeg' },
  { id: 15, title: 'Car Care Kit', category: 'Maintenance', color: 'silver', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.02_PM.jpeg' },
  { id: 16, title: 'Premium Detailing Products', category: 'Maintenance', color: 'silver', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.02_PM_(1).jpeg' },
  { id: 17, title: 'Ceramic Coating System', category: 'Maintenance', color: 'gray', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.02_PM_(2).jpeg' },
  { id: 18, title: 'Interior Protection Bundle', category: 'Protection', color: 'blue', size: 'large', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.03_PM.jpeg' },
  { id: 19, title: 'Advanced Head Unit', category: 'Audio', color: 'blue', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.03_PM_(1).jpeg' },
  { id: 20, title: 'Professional Installation Kit', category: 'Audio', color: 'purple', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.03_PM_(2).jpeg' },
  { id: 21, title: 'Bass Boost System', category: 'Audio', color: 'blue', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.04_PM.jpeg' },
  { id: 22, title: 'Wireless Charging Pad', category: 'Accessories', color: 'cyan', size: 'small', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.04_PM_(1).jpeg' },
  { id: 23, title: 'Navigation System', category: 'Accessories', color: 'gray', size: 'small', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.04_PM_(2).jpeg' },
  { id: 24, title: 'Smart Climate Control', category: 'Interior', color: 'orange', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.04_PM_(3).jpeg' },
  { id: 25, title: 'Premium Door Panels', category: 'Interior', color: 'orange', size: 'large', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.20.05_PM.jpeg' },
  { id: 26, title: 'Advanced Dash Cam Pro', category: 'Security', color: 'purple', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.21.09_PM.jpeg' },
  { id: 27, title: '360° Camera System', category: 'Security', color: 'purple', size: 'large', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.21.53_PM.jpeg' },
  { id: 28, title: 'Performance Brake System', category: 'Performance', color: 'pink', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.22.53_PM.jpeg' },
  { id: 29, title: 'Suspension Upgrade Kit', category: 'Performance', color: 'pink', size: 'medium', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.23.27_PM.jpeg' },
  { id: 30, title: 'Leather Care Package', category: 'Maintenance', color: 'silver', size: 'small', image: '/images/products/audio/WhatsApp_Image_2026-05-08_at_5.23.56_PM.jpeg' },
];

const colorMap: Record<string, string> = {
  purple: 'from-luxury-neon-purple to-luxury-neon-pink',
  blue: 'from-luxury-neon-blue to-luxury-neon-cyan',
  gray: '#2a2a3e',
  black: '#0f0f0f',
  pink: 'from-luxury-neon-pink to-luxury-neon-purple',
  silver: 'from-gray-400 to-gray-600',
  cyan: 'from-luxury-neon-cyan to-luxury-neon-blue',
  orange: 'from-orange-500 to-red-500',
};

function GalleryItem({ item }: { item: (typeof gallery)[0] }) {
  const [isHovered, setIsHovered] = useState(false);

  const sizeClass = {
    large: 'col-span-1 md:col-span-2 md:row-span-2',
    medium: 'col-span-1 md:col-span-1 md:row-span-1',
    small: 'col-span-1 md:col-span-1',
  }[item.size];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`${sizeClass} relative overflow-hidden rounded-lg cursor-pointer group`}
    >
      {/* Product Image */}
      <img
        src={item.image}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay on Hover */}
      <motion.div
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10"
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 md:p-6 z-20">
        {/* Top Badge */}
        <motion.div
          animate={{ y: isHovered ? 0 : -20, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="self-start"
        >
          <span className="px-3 py-1 bg-luxury-neon-cyan text-luxury-dark text-xs font-bold rounded-full">
            {item.category}
          </span>
        </motion.div>

        {/* Bottom Content */}
        <motion.div
          animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-lg md:text-xl font-bold mb-2">{item.title}</h3>
          <motion.button
            whileHover={{ x: 10 }}
            onClick={() => window.open('https://wa.me/919308853040', '_blank')}
            className="flex items-center gap-2 text-luxury-neon-cyan text-sm font-semibold cursor-pointer"
          >
            View Details
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </motion.button>
        </motion.div>
      </div>

      {/* Hover Border Glow */}
      <motion.div
        animate={{ opacity: isHovered ? 1 : 0 }}
        className="absolute inset-0 border-2 border-luxury-neon-cyan opacity-0 rounded-lg"
      />

      {/* Shine Effect */}
      <motion.div
        animate={{ x: isHovered ? 400 : -400 }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
      />
    </motion.div>
  );
}

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ['All', ...new Set(gallery.map((item) => item.category))];
  const filteredGallery =
    selectedCategory && selectedCategory !== 'All'
      ? gallery.filter((item) => item.category === selectedCategory)
      : gallery;

  return (
    <section id="gallery" className="relative py-20 md:py-32 px-4 md:px-8 bg-luxury-dark overflow-hidden">
      {/* Background Animation */}
      <motion.div
        animate={{ y: [0, -50, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-96 md:w-[600px] h-96 md:h-[600px] bg-luxury-neon-blue opacity-10 blur-3xl rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-luxury-neon-cyan" />
            <span className="text-luxury-neon-cyan text-xs md:text-sm tracking-[0.3em]">
              SHOWCASE
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-luxury-neon-cyan" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold font-display gradient-text mb-6">
            Visual Masterpieces
          </h2>

          <p className="text-luxury-accent-gray max-w-2xl mx-auto">
            Witness the transformation of automotive dreams into reality
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category === 'All' ? null : category)}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold transition-all ${
                (selectedCategory === category || (selectedCategory === null && category === 'All'))
                  ? 'bg-luxury-neon-cyan text-luxury-dark'
                  : 'border border-luxury-neon-cyan text-luxury-neon-cyan hover:bg-luxury-neon-cyan/10'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[300px]">
          <AnimatePresence mode="wait">
            {filteredGallery.map((item) => (
              <GalleryItem key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
