import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import resumePdf from '../../assets/shubh_gen_cv.pdf';

const ResumeDownload = () => {
  return (
    <section id="resume" className="py-20 relative w-full overflow-hidden bg-transparent border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-3xl text-center">
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-white mb-4"
        >
          Grab My Resume
        </motion.h3>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 mb-10 text-lg font-light leading-relaxed"
        >
          Want to know more about my experience and skills? Download my full resume to see my professional journey and technical expertise in detail.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center"
        >
          <a
            href={resumePdf}
            download="Shubh_Sahu_Resume.pdf"
            className="group relative px-10 py-4 rounded-full border border-[var(--color-tertiary-glow)]/50 bg-[#050505] text-white font-semibold hover:border-[var(--color-tertiary-glow)] transition-all flex items-center justify-center gap-3 overflow-hidden shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] tracking-wide"
          >
            <div className="absolute inset-0 bg-[var(--color-tertiary-glow)]/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></div>
            <span className="relative z-10 heading-font">Download Resume</span>
            <Download className="w-5 h-5 relative z-10 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeDownload;
