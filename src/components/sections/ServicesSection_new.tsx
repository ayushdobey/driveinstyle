'use client';

import { motion } from 'framer-motion';
import { useRevealAnimation } from '@/hooks/useAnimations';

const services = [
  {
    id: 1,
    title: 'Car Modification',
    description: 'Custom engine tuning, suspension upgrades, and performance enhancements.',
    color: 'from-luxury-neon-blue to-luxury-neon-cyan',
  },
  {
    id: 2,
    title: 'Ambient Lighting',
    description: 'RGB ambient lighting systems that sync with your vehicle\'s mood.',
    color: 'from-luxury-neon-purple to-luxury-neon-pink',
  },
  {
    id: 3,
    title: 'Sound Systems',
    description: 'Premium audio installations with cutting-edge sound quality.',
    color: 'from-luxury-neon-blue to-luxury-neon-purple',
  },
  {
    id: 4,
    title: 'Detailing',
    description: 'Deep cleaning and protection for your automotive investment.',
    color: 'from-luxury-neon-pink to-luxury-neon-purple',
  },
  {
    id: 5,
    title: 'Ceramic Coating',
    description: 'Nano-ceramic protection for paint, glass, and interior.',
    color: 'from-luxury-neon-purple to-luxury-neon-cyan',
  },
  {
    id: 6,
    title: 'Interior Customization',
    description: 'Premium leather, carbon fiber, and bespoke interior upgrades.',
    color: 'from-luxury-neon-cyan to-luxury-neon-purple',
  },
  {
    id: 7,
    title: 'Car Care Packages',
    description: 'Complete maintenance and care solutions for your vehicle.',
    color: 'from-luxury-neon-blue to-luxury-neon-pink',
  },
  {
    id: 8,
    title: 'Installation Service',
    description: 'Professional installation of all aftermarket products and upgrades.',
    color: 'from-luxury-neon-cyan to-luxury-neon-blue',
  },
];

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative overflow-hidden rounded-xl glass-dark p-6 md:p-8 hover-lift"
    >
      {/* Background Gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
      />

      {/* Animated Border */}
      <motion.div
        className="absolute inset-0 border border-luxury-neon-cyan opacity-0 group-hover:opacity-50"
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Cool Animated Circle Badge */}
        <motion.div
          className="w-16 h-16 rounded-full bg-gradient-to-br from-luxury-neon-blue to-luxury-neon-purple mb-6 flex items-center justify-center relative"
          animate={{ rotate: 360, boxShadow: ['0 0 20px rgba(57, 255, 20, 0.3)', '0 0 40px rgba(57, 255, 20, 0.6)', '0 0 20px rgba(57, 255, 20, 0.3)'] }}
          transition={{ rotate: { duration: 8, repeat: Infinity, ease: 'linear' }, boxShadow: { duration: 3, repeat: Infinity } }}
        >
          <div className="w-14 h-14 rounded-full bg-luxury-dark flex items-center justify-center">
            <div className="text-2xl font-bold text-luxury-neon-blue">{(index + 1).toString().padStart(2, '0')}</div>
          </div>
        </motion.div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold font-display mb-3 group-hover:text-luxury-neon-cyan transition-colors">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-luxury-accent-gray text-sm md:text-base leading-relaxed">
          {service.description}
        </p>

        {/* Bottom Accent Line */}
        <motion.div
          className={`h-1 bg-gradient-to-r ${service.color} mt-4 w-0 group-hover:w-12 transition-all duration-500`}
        />
      </div>

      {/* Glow Effect on Hover */}
      <motion.div
        className={`absolute -top-1/2 -right-1/2 w-96 h-96 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 blur-3xl rounded-full`}
        animate={{ scale: [1, 1.5, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
    </motion.div>
  );
}

export default function ServicesSection() {
  const ref = useRevealAnimation();

  return (
    <section
      ref={ref}
      className="relative py-20 md:py-32 px-4 md:px-8 bg-luxury-dark overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-neon-blue to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-luxury-neon-cyan" />
            <span className="text-luxury-neon-cyan text-xs md:text-sm tracking-[0.3em]">
              PREMIUM SERVICES
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-luxury-neon-cyan" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold font-display gradient-text mb-6">
            Crafted Excellence
          </h2>

          <p className="text-luxury-accent-gray max-w-2xl mx-auto text-base md:text-lg">
            From bespoke modifications to premium detailing, we offer comprehensive automotive
            customization that elevates your vehicle to an art form.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16 md:mt-24"
        >
          <p className="text-luxury-accent-gray mb-6 text-base md:text-lg">
            Curious about what we can do for your vehicle?
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 217, 255, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-luxury-neon-blue to-luxury-neon-cyan text-luxury-dark font-bold rounded-lg font-display tracking-wider hover-lift"
          >
            GET A FREE CONSULTATION
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
