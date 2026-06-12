"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import {
  FiX,
  FiMenu,
  FiArrowRight,
  FiMail,
  FiSun,
  FiMoon,
} from "react-icons/fi";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Monitor scroll to add more contrast to header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Tech Stack", href: "#technologies" },
    { name: "Work", href: "#projects" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 w-full ${
        scrolled
          ? "bg-white/80 dark:bg-[#0A0A0C]/80 backdrop-blur-lg border-b border-neutral-200/50 dark:border-neutral-800/50 py-3 shadow-dribbble-sm"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex justify-between items-center">
          {/* Logo with modern gradient */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center"
          >
            <Link
              href="/"
              className="text-xl font-bold tracking-tight bg-gradient-to-r from-[#6E45E2] to-[#89D4CF] bg-clip-text text-transparent flex items-center gap-2"
            >
              <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#6E45E2] to-[#89D4CF] flex items-center justify-center text-white text-sm font-black shadow-dribbble-sm">
                W
              </span>
              <span>WebCraft</span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 bg-white/60 dark:bg-[#121216]/60 backdrop-blur-md px-2 py-1.5 rounded-full border border-neutral-200/40 dark:border-neutral-800/40 shadow-dribbble-sm">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-neutral-600 dark:text-neutral-300 hover:text-[#6E45E2] dark:hover:text-[#89D4CF] transition-all text-sm font-medium rounded-full hover:bg-neutral-50 dark:hover:bg-neutral-900"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Contact Button & Theme Toggle */}
          <div className="hidden md:flex items-center gap-4">
            <motion.button
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-white/60 dark:bg-[#121216]/60 hover:bg-white dark:hover:bg-neutral-900 text-neutral-700 dark:text-neutral-250 border border-neutral-200/40 dark:border-neutral-800/40 shadow-dribbble-sm transition-all focus:outline-none cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <FiMoon className="w-4 h-4" />
              ) : (
                <FiSun className="w-4 h-4" />
              )}
            </motion.button>

            <Link
              href="#contact"
              className="flex items-center px-5 py-2.5 bg-[#6E45E2] text-white hover:bg-[#5D3AC7] rounded-full text-sm font-semibold transition-all hover:shadow-dribbble-md group"
            >
              <FiMail className="mr-2 text-white/90" />
              Let&apos;s Talk
              <FiArrowRight className="ml-1.5 text-white/90 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors border border-neutral-200/50 dark:border-neutral-800/50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <FiX className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
            ) : (
              <FiMenu className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
            )}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 bg-white dark:bg-[#0A0A0C] border-b border-neutral-200 dark:border-neutral-800 shadow-dribbble-md px-6 py-6 flex flex-col gap-4 md:hidden"
            >
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="flex items-center text-lg font-medium text-neutral-700 dark:text-neutral-300 hover:text-[#6E45E2] py-2 border-b border-neutral-100 dark:border-neutral-900"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="pt-2 flex items-center gap-3"
              >
                <button
                  onClick={toggleTheme}
                  className="flex items-center justify-center p-3.5 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-750 dark:text-neutral-200 border border-neutral-200/50 dark:border-neutral-800/50 shadow-sm cursor-pointer"
                  aria-label="Toggle Theme"
                >
                  {theme === "light" ? (
                    <FiMoon className="w-5 h-5" />
                  ) : (
                    <FiSun className="w-5 h-5" />
                  )}
                </button>
                <Link
                  href="#contact"
                  className="flex-grow flex items-center justify-center px-5 py-3.5 bg-[#6E45E2] text-white rounded-full text-base font-semibold hover:bg-[#5D3AC7] transition-all shadow-dribbble-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FiMail className="mr-2" />
                  Contact Us
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
