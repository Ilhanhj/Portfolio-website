/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";

export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0 select-none">
      {/* 1. Primary Rich Charcoal Base */}
      <div className="absolute inset-0 bg-[#07070c]" />

      {/* 2. Top-Left Cinematic Amber/Mustard Pastel Orb */}
      <motion.div
        animate={{
          x: [-40, 50, -20, -40],
          y: [-20, 60, -50, -20],
          scale: [1, 1.25, 0.9, 1],
          opacity: [0.3, 0.45, 0.25, 0.3]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -top-[15vw] -left-[15vw] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-amber-500/25 via-rose-500/15 to-orange-500/10 blur-[140px]"
      />

      {/* 3. Bottom-Right Soft Mint Emerald & Teal Orb */}
      <motion.div
        animate={{
          x: [40, -60, 30, 40],
          y: [30, -50, 40, 30],
          scale: [0.9, 1.2, 1, 0.9],
          opacity: [0.25, 0.4, 0.25, 0.25]
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -bottom-[15vw] -right-[15vw] w-[55vw] h-[55vw] rounded-full bg-gradient-to-tl from-emerald-500/20 via-teal-500/15 to-cyan-500/10 blur-[150px]"
      />

      {/* 4. Center Dusty Sky-Blue & Indigo Orb */}
      <motion.div
        animate={{
          x: [-50, 40, -30, -50],
          y: [30, -40, 40, 30],
          scale: [1, 0.9, 1.15, 1],
          opacity: [0.2, 0.35, 0.15, 0.2]
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[30%] left-[20%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-violet-500/10 blur-[160px]"
      />

      {/* 5. Top-Right Dusty Pink / Soft Rose Accent Orb */}
      <motion.div
        animate={{
          x: [30, -30, 40, 30],
          y: [-20, 30, -40, -20],
          scale: [0.9, 1.1, 0.95, 0.9],
          opacity: [0.2, 0.3, 0.2, 0.2]
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[10%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-bl from-pink-500/20 via-rose-400/10 to-amber-400/10 blur-[130px]"
      />

      {/* 6. Subtle Vignette & Sub-Pixel Grain Mask for Tactile Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/30 to-black/70 pointer-events-none" />
    </div>
  );
}
