'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    title: 'CEO, Tech Startup',
    rating: 5,
    text: 'Drive In Style transformed my BMW into something I didn\'t know was possible. The attention to detail is insane!',
    emoji: '⭐',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    title: 'Influencer',
    rating: 5,
    text: 'Best investment I made. My car is literally a head-turner now. Everyone asks for the customization details.',
    emoji: '✨',
  },
  {
    id: 3,
    name: 'Vikram Singh',
    title: 'Entrepreneur',
    rating: 5,
    text: 'Professional, punctual, and incredible craftsmanship. DRIVE IN STYLE sets the standard for luxury customization.',
    emoji: '🚀',
  },
  {
    id: 4,
    name: 'Anjali Patel',
    title: 'Model & Designer',
    rating: 5,
    text: 'The ambient lighting system they installed is chef\'s kiss. It\'s like driving a spaceship from the future.',
    emoji: '💫',
  },
  {
    id: 5,
    name: 'Arjun Reddy',
    title: 'Professional Racer',
    rating: 5,
    text: 'They understand performance and aesthetics. My modified Porsche is competition-ready and stunning.',
    emoji: '🏁',
  },
  {
    id: 6,
    name: 'Sophie D\'Souza',
    title: 'Fashion Editor',
    rating: 5,
    text: 'When car customization meets high fashion. This team is genuinely talented. Highly recommend!',
    emoji: '👑',
  },
];

function TestimonialCard({ testimonial, index }: { testimonial: (typeof testimonials)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="glass-dark p-6 md:p-8 rounded-lg min-w-full md:min-w-[400px] flex-shrink-0 hover-lift"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h4 className="text-lg md:text-xl font-bold mb-1">{testimonial.name}</h4>
          <p className="text-luxury-neon-cyan text-xs md:text-sm">{testimonial.title}</p>
        </div>
        <span className="text-3xl">{testimonial.emoji}</span>
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i} className="text-luxury-neon-yellow">
            ★
          </span>
        ))}
      </div>

      {/* Quote */}
      <p className="text-luxury-accent-gray text-sm md:text-base italic leading-relaxed">
        "{testimonial.text}"
      </p>

      {/* Bottom Accent */}
      <motion.div
        className="h-1 w-8 bg-gradient-to-r from-luxury-neon-blue to-luxury-neon-cyan mt-4"
        animate={{ width: [8, 32, 8] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const getVisibleIndices = () => {
    const indices = [];
    for (let i = 0; i < (typeof window !== 'undefined' && window.innerWidth >= 768 ? 3 : 1); i++) {
      indices.push((activeIndex + i) % testimonials.length);
    }
    return indices;
  };

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8 bg-luxury-dark overflow-hidden">
      {/* Background */}
      <motion.div
        animate={{ y: [0, -50, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute -bottom-1/2 right-1/4 w-96 h-96 bg-luxury-neon-blue opacity-10 blur-3xl rounded-full"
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
              CLIENT VOICES
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-luxury-neon-cyan" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold font-display gradient-text mb-6">
            Love From Our Clients
          </h2>

          <p className="text-luxury-accent-gray max-w-2xl mx-auto">
            Hear what our satisfied customers have to say about their experience with DRIVE IN STYLE.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="overflow-hidden mb-8">
          <motion.div
            className="flex gap-6 md:gap-8"
            animate={{ x: `-${(activeIndex * 100) / testimonials.length}%` }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id} className="w-full md:w-1/3 flex-shrink-0">
                <TestimonialCard testimonial={testimonial} index={index} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Dots */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-3"
        >
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveIndex(index)}
              animate={{
                width: activeIndex === index ? 32 : 8,
                backgroundColor: activeIndex === index ? '#00d9ff' : 'rgba(0, 217, 255, 0.2)',
              }}
              className="h-2 rounded-full transition-all"
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 md:grid-cols-3 gap-4 md:gap-8 mt-16 md:mt-24 text-center"
        >
          <div>
            <div className="text-3xl md:text-4xl font-bold text-luxury-neon-cyan mb-2">1200+</div>
            <p className="text-luxury-accent-gray text-xs md:text-sm">Happy Customers</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-luxury-neon-cyan mb-2">4.9★</div>
            <p className="text-luxury-accent-gray text-xs md:text-sm">Average Rating</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-luxury-neon-cyan mb-2">100%</div>
            <p className="text-luxury-accent-gray text-xs md:text-sm">Satisfaction</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
