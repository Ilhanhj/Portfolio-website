/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PROJECTS_DATA } from "../data.ts";
import { Project } from "../types.ts";
import { useLanguage } from "../context/LanguageContext.tsx";
import Magnetic from "./Magnetic.tsx";
import ProgressiveImage from "./ProgressiveImage.tsx";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface BentoProjectsProps {
  onExploreAll: () => void;
}

function FluidProjectShowcase({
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

  // Parallax scroll effect for cinematic depth
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 1.06]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        type: "spring",
        stiffness: 50,
        damping: 20,
        delay: index * 0.1,
      }}
      className="group relative w-full flex flex-col items-center text-center"
    >
      {/* Cinematic Image Container (Floating, rounded-3xl with subtle border & overflow-hidden) */}
      <div
        onClick={onExplore}
        className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer bg-neutral-950 border border-white/10 group-hover:border-amber-400/40 shadow-2xl group-hover:shadow-[0_20px_60px_rgba(251,191,36,0.12)] transition-all duration-700 ease-out"
      >
        {/* Floating Category & Index Badge */}
        <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] sm:text-xs font-mono font-semibold text-amber-300 uppercase tracking-widest shadow-lg">
            0{index + 1} // {project.category}
          </span>
        </div>

        {/* Floating Year Badge */}
        <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-20">
          <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] sm:text-xs font-mono font-semibold text-neutral-300 shadow-lg">
            {project.year}
          </span>
        </div>

        {/* Inner Parallax Image Wrapper */}
        <div className="w-full h-[120%] -mt-[10%] relative overflow-hidden">
          {project.imageUrl ? (
            <motion.div style={{ y: imageY, scale: imageScale }} className="w-full h-full">
              <ProgressiveImage
                src={project.imageUrl}
                alt={project.title}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out filter brightness-[0.88] group-hover:brightness-100 group-hover:scale-105"
              />
            </motion.div>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-neutral-900">
              <span className="font-mono text-xs text-neutral-500 uppercase">{project.title}</span>
            </div>
          )}
        </div>

        {/* Ambient Gradient Overlay Mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none" />

        {/* Floating Hover Explore Badge */}
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-xs font-mono font-medium text-white opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 shadow-2xl">
          <span>Explore Details</span>
          <ArrowUpRight size={14} className="text-amber-400" />
        </div>
      </div>

      {/* Floating Typography Block (Centered below image with generous whitespace) */}
      <div className="mt-8 sm:mt-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-3">
        {/* Tracked-out Tech Stack */}
        <div className="flex flex-wrap justify-center gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono tracking-wider text-neutral-300 group-hover:border-white/20 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Huge Title */}
        <h3
          onClick={onExplore}
          className="text-2xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors duration-500 cursor-pointer mt-1"
        >
          {project.title}
        </h3>

        {/* Short Description */}
        <p className="text-sm sm:text-base font-light text-neutral-300 leading-relaxed max-w-2xl mt-1">
          {project.description}
        </p>

        {/* Live Action Link */}
        <div className="mt-2">
          <a
            href={project.link || "#"}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (!project.link) {
                e.preventDefault();
                onExplore();
              }
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 hover:bg-amber-400 hover:text-black border border-white/10 text-xs font-mono font-medium text-neutral-300 transition-all duration-300 group/btn shadow-md"
          >
            <span>Live Showcase</span>
            <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function BentoProjects({ onExploreAll }: BentoProjectsProps) {
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      className="w-full bg-transparent text-white py-20 px-6 md:py-32 md:px-14 border-t border-white/10 text-left relative z-10"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-16 md:gap-24">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex flex-col gap-3">
            <span className="px-3.5 py-1.5 bg-amber-400/10 border border-amber-400/20 rounded-full text-[10px] font-mono text-amber-300 uppercase tracking-widest w-fit flex items-center gap-2 backdrop-blur-md shadow-sm">
              <Sparkles size={11} className="text-amber-400" />
              <span>{t.worksTag}</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mt-1">
              {t.worksTitle}
            </h2>
          </div>

          <Magnetic strength={0.2}>
            <button
              onClick={onExploreAll}
              className="group flex items-center gap-2.5 px-6 py-3.5 bg-white/5 hover:bg-amber-400 text-neutral-300 hover:text-black font-sans text-xs font-semibold tracking-wider uppercase rounded-full border border-white/10 hover:border-amber-300 transition-all shadow-xl w-fit active:scale-95"
            >
              <span>{t.exploreAllBtn}</span>
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </Magnetic>
        </div>

        {/* FULL-WIDTH FLUID SYMMETRICAL SHOWCASE STACK */}
        <div className="flex flex-col gap-20 md:gap-28 w-full">
          {PROJECTS_DATA.map((project, idx) => (
            <FluidProjectShowcase
              key={project.id}
              project={project}
              index={idx}
              onExplore={onExploreAll}
            />
          ))}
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


