'use client';

import { motion } from 'framer-motion';
import { useCountUp } from '@/hooks/useAnimations';

const stats = [
  { label: 'Vehicles Transformed', value: 500 },
  { label: 'Happy Customers', value: 1200 },
  { label: 'Years of Experience', value: 8 },
  { label: 'Awards Won', value: 25 },
];

const timeline = [
  { year: '2026', title: 'Grand Launch', desc: 'Drive In Style opened its doors with a vision of luxury automotive customization excellence in Jamshedpur.' },
  { year: '2026', title: 'Premium Collections', desc: 'Launched exclusive audio, lighting, and interior customization packages.' },
  { year: '2026', title: 'Expert Team', desc: 'Assembled a team of master technicians and automotive specialists.' },
  { year: '2026', title: 'Market Leader', desc: 'Establishing Drive In Style as the premier destination for automotive customization.' },
];

function StatCard({ stat, index }: { stat: (typeof stats)[0]; index: number }) {
  const { ref, count } = useCountUp(stat.value, 2);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      className="glass-dark p-6 md:p-8 rounded-lg text-center hover-lift"
    >
      <motion.div
        className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-luxury-neon-blue to-luxury-neon-cyan bg-clip-text text-transparent mb-3"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
      >
        {count}+
      </motion.div>
      <p className="text-luxury-accent-gray text-sm md:text-base">{stat.label}</p>
    </motion.div>
  );
}

function TimelineItem({ item, index }: { item: (typeof timeline)[0]; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="relative"
    >
      <div className={`flex gap-6 md:gap-12 ${isEven ? '' : 'flex-row-reverse'}`}>
        {/* Content */}
        <div className="flex-1">
          <motion.div
            whileHover={{ x: isEven ? 10 : -10 }}
            className="glass-dark p-6 md:p-8 rounded-lg"
          >
            <motion.div
              animate={{ color: ['#f5f5f5', '#00d9ff', '#f5f5f5'] }}
              transition={{ duration: 4, repeat: Infinity, delay: index * 0.3 }}
              className="text-3xl md:text-4xl font-bold mb-2 font-display"
            >
              {item.year}
            </motion.div>
            <h3 className="text-xl md:text-2xl font-bold mb-3">{item.title}</h3>
            <p className="text-luxury-accent-gray text-sm md:text-base">{item.desc}</p>
          </motion.div>
        </div>

        {/* Timeline Center */}
        <div className="flex flex-col items-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
            className="w-4 md:w-6 h-4 md:h-6 bg-luxury-neon-cyan rounded-full mb-4"
          />
          {index !== timeline.length - 1 && (
            <div className="w-1 h-12 md:h-32 bg-gradient-to-b from-luxury-neon-cyan to-transparent" />
          )}
        </div>

        {/* Spacing */}
        <div className="flex-1" />
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8 bg-luxury-dark overflow-hidden">
      {/* Background Elements */}
      <motion.div
        animate={{ x: [0, 50, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute top-1/4 right-0 w-96 h-96 bg-luxury-neon-purple opacity-10 blur-3xl rounded-full"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-luxury-neon-cyan" />
            <span className="text-luxury-neon-cyan text-xs md:text-sm tracking-[0.3em]">
              OUR STORY
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-luxury-neon-cyan" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold font-display gradient-text mb-6">
            Crafting Dreams Since 2016
          </h2>

          <p className="text-luxury-accent-gray max-w-2xl mx-auto text-base md:text-lg">
            Based in the heart of Jamshedpur, we've been pioneering automotive customization with
            passion, precision, and an obsession for perfection.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20 md:mb-32"
        >
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <h3 className="text-3xl md:text-4xl font-bold font-display mb-12 md:mb-16 text-center">
            Our Journey
          </h3>

          <div className="space-y-12 md:space-y-20">
            {timeline.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-dark p-8 md:p-12 rounded-xl text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Our Mission</h3>
          <p className="text-luxury-accent-gray text-base md:text-lg leading-relaxed">
            To transform every vehicle into a personalized masterpiece that reflects the owner's
            unique vision, combining cutting-edge technology with artistic craftsmanship. We
            don't just customize cars—we create rolling art that turns heads and tells stories.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
