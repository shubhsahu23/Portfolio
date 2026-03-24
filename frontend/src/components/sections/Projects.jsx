import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import TiltCard from '../ui/TiltCard';
import { ExternalLink, Github } from 'lucide-react';

const projectsData = [

  {
    title: "Car Rental Web Application",
    date: "Jan '26 - Feb '26",
    description: "Designed an online car rental management system to offer a smooth experience for customers, owners, and admins. Developed using Django and MySQL with role-based authentication, car listings, and secure payment integration. Enhanced efficiency by enabling real-time bookings and reducing manual intervention.",
    image: "https://images.hindustantimes.com/auto/auto-images/bmw/xm/exterior_bmw-xm_front-left-side_600x400.jpg?imwidth=640",
    tags: ["Python", "Django", "HTML", "CSS", "JavaScript", "MySQL", "Git"],
    github: "https://github.com/shubhsahu23/Car-Rental-Web-Application",
    demo: "#"
  },
  {
    title: "Gesture-Based Volume Control System using Hand Tracking",
    date: "Jan '26 - Feb '26",
    description: "Developed a real-time gesture-based volume control system using a webcam. It uses OpenCV and MediaPipe to detect hand landmarks and recognize finger movements. The distance between fingers is mapped to dynamically adjust the system volume. This enables a touchless and intuitive way to control audio.",
    image: "https://assetstorev1-prd-cdn.unity3d.com/key-image/708fd44f-9fcc-4e8b-9ecb-7af8e742e5e2.jpg",
    tags: ["Python", "OpenCV", "MediaPipe", "Git", "PyAutoGUI", "Pycaw"],
    github: "https://github.com/shubhsahu23/Gesture-Volume-Control-with-Hand-Gestures",
    demo: "https://github.com/shubhsahu23/Gesture-Volume-Control-with-Hand-Gestures"
  },
  {
    title: "Inventory Management System",
    date: "Nov '25 - Dec '25",
    description: "Planned the system to simplify inventory tracking and decision-making with real-time visibility. Implemented a scalable MERN application featuring role-based access control, analytics dashboards, and barcode/QR inventory handling. Optimized operations by enabling faster audits and automating reports.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/shubhsahu23/StockWise-Inventory-Management",
    demo: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative w-full overflow-hidden bg-transparent">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full max-h-[800px] bg-gradient-to-r from-[var(--color-secondary-glow)]/5 to-[var(--color-tertiary-glow)]/5 rounded-full blur-[200px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeader title="Featured Projects" subtitle="A selection of my best work" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-16 perspective-[1000px]">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <TiltCard className="h-full">
                <div className="glass-panel h-full rounded-2xl overflow-hidden flex flex-col group border border-white/5 hover:border-[var(--color-primary-glow)]/40 transition-colors duration-500 relative">
                  <div className="absolute -inset-[1px] bg-gradient-to-r from-[var(--color-primary-glow)] to-[var(--color-tertiary-glow)] rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"></div>
                  {/* Image Container */}
                  <div className="relative h-56 w-full overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full h-full transform transition-transform duration-700 ease-out grayscale group-hover:grayscale-0 ${project.imageStyle || 'object-cover scale-105 group-hover:scale-110'}`}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-grow bg-gradient-to-b from-transparent to-[#030303] relative z-20">
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[var(--color-primary-glow)] group-hover:to-[var(--color-tertiary-glow)] transition-all duration-300 heading-font">
                      {project.title}
                    </h3>
                    <span className="block text-xs font-mono text-[var(--color-neon-blue)] mb-4">{project.date}</span>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-xs font-semibold tracking-wider text-gray-200 border border-[#333] bg-[#111] px-3 py-1.5 rounded-full backdrop-blur-sm hover:border-[var(--color-primary-glow)] hover:bg-[#1a1a1a] hover:text-white transition-all duration-300 shadow-sm cursor-default">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 mt-auto relative z-50">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-300 hover:text-white flex items-center gap-2 text-sm font-semibold transition-colors group/link py-2 pr-4 cursor-pointer"
                      >
                        <Github size={18} className="group-hover/link:-translate-y-1 transition-transform pointer-events-none" />
                        <span>GitHub</span>
                      </a>
                      {project.demo && project.demo !== "" && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[var(--color-neon-blue)] hover:text-white flex items-center gap-2 text-sm font-semibold transition-colors group/link py-2 pr-4 cursor-pointer"
                        >
                          <ExternalLink size={18} className="group-hover/link:-translate-y-1 transition-transform pointer-events-none" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
