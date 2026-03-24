import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { Code2, Database, Wrench, Terminal, Brain, Users, RefreshCw, Lightbulb, Zap } from 'lucide-react';

const skillsData = [
  {
    category: "Languages",
    icon: <Terminal className="w-6 h-6" />,
    items: [
      { name: "C", icon: "c" },
      { name: "C++", icon: "cpp" },
      { name: "Java", icon: "java" },
      { name: "JavaScript", icon: "js" },
      { name: "Python", icon: "py" },
      { name: "SQL", icon: "mysql" }
    ]
  },
  {
    category: "Frameworks & Libs",
    icon: <Code2 className="w-6 h-6" />,
    items: [
      { name: "React.js", icon: "react" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Django", icon: "django" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" }
    ]
  },
  {
    category: "Tools & Platforms",
    icon: <Database className="w-6 h-6" />,
    items: [
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB Atlas", icon: "mongodb" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
      { name: "Figma", icon: "figma" }
    ]
  },
  {
    category: "Soft Skills",
    icon: <Wrench className="w-6 h-6" />,
    items: [
      { name: "Problem-Solving", lucide: <Brain size={20} /> },
      { name: "Teamwork", lucide: <Users size={20} /> },
      { name: "Adaptability", lucide: <RefreshCw size={20} /> },
      { name: "Critical Thinking", lucide: <Lightbulb size={20} /> },
      { name: "Quick Learner", lucide: <Zap size={20} /> }
    ]
  }
];

const SkillBadge = ({ skill, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative px-6 py-4 bg-[#111] border border-[#333] rounded-xl hover:border-[var(--color-primary-glow)] hover:bg-[#1a1a1a] cursor-pointer flex items-center justify-center gap-4 transition-colors duration-300 shadow-md"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-glow)]/0 via-[var(--color-primary-glow)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
      
      {skill.icon && (
        <img 
          src={`https://skillicons.dev/icons?i=${skill.icon}`} 
          alt={skill.name} 
          className="w-8 h-8 group-hover:scale-110 transition-transform duration-300"
        />
      )}
      {skill.lucide && (
        <div className="text-[var(--color-primary-glow)] group-hover:scale-110 transition-transform duration-300">
          {skill.lucide}
        </div>
      )}

      <span className="relative z-10 text-gray-200 group-hover:text-white font-bold text-base tracking-wide transition-colors">
        {skill.name}
      </span>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative w-full overflow-hidden bg-transparent">
      {/* Decorative background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-primary-glow)]/50 to-transparent"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-7xl">
        <SectionHeader title="Technical Skills" subtitle="My toolkit for building digital experiences" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 w-full">
          {skillsData.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -5 }}
              className="relative p-8 rounded-3xl border border-white/10 bg-[#0a0a0a] overflow-hidden group h-full shadow-lg transition-transform duration-300 hover:border-[var(--color-primary-glow)]/40"
            >
              <div className="flex items-center space-x-4 mb-8 relative z-10 border-b border-white/5 pb-6">
                <div className="p-3 bg-black rounded-xl border border-white/10 text-[var(--color-primary-glow)] shadow-sm">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-white tracking-wide heading-font">{category.category}</h3>
              </div>

              <div className="flex flex-wrap gap-4 relative z-10 w-full">
                {category.items.map((skillItem, jdx) => (
                  <SkillBadge 
                    key={skillItem.name} 
                    skill={skillItem} 
                    delay={0.1 + (jdx * 0.05)}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
