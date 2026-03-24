import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import profileImg from '../../assets/hero.png';

const About = () => {
  return (
    <section id="about" className="py-24 relative w-full overflow-hidden bg-transparent">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--color-primary-glow)]/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        <SectionHeader title="About Me" subtitle="Get to know my background and skills" />

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mt-12">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-2/5 relative"
          >
            <div className="relative w-full aspect-[4/5] max-w-sm mx-auto rounded-3xl overflow-hidden glass-panel border border-white/10 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary-glow)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
              <img 
                src={profileImg}
                alt="Shubh Sahu"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 relative z-0"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[105%] h-[103%] border border-[var(--color-primary-glow)]/30 rounded-3xl -z-10 glow-effect"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-3/5"
          >
            <div className="glass-panel p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden group h-full flex flex-col justify-center hover:border-[var(--color-primary-glow)]/40 hover:-translate-y-1 transition-all duration-300 shadow-lg">
              {/* Subtle gradient hover effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-glow)]/10 via-transparent to-[var(--color-tertiary-glow)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

              <div className="space-y-6 text-gray-300 text-lg md:text-xl leading-relaxed relative z-10 font-light">
                <p className="font-medium text-white text-2xl md:text-3xl heading-font mb-4">Hi, I'm Shubh Sahu, a passionate technologist based in India.</p>
                <p>
                  I am a dedicated <span className="text-white font-medium">Full Stack Developer</span> specializing in the MERN stack with a strong eye for creative design and seamless user experiences. I bridge the gap between aesthetics and functional capabilities.
                </p>
                <p>When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or optimizing application performance to solve real-world problems.</p>
                <p className="text-gradient font-bold heading-font text-xl mt-6">Turn ideas into extraordinary digital realities.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
