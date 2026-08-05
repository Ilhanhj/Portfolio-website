/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<"default" | "hover" | "view">("default");
  const [isVisible, setIsVisible] = useState(false);

  // Motion values to track physical coordinates smoothly
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Butter-smooth spring options
  const springOptions = { damping: 30, stiffness: 350, mass: 0.6 };
  const cursorX = useSpring(mouseX, springOptions);
  const cursorY = useSpring(mouseY, springOptions);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Attach listeners
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Dynamic hover detection for cursor feedback
    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      // Determine cursor context: view for links/cards, hover for normal buttons
      if (target.closest("[data-cursor='view']")) {
        setCursorType("view");
      } else if (
        target.closest("button") || 
        target.closest("a") || 
        target.closest(".interactive-magnetic") ||
        target.closest("input") ||
        target.closest("textarea")
      ) {
        setCursorType("hover");
      } else {
        setCursorType("default");
      }
    };

    const handleScroll = () => {
      // Re-trigger simple bounds check
      setCursorType("default");
    };

    document.addEventListener("mouseover", handleHoverStart);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleHoverStart);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      id="custom-cursor-core"
      className="fixed top-0 left-0 pointer-events-none z-50 mix-blend-difference hidden md:block"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        animate={{
          scale: cursorType === "view" ? 4 : cursorType === "hover" ? 2.2 : 1,
          backgroundColor: cursorType === "view" ? "rgba(255, 255, 255, 0.95)" : "rgb(255, 255, 255)"
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25, mass: 0.5 }}
        className="w-4 h-4 rounded-full flex items-center justify-center relative shadow-sm"
      >
        {cursorType === "view" && (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[3px] text-black font-mono tracking-widest font-bold uppercase"
          >
            view
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
