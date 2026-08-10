/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface CursorAwareCardProps {
  children: React.ReactNode;
  className?: string;
  glareColor?: string;
  enableTilt?: boolean;
  onClick?: () => void;
  dataCursor?: string;
}

export default function CursorAwareCard({
  children,
  className = "",
  glareColor = "rgba(251, 191, 36, 0.15)",
  enableTilt = false,
  onClick,
  dataCursor,
}: CursorAwareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for cursor coordinates relative to card
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Motion values for tilt (-1 to 1)
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  // Smooth spring physics
  const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [7, -7]), {
    stiffness: 250,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 250,
    damping: 20,
  });

  const glareBackground = useTransform(
    [mouseX, mouseY],
    ([latestX, latestY]) =>
      `radial-gradient(600px circle at ${latestX}px ${latestY}px, ${glareColor}, transparent 50%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const posX = e.clientX - rect.left;
    const posY = e.clientY - rect.top;

    x.set(posX);
    y.set(posY);

    if (enableTilt) {
      tiltX.set(posX / rect.width - 0.5);
      tiltY.set(posY / rect.height - 0.5);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (enableTilt) {
      tiltX.set(0);
      tiltY.set(0);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
        transformStyle: "preserve-3d",
      }}
      data-cursor={dataCursor}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c16]/80 backdrop-blur-xl transition-all duration-300 ${className}`}
    >
      {/* Radial Cursor-Aware Glare Overlay */}
      <motion.div
        className={`pointer-events-none absolute -inset-px z-20 rounded-3xl transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
        style={{ background: glareBackground }}
      />

      {/* Content */}
      <div className="relative z-10 w-full h-full">{children}</div>
    </motion.div>
  );
}
