"use client";

import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

export default function Contact() {
  const contactDetails = [
    {
      icon: <FiMail className="w-5 h-5 text-[#6E45E2]" />,
      title: "Email",
      value: "hello@webcraft.co",
      link: "mailto:hello@webcraft.co",
    },
    {
      icon: <FiPhone className="w-5 h-5 text-[#10B981]" />,
      title: "Phone",
      value: "+1 (234) 567-890",
      link: "tel:+1234567890",
    },
    {
      icon: <FiMapPin className="w-5 h-5 text-[#3B82F6]" />,
      title: "Studio Location",
      value: "San Francisco, CA",
      link: "https://maps.google.com",
    },
  ];

  const socialLinks = [
    { icon: <FaLinkedin className="w-5 h-5" />, url: "#", name: "LinkedIn" },
    { icon: <FaGithub className="w-5 h-5" />, url: "#", name: "GitHub" },
    { icon: <FaTwitter className="w-5 h-5" />, url: "#", name: "Twitter" },
  ];

  return (
    <section id="contact" className="relative py-24 bg-white dark:bg-[#0a0a0c] overflow-hidden bg-grid-subtle transition-colors duration-300">
      <div className="relative container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column - Copy & Direct Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#6E45E2]/5 dark:bg-[#6E45E2]/10 rounded-full border border-[#6E45E2]/10 dark:border-[#6E45E2]/20"
              >
                <span className="text-xs font-bold text-[#6E45E2] uppercase tracking-wider">Get In Touch</span>
              </motion.div>
              
              <h2 className="text-3xl sm:text-5xl font-extrabold text-neutral-900 dark:text-white leading-tight tracking-tight">
                Let&apos;s make something{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6E45E2] to-[#89D4CF]">
                  amazing.
                </span>
              </h2>
              <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-md">
                Have an idea for a web app, mobile product, or custom integration? Drop us a message, and we&apos;ll schedule a discovery call.
              </p>
            </div>

            {/* Details Grid */}
            <div className="space-y-4 pt-4">
              {contactDetails.map((detail) => (
                <div key={detail.title} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] dark:bg-[#121216] border border-neutral-200/50 dark:border-neutral-800/50 flex items-center justify-center shadow-sm">
                    {detail.icon}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-neutral-400 dark:text-neutral-500 tracking-wider block">
                      {detail.title}
                    </span>
                    <a
                      href={detail.link}
                      className="text-sm font-bold text-neutral-800 dark:text-neutral-200 hover:text-[#6E45E2] dark:hover:text-[#89D4CF] transition-colors"
                    >
                      {detail.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Socials block */}
            <div className="space-y-3 pt-6">
              <h4 className="text-xs uppercase font-bold text-neutral-400 dark:text-neutral-500 tracking-wider">Follow Us</h4>
              <div className="flex gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="w-9 h-9 rounded-full bg-[#FAF9F6] dark:bg-[#121216] hover:bg-neutral-900 dark:hover:bg-white hover:text-white dark:hover:text-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 flex items-center justify-center transition-all shadow-sm"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Premium Minimalist Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-[#FAF9F6] dark:bg-[#121216] border border-neutral-200/50 dark:border-neutral-800/50 p-8 sm:p-10 rounded-[2.5rem] shadow-dribbble-md"
          >
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-500 dark:text-neutral-450 uppercase tracking-wider block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    className="w-full bg-white dark:bg-neutral-900 px-5 py-3.5 rounded-2xl border border-neutral-200/60 dark:border-neutral-800 focus:border-[#6E45E2] focus:ring-1 focus:ring-[#6E45E2]/30 outline-none text-sm text-neutral-800 dark:text-white transition-all shadow-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-500 dark:text-neutral-450 uppercase tracking-wider block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jane@example.com"
                    className="w-full bg-white dark:bg-neutral-900 px-5 py-3.5 rounded-2xl border border-neutral-200/60 dark:border-neutral-800 focus:border-[#6E45E2] focus:ring-1 focus:ring-[#6E45E2]/30 outline-none text-sm text-neutral-800 dark:text-white transition-all shadow-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-500 dark:text-neutral-450 uppercase tracking-wider block">
                  Project Type
                </label>
                <select className="w-full bg-white dark:bg-neutral-900 px-5 py-3.5 rounded-2xl border border-neutral-200/60 dark:border-neutral-800 focus:border-[#6E45E2] focus:ring-1 focus:ring-[#6E45E2]/30 outline-none text-sm text-neutral-700 dark:text-neutral-300 transition-all shadow-sm">
                  <option>Web Application Development</option>
                  <option>Mobile Application (React Native/Expo)</option>
                  <option>Backend API & Systems Integration</option>
                  <option>UI/UX Design & Branding</option>
                  <option>Other / Advisory Consult</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-500 dark:text-neutral-450 uppercase tracking-wider block">
                  How can we help?
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Outline your project scope, timeline, and goals..."
                  className="w-full bg-white dark:bg-neutral-900 px-5 py-3.5 rounded-2xl border border-neutral-200/60 dark:border-neutral-800 focus:border-[#6E45E2] focus:ring-1 focus:ring-[#6E45E2]/30 outline-none text-sm text-neutral-800 dark:text-white transition-all shadow-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-[#6E45E2] hover:bg-[#5D3AC7] text-white rounded-full text-sm font-bold shadow-dribbble-sm transition-all hover:-translate-y-0.5 group cursor-pointer"
              >
                <FiSend />
                Send Inquiry
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
