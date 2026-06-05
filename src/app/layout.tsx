import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/ui/Navbar";
import ScrollToTop from "@/components/ui/ScrollToTop";
import CustomCursor from "@/components/ui/CustomCursor";
import Preloader from "@/components/ui/Preloader";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "INTER. | Premium Architecture & Interior Design Studio",
  description: "Award-winning luxury architecture and interior design studio based in Mumbai & New Delhi. We create timeless, poetic spaces for residential and commercial clients.",
  openGraph: {
    title: "INTER. | Premium Architecture & Interior Design Studio",
    description: "Award-winning luxury architecture and interior design studio based in Mumbai & New Delhi.",
    url: "https://inter-studio.com",
    siteName: "INTER.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "INTER. Architecture Studio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "INTER. | Premium Architecture",
    description: "Award-winning luxury architecture and interior design studio.",
    images: ["https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased bg-stone-bg text-stone-text`}
    >
      <body className="min-h-full flex flex-col">
        <Preloader />
        <CustomCursor />
        <ScrollToTop />
        <Navbar />
        <div className="flex-grow">
          {children}
        </div>
      </body>
    </html>
  );
}
