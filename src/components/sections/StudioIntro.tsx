"use client";

import { motion, useScroll, useTransform, animate, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedNumber({ value, suffix = "" }: { value: number, suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (isInView && ref.current) {
      const controls = animate(0, value, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate: (val) => {
          if (ref.current) {
            ref.current.textContent = Math.floor(val).toString() + suffix;
          }
        }
      });
      return controls.stop;
    }
  }, [value, isInView, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function StudioIntro() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} className="py-32 md:py-48 bg-stone-bg text-stone-dark px-6 relative overflow-hidden">
      <div className="max-w-[90rem] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32 relative z-10">
        
        {/* Left Content */}
        <div className="lg:w-1/2 flex flex-col justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-stone-accent text-xs uppercase tracking-[0.3em] mb-8 block">Our Studio</span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-12">
              A studio dedicated to the art of spatial poetry.
            </h2>
            <p className="text-stone-dark/70 text-lg md:text-xl font-light leading-relaxed max-w-lg mb-16">
              We believe that spaces should transcend their function. Our approach focuses on exceptional craftsmanship, timeless design principles, and creating environments that resonate on a human level.
            </p>
          </motion.div>
        </div>
        
        {/* Right Content */}
        <div className="lg:w-1/2 flex flex-col justify-between">
          
          {/* Parallax Image in the previously empty space */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-[400px] md:h-[500px] overflow-hidden mb-16 lg:mb-24 relative bg-stone-secondary/20"
          >
            <motion.img 
              style={{ y, scale: 1.15 }}
              src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=2070&auto=format&fit=crop" 
              alt="Studio details" 
              className="w-full h-full object-cover origin-center"
            />
          </motion.div>

          {/* Animated Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 border-t border-stone-dark/10 pt-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col"
            >
              <span className="font-serif text-5xl md:text-6xl mb-2 text-stone-dark">
                <AnimatedNumber value={50} suffix="+" />
              </span>
              <span className="text-xs uppercase tracking-widest text-stone-dark/60">Projects Completed</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col"
            >
              <span className="font-serif text-5xl md:text-6xl mb-2 text-stone-dark">
                <AnimatedNumber value={15} />
              </span>
              <span className="text-xs uppercase tracking-widest text-stone-dark/60">Years Experience</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col"
            >
              <span className="font-serif text-5xl md:text-6xl mb-2 text-stone-dark">
                <AnimatedNumber value={3} />
              </span>
              <span className="text-xs uppercase tracking-widest text-stone-dark/60">Global Offices</span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
