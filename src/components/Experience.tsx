/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase } from "lucide-react";

export interface TimelineExperience {
  id: string;
  company: string;
  duration: string;
  role: string;
  subtext: string;
}

export const TimelineExperienceData: TimelineExperience[] = [
  {
    id: "exp-1",
    company: "Freelance",
    duration: "Present",
    role: "Freelance Web Developer",
    subtext: "Custom Web Solutions & Independent Projects.",
  },
  {
    id: "exp-2",
    company: "CV. Imej",
    duration: "Oct 2024 - Jan 2025",
    role: "Web Developer",
    subtext: "Modern Web Architecture & UI Solutions.",
  },
  {
    id: "exp-3",
    company: "Luyi English",
    duration: "Feb 2023 - Present",
    role: "English Tutor",
    subtext: "Advanced Tailored Lessons & Communication.",
  },
  {
    id: "exp-4",
    company: "Manunggal English Course",
    duration: "Jan 2022 - Feb 2023",
    role: "English Tutor",
    subtext: "Foundational Lessons & Skill Building.",
  },
  {
    id: "exp-5",
    company: "PT. Inovindo",
    duration: "Jul 2021 - Sep 2021",
    role: "Web Developer Intern",
    subtext: "Web Platform & Team Leadership.",
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll-driven animation for vertical timeline fill
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 25 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 180, damping: 20 },
    },
  };

  return (
    <div className="w-full text-left mt-12 md:mt-20">
      {/* Section Sub-Header */}
      <div className="mb-12 pb-4 border-b border-white/10 flex items-center justify-between">
        <div>
          <span className="font-mono text-[10px] text-amber-400 tracking-widest uppercase flex items-center gap-1.5">
            <Briefcase size={12} />
            <span>// CAREER JOURNEY</span>
          </span>
          <h3 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-white uppercase mt-1">
            Experience
          </h3>
        </div>
      </div>

      {/* Centered Alternating Timeline Container */}
      <div ref={containerRef} className="relative w-full">
        {/* Static Background Line */}
        <div className="absolute left-[7px] md:left-1/2 top-3 bottom-3 w-[1px] md:-translate-x-1/2 bg-neutral-800/80" />

        {/* Scroll-Driven Animated Line Overlay */}
        <motion.div
          style={{ scaleY, originY: 0 }}
          className="absolute left-[7px] md:left-1/2 top-3 bottom-3 w-[2px] md:-translate-x-1/2 bg-gradient-to-b from-amber-400 via-amber-400/80 to-amber-500/20 shadow-[0_0_10px_rgba(251,191,36,0.6)] z-0"
        />

        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col gap-10 md:gap-16"
        >
          {TimelineExperienceData.map((item, index) => {
            const isEven = index % 2 === 1;

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="relative group w-full flex flex-col md:flex-row md:items-center"
              >
                {/* Interactive Center Indicator Dot */}
                <div className="absolute left-[2px] md:left-1/2 top-1.5 md:top-1/2 -translate-y-0 md:-translate-y-1/2 md:-translate-x-1/2 h-3.5 w-3.5 rounded-full bg-[#09090e] border-2 border-neutral-600 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:scale-125 group-hover:shadow-[0_0_12px_rgba(251,191,36,0.8)] transition-all duration-300 z-10" />

                {/* Desktop Connecting Pointer Lines */}
                {isEven ? (
                  <>
                    {/* Left Pointer (To Content) */}
                    <div className="hidden md:block absolute right-1/2 top-1/2 -translate-y-1/2 w-8 lg:w-10 h-[1px] bg-gradient-to-l from-amber-400/80 via-white/20 to-transparent group-hover:from-amber-400 group-hover:via-amber-400/50 transition-all duration-300 origin-right z-0" />
                    {/* Right Pointer (To Date) */}
                    <div className="hidden md:block absolute left-1/2 top-1/2 -translate-y-1/2 w-6 lg:w-8 h-[1px] bg-gradient-to-r from-neutral-600/60 to-transparent group-hover:from-amber-400/40 transition-all duration-300 origin-left z-0" />
                  </>
                ) : (
                  <>
                    {/* Left Pointer (To Date) */}
                    <div className="hidden md:block absolute right-1/2 top-1/2 -translate-y-1/2 w-6 lg:w-8 h-[1px] bg-gradient-to-l from-neutral-600/60 to-transparent group-hover:from-amber-400/40 transition-all duration-300 origin-right z-0" />
                    {/* Right Pointer (To Content) */}
                    <div className="hidden md:block absolute left-1/2 top-1/2 -translate-y-1/2 w-8 lg:w-10 h-[1px] bg-gradient-to-r from-amber-400/80 via-white/20 to-transparent group-hover:from-amber-400 group-hover:via-amber-400/50 transition-all duration-300 origin-left z-0" />
                  </>
                )}

                {/* Mobile Connecting Pointer Line */}
                <div className="md:hidden absolute left-[8px] top-[10px] w-4 h-[1px] bg-gradient-to-r from-amber-400/80 to-transparent group-hover:from-amber-400 transition-all duration-300 z-0" />

                {/* DESKTOP ALTERNATING LAYOUT */}
                <div className="hidden md:grid md:grid-cols-2 md:w-full md:items-center">
                  {/* Left Column */}
                  <div className="pr-10 lg:pr-12 text-right">
                    {isEven ? (
                      /* Content on Left for Even items */
                      <div className="flex flex-col items-end gap-1 group-hover:-translate-x-1 transition-transform duration-300">
                        <h4 className="text-lg lg:text-xl font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors duration-300">
                          {item.role} <span className="text-neutral-500 font-light">—</span>{" "}
                          <span className="text-neutral-300 font-normal">{item.company}</span>
                        </h4>
                        <p className="text-sm text-neutral-400 font-light max-w-sm">
                          {item.subtext}
                        </p>
                      </div>
                    ) : (
                      /* Date on Left for Odd items */
                      <div className="flex justify-end">
                        <span className="font-mono text-xs lg:text-sm text-neutral-400 bg-white/5 border border-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-full tracking-wide group-hover:border-amber-400/30 group-hover:text-white transition-all duration-300">
                          {item.duration}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Right Column */}
                  <div className="pl-10 lg:pl-12 text-left">
                    {isEven ? (
                      /* Date on Right for Even items */
                      <div className="flex justify-start">
                        <span className="font-mono text-xs lg:text-sm text-neutral-400 bg-white/5 border border-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-full tracking-wide group-hover:border-amber-400/30 group-hover:text-white transition-all duration-300">
                          {item.duration}
                        </span>
                      </div>
                    ) : (
                      /* Content on Right for Odd items */
                      <div className="flex flex-col items-start gap-1 group-hover:translate-x-1 transition-transform duration-300">
                        <h4 className="text-lg lg:text-xl font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors duration-300">
                          {item.role} <span className="text-neutral-500 font-light">—</span>{" "}
                          <span className="text-neutral-300 font-normal">{item.company}</span>
                        </h4>
                        <p className="text-sm text-neutral-400 font-light max-w-sm">
                          {item.subtext}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* MOBILE LEFT-ALIGNED FALLBACK (< md) */}
                <div className="md:hidden pl-7 flex flex-col gap-1 group-hover:translate-x-1 transition-transform duration-300">
                  <span className="font-mono text-xs text-neutral-400 bg-white/5 border border-white/10 backdrop-blur-sm px-3 py-1 rounded-full w-fit mb-1 group-hover:border-amber-400/30 group-hover:text-white transition-all duration-300">
                    {item.duration}
                  </span>
                  <h4 className="text-lg font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors duration-300">
                    {item.role} <span className="text-neutral-500 font-light">—</span>{" "}
                    <span className="text-neutral-300 font-normal">{item.company}</span>
                  </h4>
                  <p className="text-sm text-neutral-400 font-light">
                    {item.subtext}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}




