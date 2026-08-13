/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { SKILLS_DATA } from "../data.ts";
import { useLanguage } from "../context/LanguageContext.tsx";
import Experience from "./Experience.tsx";
import { Sparkles, Briefcase, Cpu, Code2, Languages, MessageSquare } from "lucide-react";
import {
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTailwindcss,
  SiFigma,
  SiGit,
  SiFlutter,
  SiWordpress,
} from "react-icons/si";

const SKILL_ICONS: Record<
  string,
  {
    Icon: React.ComponentType<{ className?: string }>;
    brandHoverColor: string;
    hoverBorder: string;
  }
> = {
  "TypeScript": {
    Icon: SiTypescript,
    brandHoverColor: "group-hover/skill:text-[#3178C6]",
    hoverBorder: "hover:border-[#3178C6]/60 hover:shadow-[0_0_22px_rgba(49,120,198,0.3)]",
  },
  "JavaScript (ES6+)": {
    Icon: SiJavascript,
    brandHoverColor: "group-hover/skill:text-[#F7DF1E]",
    hoverBorder: "hover:border-[#F7DF1E]/60 hover:shadow-[0_0_22px_rgba(247,223,30,0.3)]",
  },
  "CSS3 / HTML5": {
    Icon: SiHtml5,
    brandHoverColor: "group-hover/skill:text-[#E34F26]",
    hoverBorder: "hover:border-[#E34F26]/60 hover:shadow-[0_0_22px_rgba(227,79,38,0.3)]",
  },
  "React 19": {
    Icon: SiReact,
    brandHoverColor: "group-hover/skill:text-[#61DAFB]",
    hoverBorder: "hover:border-[#61DAFB]/60 hover:shadow-[0_0_22px_rgba(97,218,251,0.3)]",
  },
  "Next.js": {
    Icon: SiNextdotjs,
    brandHoverColor: "group-hover/skill:text-white",
    hoverBorder: "hover:border-white/60 hover:shadow-[0_0_22px_rgba(255,255,255,0.3)]",
  },
  "Express / Node.js": {
    Icon: SiNodedotjs,
    brandHoverColor: "group-hover/skill:text-[#5FA04E]",
    hoverBorder: "hover:border-[#5FA04E]/60 hover:shadow-[0_0_22px_rgba(95,160,78,0.3)]",
  },
  "Flutter": {
    Icon: SiFlutter,
    brandHoverColor: "group-hover/skill:text-[#54C5F8]",
    hoverBorder: "hover:border-[#54C5F8]/60 hover:shadow-[0_0_22px_rgba(84,197,248,0.3)]",
  },
  "Tailwind CSS": {
    Icon: SiTailwindcss,
    brandHoverColor: "group-hover/skill:text-[#06B6D4]",
    hoverBorder: "hover:border-[#06B6D4]/60 hover:shadow-[0_0_22px_rgba(6,182,212,0.3)]",
  },
  "Figma": {
    Icon: SiFigma,
    brandHoverColor: "group-hover/skill:text-[#F24E1E]",
    hoverBorder: "hover:border-[#F24E1E]/60 hover:shadow-[0_0_22px_rgba(242,78,30,0.3)]",
  },
  "WordPress": {
    Icon: SiWordpress,
    brandHoverColor: "group-hover/skill:text-[#21759B]",
    hoverBorder: "hover:border-[#21759B]/60 hover:shadow-[0_0_22px_rgba(33,117,155,0.3)]",
  },
  "Git / CI CD": {
    Icon: SiGit,
    brandHoverColor: "group-hover/skill:text-[#F05032]",
    hoverBorder: "hover:border-[#F05032]/60 hover:shadow-[0_0_22px_rgba(240,80,50,0.3)]",
  },
};

