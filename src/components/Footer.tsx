/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Magnetic from "./Magnetic.tsx";
import { useLanguage } from "../context/LanguageContext.tsx";
import {
  ArrowUp,
  Terminal,
  Copy,
  Check,
  Clock,
  Sparkles,
  Send,
  Github,
  Linkedin,
  Instagram
} from "lucide-react";

interface FooterProps {
  onOpenTerminal: () => void;
}

export default function Footer({ onOpenTerminal }: FooterProps) {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [localTime, setLocalTime] = useState("");

  // Live Digital Clock for Indonesia (WIB / UTC+7)
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const timeString = now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        });
        setLocalTime(timeString);
      } catch (e) {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ilhanzuldan11@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="w-full bg-[#05050a] text-white pt-16 pb-12 px-6 md:px-14 select-none border-t border-white/10 relative overflow-hidden font-sans z-0">
      {/* Background Radial Pastel Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-72 bg-gradient-to-b from-amber-500/10 via-rose-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12 md:gap-16 relative z-10 text-left">
        
        {/* Top Header Row: Status Widgets & Local Time */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          {/* Live Indonesia Clock Widget */}
          <div className="flex items-center gap-2.5 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-neutral-300 backdrop-blur-md shadow-lg">
            <Clock size={13} className="text-amber-400 shrink-0" />
            <span className="font-semibold text-white">{localTime || "10:46 AM"} WIB</span>
            <span className="text-neutral-600">•</span>
            <span className="text-neutral-400 font-sans text-[11px]">{t.localTimeLabel}</span>
          </div>

          {/* Chill Relaxed Status Widget */}
          <div className="flex items-center gap-2 px-4 py-2 bg-amber-400/10 border border-amber-400/20 rounded-full text-xs font-mono text-amber-300 backdrop-blur-md shadow-lg">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
            <span>{t.statusText}</span>
          </div>
        </div>

        {/* Call-to-Action Typography Stage */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-amber-400/10 border border-amber-400/20 rounded-full text-[10px] font-mono text-amber-300 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles size={10} className="text-amber-400" />
              <span>{t.nextDest}</span>
            </span>
          </div>

          <h2 className="text-[10vw] sm:text-[8vw] md:text-[6.5vw] font-display font-black tracking-tight leading-[0.92] uppercase text-white hover:bg-gradient-to-r hover:from-amber-200 hover:via-rose-200 hover:to-emerald-200 hover:bg-clip-text hover:text-transparent transition-all">
            {t.ctaHeading}
          </h2>

          <p className="max-w-2xl text-neutral-300 text-sm md:text-base font-sans font-light leading-relaxed">
            {t.ctaSubheading}
          </p>
        </div>

        {/* Interactive Contact Hub & Smart Copy Button */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-8 border-t border-white/10">
          
          {/* Smart Copy Email Button (7 cols) */}
          <div className="md:col-span-7">
            <Magnetic strength={0.15}>
              <button
                onClick={handleCopyEmail}
                className={`w-full sm:w-auto px-6 py-4 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-6 shadow-2xl group ${
                  copiedEmail
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                    : "bg-white/5 hover:bg-white/10 border-white/10 hover:border-amber-400/40 text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border transition-colors ${
                    copiedEmail
                      ? "bg-emerald-500 text-black border-emerald-400"
                      : "bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 text-black border-transparent"
                  }`}>
                    {copiedEmail ? <Check size={16} strokeWidth={3} /> : <Send size={16} />}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                      ilhanzuldan11@gmail.com
                    </span>
                    <span className="text-sm font-sans font-bold text-white tracking-wide group-hover:text-amber-200 transition-colors">
                      {copiedEmail ? t.copiedText : t.clickToCopy}
                    </span>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-neutral-400 group-hover:text-white transition-colors shrink-0">
                  {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </div>
              </button>
            </Magnetic>
          </div>

          {/* Social Links (5 cols) */}
          <div className="md:col-span-5 flex items-center justify-start md:justify-end gap-6 sm:gap-8 font-sans text-xs uppercase font-semibold tracking-wider text-neutral-400">
            {[
              { label: "LinkedIn", href: "https://linkedin.com/in/ilhan-juldan", icon: Linkedin, color: "group-hover:text-sky-300" },
              { label: "GitHub", href: "https://github.com/ilhanhj", icon: Github, color: "group-hover:text-rose-300" },
              { label: "Instagram", href: "https://instagram.com/ilhanjuldan", icon: Instagram, color: "group-hover:text-pink-300" }
            ].map(({ label, href, icon: Icon, color }) => (
              <Magnetic key={label} strength={0.25}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`group relative inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors py-2`}
                >
                  <Icon size={14} className={`text-amber-400 ${color} group-hover:scale-110 transition-transform`} />
                  <span className={color}>{label}</span>
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-amber-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                </a>
              </Magnetic>
            ))}
          </div>

        </div>

        {/* Bottom Copyright & Triggers */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/10 text-[10px] font-mono text-neutral-500">
          
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>{t.codedWith}</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Terminal AI bot trigger */}
            <Magnetic strength={0.2}>
              <button
                onClick={onOpenTerminal}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 rounded-xl bg-white/5 hover:bg-emerald-500/10 hover:border-emerald-400/40 text-neutral-300 hover:text-emerald-300 font-mono text-[10px] transition-all uppercase tracking-wider shadow-sm active:scale-95"
              >
                <Terminal size={11} className="text-emerald-400" />
                <span>Ask Me</span>
              </button>
            </Magnetic>

            {/* Scroll back to top button */}
            <Magnetic strength={0.2}>
              <button
                onClick={handleScrollToTop}
                className="p-2.5 rounded-xl bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 text-black active:scale-95 transition-all shadow-lg hover:shadow-[0_0_15px_rgba(251,191,36,0.3)]"
                title="Scroll To Top"
              >
                <ArrowUp size={14} strokeWidth={2.5} />
              </button>
            </Magnetic>
          </div>

          <div>
            <span>© {currentYear} {t.rightsPreserved}</span>
          </div>

        </div>

      </div>
    </footer>
  );
}
