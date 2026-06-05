import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | INTER. Architecture",
  description: "Comprehensive design and architectural services tailored for the luxury segment.",
};

export default function ServicesPage() {
  return (
    <main className="bg-stone-bg min-h-screen">
      <div className="pt-24 pb-12 px-6 max-w-[90rem] mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl mb-6">Services</h1>
        <p className="text-stone-dark/70 max-w-2xl text-lg font-light">Comprehensive design and architectural services tailored for the luxury segment.</p>
      </div>
      <Services />
      <Testimonials />
      <Contact />
    </main>
  );
}
