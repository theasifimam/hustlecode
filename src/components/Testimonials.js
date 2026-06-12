"use client";

import { avatars } from "@/lib/data/images";
import { motion } from "framer-motion";
import { BsQuote } from "react-icons/bs";

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "WebCraft transformed our digital presence completely. Their team delivered beyond our expectations with cutting-edge solutions.",
      author: "Sarah Johnson",
      role: "CEO, TechNova Inc.",
      avatar: avatars[0],
      rating: 5,
      accent: "border-[#6E45E2]/15 bg-[#6E45E2]/5",
    },
    {
      quote:
        "The mobile app they developed increased our user engagement by 180%. Their attention to detail is remarkable.",
      author: "Michael Chen",
      role: "Product Director, PulseHealth",
      avatar: avatars[1],
      rating: 5,
      accent: "border-[#10B981]/15 bg-[#10B981]/5",
    },
    {
      quote:
        "Working with WebCraft was seamless. They understood our vision and executed it flawlessly with modern technologies.",
      author: "Emma Rodriguez",
      role: "CTO, Finova Systems",
      avatar: avatars[2],
      rating: 5,
      accent: "border-[#3B82F6]/15 bg-[#3B82F6]/5",
    },
  ];

  return (
    <section id="testimonials" className="relative py-24 bg-[#FAF9F6] dark:bg-[#0a0a0c] overflow-hidden border-t border-neutral-200/40 dark:border-neutral-800/40 transition-colors duration-300">
      {/* Decorative Blob */}
      <div className="absolute bottom-1/4 right-[-10%] w-[350px] h-[350px] rounded-full bg-[#EC4899]/5 blur-3xl pointer-events-none" />

      <div className="relative container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#6E45E2]/5 dark:bg-[#6E45E2]/10 rounded-full border border-[#6E45E2]/10 dark:border-[#6E45E2]/20 mb-4"
          >
            <span className="text-xs font-bold text-[#6E45E2] uppercase tracking-wider">Client Reviews</span>
          </motion.div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-neutral-900 dark:text-white leading-tight tracking-tight mb-4">
            Loved by{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6E45E2] to-[#89D4CF]">
              leading teams.
            </span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Read how we have helped clients solve complex engineering challenges and ship beautiful apps.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between bg-white dark:bg-[#121216] border border-neutral-200/50 dark:border-neutral-800/50 p-8 rounded-[2rem] hover-lift shadow-dribbble-sm"
            >
              {/* Asymmetrical offset visual element */}
              <div className={`absolute top-0 right-8 w-12 h-1.5 rounded-b-full bg-gradient-to-r ${index === 0 ? "from-[#6E45E2]" : index === 1 ? "from-[#10B981]" : "from-[#3B82F6]"} to-[#89D4CF] opacity-80`} />

              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <BsQuote className="text-4xl text-neutral-200 dark:text-neutral-800 group-hover:text-[#6E45E2]/20 transition-colors" />
                  
                  {/* Star Rating */}
                  <div className="flex gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4.5 h-4.5 text-amber-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Author Profile */}
              <div className="flex items-center gap-4 pt-6 mt-6 border-t border-neutral-200/40 dark:border-neutral-800/40">
                <div className="w-11 h-11 rounded-full border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-neutral-100 dark:bg-neutral-900 flex-shrink-0 shadow-sm">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-white truncate">{t.author}</h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
