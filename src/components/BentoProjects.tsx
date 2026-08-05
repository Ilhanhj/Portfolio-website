/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { PROJECTS_DATA } from "../data.ts";
import { Project } from "../types.ts";
import { useLanguage } from "../context/LanguageContext.tsx";
import Magnetic from "./Magnetic.tsx";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface BentoProjectsProps {
  onExploreAll: () => void;
}

export default function BentoProjects({ onExploreAll }: BentoProjectsProps) {
  const { t } = useLanguage();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Curated featured projects for main home section
  const featuredProjects = PROJECTS_DATA.slice(0, 4);

  return (
    <section id="projects" className="w-full bg-transparent text-white py-20 px-6 md:py-32 md:px-14 border-t border-white/10 overflow-hidden text-left relative z-10">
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

        {/* Editorial Asymmetrical Landscape Layout */}
        <div className="flex flex-col gap-20 md:gap-32 w-full">
          {featuredProjects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <EditorialProjectRow
                key={project.id}
                project={project}
                index={index}
                isEven={isEven}
                isHovered={hoveredId === project.id}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                onExploreAll={onExploreAll}
              />
            );
          })}
        </div>

        {/* Minimal Bottom Banner with Pastel Glow */}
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

interface EditorialProjectRowProps {
  key?: React.Key;
  project: Project;
  index: number;
  isEven: boolean;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onExploreAll: () => void;
}

// Pastel palette mapping for project tech badges to create colorful interaction pops
const PASTEL_ACCENTS = [
  { bg: "hover:bg-amber-400/20", border: "hover:border-amber-400/50", text: "hover:text-amber-300" },
  { bg: "hover:bg-rose-400/20", border: "hover:border-rose-400/50", text: "hover:text-rose-300" },
  { bg: "hover:bg-sky-400/20", border: "hover:border-sky-400/50", text: "hover:text-sky-300" },
  { bg: "hover:bg-emerald-400/20", border: "hover:border-emerald-400/50", text: "hover:text-emerald-300" },
  { bg: "hover:bg-purple-400/20", border: "hover:border-purple-400/50", text: "hover:text-purple-300" },
];

function EditorialProjectRow({
  project,
  index,
  isEven,
  onMouseEnter,
  onMouseLeave,
  onExploreAll
}: EditorialProjectRowProps) {
  return (
    <motion.div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
      className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center text-left group cursor-pointer`}
      onClick={onExploreAll}
    >
      {/* 1. CINEMATIC LANDSCAPE IMAGE CONTAINER (STRICT 16:9 ASPECT RATIO) */}
      <div
        className={`w-full ${
          isEven ? "md:col-span-7 md:order-1" : "md:col-span-7 md:order-2"
        }`}
      >
        <div className="w-full aspect-[16/9] relative rounded-3xl border border-white/10 bg-neutral-950 overflow-hidden shadow-2xl group-hover:border-amber-400/40 transition-all duration-500 group-hover:shadow-[0_15px_40px_rgba(251,191,36,0.15)]">
          {/* Cover Image */}
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-90 group-hover:brightness-100"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
              <span className="font-mono text-xs text-neutral-500 uppercase">{project.title}</span>
            </div>
          )}

          {/* Vignette Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

          {/* Top Corner Index Badge */}
          <div className="absolute top-4 left-4 z-20 pointer-events-none">
            <span className="px-3.5 py-1.5 bg-black/70 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-mono text-neutral-200 uppercase tracking-widest flex items-center gap-1.5">
              <span className="text-amber-400 font-bold">0{index + 1}</span> // {project.category}
            </span>
          </div>

          {/* Floating Hover Indicator Arrow in Corner */}
          <div className="absolute bottom-4 right-4 z-20 p-3.5 bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 text-black rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 shadow-2xl pointer-events-none">
            <ArrowUpRight size={18} strokeWidth={2.5} />
          </div>
        </div>
      </div>

      {/* 2. EDITORIAL TEXT & SPECIFICATIONS COLUMN */}
      <div
        className={`w-full flex flex-col justify-center ${
          isEven ? "md:col-span-5 md:order-2" : "md:col-span-5 md:order-1"
        }`}
      >
        <div className="flex flex-col gap-4">
          {/* Category & Year Header */}
          <div className="flex items-center gap-3 text-xs font-mono text-amber-400 uppercase tracking-widest">
            <span>{project.category}</span>
            <span className="text-neutral-600">•</span>
            <span className="text-neutral-400">{project.year}</span>
          </div>

          {/* Prominent Project Title */}
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-[1.05] group-hover:text-amber-200 transition-colors">
            {project.title}
          </h3>

          {/* Punchy Minimal Description */}
          <p className="text-sm sm:text-base font-sans font-light text-neutral-300 leading-relaxed mt-1">
            {project.description}
          </p>

          {/* Playful Pill-Shaped Tech Badges */}
          <div className="flex flex-wrap gap-2 pt-3">
            {project.tech.map((term, tIdx) => {
              const accent = PASTEL_ACCENTS[tIdx % PASTEL_ACCENTS.length];
              return (
                <span
                  key={term}
                  className={`px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-neutral-300 uppercase tracking-wider transition-all duration-300 ${accent.bg} ${accent.border} ${accent.text}`}
                >
                  {term}
                </span>
              );
            })}
          </div>

          {/* Magnetic View Project Link */}
          <div className="pt-4 flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-wider text-white group-hover:text-amber-300 transition-colors">
            <span>Explore Case Study</span>
            <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
