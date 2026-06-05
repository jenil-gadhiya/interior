"use client";

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useRef } from "react";

const steps = [
  { 
    id: "01", 
    name: "Discovery", 
    desc: "We begin by understanding the site, context, and your deepest aspirations. Through extensive dialogues and site analyses, we unearth the foundational principles that will guide the entire architectural narrative. This phase is about listening, observing, and finding the invisible potential of the space." 
  },
  { 
    id: "02", 
    name: "Concept", 
    desc: "Translating emotions and functional needs into an initial spatial narrative. We draft the first geometric gestures, defining light pathways, volumes, and how the architecture will interact with its surrounding environment. The concept is the soul of the project taking form." 
  },
  { 
    id: "03", 
    name: "Visualization", 
    desc: "Refining the design through physical scale models and high-fidelity 3D rendering. We believe in tactile exploration alongside digital precision, allowing you to walk through the space, understand the material interplay, and feel the proportions before a single brick is laid." 
  },
  { 
    id: "04", 
    name: "Execution", 
    desc: "Collaborating with our trusted network of master craftsmen, structural engineers, and artisans to realize the vision. We oversee every microscopic detail on-site, ensuring that the theoretical design is executed with uncompromising precision and structural integrity." 
  },
  { 
    id: "05", 
    name: "Completion", 
    desc: "The final handover. We manage the interior styling, bespoke furniture placement, and final lighting tuning. Our involvement doesn't end until every shadow falls perfectly and the space is a flawless, move-in ready sanctuary." 
  }
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // 5 steps, so each takes up 0.2 of the scroll progress
    let step = Math.floor(latest / 0.2);
    if (step >= steps.length) step = steps.length - 1;
    if (step < 0) step = 0;
    if (step !== activeStep) {
      setActiveStep(step);
    }
  });

  return (
    <section ref={containerRef} className="relative lg:h-[400vh] bg-stone-bg text-stone-dark">
      
      {/* Mobile Layout (Normal Flow) */}
      <div className="lg:hidden py-24 px-6 w-full max-w-[90rem] mx-auto">
        <span className="text-stone-accent text-xs uppercase tracking-[0.3em] mb-6 block">Methodology</span>
        <h2 className="font-serif text-4xl md:text-5xl mb-16 leading-tight">
          The architecture of our process.
        </h2>
        
        <div className="flex flex-col gap-16">
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col md:flex-row gap-6 md:gap-12">
              <span className="font-serif text-5xl md:text-6xl text-stone-accent shrink-0">
                {step.id}
              </span>
              <div>
                <h3 className="font-serif text-3xl md:text-4xl mb-4 text-stone-dark tracking-tight">
                  {step.name}.
                </h3>
                <p className="text-stone-dark/70 font-light text-lg leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Layout (Sticky Scroll) */}
      <div className="hidden lg:flex sticky top-0 h-screen w-full flex-col justify-center overflow-hidden">
        <div className="max-w-[90rem] mx-auto px-6 w-full">
          
          <div className="flex justify-between items-start mb-24">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-stone-accent text-xs uppercase tracking-[0.3em] mb-6 block"
              >
                Methodology
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-serif text-6xl max-w-2xl leading-tight"
              >
                The architecture of our process.
              </motion.h2>
            </div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-stone-dark/60 font-light max-w-sm text-base"
            >
              Scroll down to explore how we bring monumental ideas into reality. No distractions, just the blueprint of our thinking.
            </motion.p>
          </div>

          <div className="flex gap-32 min-h-[400px]">
            {/* Left Side: Interactive Numbers */}
            <div className="flex flex-col gap-0 border-l border-stone-dark/10">
              {steps.map((step, idx) => (
                <button
                  key={step.id}
                  onClick={() => {
                    // Option to click to scroll, but since it's scroll driven we just highlight
                    setActiveStep(idx);
                  }}
                  className={`relative px-8 py-6 text-left transition-all duration-500 shrink-0 ${
                    activeStep === idx 
                      ? "text-stone-accent" 
                      : "text-stone-dark/20"
                  }`}
                >
                  {/* Active Indicator Line */}
                  {activeStep === idx && (
                    <motion.div 
                      layoutId="activeProcess"
                      className="absolute left-0 top-0 w-[2px] h-full bg-stone-accent"
                    />
                  )}
                  <span className="font-serif text-7xl block transition-transform duration-500">
                    {step.id}
                  </span>
                </button>
              ))}
            </div>

            {/* Right Side: Dynamic Content Reveal */}
            <div className="flex-1 relative flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full max-w-3xl"
                >
                  <h3 className="font-serif text-8xl mb-8 tracking-tight text-stone-dark">
                    {steps[activeStep].name}.
                  </h3>
                  <p className="text-stone-dark/70 font-light text-2xl leading-relaxed">
                    {steps[activeStep].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
