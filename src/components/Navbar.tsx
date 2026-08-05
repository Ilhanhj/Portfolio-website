/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Magnetic from "./Magnetic.tsx";
import LanguageToggle from "./LanguageToggle.tsx";
import { useLanguage } from "../context/LanguageContext.tsx";
import {
  Menu,
  X,
  Sparkles,
  ArrowUpRight,
  Send,
  User,
  Layers,
  Home
} from "lucide-react";

interface NavbarProps {
  onOpenTerminal: () => void;
  currentView: "home" | "archive";
  onNavigateHome: () => void;
}

export default function Navbar({ onOpenTerminal, currentView, onNavigateHome }: NavbarProps) {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Nav Items definition
  const navItems = [
    { id: "hero", label: t.navHome, icon: Home },
    { id: "about", label: t.navAbout, icon: User },
    { id: "projects", label: t.navProjects, icon: Layers },
    { id: "contact", label: t.navContact, icon: Send },
  ];

  // Scroll position & active section observer
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      if (currentView === "archive") {
        setActiveSection("projects");
        return;
      }

      const sections = ["hero", "about", "projects", "contact"];
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentView]);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);

    if (currentView === "archive") {
      onNavigateHome();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* FLOATING PILL NAVBAR CONTAINER */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className="fixed top-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none select-none"
      >
        <div className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-4 px-3.5 py-2 rounded-full border transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl ${
          scrolled
            ? "bg-[#08080f]/90 border-white/20 ring-1 ring-white/10"
            : "bg-[#0b0b12]/80 border-white/10"
        }`}>
          
          {/* 1. Brand Logo Monogram with Playful Pastel Hover Pop */}
          <Magnetic strength={0.2}>
            <button
              onClick={() => handleNavClick("hero")}
              className="group relative flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-gradient-to-r hover:from-amber-400/20 hover:to-rose-400/20 border border-white/10 hover:border-amber-400/40 transition-all text-xs font-mono font-bold tracking-wider text-white shadow-sm active:scale-95"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
              </span>
              <span className="group-hover:text-amber-300 transition-colors">ILHAN</span>
            </button>
          </Magnetic>

          <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />

          {/* 2. Desktop Sliding Active Pill Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Magnetic key={item.id} strength={0.2}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className="relative px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-colors cursor-pointer group"
                  >
                    {/* Animated Sliding Pill Highlight */}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavPill"
                        className="absolute inset-0 bg-white rounded-full shadow-lg"
                        transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      />
                    )}
                    <span className={`relative z-10 transition-colors ${
                      isActive ? "text-black font-bold" : "text-neutral-400 group-hover:text-amber-200"
                    }`}>
                      {item.label}
                    </span>
                  </button>
                </Magnetic>
              );
            })}
          </nav>

          <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />

          {/* 3. Controls & Action Button */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <div className="hidden sm:block">
              <LanguageToggle />
            </div>

            {/* AI Assistant Trigger with Mint Emerald Hover Pop */}
            <Magnetic strength={0.25}>
              <button
                onClick={onOpenTerminal}
                className="group p-2 sm:px-3.5 sm:py-1.5 border border-white/10 hover:border-emerald-400/40 rounded-full bg-white/5 hover:bg-emerald-500/10 text-neutral-200 hover:text-emerald-300 transition-all font-sans text-xs font-semibold tracking-wide flex items-center gap-1.5 shadow-sm active:scale-95"
                title="Ask Me"
              >
                <Sparkles size={13} className="text-emerald-400 group-hover:rotate-12 transition-transform" />
                <span className="hidden lg:inline">{t.botButton}</span>
              </button>
            </Magnetic>

            {/* Cinematic Pastel Gradient "Hire Me" Button with Spring Tactile Bounce */}
            <Magnetic strength={0.2}>
              <button
                onClick={() => handleNavClick("contact")}
                className="group relative px-4 py-1.5 bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 text-black font-sans text-xs font-bold tracking-wide rounded-full transition-all shadow-xl hover:shadow-[0_0_20px_rgba(251,191,36,0.3)] flex items-center gap-1 active:scale-95 shrink-0"
              >
                <span>{t.hireMe}</span>
                <ArrowUpRight size={13} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </Magnetic>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-white/10 text-white md:hidden border border-white/10 active:scale-90 transition-transform"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

        </div>
      </motion.header>

      {/* FULL-SCREEN MOBILE OVERLAY MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-black/90 flex flex-col justify-between p-8 pt-28 md:hidden text-left"
          >
            {/* Background Radial Ambient */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Navigation Links */}
            <div className="flex flex-col gap-6 z-10">
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles size={11} />
                <span>// Navigation Index</span>
              </span>

              <div className="flex flex-col gap-4">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.05 * index }}
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center justify-between text-3xl font-display font-bold py-2 border-b border-white/10 text-left transition-colors ${
                        isActive ? "text-amber-300 border-amber-400" : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={20} className={isActive ? "text-amber-400" : "text-neutral-500"} />
                        <span>{item.label}</span>
                      </div>
                      <ArrowUpRight size={20} className="text-neutral-500" />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col gap-4 z-10 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between">
                <LanguageToggle />
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenTerminal();
                  }}
                  className="px-4 py-2 border border-white/10 rounded-full bg-white/5 text-neutral-200 font-sans text-xs font-semibold flex items-center gap-2"
                >
                  <Sparkles size={14} className="text-emerald-400" />
                  <span>{t.botButton}</span>
                </button>
              </div>

              <button
                onClick={() => handleNavClick("contact")}
                className="w-full py-3.5 bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 text-black font-sans text-xs font-bold uppercase rounded-2xl flex items-center justify-center gap-2 shadow-2xl active:scale-95 transition-all"
              >
                <span>{t.hireMe}</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
