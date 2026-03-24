import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: "JavaScript Web Development",
    company: "Board Infinity",
    date: "Jun '25 - Jul '25",
    description: "Completed hands-on training in JavaScript web development, gaining proficiency in DOM manipulation, ES6 features, asynchronous programming, and event handling. Built interactive apps using REST APIs and acquired experience in frontend development tools, Git, and responsive UI development."
  }
];

const Resume = () => {
  return (
    <section id="resume" className="py-24 relative w-full overflow-hidden bg-transparent">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-[var(--color-neon-purple)]/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-5xl">
        <SectionHeader title="Training & Experience" subtitle="My professional journey and training" />

        <div className="relative mt-12 mb-20">
          {/* Timeline central line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--color-neon-blue)] via-[var(--color-neon-purple)] to-transparent -translate-x-1/2 opacity-30 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={exp.id} className={`flex flex-col md:flex-row items-center justify-between w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-5/12 hidden md:block"></div>
                
                {/* Center Icon */}
                <div className="relative z-10 hidden md:flex items-center justify-center w-12 h-12 rounded-full border-2 border-[var(--color-neon-purple)] bg-[#050505] shadow-[0_0_15px_rgba(176,38,255,0.4)]">
                  <Briefcase size={20} className="text-[var(--color-neon-blue)]" />
                </div>

                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
                  className="w-full md:w-5/12 glass-panel p-8 rounded-2xl relative group hover:border-[var(--color-neon-blue)]/50 transition-colors"
                >
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-neon-blue)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-[var(--color-neon-blue)] transition-colors">{exp.role}</h3>
                  <h4 className="text-lg font-medium text-gray-300 mb-2">{exp.company}</h4>
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-white/5 border border-white/10 text-[var(--color-neon-purple)] mb-4">
                    {exp.date}
                  </span>
                  <p className="text-gray-400 font-light leading-relaxed">
                    {exp.description}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Resume;
