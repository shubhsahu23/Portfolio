import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { Award, ExternalLink } from 'lucide-react';

const certificatesData = [
  {
    title: "GEN AI nasscom",
    issuer: "Nasscom",
    date: "Jan '26",
    link: "https://drive.google.com/file/d/12eGtkI4JWoFkb-mSqik27CT9cDFa5b-s/view?usp=sharing"
  },
  {
    title: "Graph Theory Programming Camp",
    issuer: "AlgoUniversity",
    date: "Dec '25",
    link: "https://d3uam8jk4sa4y4.cloudfront.net/static/certificates/graph_camp/shubh-sahu.png"
  },
  {
    title: "JavaScript Web Development training",
    issuer: "Board Infinity",
    date: "Jul '25",
    link: "https://drive.google.com/file/d/1s9bLZn-kBkEwDqonTifn02VZ9v1-t5Mk/view?usp=sharing"
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL",
    date: "May '25",
    link: "https://drive.google.com/file/d/13hhJ0zjJ_AUQTpIDfy-cYtWp3VIpqYy0/view?usp=sharing"
  },
  {
    title: "Data Structures & Algorithms Using C++",
    issuer: "CipherSchools",
    date: "Nov '24",
    link: "https://drive.google.com/file/d/10sujJ0KxN-X0sAJ0xO0Yd6vTHYyDhgOR/view?usp=sharing"
  },
  {
    title: "Responsive Web Design",
    issuer: "FreeCodeCamp",
    date: "Nov '23",
    link: "https://www.freecodecamp.org/certification/shubhsahu/responsive-web-design"
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-24 relative w-full overflow-hidden bg-transparent">
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        <SectionHeader title="Certifications" subtitle="Continuous Learning" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {certificatesData.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative h-full"
            >
              <div className="relative h-full glass-panel p-6 rounded-2xl flex flex-col bg-[#050505] border border-white/5 hover:border-[var(--color-primary-glow)]/40 hover:-translate-y-1 transition-all duration-300 shadow-lg px-6 group/card">
                <div className="mb-6 text-[var(--color-primary-glow)] drop-shadow-[0_0_10px_rgba(139,92,246,0.3)] group-hover/card:scale-110 transition-transform duration-300 transform origin-left">
                  <Award size={40} strokeWidth={1.5} />
                </div>

                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 heading-font">
                  {cert.title}
                </h3>

                <div className="mt-auto pt-4 border-t border-white/10">
                  <p className="text-gray-400 font-medium text-sm mb-1">{cert.issuer}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-[var(--color-neon-blue)] font-mono">{cert.date}</span>
                    <a href={cert.link} target="_blank" rel="noreferrer" className="text-[var(--color-tertiary-glow)] hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-[var(--color-tertiary-glow)]/20">
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
