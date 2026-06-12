"use client";

import { motion } from "framer-motion";
import { FiCode, FiSmartphone, FiDatabase, FiLayers, FiCloud, FiCheck } from "react-icons/fi";

export default function Services() {
  const servicesList = [
    {
      title: "Web App Development",
      description:
        "Building fast, search-optimized, and interactive web applications utilizing ReactJS and NextJS. From landing pages to enterprise SaaS products.",
      icon: <FiCode className="w-6 h-6 text-[#6E45E2]" />,
      bg: "bg-[#6E45E2]/5 border-[#6E45E2]/10",
      iconBg: "bg-[#6E45E2]/10",
      technologies: ["ReactJS", "Next.js", "TailwindCSS", "Javascript"],
    },
    {
      title: "Mobile App Development",
      description:
        "High-fidelity cross-platform mobile apps for iOS and Android built with React Native and Expo. Seamless performance and native experience.",
      icon: <FiSmartphone className="w-6 h-6 text-[#10B981]" />,
      bg: "bg-[#10B981]/5 border-[#10B981]/10",
      iconBg: "bg-[#10B981]/10",
      technologies: ["React Native", "Expo", "iOS & Android", "API Link"],
    },
    {
      title: "Backend & API Engineering",
      description:
        "Designing highly secure, scalable, and responsive server architectures. Powerful microservices and RESTful / GraphQL API designs.",
      icon: <FiDatabase className="w-6 h-6 text-[#3B82F6]" />,
      bg: "bg-[#3B82F6]/5 border-[#3B82F6]/10",
      iconBg: "bg-[#3B82F6]/10",
      technologies: ["Node.js", "Express", "MongoDB", "MySQL"],
    },
    {
      title: "UI/UX Product Design",
      description:
        "Creating beautiful, modern, and user-centric wireframes and layouts on Figma. Implementing minimalistic designs aligned with modern Dribbble aesthetics.",
      icon: <FiLayers className="w-6 h-6 text-[#EC4899]" />,
      bg: "bg-[#EC4899]/5 border-[#EC4899]/10",
      iconBg: "bg-[#EC4899]/10",
      technologies: ["Figma", "User Journey", "Wireframing", "Interactive Prototypes"],
    },
    {
      title: "DevOps & Cloud Integration",
      description:
        "Automating workflows and managing cloud servers on AWS. Containerization, CI/CD pipelines, and zero-downtime application deployments.",
      icon: <FiCloud className="w-6 h-6 text-[#F59E0B]" />,
      bg: "bg-[#F59E0B]/5 border-[#F59E0B]/10",
      iconBg: "bg-[#F59E0B]/10",
      technologies: ["AWS", "Docker", "CI/CD Pipelines", "Vercel / Netlify"],
    },
  ];

  return (
    <section id="services" className="relative py-24 bg-white dark:bg-[#0a0a0c] overflow-hidden bg-grid-subtle transition-colors duration-300">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-[-10%] w-[400px] h-[400px] rounded-full bg-[#89D4CF]/5 blur-3xl pointer-events-none" />

      <div className="relative container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#6E45E2]/5 dark:bg-[#6E45E2]/10 rounded-full border border-[#6E45E2]/10 dark:border-[#6E45E2]/20 mb-4"
          >
            <span className="text-xs font-bold text-[#6E45E2] uppercase tracking-wider">What We Provide</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-neutral-900 dark:text-white leading-tight tracking-tight mb-5"
          >
            Software solutions designed to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6E45E2] to-[#89D4CF]">
              scale your business.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed"
          >
            We combine clean engineering with premium aesthetics to build high-performance products that customers love.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative h-full bg-[#FAF9F6] dark:bg-[#121216] p-8 rounded-[2rem] border border-neutral-200/50 dark:border-neutral-800/50 hover-lift shadow-dribbble-sm"
            >
              {/* Highlight Background Hover */}
              <div className={`absolute inset-0 rounded-[2rem] bg-gradient-to-br ${service.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

              <div className="relative space-y-6">
                {/* Icon Box */}
                <div className={`w-12 h-12 rounded-2xl ${service.iconBg} flex items-center justify-center border border-white dark:border-neutral-800 shadow-sm`}>
                  {service.icon}
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white">{service.title}</h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{service.description}</p>
                </div>

                {/* Tech Pills */}
                <div className="pt-4 border-t border-neutral-200/50 dark:border-neutral-850/50 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-white dark:bg-neutral-900 text-[10px] font-bold text-neutral-500 dark:text-neutral-400 rounded-full border border-neutral-200/40 dark:border-neutral-800/40 shadow-sm flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-neutral-400 dark:bg-neutral-650" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Dynamic "Custom Project" CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="group relative h-full bg-gradient-to-br from-[#6E45E2] to-[#89D4CF] p-8 rounded-[2rem] text-white flex flex-col justify-between shadow-dribbble-md hover-lift"
          >
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-white/80">Tailored For You</span>
              <h3 className="text-2xl font-black leading-tight">Need a custom software solution?</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Tell us about your specific goals, technology stack requirements, or timeframe. We&apos;ll outline a bespoke development plan.
              </p>
            </div>
            
            <div className="pt-8 flex items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white text-neutral-900 font-bold rounded-full text-xs shadow-sm hover:bg-neutral-50 transition-colors"
              >
                Inquire Project <FiCheck className="text-base text-[#6E45E2]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
