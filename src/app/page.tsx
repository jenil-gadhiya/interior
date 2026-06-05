import Hero from "@/components/sections/Hero";
import StudioIntro from "@/components/sections/StudioIntro";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="bg-stone-bg min-h-screen">
      <Hero />
      <StudioIntro />
      <FeaturedProjects />
      <Contact />
    </main>
  );
}
