/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import Magnetic from "./Magnetic.tsx";
import HeroProfilePhoto from "./HeroProfilePhoto.tsx";
import { useLanguage } from "../context/LanguageContext.tsx";
import { ArrowDown, Mail, Github, FileText, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenTerminal: () => void;
}

export default function Hero({ onOpenTerminal }: HeroProps) {
  const { t } = useLanguage();

  // Stagger configurations for words reveal with spring bounce
  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const wordVariants = {
    initial: { y: "100%", opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 220,
        damping: 18,
      },
    },
  };

  // Helper to split text into words and wrap them with overflow hidden masks
  const renderMaskedText = (text: string, highlightWord?: string) => {
    return text.split(" ").map((word, i) => {
      const isHighlight = highlightWord && word.includes(highlightWord);
      return (
        <span key={i} className="inline-block overflow-hidden mr-3 pb-1 md:pb-3">
          <motion.span
            variants={wordVariants}
            className={`inline-block ${
              isHighlight
                ? "bg-gradient-to-r from-amber-300 via-rose-300 to-emerald-300 bg-clip-text text-transparent"
                : ""
            }`}
          >
            {word}
          </motion.span>
        </span>
      );
    });
  };

  // Trigger CV download simulation with an aesthetic pastel modal/notif
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "#";
    link.setAttribute("download", "Ilhan_Zuldan_CV.pdf");
    
    // Aesthetic pastel notification confirmation
    const feedback = document.createElement("div");
    feedback.className = "fixed bottom-8 right-8 bg-[#0d0d18] text-white font-mono text-xs px-5 py-3.5 rounded-2xl shadow-[0_10px_35px_rgba(251,191,36,0.25)] border border-amber-400/30 z-50 flex items-center gap-3 backdrop-blur-2xl";
    feedback.innerHTML = `<span class="text-amber-400">⚡</span> <span>${t.cvFeedback}</span>`;
    document.body.appendChild(feedback);
    
    setTimeout(() => {
      feedback.style.opacity = "0";
      feedback.style.transform = "translateY(20px)";
      feedback.style.transition = "all 0.5s ease";
      setTimeout(() => feedback.remove(), 500);
    }, 3500);
  };

  return (
    <section id="hero" className="relative w-full min-h-screen bg-transparent text-white flex flex-col justify-between px-6 pt-24 pb-10 md:px-14 md:pt-28 md:pb-12 select-none overflow-hidden z-10">
      
      {/* Rich Glowing Ambient Gradient Background Layers */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Top-Left Vibrant Amber & Rose Ambient Light */}
        <div className="absolute -top-20 -left-20 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-amber-500/30 via-rose-500/20 to-transparent blur-[120px] opacity-85" />
        
        {/* Center-Right Indigo & Purple Glowing Sphere */}
        <div 
          className="absolute top-1/4 -right-20 w-[650px] h-[650px] rounded-full bg-gradient-to-bl from-indigo-500/30 via-purple-600/25 to-pink-500/15 blur-[130px] opacity-80 animate-pulse" 
          style={{ animationDuration: "7s" }} 
        />
        
        {/* Bottom-Center Emerald & Cyan Fluid Accent Glow */}
        <div className="absolute -bottom-10 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-emerald-500/25 via-sky-500/20 to-transparent blur-[100px] opacity-75" />

        {/* Diagonal Soft Conic Gradient Mesh Backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.12),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(99,102,241,0.18),transparent_70%)]" />
      </div>

      {/* Asymmetric Core Hero Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center my-auto pt-8">
        
        {/* Headings */}
        <div className="md:col-span-7 flex flex-col justify-center order-2 md:order-1 z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="px-3.5 py-1.5 bg-gradient-to-r from-amber-400/10 via-rose-400/10 to-emerald-400/10 border border-amber-400/30 rounded-full font-mono text-[11px] text-amber-300 uppercase tracking-widest flex items-center gap-2 shadow-sm">
              <Sparkles size={12} className="text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>{t.heroBadge}</span>
            </span>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="text-[8vw] sm:text-[6vw] md:text-[4.2vw] font-display font-bold tracking-tight leading-[1.05] text-left flex flex-col"
          >
            <span>{renderMaskedText("Hi there, I'm Ilhan —", "Ilhan")}</span>
            <span>{renderMaskedText("Software Engineer.", "Software")}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.5 }}
            className="max-w-lg text-sm md:text-md text-neutral-300 font-sans tracking-wide leading-relaxed font-light mt-6 md:mt-8 text-left"
          >
            {t.heroSub}
          </motion.p>

          {/* Call to Actions with Tactile Spring Bounce */}
          <div className="flex flex-wrap items-center gap-5 mt-8 md:mt-12">
            
            {/* Download CV Magnetic Action with Pastel Gradient Hover Shimmer */}
            <Magnetic strength={0.25}>
              <button
                onClick={handleDownloadCV}
                className="group relative flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-sans text-xs font-bold tracking-wide uppercase shadow-xl hover:shadow-[0_10px_30px_rgba(251,191,36,0.3)] hover:bg-gradient-to-r hover:from-amber-200 hover:via-rose-200 hover:to-emerald-200 active:scale-95 transition-all overflow-hidden"
              >
                <FileText size={15} className="text-neutral-800 group-hover:rotate-12 transition-transform" />
                <span>{t.cvButton}</span>
              </button>
            </Magnetic>

            {/* Launch Custom Bot Action with Mint Emerald Hover Glow */}
            <Magnetic strength={0.25}>
              <button
                onClick={onOpenTerminal}
                className="group flex items-center gap-2.5 px-6 py-4 rounded-full border border-white/10 hover:border-emerald-400/50 bg-white/5 hover:bg-emerald-500/10 backdrop-blur-md text-neutral-200 hover:text-emerald-300 active:scale-95 transition-all text-xs font-mono tracking-widest uppercase shadow-lg"
              >
                <span>{t.cmdButton}</span>
                <span className="text-emerald-400 group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </Magnetic>

          </div>
        </div>

        {/* Profile Photo Container */}
        <div className="md:col-span-5 h-full flex items-center justify-center order-1 md:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-full h-full flex items-center justify-center py-4"
          >
            <HeroProfilePhoto />
          </motion.div>
        </div>

      </div>

      {/* Footer Details: Social Handles & Scroll Indication */}
      <footer className="w-full flex flex-col sm:flex-row items-center justify-between gap-5 mt-auto z-10 pt-8 border-t border-white/10">
        
        {/* Social Link Badge Columns with Magnetic Sprung feedback */}
        <div className="flex flex-wrap items-center gap-5 sm:gap-6">
          <Magnetic strength={0.4}>
            <a
              href="mailto:ilhanzuldan11@gmail.com"
              className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-400 hover:text-amber-300 uppercase tracking-widest transition-colors"
            >
              <Mail size={12} />
              <span>Email</span>
            </a>
          </Magnetic>

          <Magnetic strength={0.4}>
            <a
              href="https://github.com/ilhanhj"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-400 hover:text-rose-300 uppercase tracking-widest transition-colors"
            >
              <Github size={12} />
              <span>Github</span>
            </a>
          </Magnetic>

          <Magnetic strength={0.4}>
            <a
              href="https://www.linkedin.com/in/ilhan-haffiyan-juldan-a34257312/"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[10px] text-neutral-400 hover:text-sky-300 uppercase tracking-widest transition-colors"
            >
              <span>LinkedIn</span>
            </a>
          </Magnetic>

          <Magnetic strength={0.4}>
            <a
              href="https://instagram.com/hanzuldan"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[10px] text-neutral-400 hover:text-pink-300 uppercase tracking-widest transition-colors"
            >
              <span>Instagram</span>
            </a>
          </Magnetic>
        </div>

        {/* Dynamic scroll hint */}
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[9px] text-amber-300/80 tracking-widest uppercase animate-pulse">
            {t.scrollExplore}
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="p-1 border border-amber-400/30 bg-amber-400/10 rounded-full text-amber-300"
          >
            <ArrowDown size={10} />
          </motion.div>
        </div>

      </footer>
    </section>
  );
}
