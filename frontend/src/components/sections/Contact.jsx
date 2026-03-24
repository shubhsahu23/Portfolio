import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { Send, MapPin, Mail, Phone } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 relative w-full overflow-hidden bg-transparent min-h-screen flex flex-col justify-center">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-[var(--color-tertiary-glow)] rounded-full mix-blend-screen filter blur-[150px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -right-[10%] w-[70vw] h-[70vw] bg-[var(--color-primary-glow)] rounded-full mix-blend-screen filter blur-[150px]"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl flex-grow flex flex-col justify-center">
        <SectionHeader title="Get In Touch" subtitle="Contact Me" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-12 bg-[#0a0a0a]/80 backdrop-blur-2xl rounded-3xl border border-white/5 shadow-2xl overflow-hidden p-2 md:p-4">

          {/* Contact Info Side */}
          <div className="lg:col-span-2 bg-gradient-to-br from-[var(--color-tertiary-glow)]/10 to-[var(--color-primary-glow)]/10 p-10 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[50px] transform translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>

            <h3 className="text-3xl font-bold text-white mb-4 heading-font">Contact Information</h3>
            <p className="text-gray-300 mb-10 text-sm leading-relaxed max-w-xs">
              Fill up the form and I will get back to you within 24 hours.
            </p>

            <div className="space-y-8 flex-grow">
              <div className="flex items-start space-x-4">
                <MapPin className="text-[var(--color-tertiary-glow)] mt-1" size={24} />
                <div>
                  <h4 className="text-white font-medium mb-1">Location</h4>
                  <p className="text-gray-400 text-sm">Jabalpur, Madhya Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="text-[var(--color-tertiary-glow)] mt-1" size={24} />
                <div>
                  <h4 className="text-white font-medium mb-1">Email</h4>
                  <a href="mailto:shubhsahu2006@gmail.com" className="text-gray-400 hover:text-[var(--color-tertiary-glow)] transition-colors text-sm">
                    shubhsahu2006@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="text-[var(--color-tertiary-glow)] mt-1" size={24} />
                <div>
                  <h4 className="text-white font-medium mb-1">Phone</h4>
                  <a href="tel:+916261248251" className="text-gray-400 hover:text-[var(--color-tertiary-glow)] transition-colors text-sm">
                    +91 62612 48251
                  </a>
                </div>
              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute bottom-10 right-10 w-32 h-32 border border-[var(--color-primary-glow)]/30 rounded-full"></div>
            <div className="absolute bottom-5 right-5 w-20 h-20 bg-[var(--color-primary-glow)]/20 blur-xl rounded-full"></div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-3 p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-400">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-tertiary-glow)] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-400">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-tertiary-glow)] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-400">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here"
                  required
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary-glow)] transition-colors resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="group relative w-full md:w-auto px-10 py-4 bg-gradient-to-r from-[var(--color-tertiary-glow)] to-[var(--color-primary-glow)] text-white font-bold rounded-xl overflow-hidden shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] transition-shadow flex items-center justify-center space-x-2 heading-font"
              >
                <span className="relative z-10 tracking-widest uppercase text-sm">Send Message</span>
                <Send className="w-4 h-4 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                <div className="absolute inset-0 w-full h-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </motion.button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
