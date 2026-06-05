import StudioIntro from "@/components/sections/StudioIntro";
import Process from "@/components/sections/Process";
import Team from "@/components/sections/Team";
import Awards from "@/components/sections/Awards";
import Contact from "@/components/sections/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio | INTER. Architecture",
  description: "Learn about our philosophy, our design process, and the visionaries behind our premium architecture studio.",
};

export default function StudioPage() {
  return (
    <main className="bg-stone-bg min-h-screen">
      <StudioIntro />
      <Process />
      <Team />
      <Awards />
      <Contact />
    </main>
  );
}
