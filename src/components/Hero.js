"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiCode, FiSmartphone } from "react-icons/fi";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiExpo } from "react-icons/si";

export default function Hero() {
  const floatingBadges = [
    {
      icon: <FaReact className="text-[#61DAFB] text-xl" />,
      text: "React",
      top: "10%",
      left: "15%",
      delay: 0.2,
    },
    {
      icon: <SiNextdotjs className="text-black dark:text-white text-xl" />,
      text: "Next.js",
      top: "22%",
      left: "70%",
      delay: 0.6,
    },
    {
      icon: <SiExpo className="text-[#000020] dark:text-white text-lg" />,
      text: "Expo / Native",
      top: "60%",
      left: "10%",
      delay: 0.4,
    },
    {
      icon: <FaNodeJs className="text-[#339933] text-xl" />,
      text: "Node.js",
      top: "75%",
      left: "65%",
      delay: 0.8,
    },
    {
      icon: <SiTailwindcss className="text-[#06B6D4] text-lg" />,
      text: "TailwindCSS",
      top: "45%",
      left: "80%",
      delay: 1.0,
    },
  ];

  return (
    <section className="relative py-20 lg:py-28 bg-[#FAF9F6] dark:bg-[#0a0a0c] overflow-hidden bg-grid-subtle transition-colors duration-300">
      {/* Background Decorative Gradient Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#6E45E2]/10 to-[#89D4CF]/10 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 30, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[#7209b7]/5 to-[#89D4CF]/10 blur-3xl"
        />
      </div>

      <div className="relative container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column - Hero Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#121216] rounded-full border border-neutral-200/50 dark:border-neutral-800/50 shadow-dribbble-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#6E45E2] animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                Custom Web & Mobile Development Studio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6.5xl font-extrabold text-neutral-900 dark:text-white leading-[1.1] tracking-tight"
            >
              We engineer high-performance{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6E45E2] to-[#89D4CF]">
                digital products
              </span>{" "}
              for modern brands.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed"
            >
              Specializing in Next.js web applications, high-fidelity React Native / Expo mobile apps, and robust Node.js backends. We turn complex codebases into delightful customer experiences.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="#contact"
                className="flex items-center justify-center px-8 py-4 bg-[#6E45E2] text-white hover:bg-[#5D3AC7] rounded-full text-base font-bold transition-all shadow-dribbble-md hover:-translate-y-0.5 group"
              >
                Let&apos;s Build Something
                <FiArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#projects"
                className="flex items-center justify-center px-8 py-4 bg-white dark:bg-[#121216] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 rounded-full text-base font-bold border border-neutral-200 dark:border-neutral-800 shadow-dribbble-sm transition-all hover:-translate-y-0.5"
              >
                Explore Works
              </Link>
            </motion.div>

            {/* Social Trust / Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 flex items-center gap-4 flex-wrap text-sm text-neutral-500 dark:text-neutral-400"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="w-8 h-8 rounded-full bg-neutral-200 border-2 border-white dark:border-neutral-800 overflow-hidden"
                  >
                    <img
                      src={`https://randomuser.me/api/portraits/${
                        item % 2 === 0 ? "women" : "men"
                      }/${item + 10}.jpg`}
                      alt="Avatar representation"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="font-medium">
                Trusted by 50+ clients globally ✦ <span className="text-neutral-900 dark:text-white font-bold">4.9/5 Rating</span>
              </p>
            </motion.div>
          </div>

          {/* Right Column - Visual Showcase */}
          <div className="lg:col-span-5 relative w-full h-[400px] lg:h-[480px]">
            {/* Main Center Canvas */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute inset-0 m-auto w-[280px] h-[340px] sm:w-[320px] sm:h-[400px] rounded-[2.5rem] bg-white dark:bg-[#121216] border border-neutral-200/60 dark:border-neutral-800/60 shadow-dribbble-lg overflow-hidden p-2.5 flex flex-col justify-between"
            >
              {/* App UI Visual */}
              <div className="h-[65%] rounded-[2rem] bg-gradient-to-br from-[#6E45E2]/5 to-[#89D4CF]/10 dark:from-[#6E45E2]/15 dark:to-[#89D4CF]/20 border border-neutral-100 dark:border-neutral-800 flex flex-col justify-between p-5 relative overflow-hidden">
                <div className="flex justify-between items-center z-10">
                  <span className="text-[10px] font-black tracking-widest text-[#6E45E2] uppercase">WebCraft Studio</span>
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                </div>

                <div className="z-10 space-y-2">
                  <h4 className="text-xl font-bold leading-tight text-neutral-800 dark:text-white">Scaling Ideas Into Code.</h4>
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 bg-white dark:bg-neutral-900 rounded-full text-[9px] font-bold text-neutral-500 dark:text-neutral-400 border border-neutral-200/50 dark:border-neutral-800/50 shadow-sm flex items-center gap-1">
                      <FiCode /> NextJS
                    </span>
                    <span className="px-2 py-0.5 bg-white dark:bg-neutral-900 rounded-full text-[9px] font-bold text-neutral-500 dark:text-neutral-400 border border-neutral-200/50 dark:border-neutral-800/50 shadow-sm flex items-center gap-1">
                      <FiSmartphone /> Native
                    </span>
                  </div>
                </div>

                {/* Decorative mesh */}
                <div className="absolute right-[-20%] bottom-[-20%] w-[150px] h-[150px] rounded-full bg-[#6E45E2]/10 blur-xl pointer-events-none" />
              </div>

              {/* Bottom widget section */}
              <div className="h-[30%] bg-neutral-50 dark:bg-neutral-900/60 rounded-[2rem] border border-neutral-100 dark:border-neutral-800/60 p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#6E45E2] to-[#89D4CF] flex items-center justify-center text-white shadow-dribbble-sm">
                  <FiCode className="text-base" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-neutral-800 dark:text-white">Clean Architecture</h5>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">Modular, scalable components</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Badges Collage */}
            {floatingBadges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{
                  opacity: 1,
                  y: [0, -8, 0],
                }}
                transition={{
                  y: {
                    duration: 5,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                    delay: badge.delay,
                  },
                  opacity: { duration: 0.6, delay: 0.2 + index * 0.1 },
                }}
                className="absolute hidden sm:flex items-center gap-2 px-3 py-2 bg-white dark:bg-[#121216] rounded-full border border-neutral-200/40 dark:border-neutral-800/40 shadow-dribbble-md"
                style={{ top: badge.top, left: badge.left }}
              >
                <div className="p-1 bg-neutral-50 dark:bg-neutral-900 rounded-full border border-neutral-200/30 dark:border-neutral-800/30">
                  {badge.icon}
                </div>
                <span className="text-[11px] font-bold text-neutral-700 dark:text-neutral-300">{badge.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

