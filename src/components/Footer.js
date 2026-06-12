"use client";

import Link from "next/link";
import {
  FiGithub,
  FiTwitter,
  FiLinkedin,
} from "react-icons/fi";

export default function Footer() {
  const footerLinks = [
    {
      title: "Services",
      items: [
        { name: "Web App Development", href: "#services" },
        { name: "Mobile Applications", href: "#services" },
        { name: "Backend API Engineering", href: "#services" },
        { name: "UI/UX Design Solutions", href: "#services" },
        { name: "DevOps & Cloud Server", href: "#services" },
      ],
    },
    {
      title: "Company",
      items: [
        { name: "About WebCraft", href: "#" },
        { name: "Technology Stack", href: "#technologies" },
        { name: "Selected Projects", href: "#projects" },
        { name: "Client Testimonials", href: "#testimonials" },
      ],
    },
    {
      title: "Resources & Legal",
      items: [
        { name: "Contact Inquiry", href: "#contact" },
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" },
      ],
    },
  ];

  const socialLinks = [
    { icon: <FiGithub className="w-4 h-4" />, name: "GitHub", href: "#" },
    { icon: <FiTwitter className="w-4 h-4" />, name: "Twitter", href: "#" },
    { icon: <FiLinkedin className="w-4 h-4" />, name: "LinkedIn", href: "#" },
  ];

  return (
    <footer className="bg-[#0F0F11] text-neutral-400 pt-20 pb-10 border-t border-neutral-800">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-neutral-800/80">
          
          {/* Logo & Description */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="text-lg font-black tracking-tight text-white flex items-center gap-2"
            >
              <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#6E45E2] to-[#89D4CF] flex items-center justify-center text-white text-xs font-black shadow-sm">
                W
              </span>
              <span>WebCraft</span>
            </Link>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
              We design and engineer high-performance web applications and native mobile products using React, NextJS, Expo, and Node.js.
            </p>
            <div className="flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 hover:border-neutral-700 hover:text-white flex items-center justify-center transition-all"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerLinks.map((group) => (
              <div key={group.title} className="space-y-4">
                <h3 className="text-xs uppercase font-extrabold tracking-wider text-white">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm text-neutral-500 hover:text-white transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-600">
          <p>© {new Date().getFullYear()} WebCraft Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Powered by Next.js & Tailwind</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
