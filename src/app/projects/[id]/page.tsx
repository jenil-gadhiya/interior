import Contact from "@/components/sections/Contact";
import Link from "next/link";

// Mock database for projects
const projectsData = [
  {
    id: "1",
    name: "The Courtyard House",
    location: "Alibaug, Maharashtra",
    category: "Residential Villa",
    size: "8,500 sq ft",
    year: "2025",
    client: "Private Family",
    materials: "Laterite Stone, Teak Wood, Exposed Concrete",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    story: "A modern interpretation of tropical living, built seamlessly around a central banyan tree. The design blurs the lines between indoor and outdoor spaces, allowing the monsoon rains to become a feature of the central courtyard rather than an obstacle.",
  },
  {
    id: "2",
    name: "Aura Residence",
    location: "South Mumbai, Maharashtra",
    category: "Luxury Apartment",
    size: "4,200 sq ft",
    year: "2024",
    client: "Confidential",
    materials: "Italian Marble, Brass, Fluted Glass",
    image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=2070&auto=format&fit=crop",
    story: "Minimalist interiors blending traditional Indian craftsmanship with contemporary luxury. The apartment features sweeping views of the Arabian Sea, with reflective surfaces utilized to pull the horizon line deep into the living spaces.",
  },
  {
    id: "3",
    name: "The Obsidian Lobby",
    location: "New Delhi, NCR",
    category: "Commercial Interior",
    size: "12,000 sq ft",
    year: "2023",
    client: "Apex Group",
    materials: "Dark Udaipur Stone, Burnished Brass",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
    story: "A monumental entry space defined by dark Udaipur stone, brass accents, and dramatic lighting. The lobby sets a commanding, powerful tone for the headquarters of one of India's leading financial firms.",
  },
  {
    id: "4",
    name: "Villa K",
    location: "Assagao, Goa",
    category: "Hospitality",
    size: "15,000 sq ft",
    year: "2024",
    client: "Boutique Stays",
    materials: "Rammed Earth, Bamboo, Polished Cement",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop",
    story: "An immersive retreat designed to dissolve the boundaries between indoors and tropical nature. The villa consists of independent pavilions connected by open-air corridors, offering ultimate privacy.",
  },
  {
    id: "5",
    name: "The Indigo Estate",
    location: "Kochi, Kerala",
    category: "Residential Villa",
    size: "10,200 sq ft",
    year: "2025",
    client: "Private Client",
    materials: "Terracotta, Kerala Wood, Whitewashed Brick",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
    story: "A heritage-inspired modern home featuring expansive verandas, terracotta roofing, and natural cross-ventilation cooling. Designed to honor the vernacular architecture of Kerala while embracing modern amenities.",
  },
  {
    id: "6",
    name: "Lumina Workspace",
    location: "Bengaluru, Karnataka",
    category: "Commercial Office",
    size: "25,000 sq ft",
    year: "2026",
    client: "Tech Innovations Ltd.",
    materials: "Glass, Steel, Living Walls",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    story: "A cutting-edge tech office designed with biophilic principles to enhance creativity and well-being. The workspace integrates nature directly into the desk clusters, with a central atrium providing natural daylight to all floors.",
  }
];

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const project = projectsData.find((p) => p.id === resolvedParams.id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-bg">
        <h1 className="font-serif text-3xl">Project not found</h1>
        <Link href="/projects" className="mt-4 underline text-sm tracking-widest uppercase text-stone-accent">Return to Projects</Link>
      </div>
    );
  }

  return (
    <main className="bg-stone-bg min-h-screen">
      <div className="pt-32 pb-16 px-6 max-w-[90rem] mx-auto">
        <Link href="/projects" className="text-xs uppercase tracking-widest text-stone-dark/50 hover:text-stone-accent transition-colors mb-12 inline-block">
          ← Back to Projects
        </Link>
        <div className="flex flex-col md:flex-row gap-16 md:gap-24 mb-20">
          <div className="md:w-1/2">
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">{project.name}</h1>
            <p className="text-stone-dark/70 text-lg font-light leading-relaxed mb-8">{project.story}</p>
          </div>
          <div className="md:w-1/2">
            <div className="grid grid-cols-2 gap-8 border-t border-stone-dark/10 pt-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-dark/40 mb-1">Location</p>
                <p className="font-light">{project.location}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-dark/40 mb-1">Year</p>
                <p className="font-light">{project.year}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-dark/40 mb-1">Size</p>
                <p className="font-light">{project.size}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-dark/40 mb-1">Category</p>
                <p className="font-light">{project.category}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs uppercase tracking-widest text-stone-dark/40 mb-1">Materials</p>
                <p className="font-light">{project.materials}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="w-full h-[60vh] md:h-[80vh] relative">
        <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
      </div>
      
      <Contact />
    </main>
  );
}
