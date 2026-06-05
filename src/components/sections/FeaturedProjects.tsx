"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: 1,
    name: "The Courtyard House",
    location: "Alibaug, Maharashtra",
    category: "Residential Villa",
    size: "8,500 sq ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop", // Interior courtyard/living
    story: "A modern interpretation of tropical living, built seamlessly around a central banyan tree.",
  },
  {
    id: 2,
    name: "Aura Residence",
    location: "South Mumbai, Maharashtra",
    category: "Luxury Apartment",
    size: "4,200 sq ft",
    image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=2070&auto=format&fit=crop", // Luxury apartment interior
    story: "Minimalist interiors blending traditional Indian craftsmanship with contemporary luxury.",
  },
  {
    id: 3,
    name: "The Obsidian Lobby",
    location: "New Delhi, NCR",
    category: "Commercial Interior",
    size: "12,000 sq ft",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop", // Dark interior
    story: "A monumental entry space defined by dark Udaipur stone, brass accents, and dramatic lighting.",
  },
  {
    id: 4,
    name: "Villa K",
    location: "Assagao, Goa",
    category: "Hospitality",
    size: "15,000 sq ft",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop", // Warm living room
    story: "An immersive retreat designed to dissolve the boundaries between indoors and tropical nature.",
  },
  {
    id: 5,
    name: "The Indigo Estate",
    location: "Kochi, Kerala",
    category: "Residential Villa",
    size: "10,200 sq ft",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop", // Highly detailed interior
    story: "A heritage-inspired modern home featuring expansive verandas, terracotta roofing, and natural cooling.",
  },
  {
    id: 6,
    name: "Lumina Workspace",
    location: "Bengaluru, Karnataka",
    category: "Commercial Office",
    size: "25,000 sq ft",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop", // Office interior
    story: "A cutting-edge tech office designed with biophilic principles to enhance creativity and well-being.",
  }
];

export default function FeaturedProjects() {
  return (
    <section className="py-24 md:py-32 bg-stone-bg text-stone-dark">
      <div className="max-w-[90rem] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl"
          >
            Selected Works
          </motion.h2>
          <motion.a 
            href="/projects"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 group mt-8 md:mt-0 text-sm tracking-widest uppercase hover:text-stone-accent transition-colors"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {projects.map((project, idx) => (
            <Link 
              href={`/projects/${project.id}`}
              key={project.id}
              className={`block group cursor-pointer ${idx % 2 !== 0 ? 'md:mt-32' : ''}`}
            >
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
              >
                <div className="relative overflow-hidden mb-8 aspect-[4/5] bg-stone-secondary/20">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-stone-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                    <p className="text-white text-center font-light leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {project.story}
                    </p>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl mb-2 group-hover:text-stone-accent transition-colors duration-300">{project.name}</h3>
                    <p className="text-stone-dark/60 text-sm tracking-wide">{project.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-widest text-stone-dark/60 mb-1">{project.category}</p>
                    <p className="text-xs text-stone-dark/40">{project.size}</p>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
