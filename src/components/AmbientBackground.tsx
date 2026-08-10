/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0 select-none bg-[#050509]">
      {/* Cinematic Glowing Ambient Orbs - Slow Smooth GPU Floating */}
      {/* 1. Electric Blue / Cyberpunk Cyan Orb */}
      <div 
        className="animate-orb-1 absolute -top-[12%] -left-[8%] w-[55vw] h-[55vw] max-w-[750px] max-h-[750px] rounded-full bg-gradient-to-tr from-cyan-500/20 via-sky-500/15 to-blue-600/10 blur-[120px] opacity-70"
        style={{ transform: "translateZ(0)" }}
      />

      {/* 2. Cyberpunk Purple / Soft Violet Orb */}
      <div 
        className="animate-orb-2 absolute top-[20%] -right-[12%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full bg-gradient-to-bl from-purple-500/20 via-fuchsia-500/15 to-pink-500/10 blur-[130px] opacity-65"
        style={{ transform: "translateZ(0)" }}
      />

      {/* 3. Golden Amber / Peach Glow */}
      <div 
        className="animate-orb-3 absolute -bottom-[15%] left-[20%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-gradient-to-t from-amber-500/18 via-rose-500/12 to-orange-400/10 blur-[140px] opacity-60"
        style={{ transform: "translateZ(0)" }}
      />

      {/* 4. Emerald Accent Glow */}
      <div 
        className="animate-orb-1 absolute top-[55%] -left-[10%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full bg-emerald-500/12 blur-[110px] opacity-50"
        style={{ transform: "translateZ(0)" }}
      />

      {/* Subtle Cinematic Grid Mesh Lines */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" 
      />

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(5,5,9,0.85)_100%)] pointer-events-none" />
    </div>
  );
}

