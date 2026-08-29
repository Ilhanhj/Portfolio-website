/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { PROJECTS_DATA } from "../data.ts";
import { Project } from "../types.ts";
import { useLanguage } from "../context/LanguageContext.tsx";
import CursorAwareCard from "./CursorAwareCard.tsx";
import ProgressiveImage from "./ProgressiveImage.tsx";
import {
  Search,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  Github,
  Layers,
  Filter,
  Grid3X3
} from "lucide-react";

// Subcomponent for individual project card inside grid
function GridArchiveCard({
  project,
  index,
  hoveredId,
  setHoveredId
}: {
  project: Project;
  index: number;
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
  key?: React.Key;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isHovered = hoveredId === project.id;
  const isDimmed = hoveredId !== null && !isHovered;

  // Per-card scroll progress for viewport spotlight
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.35, 0.5, 0.65, 1], [0.92, 0.98, 1, 0.98, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.5, 0.9, 1, 0.9, 0.5]);

  return (
    <motion.div
      ref={cardRef}
      layout
      style={{ scale, opacity }}
      onMouseEnter={() => setHoveredId(project.id)}
      onMouseLeave={() => setHoveredId(null)}
      className={`relative w-full flex flex-col gap-3 group cursor-pointer transition-opacity duration-300 ${
        isDimmed ? "opacity-30" : "opacity-100 z-10"
      }`}
    >
      {/* STRICT 16:9 LANDSCAPE IMAGE CONTAINER WITH CURSOR-AWARE GLARE */}
      <CursorAwareCard
        dataCursor="view"
        glareColor="rgba(251, 191, 36, 0.18)"
        className={`w-full aspect-video rounded-3xl ${
          isHovered
            ? "border-amber-400/80 shadow-[0_20px_50px_rgba(251,191,36,0.2)]"
            : "border-white/15 hover:border-amber-400/30 shadow-lg"
        }`}
      >
        {/* Background Image */}
        <ProgressiveImage
          src={project.imageUrl}
          alt={project.title}
          containerClassName="w-full h-full"
          className="group-hover:scale-108 transition-transform duration-700 ease-out"
        />

        {/* Minimal Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/30 group-hover:via-black/10 transition-all duration-500 pointer-events-none" />

        {/* Top Minimal Badges */}
        <div className="absolute top-3.5 inset-x-3.5 flex justify-between items-center z-10 pointer-events-none">
          <div className="flex items-center gap-1.5">
            <span className="px-3 py-0.5 bg-black/70 backdrop-blur-md rounded-full border border-white/20 text-[9px] font-mono text-neutral-200 uppercase font-semibold tracking-wider">
              {project.category}
            </span>
            {project.badge && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-black/80 backdrop-blur-md rounded-full border border-emerald-400/40 text-[9px] font-mono text-emerald-300 font-semibold tracking-wider shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                {project.badge}
              </span>
            )}
          </div>
          <span className="px-3 py-0.5 bg-black/70 backdrop-blur-md rounded-full border border-amber-400/30 text-[9px] font-mono text-amber-300 font-bold tracking-wider">
            {project.year}
          </span>
        </div>

        {/* Bottom Floating Information & Action Links */}
        <div className="absolute bottom-3.5 inset-x-3.5 z-10 flex flex-col gap-2">
          <div className="flex items-end justify-between gap-2">
            {/* Project Title */}
            <h3 className="text-lg sm:text-xl font-display font-bold text-white tracking-tight drop-shadow-md group-hover:translate-x-1 transition-transform group-hover:text-amber-200">
              {project.title}
            </h3>

            {/* Action Links */}
            <div className="flex items-center gap-1.5 shrink-0 pointer-events-auto">
              <a
                href="https://github.com/ilhanhj"
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 rounded-full bg-white/10 hover:bg-rose-500/30 backdrop-blur-md text-white border border-white/20 hover:border-rose-400/40 transition-all active:scale-90"
                title="Source Code"
              >
                <Github size={12} />
              </a>
              <a
                href={project.link || "https://ilhanhj-portfolio-v2.vercel.app/"}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 text-black font-sans text-[11px] font-bold transition-all flex items-center gap-1 shadow-lg active:scale-95 shrink-0 hover:shadow-[0_0_15px_rgba(251,191,36,0.3)]"
              >
                <span>Live</span>
                <ArrowUpRight size={12} strokeWidth={2.5} />
              </a>
            </div>
          </div>

          {/* Tech Pills */}
          <div className="flex flex-wrap gap-1 pt-0.5">
            {project.tech.map((tItem) => (
              <span
                key={tItem}
                className="px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[8.5px] font-mono text-neutral-300 uppercase tracking-wider"
              >
                {tItem}
              </span>
            ))}
          </div>
        </div>
      </CursorAwareCard>

      {/* Brief Caption below card */}
      <p className="text-[11px] sm:text-xs text-neutral-400 font-sans font-light leading-relaxed line-clamp-2 px-1 text-left">
        {project.description}
      </p>
    </motion.div>
  );
}

