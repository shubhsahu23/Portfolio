import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import Navbar from './Navbar';
import Footer from './Footer';
import CustomCursor from './CustomCursor';
import ScrollProgress from './ScrollProgress';
import HeroParticles from '../3d/HeroParticles';

const Layout = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-[var(--color-dark-bg)] text-white overflow-hidden selection:bg-[var(--color-primary-glow)] selection:text-white">
      <div className="bg-noise" />
      
      {/* Global deep space starfield */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
          <fog attach="fog" args={['#030303', 10, 60]} />
          <Suspense fallback={null}>
            <HeroParticles />
          </Suspense>
        </Canvas>
      </div>

      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10 w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
