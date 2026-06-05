import Contact from "@/components/sections/Contact";
import Link from "next/link";

export default async function JournalDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  return (
    <main className="bg-stone-bg min-h-screen">
      <div className="pt-32 pb-16 px-6 max-w-[90rem] mx-auto min-h-[50vh]">
        <Link href="/journal" className="text-xs uppercase tracking-widest text-stone-dark/50 hover:text-stone-accent transition-colors mb-12 inline-block">
          ← Back to Journal
        </Link>
        <div className="max-w-3xl">
          <p className="text-stone-accent text-xs uppercase tracking-widest mb-4">Design Thinking</p>
          <h1 className="font-serif text-4xl md:text-6xl mb-8">Article details for #{resolvedParams.id}</h1>
          <p className="text-stone-dark/70 font-light leading-relaxed mb-6">
            This is a placeholder for the full article content. In a production environment with a Headless CMS, 
            this page would dynamically render the rich text content of the journal entry.
          </p>
        </div>
      </div>
      <Contact />
    </main>
  );
}
