/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { SKILLS_DATA } from "../data.ts";
import { useLanguage } from "../context/LanguageContext.tsx";
import { Sparkles, Briefcase, Cpu, Code2 } from "lucide-react";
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
            Structuring beautiful interactive client journeys by blending solid system foundations with elite design craft.
          </p>
        </div>

        {/* Premium Bento Grid Structure with Frosted Glassmorphism */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-5"
        >
          {/* Card 1: Short Confident Bio */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-8 p-8 md:p-12 rounded-3xl bg-[#0d0d18]/70 backdrop-blur-xl border border-white/10 hover:border-amber-400/40 transition-all duration-300 flex flex-col justify-between group shadow-2xl hover:shadow-[0_15px_40px_rgba(251,191,36,0.12)]"
          >
            <div className="flex justify-between items-start">
              <span className="p-3 bg-amber-400/10 border border-amber-400/20 rounded-2xl text-amber-300 group-hover:scale-110 transition-transform">
                <Sparkles size={18} />
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-amber-400/80">
                {t.philosophyTag}
              </span>
            </div>

            <div className="mt-8 text-left">
              <h3 className="text-xl md:text-2xl font-semibold tracking-wide uppercase text-neutral-100">
                {t.hiTitle}
              </h3>
              <p className="text-neutral-300 text-md md:text-lg font-light leading-relaxed mt-4">
                {t.bioParagraph}
              </p>
            </div>
          </motion.div>

          {/* Card 2: Real Experience Highlights */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-4 p-8 md:p-10 rounded-3xl bg-[#0d0d18]/70 backdrop-blur-xl border border-white/10 hover:border-rose-400/40 transition-all duration-300 flex flex-col justify-between group shadow-2xl hover:shadow-[0_15px_40px_rgba(251,113,133,0.12)] relative overflow-hidden"
          >
            {/* Ambient Background Gradient Glow */}
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-rose-500/10 blur-3xl rounded-full pointer-events-none group-hover:bg-rose-500/20 transition-all duration-500" />

            <div className="flex justify-between items-center z-10">
              <span className="p-3 bg-rose-400/10 border border-rose-400/20 rounded-2xl text-rose-300 group-hover:scale-110 transition-transform">
                <Briefcase size={18} />
              </span>
              <span className="px-2.5 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full text-[10px] font-mono tracking-wider uppercase text-rose-300 flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-400"></span>
                </span>
                {t.metricsTag}
              </span>
            </div>

            <div className="mt-6 text-left flex flex-col gap-3.5 z-10">
              <div>
                <h3 className="text-xl font-sans font-bold text-white tracking-tight group-hover:text-rose-200 transition-colors">
                  {t.experienceTitle}
                </h3>
                <p className="text-neutral-300 text-xs sm:text-sm font-sans font-light leading-relaxed mt-1">
                  {t.experienceParagraph}
                </p>
              </div>

              {/* Enhanced Interactive Experience Pillars */}
              <div className="flex flex-col gap-2.5 pt-3 border-t border-white/10 font-mono text-[11px]">
                <div className="group/item p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-amber-400/30 hover:bg-amber-400/5 transition-all duration-300 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-amber-400 shrink-0 shadow-[0_0_8px_rgba(251,191,36,0.6)]" />
                    <span className="text-neutral-200 group-hover/item:text-white transition-colors">{t.tagInternship}</span>
                  </div>
                  <span className="text-[10px] text-amber-400/80 font-bold uppercase tracking-wider">Industry</span>
                </div>

                <div className="group/item p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-rose-400/30 hover:bg-rose-400/5 transition-all duration-300 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400 shrink-0 shadow-[0_0_8px_rgba(251,113,133,0.6)]" />
                    <span className="text-neutral-200 group-hover/item:text-white transition-colors">{t.tagFreelance}</span>
                  </div>
                  <span className="text-[10px] text-rose-400/80 font-bold uppercase tracking-wider">Client</span>
                </div>

                <div className="group/item p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-emerald-400/30 hover:bg-emerald-400/5 transition-all duration-300 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                    <span className="text-neutral-200 group-hover/item:text-white transition-colors">{t.tagPersonal}</span>
                  </div>
                  <span className="text-[10px] text-emerald-400/80 font-bold uppercase tracking-wider">Builds</span>
                </div>
              </div>

              {/* Quick Stat Highlights */}
              <div className="grid grid-cols-2 gap-2 pt-2 text-center font-mono">
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-xs font-bold text-rose-300">6+ Products</div>
                  <div className="text-[9px] text-neutral-400 uppercase tracking-wider">Shipped</div>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-xs font-bold text-amber-300">100% Client</div>
                  <div className="text-[9px] text-neutral-400 uppercase tracking-wider">Satisfaction</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Dynamic Tech Badges */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-5 p-8 rounded-3xl bg-[#0d0d18]/70 backdrop-blur-xl border border-white/10 hover:border-sky-400/40 transition-all duration-300 flex flex-col justify-between group shadow-2xl hover:shadow-[0_15px_40px_rgba(56,189,248,0.12)]"
          >
            <div className="flex justify-between items-start">
              <span className="p-3 bg-sky-400/10 border border-sky-400/20 rounded-2xl text-sky-300 group-hover:scale-110 transition-transform">
                <Cpu size={18} />
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-sky-400/80">
                {t.toolkitTag}
              </span>
            </div>

            <div className="mt-8 text-left">
              <h4 className="font-sans font-semibold text-sm tracking-wide uppercase text-neutral-300 mb-4">
                Technical Stack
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
                      className={`group/skill px-3.5 py-2 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-2.5 transition-all duration-300 cursor-default hover:scale-105 hover:bg-white/10 ${hoverBorder}`}
                    >
                      {SkillIcon && (
                        <SkillIcon className={`w-4 h-4 text-neutral-400 transition-all duration-300 ease-out group-hover/skill:scale-115 ${brandHoverColor}`} />
                      )}
                      <span className="font-mono text-[11px] tracking-wide text-neutral-400 group-hover/skill:text-white transition-colors duration-300">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Card 4: Detailed Engineering Focus Pillars */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-7 p-8 md:p-10 rounded-3xl bg-[#0d0d18]/70 backdrop-blur-xl border border-white/10 hover:border-emerald-400/40 transition-all duration-300 flex flex-col justify-between shadow-2xl hover:shadow-[0_15px_40px_rgba(52,211,153,0.12)] group"
          >
            <div className="flex justify-between items-start">
              <span className="p-3 bg-emerald-400/10 border border-emerald-400/20 rounded-2xl text-emerald-300 group-hover:scale-110 transition-transform">
                <Code2 size={18} />
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-emerald-400/80">
                {t.processTag}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">
              <div className="text-left flex flex-col gap-2">
                <span className="font-sans font-bold text-base md:text-lg text-amber-300 tracking-wide">
                  {t.process1Title}
                </span>
                <p className="text-neutral-200 text-xs sm:text-sm font-sans font-light leading-relaxed">
                  {t.process1Desc}
                </p>
              </div>
              <div className="text-left flex flex-col gap-2">
                <span className="font-sans font-bold text-base md:text-lg text-emerald-300 tracking-wide">
                  {t.process2Title}
                </span>
                <p className="text-neutral-200 text-xs sm:text-sm font-sans font-light leading-relaxed">
                  {t.process2Desc}
                </p>
              </div>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