interface AllProjectsViewProps {
  onBack: () => void;
}

export default function AllProjectsView({ onBack }: AllProjectsViewProps) {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Web" | "Mobile">("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll Tracking for 2-column parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yCol1 = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const yCol2 = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  // Filter projects by category and search
  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tech.some((tItem) => tItem.toLowerCase().includes(searchQuery.toLowerCase()));

      const isWeb = project.category.toLowerCase().includes("web") || project.category.toLowerCase().includes("commerce");
      const isMobile = project.category.toLowerCase().includes("mobile") || project.category.toLowerCase().includes("app");

      if (selectedCategory === "Web") return matchesSearch && isWeb;
      if (selectedCategory === "Mobile") return matchesSearch && isMobile;
      return matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Partition projects into 2 columns
  const col1 = useMemo(() => filteredProjects.filter((_, i) => i % 2 === 0), [filteredProjects]);
  const col2 = useMemo(() => filteredProjects.filter((_, i) => i % 2 === 1), [filteredProjects]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="w-full min-h-screen bg-[#07070c] text-white px-4 py-8 sm:px-8 sm:py-12 md:px-12 md:py-16 select-none flex flex-col relative text-left z-10 font-sans overflow-x-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[550px] bg-gradient-to-br from-amber-500/10 via-rose-500/5 to-emerald-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col gap-8 z-10">
        
        {/* Top Header Navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6">
          <div className="flex flex-col gap-3 text-left">
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="group flex items-center gap-2 text-xs font-mono text-neutral-300 hover:text-amber-300 transition-all uppercase tracking-widest bg-white/5 backdrop-blur-md hover:bg-amber-400/10 px-4 py-2 rounded-full border border-white/10 hover:border-amber-400/30 shadow-lg active:scale-95"
              >
                <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform text-amber-400" />
                <span>{t.backToHome}</span>
              </button>
            </div>

            <div className="flex items-center gap-3 mt-1">
              <h1 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
                {t.archiveTitle}
              </h1>
              <span className="px-3.5 py-1 bg-amber-400/10 border border-amber-400/20 text-amber-300 font-mono text-[10px] uppercase tracking-widest rounded-full hidden sm:inline-block">
                16:9 Dynamic Grid
              </span>
            </div>
            
            <p className="text-xs text-neutral-400 font-mono uppercase tracking-wider">
              {t.archiveSubtitle}
            </p>
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center bg-[#0d0d18]/80 backdrop-blur-xl border border-white/10 focus-within:border-amber-400/50 rounded-2xl px-4 py-3 transition-all w-full sm:w-72 shadow-xl">
              <Search size={15} className="text-neutral-400 mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="bg-transparent text-xs outline-none text-white placeholder-neutral-500 w-full font-sans"
              />
            </div>
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest mr-2 hidden sm:inline flex items-center gap-1">
              <Filter size={12} className="text-amber-400" /> Category:
            </span>
            {[
              { cat: "All", label: t.allSolutions },
              { cat: "Web", label: t.webSolutions },
              { cat: "Mobile", label: t.mobileSolutions }
            ].map(({ cat, label }) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={`px-4 py-1.5 rounded-full text-xs font-sans font-medium tracking-wide transition-all border whitespace-nowrap uppercase shadow-sm active:scale-95 ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 text-black border-transparent font-bold shadow-lg"
                    : "bg-white/5 backdrop-blur-md border-white/10 hover:border-amber-400/30 text-neutral-300 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2 text-neutral-400 font-mono text-[11px] uppercase tracking-widest">
            <Grid3X3 size={13} className="text-amber-400" />
            <span>Asymmetrical Parallax Columns</span>
          </div>
        </div>

        {/* EXHIBITION WORKSPACE */}
        <div
          ref={containerRef}
          className="relative w-full py-4 min-h-[600px]"
        >
          {filteredProjects.length === 0 ? (
            <div className="p-16 text-center rounded-3xl border border-white/10 bg-[#0d0d18]/60 backdrop-blur-xl flex flex-col items-center justify-center gap-3 shadow-2xl my-10">
              <Layers className="text-neutral-500 animate-pulse" size={32} />
              <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
                {t.noResults}
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start py-4">
              {/* COLUMN 1 */}
              <motion.div style={{ y: yCol1 }} className="flex flex-col gap-8 md:gap-12">
                {col1.map((project, idx) => (
                  <GridArchiveCard
                    key={project.id}
                    project={project}
                    index={idx * 2}
                    hoveredId={hoveredId}
                    setHoveredId={setHoveredId}
                  />
                ))}
              </motion.div>

              {/* COLUMN 2 */}
              <motion.div style={{ y: yCol2 }} className="flex flex-col gap-8 md:gap-12">
                {col2.map((project, idx) => (
                  <GridArchiveCard
                    key={project.id}
                    project={project}
                    index={idx * 2 + 1}
                    hoveredId={hoveredId}
                    setHoveredId={setHoveredId}
                  />
                ))}
              </motion.div>
            </div>
          )}
        </div>

      </div>
    </motion.div>
  );
}
