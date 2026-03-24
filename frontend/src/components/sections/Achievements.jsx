import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { ExternalLink } from 'lucide-react';

const achievementsData = [
  {
    title: "Finalist (Top 10 Teams) at HackSmart: Code India Forward",
    date: "Jan 2026",
    link: "https://drive.google.com/file/d/1F5K9EtCcmYFh8zrObD_rlzrtYiNuqzUS/view?usp=sharing",
    description: "Developed a scalable full-stack multilingual voice assistant using LLaMA LLM with real-time speech processing and API integration.",
    icon: <span className="text-2xl text-[var(--color-neon-blue)]">🏆</span>
  },
  {
    title: "500+ Problems Solved on LeetCode & HackerRank",
    date: "Ongoing",
    description: (
      <>
        Demonstrated strong problem-solving skills in Data Structures and Algorithms by solving over 500 computational problems. View my detailed progress on <a href="https://leetcode.com/u/Shubh_sahu2005/" target="_blank" rel="noreferrer" className="text-[var(--color-tertiary-glow)] hover:text-white transition-colors hover:underline font-semibold">LeetCode</a> and <a href="https://www.hackerrank.com/profile/shubhsahu" target="_blank" rel="noreferrer" className="text-[var(--color-tertiary-glow)] hover:text-white transition-colors hover:underline font-semibold">HackerRank</a>.
      </>
    ),
    icon: <span className="text-2xl">💻</span>
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative w-full overflow-hidden bg-transparent">
       <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[var(--color-primary-glow)]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-5xl">
        <SectionHeader title="Achievements" subtitle="My proudest moments and recognitions" />

        <div className="flex flex-col space-y-6 mt-12">
          {achievementsData.map((achievement, idx) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 hover:border-[var(--color-primary-glow)]/40 hover:-translate-y-1 transition-all duration-300 shadow-lg flex flex-col md:flex-row items-start md:items-center gap-6 group/card"
            >
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover/card:scale-110 group-hover/card:bg-white/10 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] text-[var(--color-tertiary-glow)]">
                {achievement.icon}
              </div>
              <div className="flex-1 w-full">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold text-white group-hover/card:text-[var(--color-tertiary-glow)] transition-colors flex items-center gap-3 heading-font">
                    {achievement.title}
                    {achievement.link && (
                      <a href={achievement.link} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-[var(--color-tertiary-glow)] transition-colors inline-block pt-1">
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </h4>
                  <span className="hidden md:inline-block text-sm font-medium text-gray-400 bg-white/5 px-3 py-1 rounded-full whitespace-nowrap ml-4">
                    {achievement.date}
                  </span>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                  {achievement.description}
                </p>
                <div className="mt-4 md:hidden text-sm font-medium text-[var(--color-tertiary-glow)] bg-[var(--color-tertiary-glow)]/10 px-3 py-1 rounded-full inline-block">
                  {achievement.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
