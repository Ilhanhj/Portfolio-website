/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PROJECTS_DATA } from "../data.ts";
import { Project } from "../types.ts";
import { useLanguage } from "../context/LanguageContext.tsx";
import Magnetic from "./Magnetic.tsx";
import CursorAwareCard from "./CursorAwareCard.tsx";
import ProgressiveImage from "./ProgressiveImage.tsx";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface BentoProjectsProps {
  onExploreAll: () => void;
}

// Spotlight Per-Card Item with 3D Depth Scale, Opacity & Cursor Aware Glare
function SpotlightProjectCard({
  project,
  index,
  onExplore,
}: {
  project: Project;
  index: number;
  onExplore: () => void;
  key?: React.Key;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Per-Card Viewport Scroll Spotlight (100% scale/opacity at center, 90%/40% at edges)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.35, 0.5, 0.65, 1], [0.90, 0.97, 1, 0.97, 0.90]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.40, 0.85, 1, 0.85, 0.40]);

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity }}
      onClick={onExplore}
      className="relative w-full group cursor-pointer"
    >
      {/* STRICT 16:9 LANDSCAPE CINEMATIC FRAME WITH CURSOR-AWARE GLARE */}
      <CursorAwareCard
        dataCursor="view"
        glareColor="rgba(251, 191, 36, 0.18)"
        className="w-full aspect-video rounded-3xl group-hover:border-amber-400/60 group-hover:shadow-[0_25px_60px_rgba(251,191,36,0.2)] transition-all duration-500 ease-out"
      >
        {/* Cover Progressive Image */}
        {project.imageUrl ? (
          <ProgressiveImage
            src={project.imageUrl}
            alt={project.title}
            containerClassName="w-full h-full"
            className="group-hover:scale-108 transition-transform duration-700 ease-out filter brightness-[0.88] group-hover:brightness-105"
          />
        ) : (
          <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
            <span className="font-mono text-xs text-neutral-500 uppercase">{project.title}</span>
          </div>
        )}

        {/* Ambient Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover:via-black/10 transition-all duration-500 pointer-events-none" />

        {/* Top Minimal Index Header */}
        <div className="absolute top-4 inset-x-4 flex justify-between items-center z-10 pointer-events-none">
          <span className="px-3.5 py-1 bg-black/70 backdrop-blur-md rounded-full border border-white/15 text-[10px] font-mono text-neutral-200 uppercase font-semibold tracking-wider flex items-center gap-1.5 shadow-md">
            <span className="text-amber-400 font-bold">0{index + 1}</span> // {project.category}
          </span>
          <span className="px-3.5 py-1 bg-black/70 backdrop-blur-md rounded-full border border-amber-400/30 text-[10px] font-mono text-amber-300 font-bold tracking-wider shadow-md">
            {project.year}
          </span>
        </div>

        {/* Static Bottom Info Footer (Visible on Mobile) */}
        <div className="md:hidden absolute bottom-4 inset-x-4 z-10 flex flex-col gap-2 pointer-events-none">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-display font-bold text-white drop-shadow-md">
              {project.title}
            </h3>
            <div className="p-2 rounded-full bg-amber-300 text-black">
              <ArrowUpRight size={14} />
            </div>
          </div>
          <div className="flex flex-wrap gap-1">
            {project.tech.map((t) => (
              <span key={t} className="px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[9px] font-mono text-neutral-200">
                {t}
              </span>
            ))}
          </div>
        </div>
      </CursorAwareCard>

      {/* Clean Title & Description below 16:9 Card */}
      <div className="mt-4 flex flex-col gap-1.5 text-left px-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-amber-300 transition-colors">
            {project.title}
          </h3>
          <div className="hidden sm:flex items-center gap-1 text-xs font-mono text-amber-400 group-hover:translate-x-1 transition-transform">
            <span>Explore</span>
            <ArrowUpRight size={14} />
          </div>
        </div>
        <p className="text-xs sm:text-sm font-sans font-light text-neutral-400 line-clamp-2 leading-relaxed">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function BentoProjects({ onExploreAll }: BentoProjectsProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  // Featured 4 projects from data
  const featuredProjects = PROJECTS_DATA.slice(0, 4);
  const col1Projects = featuredProjects.filter((_, i) => i % 2 === 0);
  const col2Projects = featuredProjects.filter((_, i) => i % 2 === 1);

  // Symmetrical Dual-Direction Parallax Scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yCol1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const yCol2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full bg-transparent text-white py-20 px-6 md:py-32 md:px-14 border-t border-white/10 overflow-hidden text-left relative z-10"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex flex-col gap-3">
            <span className="px-3.5 py-1.5 bg-amber-400/10 border border-amber-400/20 rounded-full text-[10px] font-mono text-amber-300 uppercase tracking-widest w-fit flex items-center gap-2 backdrop-blur-md shadow-sm">
              <Sparkles size={11} className="text-amber-400" />
              <span>{t.worksTag}</span>
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-white mt-1">
              {t.worksTitle}
            </h2>
          </div>

          <Magnetic strength={0.2}>
            <button
              onClick={onExploreAll}
              className="group flex items-center gap-2.5 px-6 py-3.5 bg-white/5 hover:bg-gradient-to-r hover:from-amber-200 hover:to-rose-200 text-neutral-300 hover:text-black font-sans text-xs font-semibold tracking-wider uppercase rounded-full border border-white/10 hover:border-amber-300 transition-all shadow-xl w-fit active:scale-95"
            >
              <span>{t.exploreAllBtn}</span>
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </Magnetic>
        </div>

        {/* SYMMETRICAL SPOTLIGHT PARALLAX GRID (2 BALANCED COLUMNS WITH DUAL-DIRECTION PARALLAX) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start w-full">
          {/* COLUMN 1 (Symmetrical Parallax - Floating Upward) */}
          <motion.div style={{ y: yCol1 }} className="flex flex-col gap-12 md:gap-16">
            {col1Projects.map((project, idx) => (
              <SpotlightProjectCard
                key={project.id}
                project={project}
                index={idx * 2}
                onExplore={onExploreAll}
              />
            ))}
          </motion.div>

          {/* COLUMN 2 (Symmetrical Parallax - Floating Downward, Clean Baseline) */}
          <motion.div style={{ y: yCol2 }} className="flex flex-col gap-12 md:gap-16">
            {col2Projects.map((project, idx) => (
              <SpotlightProjectCard
                key={project.id}
                project={project}
                index={idx * 2 + 1}
                onExplore={onExploreAll}
              />
            ))}
          </motion.div>
        </div>

        {/* Bottom Callout Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-8 sm:p-10 border border-amber-400/20 bg-[#0d0d18]/80 backdrop-blur-2xl rounded-3xl mt-6 shadow-2xl relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />

          <div className="flex flex-col gap-1.5 text-left z-10">
            <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">{t.deeperTag}</span>
            <h4 className="text-lg sm:text-xl font-display font-bold text-white">{t.deeperTitle}</h4>
            <p className="text-xs sm:text-sm text-neutral-300 font-sans font-light leading-relaxed max-w-xl">{t.deeperDesc}</p>
          </div>
          
          <Magnetic strength={0.15}>
            <button
              onClick={onExploreAll}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 text-black font-sans text-xs font-bold tracking-wider uppercase rounded-2xl shrink-0 transition-all active:scale-95 shadow-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(251,191,36,0.3)] z-10"
            >
              <span>{t.exploreAllBtn}</span>
              <ArrowUpRight size={15} />
            </button>
          </Magnetic>
        </div>

      </div>
    </section>
  );
}
