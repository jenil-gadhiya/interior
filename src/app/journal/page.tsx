import Journal from "@/components/sections/Journal";
import Contact from "@/components/sections/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal | INTER. Architecture",
  description: "Insights on design, materials, and tropical modernism in India.",
};

export default function JournalPage() {
  return (
    <main className="bg-stone-bg min-h-screen">
      <div className="pt-24 pb-12 px-6 max-w-[90rem] mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl mb-6">Journal</h1>
        <p className="text-stone-dark/70 max-w-2xl text-lg font-light">Insights on design, materials, and tropical modernism in India.</p>
      </div>
      <Journal />
      <Contact />
    </main>
  );
}
