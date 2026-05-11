'use client';

import { motion } from 'framer-motion';
import { useRevealAnimation } from '@/hooks/useAnimations';

const services = [
  {
    id: 1,
    title: 'Car Modification',
    description: 'Custom engine tuning, suspension upgrades, and performance enhancements.',
    icon: '⚙️',
    color: 'from-luxury-neon-blue to-luxury-neon-cyan',
  },
  {
    id: 2,
    title: 'Ambient Lighting',
    description: 'RGB ambient lighting systems that sync with your vehicle\'s mood.',
    icon: '💡',
    color: 'from-luxury-neon-purple to-luxury-neon-pink',
  },
  {
    id: 3,
    title: 'Sound Systems',
    description: 'Premium audio installations with cutting-edge sound quality.',
    icon: '🔊',
    color: 'from-luxury-neon-blue to-luxury-neon-purple',
  },
  {
    id: 4,
    title: 'Detailing',
    description: 'Deep cleaning and protection for your automotive investment.',
    icon: '✨',
    color: 'from-luxury-neon-pink to-luxury-neon-purple',
  },
  {
    id: 5,
    title: 'Ceramic Coating',
    description: 'Nano-ceramic protection for paint, glass, and interior.',
    icon: '🛡️',
    color: 'from-luxury-neon-purple to-luxury-neon-cyan',
  },
  {
    id: 6,
    title: 'Interior Customization',
    description: 'Premium leather, carbon fiber, and bespoke interior upgrades.',
    icon: '🪑',
    color: 'from-luxury-neon-cyan to-luxury-neon-purple',
  },
  {
    id: 7,
    title: 'Car Care Packages',
    description: 'Complete maintenance and care solutions for your vehicle.',
    icon: '🧼',
    color: 'from-luxury-neon-blue to-luxury-neon-pink',
  },
  {
    id: 8,
    title: 'Installation Service',
    description: 'Professional installation of all aftermarket products and upgrades.',
    icon: '🔧',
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
      id="services"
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

        {/* Partnership Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 md:mt-24"
        >
          <div className="text-center mb-12">
            <span className="text-luxury-neon-cyan text-xs md:text-sm tracking-[0.3em] font-bold">
              TRUSTED PARTNERS
            </span>
            <h3 className="text-2xl md:text-3xl font-bold mt-3 mb-4">Premium Brand Partnerships</h3>
            <p className="text-luxury-accent-gray text-base md:text-lg max-w-2xl mx-auto">
              We collaborate with industry-leading brands to deliver the best automotive customization experience.
            </p>
          </div>

          {/* Partners Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Autoform India */}
            <motion.a
              href="https://autoformindia.com/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 217, 255, 0.4)' }}
              className="glass-dark p-8 rounded-xl text-center border border-luxury-neon-cyan/30 hover:border-luxury-neon-cyan/70 transition-all cursor-pointer relative overflow-hidden group"
            >
              <motion.div
                className="absolute -top-1/2 -right-1/2 w-64 h-64 bg-luxury-neon-blue opacity-0 group-hover:opacity-10 blur-3xl rounded-full transition-opacity"
              />
              <div className="relative z-10">
                <div className="h-16 mb-4 flex items-center justify-center">
                  <img 
                    src="/images/logos/autoform-logo.png" 
                    alt="Autoform Logo"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <h4 className="text-xl md:text-2xl font-bold mb-3 text-luxury-neon-cyan">Autoform India</h4>
                <p className="text-luxury-accent-gray text-sm md:text-base mb-4">Premium automotive solutions & genuine products</p>
                <span className="inline-block px-4 py-2 bg-luxury-neon-cyan/10 border border-luxury-neon-cyan/50 rounded-lg text-luxury-neon-cyan text-xs font-semibold hover:bg-luxury-neon-cyan/20 transition-all">
                  Visit Site →
                </span>
              </div>
            </motion.a>

            {/* Sony */}
            <motion.a
              href="https://www.sony.co.in/car-audio"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(124, 58, 237, 0.4)' }}
              className="glass-dark p-8 rounded-xl text-center border border-luxury-neon-purple/30 hover:border-luxury-neon-purple/70 transition-all cursor-pointer relative overflow-hidden group"
            >
              <motion.div
                className="absolute -top-1/2 -right-1/2 w-64 h-64 bg-luxury-neon-purple opacity-0 group-hover:opacity-10 blur-3xl rounded-full transition-opacity"
              />
              <div className="relative z-10">
                <div className="h-16 mb-4 flex items-center justify-center">
                  <img 
                    src="/images/logos/sony-logo.png" 
                    alt="Sony Logo"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <h4 className="text-xl md:text-2xl font-bold mb-3 text-luxury-neon-purple">Sony</h4>
                <p className="text-luxury-accent-gray text-sm md:text-base mb-4">Premium car audio & accessory solutions</p>
                <span className="inline-block px-4 py-2 bg-luxury-neon-purple/10 border border-luxury-neon-purple/50 rounded-lg text-luxury-neon-purple text-xs font-semibold hover:bg-luxury-neon-purple/20 transition-all">
                  Explore Products →
                </span>
              </div>
            </motion.a>

            {/* Unifire */}
            <motion.a
              href="https://www.instagram.com/unifirebeyondinnovation/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 16, 240, 0.4)' }}
              className="glass-dark p-8 rounded-xl text-center border border-luxury-neon-pink/30 hover:border-luxury-neon-pink/70 transition-all cursor-pointer relative overflow-hidden group"
            >
              <motion.div
                className="absolute -top-1/2 -right-1/2 w-64 h-64 bg-luxury-neon-pink opacity-0 group-hover:opacity-10 blur-3xl rounded-full transition-opacity"
              />
              <div className="relative z-10">
                <div className="h-16 mb-4 flex items-center justify-center">
                  <img 
                    src="/images/logos/unifire-logo.png" 
                    alt="Unifire Logo"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <h4 className="text-xl md:text-2xl font-bold mb-3 text-luxury-neon-pink">Unifire</h4>
                <p className="text-luxury-accent-gray text-sm md:text-base mb-4">Advanced automotive lighting & tech solutions</p>
                <span className="inline-block px-4 py-2 bg-luxury-neon-pink/10 border border-luxury-neon-pink/50 rounded-lg text-luxury-neon-pink text-xs font-semibold hover:bg-luxury-neon-pink/20 transition-all">
                  Follow on Instagram →
                </span>
              </div>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
