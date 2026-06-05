"use client";

import { motion } from "framer-motion";

export default function Team() {
  return (
    <section className="py-24 md:py-32 bg-stone-bg text-stone-dark px-6 border-b border-stone-dark/10">
      <div className="max-w-[90rem] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end"
        >
          <div>
            <span className="text-stone-accent text-xs uppercase tracking-[0.3em] mb-6 block">Leadership</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl max-w-2xl">
              Guided by visionaries.
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[3/4] overflow-hidden bg-stone-secondary/20 mb-6">
              <img 
                src="https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=1974&auto=format&fit=crop" 
                alt="Principal Architect" 
                className="w-full h-full object-cover md:grayscale group-hover:grayscale-0 transition-all duration-700 md:group-hover:scale-105"
              />
            </div>
            <h3 className="font-serif text-2xl mb-1">Rohan Kapoor</h3>
            <p className="text-stone-dark/60 text-xs uppercase tracking-widest">Founder & Principal Architect</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[3/4] overflow-hidden bg-stone-secondary/20 mb-6">
              <img 
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop" 
                alt="Head of Interiors" 
                className="w-full h-full object-cover md:grayscale group-hover:grayscale-0 transition-all duration-700 md:group-hover:scale-105"
              />
            </div>
            <h3 className="font-serif text-2xl mb-1">Meera Iyer</h3>
            <p className="text-stone-dark/60 text-xs uppercase tracking-widest">Head of Interior Architecture</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[3/4] overflow-hidden bg-stone-secondary/20 mb-6">
              <img 
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop" 
                alt="Technical Director" 
                className="w-full h-full object-cover md:grayscale group-hover:grayscale-0 transition-all duration-700 md:group-hover:scale-105"
              />
            </div>
            <h3 className="font-serif text-2xl mb-1">Kabir Singh</h3>
            <p className="text-stone-dark/60 text-xs uppercase tracking-widest">Technical Director</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