export default function About() {
  const { t } = useLanguage();

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    initial: { y: 30, opacity: 0 },
    whileInView: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 18 },
    },
  };

  return (
    <section id="about" className="w-full bg-transparent text-white py-16 px-6 md:py-28 md:px-14 border-t border-white/10 overflow-hidden text-left relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-12 md:gap-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl text-left">
            <span className="font-mono text-[10px] text-amber-400 tracking-widest uppercase flex items-center gap-1.5">
              <Sparkles size={11} />
              <span>{t.aboutTag}</span>
            </span>
            <h2 className="text-4xl md:text-6xl font-sans font-extrabold tracking-tight uppercase mt-2">
              {t.aboutTitle}
            </h2>
          </div>
          <p className="text-neutral-300 text-sm max-w-sm font-sans font-light leading-relaxed text-left">
            Crafting high-performance digital experiences with clean architecture and refined design principles.
          </p>
        </div>

        {/* Premium Bento Grid Structure with Unified Glassmorphism */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-5"
        >
          {/* Card 1: Short Confident Bio & Philosophy */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.01, y: -2 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:col-span-12 p-8 md:p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-amber-400/50 transition-all duration-300 flex flex-col justify-between group shadow-2xl hover:shadow-[0_15px_40px_rgba(251,191,36,0.15)] relative overflow-hidden"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 blur-3xl rounded-full pointer-events-none group-hover:bg-amber-500/20 transition-all duration-500" />

            <div className="flex justify-between items-start z-10">
              <span className="p-3 bg-amber-400/10 border border-amber-400/20 rounded-2xl text-amber-300 group-hover:scale-110 transition-transform">
                <Sparkles size={18} />
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-amber-400/80">
                {t.philosophyTag}
              </span>
            </div>

            <div className="mt-8 text-left z-10 max-w-4xl">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold tracking-tight uppercase text-white leading-tight">
                {t.hiTitle}
              </h3>
              <p className="text-neutral-300 text-base md:text-lg font-light leading-relaxed mt-4">
                {t.bioParagraph}
              </p>
            </div>
          </motion.div>

          {/* Card 2: Dynamic Tech Stack Badges */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.015, y: -2 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:col-span-5 p-8 md:p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-sky-400/50 transition-all duration-300 flex flex-col justify-between group shadow-2xl hover:shadow-[0_15px_40px_rgba(56,189,248,0.15)] relative overflow-hidden"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-sky-500/10 blur-3xl rounded-full pointer-events-none group-hover:bg-sky-500/20 transition-all duration-500" />

            <div className="flex justify-between items-start z-10">
              <span className="p-3 bg-sky-400/10 border border-sky-400/20 rounded-2xl text-sky-300 group-hover:scale-110 transition-transform">
                <Cpu size={18} />
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-sky-400/80">
                {t.toolkitTag}
              </span>
            </div>

            <div className="mt-8 text-left z-10">
              <h4 className="font-sans font-semibold text-xs tracking-wider uppercase text-neutral-400 mb-4 font-mono">
                Core Technologies
              </h4>
              <div className="flex flex-wrap gap-2.5 justify-start">
                {SKILLS_DATA.map((skill, i) => {
                  const config = SKILL_ICONS[skill.name];
                  const SkillIcon = config?.Icon;
                  const brandHoverColor = config?.brandHoverColor || "group-hover/skill:text-amber-300";
                  const hoverBorder = config?.hoverBorder || "hover:border-amber-400/50 hover:shadow-[0_0_20px_rgba(251,191,36,0.2)]";

                  return (
                    <div
                      key={i}
                      className={`group/skill px-3.5 py-2 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md flex items-center gap-2.5 transition-all duration-300 cursor-default hover:scale-105 hover:bg-white/10 ${hoverBorder}`}
                    >
                      {SkillIcon && (
                        <SkillIcon className={`w-4 h-4 text-neutral-400 transition-all duration-300 ease-out group-hover/skill:scale-110 ${brandHoverColor}`} />
                      )}
                      <span className="font-mono text-[11px] tracking-wide text-neutral-300 group-hover/skill:text-white transition-colors duration-300">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Card 3: Languages & Communication */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.015, y: -2 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:col-span-7 p-8 md:p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-emerald-400/50 transition-all duration-300 flex flex-col justify-between group shadow-2xl hover:shadow-[0_15px_40px_rgba(52,211,153,0.15)] relative overflow-hidden"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none group-hover:bg-emerald-500/20 transition-all duration-500" />

            {/* Header */}
            <div className="flex justify-between items-start z-10">
              <span className="p-3 bg-emerald-400/10 border border-emerald-400/20 rounded-2xl text-emerald-300 group-hover:scale-110 transition-transform">
                <Languages size={18} />
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-emerald-400/80">
                {t.commTag}
              </span>
            </div>

            {/* Main Content Body */}
            <div className="mt-8 flex flex-col justify-between h-full gap-6 z-10">
              {/* Language Level Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* English Item */}
                <div className="flex flex-col gap-2.5 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-amber-400/30 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="font-sans font-bold text-base md:text-lg text-white">
                      {t.lang1Name}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 font-mono text-xs font-semibold">
                      {t.lang1Level}
                    </span>
                  </div>
                  
                  {/* Sleek Minimalist Dot Visualizer */}
                  <div className="flex items-center gap-1.5 mt-1">
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <div
                        key={dot}
                        className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.4)] transition-transform duration-300 group-hover:scale-y-125"
                      />
                    ))}
                  </div>
                </div>

                {/* Indonesian Item */}
                <div className="flex flex-col gap-2.5 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-emerald-400/30 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="font-sans font-bold text-base md:text-lg text-white">
                      {t.lang2Name}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 font-mono text-xs font-semibold">
                      {t.lang2Level}
                    </span>
                  </div>
                  
                  {/* Sleek Minimalist Dot Visualizer */}
                  <div className="flex items-center gap-1.5 mt-1">
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <div
                        key={dot}
                        className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 shadow-[0_0_8px_rgba(52,211,153,0.4)] transition-transform duration-300 group-hover:scale-y-125"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Subtext Quote Banner */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <MessageSquare className="w-4 h-4 text-emerald-400/80 shrink-0 mt-0.5" />
                <p className="text-neutral-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                  "{t.commSubtext}"
                </p>
              </div>
            </div>
          </motion.div>

        </motion.div>

        {/* Dedicated High-End Experience Section */}
        <Experience />

      </div>
    </section>
  );
}
