import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { GraduationCap } from 'lucide-react';

const educationData = [
  {
    id: 1,
    degree: "Bachelor of Technology",
    institution: "Lovely Professional University | Phagwara, Punjab",
    date: "Aug '23 – Present",
    logo: "",
    highlights: [
      "Computer Science and Engineering",
      "CGPA: 7.71"
    ]
  },
  {
    id: 2,
    degree: "Intermediate",
    institution: "Govt. Pt. Lajja Shankar Jha Model H.S. Excellence School, JBP, MP | Jabalpur, Madhya Pradesh",
    date: "Mar '22 – May '23",
    logo: "",
    highlights: [
      "PCM",
      "Percentage: 70.4%"
    ]
  },
  {
    id: 3,
    degree: "Matriculation",
    institution: "Govt. Pt. Lajja Shankar Jha Model H.S. Excellence School, JBP, MP | Jabalpur, Madhya Pradesh",
    date: "Mar '20 – May '21",
    logo: "",
    highlights: [
      "Percentage: 91.6%"
    ]
  }
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative w-full overflow-hidden bg-transparent">
      {/* Decorative background glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-l from-[var(--color-tertiary-glow)]/10 to-[var(--color-primary-glow)]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        <SectionHeader title="Education" subtitle="My academic background and qualifications" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-panel p-8 rounded-2xl relative overflow-hidden group hover:border-[var(--color-primary-glow)]/40 hover:-translate-y-1 transition-all duration-300 shadow-lg"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary-glow)]/10 rounded-full blur-[40px] group-hover:bg-[var(--color-tertiary-glow)]/20 transition-colors duration-700"></div>

              <div className="flex flex-col mb-6 relative z-10 w-full">
                <div className="flex flex-col md:flex-row items-start gap-4 mb-4">
                  <div className="w-16 h-16 shrink-0 rounded-xl bg-white flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform duration-300 overflow-hidden p-2">
                    {edu.logo ? (
                      <img src={edu.logo} alt="University Logo" className="w-full h-full object-contain" />
                    ) : (
                      <GraduationCap className="text-[var(--color-primary-glow)]" size={24} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[var(--color-primary-glow)] group-hover:to-[var(--color-tertiary-glow)] transition-all heading-font">{edu.degree}</h3>
                    <p className="text-[var(--color-secondary-glow)] font-medium text-sm mt-1">{edu.institution}</p>
                    <span className="inline-block mt-2 text-xs font-mono text-gray-400 border border-gray-600 px-2 py-1 rounded backdrop-blur-sm">
                      {edu.date}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {edu.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-300/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-tertiary-glow)] mr-3 shadow-[0_0_10px_var(--color-tertiary-glow)]"></div>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
