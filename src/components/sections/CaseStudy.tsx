"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CaseStudy() {
  return (
    <section className="bg-stone-dark text-stone-bg py-32">
      <div className="max-w-[90rem] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="lg:w-5/12">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-stone-accent text-xs uppercase tracking-[0.3em] mb-6 block"
            >
              Case Study
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl mb-12"
            >
              The Sahyadri Retreat.
            </motion.h2>

            <div className="space-y-12">
              {[
                { title: "Challenge", text: "Creating a sanctuary that withstands the heavy monsoons of the Western Ghats while maintaining floor-to-ceiling transparency to the surrounding valleys." },
                { title: "Design Approach", text: "A cantilevered structure using raw concrete and blackened steel, designed to float above the lush tropical canopy and frame the mist-covered mountains." },
                { title: "Materials", text: "Laterite stone, locally sourced teak wood, board-formed concrete, brass accents, and high-performance thermal glass panels." }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                >
                  <h3 className="text-sm uppercase tracking-widest text-stone-secondary mb-4">{item.title}</h3>
                  <p className="font-light text-white/70 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>

            <Link 
              href="/projects/1"
              className="mt-16 inline-block bg-transparent border border-stone-secondary text-stone-bg px-10 py-4 uppercase tracking-widest text-xs hover:bg-stone-bg hover:text-stone-dark transition-colors duration-500"
            >
              View Full Case Study
            </Link>
          </div>

          <div className="lg:w-7/12 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="aspect-[4/3] lg:aspect-auto lg:h-full relative overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop" 
                alt="The Sahyadri Retreat Interior" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
