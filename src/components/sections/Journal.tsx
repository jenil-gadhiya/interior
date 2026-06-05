"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const articles = [
  {
    id: 1,
    title: "The Return to Tropical Modernism",
    category: "Design Thinking",
    date: "March 15, 2026",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Sourcing Local Laterite in Goa",
    category: "Materials",
    date: "February 28, 2026",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Light as an Architectural Element",
    category: "Insights",
    date: "January 10, 2026",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function Journal() {
  return (
    <section className="py-24 md:py-32 bg-stone-bg text-stone-dark px-6">
      <div className="max-w-[90rem] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-stone-accent text-xs uppercase tracking-[0.3em] mb-6 block">Journal</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl">
              Thoughts & Insights.
            </h2>
          </motion.div>
          <motion.a 
            href="/journal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 group mt-8 md:mt-0 text-sm tracking-widest uppercase hover:text-stone-accent transition-colors"
          >
            Read All Articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {articles.map((article, idx) => (
            <motion.a 
              key={article.id}
              href={`/journal/${article.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group block"
            >
              <div className="aspect-[4/3] overflow-hidden mb-6 bg-stone-secondary/20">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-stone-dark/60 mb-3">
                <span>{article.category}</span>
                <span>{article.date}</span>
              </div>
              <h3 className="font-serif text-2xl group-hover:text-stone-accent transition-colors duration-300 line-clamp-2">
                {article.title}
              </h3>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
