"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiUsers, FiClock, FiCpu } from "react-icons/fi";
import Link from "next/link";

export default function AboutPage() {
  const stats = [
    { icon: <FiUsers className="text-[#6E45E2]" />, number: "50+", label: "Products Shipped" },
    { icon: <FiClock className="text-[#10B981]" />, number: "5+", label: "Years in Industry" },
    { icon: <FiCpu className="text-[#3B82F6]" />, number: "10+", label: "Expert Engineers" },
  ];

  return (
    <main className="min-h-screen pt-24 pb-16 bg-[#FAF9F6] bg-grid-subtle">
      {/* Decorative blobs */}
      <div className="absolute top-[15%] left-[-5%] w-[350px] h-[350px] rounded-full bg-[#6E45E2]/5 blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-4xl space-y-16 relative z-10">
        
        {/* Intro */}
        <div className="space-y-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#6E45E2]/5 rounded-full border border-[#6E45E2]/10"
          >
            <span className="text-xs font-bold text-[#6E45E2] uppercase tracking-wider">Our Story</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold text-neutral-900 leading-tight"
          >
            Engineering the future of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6E45E2] to-[#89D4CF]">
              digital design.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto"
          >
            WebCraft is a close-knit software engineering and UI/UX design studio. We partner with startups and forward-thinking companies to build fast, search-optimized web applications and native mobile interfaces.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="bg-white border border-neutral-200/50 p-6 rounded-[2rem] text-center space-y-4 shadow-dribbble-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200/30 flex items-center justify-center mx-auto shadow-sm">
                {stat.icon}
              </div>
              <div>
                <h3 className="text-3xl font-black text-neutral-900">{stat.number}</h3>
                <p className="text-xs text-neutral-500 font-bold uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white border border-neutral-200/50 p-8 sm:p-10 rounded-[2.5rem] shadow-dribbble-md space-y-6"
        >
          <h2 className="text-2xl font-bold text-neutral-900">Our Core Mission</h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            We believe that software should not only work flawlessly under the hood but should also feel delightful and responsive to use. By combining Tailwind CSS styling efficiency, React/Next.js reactivity, and scalable backend platforms like Node.js and MongoDB, we bridge the gap between design vision and robust execution.
          </p>
          
          <div className="pt-4 flex flex-wrap gap-4 items-center">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#6E45E2] hover:bg-[#5D3AC7] text-white text-xs font-bold rounded-full shadow-sm transition-all"
            >
              Partner with Us <FiArrowUpRight />
            </Link>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
