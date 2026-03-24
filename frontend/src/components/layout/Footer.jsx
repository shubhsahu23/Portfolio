import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-black/50 border-t border-white/5 py-12 relative z-10 glass custom-footer">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h2 className="text-2xl font-bold mb-2">
            Shubh Sahu
          </h2>
          <p className="text-gray-400 max-w-sm">
            Crafting futuristic digital experiences through modern web technologies and 3D interactions.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <div className="flex space-x-6 mb-4">
            <a href="https://github.com/shubhsahu23" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors duration-300">
              <Github size={24} />
            </a>
            <a href="http://www.linkedin.com/in/shubh27" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#0077b5] transition-colors duration-300">
              <Linkedin size={24} />
            </a>
            <a href="mailto:shubhsahu2006@gmail.com" className="text-gray-400 hover:text-[var(--color-neon-purple)] transition-colors duration-300">
              <Mail size={24} />
            </a>
          </div>
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Shubh Sahu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
