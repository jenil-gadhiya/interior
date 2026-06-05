"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-stone-dark">
        <div className="absolute inset-0 bg-stone-dark/30 z-10" />
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=100&w=3840&auto=format&fit=crop"
          alt="Ultra luxury interior design"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center mt-20">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-stone-bg font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight mb-6 leading-tight"
        >
          Designing Spaces<br />That Feel Timeless.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-stone-secondary text-lg md:text-xl max-w-2xl font-light mb-12"
        >
          Luxury architecture and interior design for residential and commercial spaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <Link href="/contact" className="bg-stone-bg text-stone-dark px-10 py-4 uppercase tracking-widest text-xs hover:bg-white transition-colors duration-500 text-center">
            Schedule Consultation
          </Link>
          <Link href="/projects" className="bg-transparent border border-stone-secondary text-stone-bg px-10 py-4 uppercase tracking-widest text-xs hover:bg-stone-bg hover:text-stone-dark transition-colors duration-500 text-center">
            View Projects
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-12 z-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-stone-secondary text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        >
          <ArrowDown className="text-stone-bg w-4 h-4 stroke-[1.5]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
