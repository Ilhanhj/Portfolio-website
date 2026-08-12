/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useLanguage } from "../context/LanguageContext.tsx";
import LanguageToggle from "./LanguageToggle.tsx";
import Magnetic from "./Magnetic.tsx";

import {
  FileText,
  Github,
  Linkedin,
  Instagram,
  Mail,
  MapPin,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Cpu,
  ShieldCheck,
  Copy,
  Check
} from "lucide-react";

export interface ProfileCardProps {
  avatarUrl?: string;
  name?: string;
  role?: string;
  location?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  email?: string;
  className?: string;
}

export default function ProfileCard({
  avatarUrl = "/hero-profile.png",
  name = "Ilhan Haffiyan Juldan",
  role = "Frontend Developer & UI/UX Designer",
  location = "Bandung, Indonesia",
  githubUrl = "https://github.com/ilhanhj",
  linkedinUrl = "https://linkedin.com/in/ilhan-juldan",
  instagramUrl = "https://instagram.com/ilhanjuldan",
  email = "ilhanzuldan11@gmail.com",
  className = ""
}: ProfileCardProps) {
  const { language, t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Parallax 3D Tilt Values
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for 3D physics tilt
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), {
    stiffness: 300,
    damping: 30
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 300,
    damping: 30
  });

  // Dynamic light sheen position
  const sheenX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const sheenY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = (e.clientX - rect.left) / width - 0.5;
    const y = (e.clientY - rect.top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDownloadCV = () => {
    const feedback = document.createElement("div");
    feedback.className =
      "fixed bottom-8 right-8 bg-white/90 backdrop-blur-xl text-black font-mono text-xs px-5 py-3 rounded-2xl shadow-2xl border border-white/20 z-50 flex items-center gap-3 animate-bounce";
    feedback.innerHTML = `<span>⚡</span> <span>${t.cvFeedback || "Downloading Ilhan_Zuldan_CV.pdf..."}</span>`;
    document.body.appendChild(feedback);

    setTimeout(() => {
      feedback.classList.remove("animate-bounce");
      feedback.style.opacity = "0";
      feedback.style.transition = "opacity 0.5s ease";
      setTimeout(() => feedback.remove(), 500);
    }, 2800);
  };

  return (
    <div className={`perspective-1000 w-full max-w-md mx-auto select-none ${className}`}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: "preserve-3d"
        }}
        className="relative w-full rounded-[2rem] border border-white/10 bg-[#0c0c10]/80 backdrop-blur-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden shadow-2xl transition-all duration-300 hover:border-emerald-500/30 group text-left"
      >
        {/* 1. Dynamic Specular Light Sheen Overlay */}
        <motion.div
          style={{
            background: `radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.08) 0%, transparent 60%)`
          }}
          className="absolute inset-0 pointer-events-none z-10"
        />

        {/* 2. Top Digital ID Badge Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 z-20">
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">
              ID: IHJ-2026-BDG // VERIFIED
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest font-semibold">
              {language === "EN" ? "ACTIVE" : "AKTIF"}
            </span>
          </div>
        </div>

        {/* 3. Avatar & Main Profile Details */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 z-20">
          {/* Avatar Container with glowing neon ring */}
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-2xl p-1 bg-gradient-to-tr from-emerald-500/40 via-sky-500/30 to-purple-500/40 border border-white/20 shadow-xl overflow-hidden relative group-hover:scale-105 transition-transform duration-300">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={name}
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              ) : (
                /* Sleek Futuristic Stylized Tech Avatar Graphic */
                <div className="w-full h-full bg-neutral-900 rounded-xl flex flex-col items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/60 via-slate-900 to-indigo-950/80" />
                  <Cpu size={32} className="text-emerald-400 relative z-10 animate-pulse" />
                  <span className="font-mono text-[9px] font-black tracking-widest text-white mt-1 relative z-10">
                    IHJ
                  </span>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500/20 rounded-full blur-md" />
                </div>
              )}
            </div>

            {/* Micro Badge Pin */}
            <div className="absolute -bottom-1 -right-1 p-1 bg-black border border-white/20 rounded-full text-emerald-400 shadow-lg">
              <CheckCircle2 size={12} />
            </div>
          </div>

          {/* User Meta info */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="flex items-center gap-1.5 text-neutral-400 font-mono text-[9px] uppercase tracking-wider">
              <MapPin size={10} className="text-emerald-400" />
              <span>{location}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-sans font-black tracking-tight text-white uppercase mt-1">
              {name}
            </h2>

            <p className="text-xs text-neutral-300 font-sans font-medium mt-1 leading-snug">
              {role}
            </p>

            {/* Localized Status Badge */}
            <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950/40 border border-emerald-500/30 rounded-full text-[9px] font-mono text-emerald-300 uppercase tracking-wide">
              <Sparkles size={9} className="text-emerald-400" />
              <span>{language === "EN" ? "Available for contracts" : "Terbuka untuk proyek"}</span>
            </div>
          </div>
        </div>

        {/* 4. Quick Specs / Toolkit Pill Tags */}
        <div className="flex flex-wrap gap-1.5 justify-center sm:justify-start z-20 border-t border-b border-white/5 py-3">
          {["React", "TypeScript", "Tailwind CSS", "UI/UX Figma", "Motion"].map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-mono text-neutral-300 uppercase tracking-wider hover:border-white/20 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* 5. Primary Action: Prominent Download CV Button */}
        <div className="flex flex-col gap-3 z-20">
          <Magnetic strength={0.2}>
            <button
              onClick={handleDownloadCV}
              className="group relative w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white text-black font-sans text-xs font-black tracking-widest uppercase shadow-xl hover:bg-neutral-100 active:scale-95 transition-all overflow-hidden"
            >
              <div className="absolute inset-0 bg-emerald-400/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out -z-10" />
              <FileText size={14} className="text-black group-hover:rotate-12 transition-transform" />
              <span>{t.cvButton || "Download CV"}</span>
            </button>
          </Magnetic>

          {/* Copy Email quick button */}
          <button
            onClick={handleCopyEmail}
            className="w-full flex items-center justify-between px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-neutral-300 text-[10px] font-mono transition-all"
          >
            <div className="flex items-center gap-2 truncate">
              <Mail size={12} className="text-neutral-400 shrink-0" />
              <span className="truncate">{email}</span>
            </div>
            <div className="flex items-center gap-1 text-emerald-400 font-bold shrink-0 ml-2">
              {copiedEmail ? (
                <>
                  <Check size={11} />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy size={11} className="text-neutral-400" />
                  <span className="text-neutral-400">COPY</span>
                </>
              )}
            </div>
          </button>
        </div>

        {/* 6. Quick Social Links Footer */}
        <div className="flex items-center justify-between pt-2 z-20">
          <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">
            // CONNECT
          </span>

          <div className="flex items-center gap-2">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-neutral-300 hover:text-white transition-all hover:scale-110"
              title="GitHub Profile"
            >
              <Github size={13} />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-neutral-300 hover:text-white transition-all hover:scale-110"
              title="LinkedIn Profile"
            >
              <Linkedin size={13} />
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-neutral-300 hover:text-white transition-all hover:scale-110"
              title="Instagram Profile"
            >
              <Instagram size={13} />
            </a>
            <a
              href={`mailto:${email}`}
              className="p-2.5 bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-neutral-300 hover:text-white transition-all hover:scale-110"
              title="Send Direct Email"
            >
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
