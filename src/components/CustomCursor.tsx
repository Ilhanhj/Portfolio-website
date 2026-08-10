/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorType, setCursorType] = useState<"default" | "hover" | "view">("default");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let animationFrameId: number;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    // Smooth lerp for ultra-fluid cursor movement
    const updatePosition = () => {
      currentX += (targetX - currentX) * 0.35;
      currentY += (targetY - currentY) * 0.35;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0px) translate(-50%, -50%)`;
      }
      animationFrameId = requestAnimationFrame(updatePosition);
    };

    animationFrameId = requestAnimationFrame(updatePosition);

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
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

    document.addEventListener("mouseover", handleHoverStart, { passive: true });

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleHoverStart);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-50 hidden md:block will-change-transform cursor-blend-dot"
      style={{
        transform: "translate3d(-100px, -100px, 0px) translate(-50%, -50%)",
      }}
    >
      <div
        className={`rounded-full flex items-center justify-center transition-all duration-300 ease-out border shadow-2xl ${
          cursorType === "view"
            ? "w-14 h-14 bg-white text-black border-white shadow-[0_0_25px_rgba(255,255,255,0.6)] scale-100"
            : cursorType === "hover"
            ? "w-10 h-10 bg-white/90 border-white scale-100"
            : "w-4 h-4 bg-white border-white scale-100"
        }`}
      >
        {cursorType === "view" && (
          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-black">
            VIEW
          </span>
        )}
      </div>
    </div>
  );
}

