"use client";

import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { FaReact, FaFigma } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiFirebase, SiExpo } from "react-icons/si";

export default function ProjectShowcase() {
  const projects = [
    {
      title: "rajuleye.com",
      description: "Premium ophthalmology clinic web application featuring Doctor consultations, automated schedules, and patient portal integrations.",
      tech: ["Next.js", "TailwindCSS", "Node.js"],
      year: "2025",
      link: "https://rajuleye.com",
      image: "/images/ui1.png",
      accent: "bg-[#6E45E2]/5",
      icons: [
        <SiNextdotjs className="w-4 h-4 text-black dark:text-white" key="next" />,
        <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" key="tailwind" />,
      ],
    },
    {
      title: "Nexus Dashboard",
      description: "AI-powered analytics platform with real-time data visualization and reports.",
      tech: ["Next.js", "TailwindCSS", "Node.js"],
      year: "2025",
      link: "#",
      image: "/images/ui2.png",
      accent: "bg-[#6E45E2]/5",
      icons: [
        <SiNextdotjs className="w-4 h-4 text-black dark:text-white" key="next" />,
        <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" key="tailwind" />,
      ],
    },
    {
      title: "Pulse Mobile App",
      description: "Fitness and health tracking app featuring hardware integration and machine learning insights.",
      tech: ["React Native", "Expo", "Firebase"],
      year: "2025",
      link: "#",
      image: "/images/ui6.png",
      accent: "bg-[#10B981]/5",
      icons: [
        <FaReact className="w-4 h-4 text-[#61DAFB]" key="react" />,
        <SiExpo className="w-4 h-4 text-[#000020] dark:text-white" key="expo" />,
        <SiFirebase className="w-4 h-4 text-[#FFCA28]" key="firebase" />,
      ],
    },
    {
      title: "Aurora Component System",
      description: "Enterprise component library and token system optimized for web performance.",
      tech: ["TypeScript", "TailwindCSS", "Figma"],
      year: "2024",
      link: "#",
      image: "/images/ui4.png",
      accent: "bg-[#3B82F6]/5",
      icons: [
        <FaReact className="w-4 h-4 text-[#61DAFB]" key="react" />,
        <FaFigma className="w-4 h-4 text-[#F24E1E]" key="figma" />,
        <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" key="tailwind" />,
      ],
    },
  ];

  return (
    <section id="projects" className="relative py-24 bg-white dark:bg-[#0a0a0c] overflow-hidden bg-grid-subtle transition-colors duration-300">
      {/* Background Decorative Vector */}
      <div className="absolute top-[10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#6E45E2]/5 blur-3xl pointer-events-none" />

      <div className="relative container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#6E45E2]/5 dark:bg-[#6E45E2]/10 rounded-full border border-[#6E45E2]/10 dark:border-[#6E45E2]/20 mb-4"
            >
              <span className="text-xs font-bold text-[#6E45E2] uppercase tracking-wider">Our Works</span>
            </motion.div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold text-neutral-900 dark:text-white leading-tight tracking-tight">
              Crafting premium solutions,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6E45E2] to-[#89D4CF]">
                one project at a time.
              </span>
            </h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-200 dark:border-neutral-850 hover:border-neutral-900 dark:hover:border-white text-neutral-800 dark:text-neutral-250 hover:text-neutral-900 dark:hover:text-white font-bold rounded-full text-sm transition-all"
            >
              Start a custom project <FiArrowUpRight />
            </a>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.link}
              target={project.link.startsWith("http") ? "_blank" : undefined}
              rel={project.link.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col h-full bg-[#FAF9F6] dark:bg-[#121216] border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2.5rem] overflow-hidden hover-lift shadow-dribbble-sm cursor-pointer"
            >
              {/* Card visual */}
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200/40 dark:border-neutral-800/40">
                {/* Visual accent background overlay */}
                <div className={`absolute inset-0 ${project.accent} group-hover:scale-105 transition-transform duration-500`} />
                
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 relative z-10"
                />

                <div className="absolute top-4 left-4 z-20 flex gap-1.5">
                  {project.icons.map((icon, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200/40 dark:border-neutral-800/40 shadow-sm flex items-center justify-center"
                    >
                      {icon}
                    </div>
                  ))}
                </div>

                <div className="absolute top-4 right-4 z-20">
                  <span className="px-2.5 py-1 bg-white dark:bg-neutral-900 text-[10px] font-bold text-neutral-500 dark:text-neutral-400 rounded-full border border-neutral-200/40 dark:border-neutral-800/40 shadow-sm">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Card text */}
              <div className="flex-grow p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-[#6E45E2] dark:group-hover:text-[#89D4CF] transition-colors flex items-center justify-between">
                    {project.title}
                    <FiArrowUpRight className="text-neutral-400 group-hover:text-[#6E45E2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-200/40 dark:border-neutral-800/40">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-white dark:bg-neutral-900 text-[9px] font-bold text-[#6E45E2] dark:text-[#89D4CF] rounded-full border border-[#6E45E2]/10 dark:border-[#6E45E2]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
