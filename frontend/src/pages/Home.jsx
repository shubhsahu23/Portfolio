import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import ResumeDownload from '../components/sections/ResumeDownload';
// Importing other sections as placeholders for now
import Education from '../components/sections/Education';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Certificates from '../components/sections/Certificates';
import Achievements from '../components/sections/Achievements';
import Contact from '../components/sections/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <ResumeDownload />
      <Education />
      <Skills />
      <Projects />
      <Certificates />
      <Achievements />
      <Contact /> 
    </>
  );
};

export default Home;
