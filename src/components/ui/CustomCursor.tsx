"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Only enable on non-touch desktop screens
    if (window.innerWidth > 768 && !window.matchMedia("(pointer: coarse)").matches) {
      setIsMobile(false);
      // Hide default cursor
      document.body.style.cursor = "none";
    }

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovering over clickable or interactive elements
      if (
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("a") || 
        target.closest("button") ||
        target.tagName === "IMG" ||
        target.closest(".group") // target hover groups
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      document.body.style.cursor = "auto";
    };
  }, []);

  if (isMobile) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 bg-stone-accent rounded-full pointer-events-none z-[9999] flex items-center justify-center overflow-hidden shadow-xl"
        animate={{
          x: mousePosition.x - (isHovering ? 40 : 8),
          y: mousePosition.y - (isHovering ? 40 : 8),
          width: isHovering ? 80 : 16,
          height: isHovering ? 80 : 16,
          backgroundColor: isHovering ? "rgba(180, 151, 112, 0.95)" : "rgba(180, 151, 112, 1)", // stone-accent
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28, mass: 0.5 }}
      >
        <motion.span 
          className="text-white text-[11px] uppercase tracking-[0.2em] font-medium font-sans absolute"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: isHovering ? 1 : 0,
            scale: isHovering ? 1 : 0 
          }}
          transition={{ duration: 0.2 }}
        >
          View
        </motion.span>
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-stone-accent/40 rounded-full pointer-events-none z-[9998]"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0 : 1
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20, mass: 0.8 }}
      />
    </>
  );
}
