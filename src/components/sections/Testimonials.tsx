"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    text: "INTER doesn't just design buildings; they craft experiences. The attention to detail has transformed how we live.",
    author: "Aarav Singhania",
    role: "Owner, The Sahyadri Retreat",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop"
  },
  {
    text: "Their ability to balance raw materials with refined luxury is unparalleled. A true masterpiece.",
    author: "Meera Desai",
    role: "CEO, Apex Group",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop"
  },
  {
    text: "The interior spaces they created are a testament to their profound understanding of light and proportion.",
    author: "Karan Johar",
    role: "Private Client",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop"
  },
  {
    text: "Working with INTER was a revelation. They translated our vague ideas into a stunning architectural reality.",
    author: "Priya Patel",
    role: "Owner, Aura Residence",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-[#1C1C1C] text-stone-bg overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-6 mb-16">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-stone-accent text-xs uppercase tracking-[0.3em] block"
        >
          Client Stories
        </motion.span>
      </div>
      
      <div className="relative w-full overflow-hidden flex whitespace-nowrap group">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          className="flex gap-8 md:gap-16 px-4 w-max"
        >
          {/* Duplicate the array to create a seamless loop */}
          {[...testimonials, ...testimonials].map((t, idx) => (
            <div key={idx} className="w-[85vw] md:w-[600px] flex flex-col justify-between shrink-0 bg-stone-dark p-8 md:p-12 border border-stone-bg/10">
              <div className="text-stone-accent/20 font-serif text-6xl mb-4">"</div>
              <p className="font-serif text-xl md:text-2xl leading-relaxed whitespace-normal mb-12">
                {t.text}
              </p>
              <div className="flex items-center gap-6 mt-auto">
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0">
                  <img 
                    src={t.image} 
                    alt={t.author} 
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
                <div>
                  <h4 className="uppercase tracking-widest text-xs mb-1">{t.author}</h4>
                  <p className="text-stone-bg/50 text-xs font-light tracking-wide">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
