"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

const awards = [
  { year: "2025", title: "AD100", organization: "Architectural Digest India" },
  { year: "2024", title: "National Architecture Award", organization: "Indian Institute of Architects" },
  { year: "2024", title: "Best Hospitality Design", organization: "Elle Decor India" },
  { year: "2023", title: "Emerging Practice of the Year", organization: "Trends Excellence Awards" },
];

export default function Awards() {
  return (
    <section className="py-24 bg-stone-bg text-stone-dark border-b border-stone-dark/10">
      <div className="max-w-[90rem] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          <div className="lg:w-1/3">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-stone-accent text-xs uppercase tracking-[0.3em] mb-6 block"
            >
              Recognition
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight"
            >
              Honored by industry peers.
            </motion.h2>
          </div>
          
          <div className="lg:w-2/3">
            <div className="flex flex-col border-t border-stone-dark/10">
              {awards.map((award, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="group relative flex flex-col md:flex-row md:items-center justify-between py-8 md:py-12 border-b border-stone-dark/10 cursor-pointer overflow-hidden px-4 md:px-8 -mx-4 md:-mx-8"
                >
                  {/* Background Hover Effect */}
                  <div className="absolute inset-0 bg-stone-dark translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />

                  {/* Left Side: Icon & Year */}
                  <div className="flex items-center gap-6 z-10 mb-4 md:mb-0">
                    <div className="text-stone-accent opacity-0 -translate-x-8 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 absolute md:relative">
                       <Award className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1} />
                    </div>
                    <span className="text-stone-dark/40 group-hover:text-stone-bg/50 font-serif text-4xl md:text-5xl transition-colors duration-500 group-hover:translate-x-12 md:group-hover:translate-x-0">
                      {award.year}
                    </span>
                  </div>

                  {/* Right Side: Title & Org */}
                  <div className="z-10 md:text-right">
                    <h4 className="font-serif text-2xl md:text-3xl mb-2 group-hover:text-stone-bg transition-colors duration-500">{award.title}</h4>
                    <p className="text-stone-dark/60 group-hover:text-stone-accent text-xs uppercase tracking-widest transition-colors duration-500">{award.organization}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
