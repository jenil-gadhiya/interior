"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    id: "01",
    title: "Architecture Design",
    description: "Comprehensive architectural services from conceptualization to final execution for high-end residential and commercial projects. We sculpt light, volume, and material to create monuments of living.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop" // Interior architecture, light & volume
  },
  {
    id: "02",
    title: "Interior Architecture",
    description: "Curating every internal detail, ensuring seamless integration between the structural shell and the human experience inside. From bespoke joinery to rare material selection.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" // Highly detailed interior
  },
  {
    id: "03",
    title: "Luxury Villas",
    description: "Bespoke residential estates tailored to the unique lifestyle and privacy requirements of our discerning clients. An oasis of tranquility crafted for generational legacy.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2070&auto=format&fit=crop" // Luxury interior living room
  },
  {
    id: "04",
    title: "Turnkey Projects",
    description: "An end-to-end service where we manage everything—from initial blueprints to final styling—delivering a move-in ready masterpiece with zero compromise on quality.",
    image: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=2070&auto=format&fit=crop" // Move-in ready styled kitchen/lounge
  }
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-40 bg-stone-bg text-stone-dark relative">
      <div className="max-w-[90rem] mx-auto px-6">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-stone-accent text-xs uppercase tracking-[0.3em] mb-12 block"
        >
          Expertise
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl mb-24 max-w-4xl"
        >
          Comprehensive services for visionary spaces.
        </motion.h2>

        <div className="border-t border-stone-dark/10 relative">
          {services.map((service, idx) => (
            <div 
              key={service.id}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group border-b border-stone-dark/10 relative py-12 md:py-16 flex flex-col md:flex-row md:items-center justify-between cursor-pointer transition-colors duration-500 hover:bg-stone-dark hover:text-stone-bg px-4 md:px-8 -mx-4 md:-mx-8"
            >
              {/* Image Reveal on Hover (Desktop) */}
              <AnimatePresence>
                {hoveredIndex === idx && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.95, rotate: 2 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-[320px] aspect-[4/5] z-10 hidden lg:block pointer-events-none shadow-2xl"
                  >
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-col lg:flex-row lg:items-center w-full relative z-20">
                <div className="flex items-center gap-6 lg:w-[45%]">
                  <span className="text-stone-accent font-serif text-3xl md:text-4xl w-12">{service.id}.</span>
                  <h3 className="font-serif text-3xl md:text-5xl lg:text-5xl tracking-tight transition-transform duration-500 group-hover:translate-x-4">{service.title}</h3>
                </div>
                
                {/* Empty space in the middle for the image to appear */}
                <div className="hidden lg:block lg:w-[20%]"></div>
                
                <div className="mt-8 lg:mt-0 flex flex-row items-center justify-between lg:w-[35%]">
                  <p className="text-stone-dark/60 group-hover:text-stone-bg/80 font-light leading-relaxed transition-colors duration-500 text-sm md:text-base max-w-[280px]">
                    {service.description}
                  </p>
                  <div className="w-12 h-12 shrink-0 rounded-full border border-stone-dark/20 group-hover:border-stone-bg/20 flex items-center justify-center transform group-hover:bg-stone-bg group-hover:text-stone-dark transition-all duration-500 group-hover:scale-110 ml-4">
                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
