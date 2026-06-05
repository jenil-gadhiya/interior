import FeaturedProjects from "@/components/sections/FeaturedProjects";
import CaseStudy from "@/components/sections/CaseStudy";
import Contact from "@/components/sections/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | INTER. Architecture",
  description: "Explore our curated selection of residential villas, luxury apartments, and commercial interiors.",
};

export default function ProjectsPage() {
  return (
    <main className="bg-stone-bg min-h-screen">
      <div className="pt-24 pb-12 px-6 max-w-[90rem] mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl mb-6">Our Work</h1>
        <p className="text-stone-dark/70 max-w-2xl text-lg font-light">A curated selection of our residential, commercial, and hospitality projects across India.</p>
      </div>
      <FeaturedProjects />
      <CaseStudy />
      <Contact />
    </main>
  );
}
