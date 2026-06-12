"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FaReact, FaNodeJs, FaMobileAlt } from "react-icons/fa";
import {
  SiMongodb,
  SiMysql,
  SiDocker,
  SiNextdotjs,
  SiExpo,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiExpress,
  SiAmazon,
} from "react-icons/si";

export default function Technologies() {
  const [activeFilter, setActiveFilter] = useState("All");

  const techStack = [
    {
      name: "ReactJS",
      icon: <FaReact className="w-5 h-5 text-[#61DAFB]" />,
      color: "border-[#61DAFB]/20 bg-[#61DAFB]/5 dark:border-[#61DAFB]/30 dark:bg-[#61DAFB]/10",
      category: "Frontend",
      description: "Component-based UI library",
    },
    {
      name: "Next.js",
      icon: <SiNextdotjs className="w-5 h-5 text-black dark:text-white" />,
      color: "border-black/20 bg-black/5 dark:border-white/20 dark:bg-white/5",
      category: "Frontend",
      description: "Production-grade React framework",
    },
    {
      name: "React Native",
      icon: <FaMobileAlt className="w-5 h-5 text-[#3b82f6]" />,
      color: "border-[#3b82f6]/20 bg-[#3b82f6]/5 dark:border-[#3b82f6]/30 dark:bg-[#3b82f6]/10",
      category: "Mobile",
      description: "Native cross-platform applications",
    },
    {
      name: "Expo",
      icon: <SiExpo className="w-5 h-5 text-[#000020] dark:text-white" />,
      color: "border-[#000020]/20 bg-[#000020]/5 dark:border-white/20 dark:bg-white/5",
      category: "Mobile",
      description: "Universal React app platform",
    },
    {
      name: "Node.js",
      icon: <FaNodeJs className="w-5 h-5 text-[#339933]" />,
      color: "border-[#339933]/20 bg-[#339933]/5 dark:border-[#339933]/30 dark:bg-[#339933]/10",
      category: "Backend",
      description: "JavaScript server runtime",
    },
    {
      name: "Express.js",
      icon: <SiExpress className="w-5 h-5 text-neutral-700 dark:text-white" />,
      color: "border-neutral-700/20 bg-neutral-700/5 dark:border-neutral-300/20 dark:bg-white/5",
      category: "Backend",
      description: "Minimalist server framework",
    },
    {
      name: "MongoDB",
      icon: <SiMongodb className="w-5 h-5 text-[#47A248]" />,
      color: "border-[#47A248]/20 bg-[#47A248]/5 dark:border-[#47A248]/30 dark:bg-[#47A248]/10",
      category: "Database",
      description: "NoSQL document store",
    },
    {
      name: "MySQL",
      icon: <SiMysql className="w-5 h-5 text-[#4479A1]" />,
      color: "border-[#4479A1]/20 bg-[#4479A1]/5 dark:border-[#4479A1]/30 dark:bg-[#4479A1]/10",
      category: "Database",
      description: "Relational database server",
    },
    {
      name: "JavaScript",
      icon: <SiJavascript className="w-5 h-5 text-[#F7DF1E]" />,
      color: "border-[#F7DF1E]/20 bg-[#F7DF1E]/5 dark:border-[#F7DF1E]/30 dark:bg-[#F7DF1E]/10",
      category: "Language",
      description: "Dynamic web scripting",
    },
    {
      name: "TypeScript",
      icon: <SiTypescript className="w-5 h-5 text-[#3178C6]" />,
      color: "border-[#3178C6]/20 bg-[#3178C6]/5 dark:border-[#3178C6]/30 dark:bg-[#3178C6]/10",
      category: "Language",
      description: "Static type-safe Javascript",
    },
    {
      name: "TailwindCSS",
      icon: <SiTailwindcss className="w-5 h-5 text-[#06B6D4]" />,
      color: "border-[#06B6D4]/20 bg-[#06B6D4]/5 dark:border-[#06B6D4]/30 dark:bg-[#06B6D4]/10",
      category: "Styling",
      description: "Utility-first design styles",
    },
    {
      name: "Docker",
      icon: <SiDocker className="w-5 h-5 text-[#2496ED]" />,
      color: "border-[#2496ED]/20 bg-[#2496ED]/5 dark:border-[#2496ED]/30 dark:bg-[#2496ED]/10",
      category: "DevOps",
      description: "Containerized code execution",
    },
    {
      name: "AWS",
      icon: <SiAmazon className="w-5 h-5 text-[#FF9900]" />,
      color: "border-[#FF9900]/20 bg-[#FF9900]/5 dark:border-[#FF9900]/30 dark:bg-[#FF9900]/10",
      category: "Cloud",
      description: "Scalable cloud hosting systems",
    },
  ];

  const categories = ["All", ...Array.from(new Set(techStack.map((tech) => tech.category)))];

  const filteredTech =
    activeFilter === "All"
      ? techStack
      : techStack.filter((tech) => tech.category === activeFilter);

  return (
    <section id="technologies" className="py-24 bg-[#FAF9F6] dark:bg-[#0a0a0c] border-t border-neutral-200/40 dark:border-neutral-800/40 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#6E45E2]/5 dark:bg-[#6E45E2]/10 rounded-full border border-[#6E45E2]/10 dark:border-[#6E45E2]/20 mb-4"
          >
            <span className="text-xs font-bold text-[#6E45E2] uppercase tracking-wider">Engineered Excellence</span>
          </motion.div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-neutral-900 dark:text-white leading-tight tracking-tight mb-4">
            Our technology{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6E45E2] to-[#89D4CF]">
              ecosystem.
            </span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            We employ modern, production-hardened technologies to build reliable, responsive apps.
          </p>
        </div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all border ${
                activeFilter === category
                  ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white shadow-dribbble-sm"
                  : "bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50 hover:text-neutral-900 dark:bg-[#121216] dark:text-neutral-400 dark:border-neutral-800 dark:hover:bg-neutral-900 dark:hover:text-white"
              } cursor-pointer`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Capsule Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredTech.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className={`group flex items-center gap-4 p-4 bg-white dark:bg-[#121216] rounded-2xl border ${tech.color} shadow-dribbble-sm hover-lift`}
            >
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 flex items-center justify-center shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform">
                {tech.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white truncate">{tech.name}</h3>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate mt-0.5">{tech.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
