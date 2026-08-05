/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { SKILLS_DATA } from "../data.ts";
import { useLanguage } from "../context/LanguageContext.tsx";
import { Sparkles, Trophy, Cpu, Code2 } from "lucide-react";

const PASTEL_TAG_COLORS = [
  "hover:border-amber-400/50 hover:bg-amber-400/10 hover:text-amber-300",
  "hover:border-rose-400/50 hover:bg-rose-400/10 hover:text-rose-300",
  "hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-300",
  "hover:border-emerald-400/50 hover:bg-emerald-400/10 hover:text-emerald-300",
  "hover:border-purple-400/50 hover:bg-purple-400/10 hover:text-purple-300",
];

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

          {/* Card 2: Trophy Stats */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-4 p-8 md:p-10 rounded-3xl bg-[#0d0d18]/70 backdrop-blur-xl border border-white/10 hover:border-rose-400/40 transition-all duration-300 flex flex-col justify-between group shadow-2xl hover:shadow-[0_15px_40px_rgba(251,113,133,0.12)]"
          >
            <div className="flex justify-between items-start">
              <span className="p-3 bg-rose-400/10 border border-rose-400/20 rounded-2xl text-rose-300 group-hover:scale-110 transition-transform">
                <Trophy size={18} />
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-rose-400/80">
                {t.metricsTag}
              </span>
            </div>

            <div className="mt-10 md:mt-20 text-left">
              <span className="text-6xl md:text-7xl font-sans font-black bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 bg-clip-text text-transparent">
                03+
              </span>
              <p className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase mt-3">
                {t.metric1Label}
              </p>
              <p className="text-neutral-300 text-xs font-sans font-light mt-2 leading-relaxed">
                Refining details, fixing typos, and pursuing pixel-perfect standards since day one.
              </p>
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
              <div className="flex flex-wrap gap-2 justify-start">
                {SKILLS_DATA.map((skill, i) => {
                  const colorClass = PASTEL_TAG_COLORS[i % PASTEL_TAG_COLORS.length];
                  return (
                    <span
                      key={i}
                      className={`px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md font-mono text-[10px] tracking-wide text-neutral-300 transition-all cursor-default ${colorClass}`}
                    >
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Card 4: Detailed Workflow Core */}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              <div className="text-left">
                <span className="font-mono text-[10px] text-amber-400 uppercase">{t.process1Title}</span>
                <p className="text-neutral-300 text-xs font-sans font-light mt-1 leading-relaxed">
                  {t.process1Desc}
                </p>
              </div>
              <div className="text-left">
                <span className="font-mono text-[10px] text-emerald-400 uppercase">{t.process2Title}</span>
                <p className="text-neutral-300 text-xs font-sans font-light mt-1 leading-relaxed">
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
