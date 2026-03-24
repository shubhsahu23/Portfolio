import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ title, subtitle }) => {
  return (
    <div className="flex flex-col items-center justify-center mb-16 relative z-10 w-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="text-[var(--color-neon-purple)] font-mono text-base md:text-lg uppercase tracking-[0.3em] mb-3 font-bold"
      >
        {subtitle}
      </motion.div>
      
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-sm mb-8 heading-font"
      >
        {title}
      </motion.h2>

      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "100px" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="h-[2px] bg-gradient-to-r from-transparent via-[var(--color-neon-blue)] to-transparent"
      />
    </div>
  );
};

export default SectionHeader;
