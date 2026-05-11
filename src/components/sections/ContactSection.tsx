'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  const contacts = [
    {
      icon: '📍',
      title: 'Location',
      value: 'Jamshedpur, Jharkhand, India',
      link: 'https://maps.google.com',
    },
    {
      icon: '📞',
      title: 'Phone',
      value: '+91 93088 53040',
      link: 'tel:+919308853040',
    },
    {
      icon: '✉️',
      title: 'Email',
      value: 'hello@driveinsstyle.com',
      link: 'mailto:hello@driveinsstyle.com',
    },
    {
      icon: '💬',
      title: 'WhatsApp',
      value: '+91 93088 53040',
      link: 'https://wa.me/919308853040',
    },
  ];

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8 bg-luxury-dark overflow-hidden">
      {/* Background Effects */}
      <motion.div
        animate={{ x: [0, 100, 0], y: [0, -100, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-luxury-neon-cyan opacity-10 blur-3xl rounded-full"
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
              GET IN TOUCH
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-luxury-neon-cyan" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold font-display gradient-text mb-6">
            Ready to Transform?
          </h2>

          <p className="text-luxury-accent-gray max-w-2xl mx-auto">
            Let's discuss your automotive dreams. Our team is ready to bring your vision to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {contacts.map((contact, index) => (
              <motion.a
                key={index}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 10 }}
                className="glass-dark p-6 rounded-lg flex items-start gap-4 hover-lift block"
              >
                <span className="text-4xl">{contact.icon}</span>
                <div>
                  <h4 className="font-bold mb-1">{contact.title}</h4>
                  <p className="text-luxury-accent-gray text-sm">{contact.value}</p>
                </div>
              </motion.a>
            ))}

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="pt-4"
            >
              <p className="text-luxury-accent-gray mb-4">Follow us</p>
              <div className="flex gap-4">
                {['Instagram', 'Facebook', 'Twitter', 'YouTube'].map((social, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.2, color: '#00d9ff' }}
                    className="w-12 h-12 glass-dark rounded-full flex items-center justify-center font-bold text-sm hover-lift"
                  >
                    {social.charAt(0)}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <motion.div
                className="relative"
                whileFocus={{ scale: 1.02 }}
              >
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full bg-luxury-gunmetal/50 border border-luxury-neon-cyan/30 rounded-lg px-4 py-3 text-white placeholder-luxury-accent-gray/50 focus:outline-none focus:border-luxury-neon-cyan transition-all"
                />
              </motion.div>

              {/* Email */}
              <motion.div whileFocus={{ scale: 1.02 }}>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full bg-luxury-gunmetal/50 border border-luxury-neon-cyan/30 rounded-lg px-4 py-3 text-white placeholder-luxury-accent-gray/50 focus:outline-none focus:border-luxury-neon-cyan transition-all"
                />
              </motion.div>

              {/* Phone */}
              <motion.div whileFocus={{ scale: 1.02 }}>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your Phone"
                  required
                  className="w-full bg-luxury-gunmetal/50 border border-luxury-neon-cyan/30 rounded-lg px-4 py-3 text-white placeholder-luxury-accent-gray/50 focus:outline-none focus:border-luxury-neon-cyan transition-all"
                />
              </motion.div>

              {/* Service */}
              <motion.div whileFocus={{ scale: 1.02 }}>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full bg-luxury-gunmetal/50 border border-luxury-neon-cyan/30 rounded-lg px-4 py-3 text-white placeholder-luxury-accent-gray/50 focus:outline-none focus:border-luxury-neon-cyan transition-all"
                >
                  <option value="">Select Service</option>
                  <option value="modification">Car Modification</option>
                  <option value="lighting">Ambient Lighting</option>
                  <option value="sound">Sound Systems</option>
                  <option value="wheels">Alloy Wheels</option>
                  <option value="detailing">Detailing</option>
                  <option value="coating">Ceramic Coating</option>
                  <option value="wraps">Wraps & PPF</option>
                  <option value="interior">Interior Customization</option>
                </select>
              </motion.div>

              {/* Message */}
              <motion.div whileFocus={{ scale: 1.02 }}>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your vision..."
                  rows={4}
                  required
                  className="w-full bg-luxury-gunmetal/50 border border-luxury-neon-cyan/30 rounded-lg px-4 py-3 text-white placeholder-luxury-accent-gray/50 focus:outline-none focus:border-luxury-neon-cyan transition-all resize-none"
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 217, 255, 0.6)' }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 md:py-4 bg-gradient-to-r from-luxury-neon-blue to-luxury-neon-cyan text-luxury-dark font-bold rounded-lg font-display tracking-wider hover-lift"
              >
                {isSubmitted ? 'Message Sent! 🚀' : 'SEND MESSAGE'}
              </motion.button>

              {/* WhatsApp CTA */}
              <motion.a
                href="https://wa.me/919308853040"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 md:py-4 border-2 border-green-500 text-green-400 font-bold rounded-lg font-display tracking-wider hover-lift block text-center transition-all"
              >
                💬 CHAT ON WHATSAPP
              </motion.a>
            </form>
          </motion.div>
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-dark p-8 md:p-12 rounded-xl text-center relative overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-luxury-neon-blue opacity-10 blur-3xl rounded-full"
          />

          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Can't Wait?</h3>
            <p className="text-luxury-accent-gray mb-6">
              Call us now for an instant consultation with our customization experts.
            </p>
            <motion.a
              href="tel:+919876543210"
              whileHover={{ scale: 1.05 }}
              className="inline-block px-8 py-3 bg-luxury-neon-cyan text-luxury-dark font-bold rounded-lg hover-lift"
            >
              📞 CALL NOW +91 98765 43210
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
