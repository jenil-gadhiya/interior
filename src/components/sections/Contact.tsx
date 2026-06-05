"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Collect form data
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const project = formData.get('project');
    const message = formData.get('message');

    // Format WhatsApp message
    const waText = `*New Inquiry via Website*
-------------------------
*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone}
*Project Type:* ${project}

*Message:*
${message}`;

    // WhatsApp API URL (Using the user's provided number: +91 98251 46267)
    const waUrl = `https://wa.me/919825146267?text=${encodeURIComponent(waText)}`;

    // Open WhatsApp
    window.open(waUrl, '_blank');

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  return (
    <footer className="bg-stone-dark text-stone-bg">
      <div className="max-w-[90rem] mx-auto px-6 py-24 md:py-32">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 border-b border-stone-bg/10 pb-24 mb-16">
          <div className="lg:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-5xl md:text-7xl mb-12"
            >
              Let's create<br />something timeless.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/60 font-light max-w-md mb-12"
            >
              We are currently accepting new commissions for 2026. Schedule a private consultation to discuss your vision.
            </motion.p>

            <div className="flex gap-12">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-stone-secondary mb-4">Mumbai</h4>
                <p className="text-white/60 font-light text-sm">Level 4, The Estate<br />Worli, Mumbai 400018<br />+91 98251 46267</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-stone-secondary mb-4">New Delhi</h4>
                <p className="text-white/60 font-light text-sm">Plot 45, Design District<br />Okhla, New Delhi 110020<br />+91 98251 46267</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col justify-center items-center text-center p-12 border border-stone-bg/10"
              >
                <div className="text-stone-accent font-serif text-5xl mb-6">Thank You</div>
                <p className="font-light text-white/70">Your inquiry has been sent to our WhatsApp. Our team will contact you shortly.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-xs uppercase tracking-widest text-stone-secondary hover:text-white transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <input 
                    type="text" 
                    name="name"
                    required
                    placeholder="Name" 
                    className="bg-transparent border-b border-stone-bg/20 py-4 text-sm font-light focus:outline-none focus:border-stone-accent transition-colors text-white placeholder:text-white/30"
                  />
                  <input 
                    type="email" 
                    name="email"
                    required
                    placeholder="Email" 
                    className="bg-transparent border-b border-stone-bg/20 py-4 text-sm font-light focus:outline-none focus:border-stone-accent transition-colors text-white placeholder:text-white/30"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <input 
                    type="text" 
                    name="phone"
                    required
                    placeholder="Phone" 
                    className="bg-transparent border-b border-stone-bg/20 py-4 text-sm font-light focus:outline-none focus:border-stone-accent transition-colors text-white placeholder:text-white/30"
                  />
                  <select name="project" required className="bg-transparent border-b border-stone-bg/20 py-4 text-sm font-light focus:outline-none focus:border-stone-accent transition-colors text-white/30 appearance-none">
                    <option value="" disabled selected>Project Type</option>
                    <option value="Residential Villa">Residential Villa</option>
                    <option value="Commercial Interior">Commercial Interior</option>
                    <option value="Hospitality">Hospitality</option>
                  </select>
                </div>
                <textarea 
                  name="message"
                  placeholder="Tell us about your project" 
                  required
                  rows={4}
                  className="bg-transparent border-b border-stone-bg/20 py-4 text-sm font-light focus:outline-none focus:border-stone-accent transition-colors text-white placeholder:text-white/30 resize-none"
                ></textarea>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-8 bg-stone-bg text-stone-dark px-10 py-5 uppercase tracking-widest text-xs hover:bg-stone-accent hover:text-white transition-colors duration-500 w-max disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-light tracking-wide">
          <p>© 2026 INTER Studio. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-accent transition-colors">Instagram</a>
            <a href="#" className="hover:text-stone-accent transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-stone-accent transition-colors">Pinterest</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
