'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    Services: ['Car Modification', 'Lighting', 'Sound Systems', 'Wheels', 'Detailing'],
    Company: ['About Us', 'Our Team', 'Careers', 'Blog', 'Press'],
    Legal: ['Privacy Policy', 'Terms & Conditions', 'Cookies', 'Disclaimer'],
  };

  return (
    <footer className="relative bg-luxury-dark border-t border-luxury-neon-cyan/20 overflow-hidden">
      {/* Background Elements */}
      <motion.div
        animate={{ opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-luxury-neon-blue to-transparent opacity-5"
      />

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
            {/* Logo */}
            <motion.div className="mb-4">
              <img
                src="/images/logo/logo.png"
                alt="DRIVE IN STYLE Logo"
                className="h-16 w-auto"
              />
            </motion.div>
            <h3 className="text-xl font-bold mb-2 text-luxury-neon-lime">DRIVE IN STYLE</h3>
            <p className="text-luxury-accent-gray text-sm mb-6">
              Luxury automotive customization from Jamshedpur. Transforming dreams into reality.
            </p>
              <div className="flex gap-3">
                {['f', 'i', 't', 'y'].map((letter, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.2, color: '#00d9ff' }}
                    className="w-10 h-10 glass-dark rounded-full flex items-center justify-center font-bold"
                  >
                    {letter}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            {Object.entries(links).map(([title, items], idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <h4 className="font-bold mb-6 text-lg">{title}</h4>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item}>
                      <motion.a
                        href="#"
                        whileHover={{ x: 5, color: '#00d9ff' }}
                        className="text-luxury-accent-gray hover:text-luxury-neon-cyan transition-colors text-sm"
                      >
                        {item}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-px bg-gradient-to-r from-transparent via-luxury-neon-cyan to-transparent mb-8 md:mb-12"
            style={{ originX: 0 }}
          />

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-luxury-accent-gray text-xs md:text-sm text-center md:text-left"
            >
              © {currentYear} DRIVE IN STYLE. All rights reserved. | Crafted with passion in
              Jamshedpur.
            </motion.p>

            {/* Scroll to Top */}
            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(0, 217, 255, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 border border-luxury-neon-cyan rounded-lg text-luxury-neon-cyan font-semibold text-xs md:text-sm hover-lift"
            >
              ↑ BACK TO TOP
            </motion.button>
          </div>
        </div>

        {/* Animated Bottom Line */}
        <motion.div
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="h-px bg-gradient-to-r from-transparent via-luxury-neon-purple to-transparent"
        />
      </div>
    </footer>
  );
}
