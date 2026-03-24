import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import HeroParticles from '../3d/HeroParticles';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-100">
        <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
          <fog attach="fog" args={['#030303', 10, 60]} />
          <Suspense fallback={null}>
            <HeroParticles />
          </Suspense>
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4 inline-block"
        >
          <span className="px-3 py-1 text-xs font-semibold tracking-widest uppercase border border-[var(--color-primary-glow)] rounded-full text-[var(--color-primary-glow)] bg-[var(--color-primary-glow)]/10 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
            WELCOME TO MY UNIVERSE
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 text-white heading-font"
        >
          Hi, I am Shubh Sahu
          <br className="md:hidden" />
          <span className="block mt-2 lg:mt-4 text-gradient font-extrabold filter drop-shadow-md xl:whitespace-nowrap">
            Full Stack Developer
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl font-light px-4"
        >
          I build immersive, performant, and exciting web experiences, specializing in the MERN stack and creative frontend development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6"
        >
          <a
            href="#projects"
            className="group relative px-8 py-3 rounded-full bg-white text-black font-semibold overflow-hidden transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <span className="relative z-10">View Projects</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 h-full w-full opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-gray-100 to-gray-300 z-0"></div>
          </a>

          <a
            href="#contact"
            className="group px-8 py-3 rounded-full border border-white/20 glass text-white font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
          >
            <span>Contact Me</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-semibold">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent">
          <motion.div
            animate={{ y: [0, 24, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="w-full h-1/4 bg-[var(--color-tertiary-glow)]"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
