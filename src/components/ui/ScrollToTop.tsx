"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]); // Also scroll to top on route change

  // This handles the hard refresh case
  useEffect(() => {
    // Some browsers delay the scroll restoration
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 10);
    
    // Disable automatic scroll restoration entirely if supported
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    
    return () => clearTimeout(timeout);
  }, []);

  return null;
}
