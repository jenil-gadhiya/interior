import Contact from "@/components/sections/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | INTER. Architecture",
  description: "We are accepting new commissions across India. Get in touch to discuss your project.",
};

export default function ContactPage() {
  return (
    <main className="bg-stone-bg min-h-screen">
      <div className="pt-24 pb-12 px-6 max-w-[90rem] mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl mb-6">Contact Us</h1>
        <p className="text-stone-dark/70 max-w-2xl text-lg font-light">We are accepting new commissions across India. Get in touch to discuss your project.</p>
      </div>
      <Contact />
    </main>
  );
}
