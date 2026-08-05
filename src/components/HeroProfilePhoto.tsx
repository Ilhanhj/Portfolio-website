/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useLanguage } from "../context/LanguageContext.tsx";
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  Instagram,
  Camera,
  Upload,
  Send,
  MapPin,
  Sparkles
} from "lucide-react";

interface HeroProfilePhotoProps {
  initialPhotoUrl?: string;
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
}

export default function HeroProfilePhoto({
  initialPhotoUrl,
  email = "ilhanzuldan11@gmail.com",
  githubUrl = "https://github.com/ilhanhj",
  linkedinUrl = "https://linkedin.com/in/ilhan-juldan",
  instagramUrl = "https://instagram.com/ilhanjuldan"
}: HeroProfilePhotoProps) {
  const { language } = useLanguage();
  const [photoUrl, setPhotoUrl] = useState<string>(
    initialPhotoUrl ||
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop"
  );
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [inputUrl, setInputUrl] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Smooth Parallax 3D Physics
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 20,
  });

  const sheenX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const sheenY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPhotoUrl(event.target.result as string);
          setShowUploadModal(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      setPhotoUrl(inputUrl.trim());
      setInputUrl("");
      setShowUploadModal(false);
    }
  };

  return (
    <div className="relative w-full max-w-[440px] sm:max-w-[480px] mx-auto select-none perspective-1000">
      {/* Soft Ambient Pastel Glow Backdrop */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/20 via-rose-500/15 to-emerald-500/20 rounded-[3.5rem] blur-3xl pointer-events-none" />

      {/* Main Glassmorphic Card */}
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full rounded-[2.8rem] border border-white/10 bg-[#0c0c14]/85 backdrop-blur-2xl p-4 sm:p-5 shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col gap-4 overflow-hidden group hover:border-amber-400/30 transition-all duration-300 text-left"
      >
        {/* Specular Light Sheen Overlay */}
        <motion.div
          style={{
            background: `radial-gradient(circle at ${sheenX} ${sheenY}, rgba(251,191,36,0.1) 0%, transparent 65%)`,
          }}
          className="absolute inset-0 pointer-events-none z-10"
        />

        {/* 1. Large High-Quality Portrait Photo Container */}
        <div className="relative w-full aspect-[4/4.2] rounded-[2.2rem] overflow-hidden border border-white/10 bg-neutral-950 shadow-inner group-hover:border-amber-400/30 transition-all">
          <img
            src={photoUrl}
            alt="Ilhan Haffiyan Juldan"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95 contrast-105"
            referrerPolicy="no-referrer"
          />

          {/* Vignette Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />

          {/* Photo Top Badge: Location & Status */}
          <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between z-20 pointer-events-none">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-mono text-neutral-200">
              <MapPin size={11} className="text-amber-400" />
              <span>Indonesia</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-emerald-500/30 text-[10px] font-mono text-emerald-400 font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{language === "EN" ? "Available" : "Tersedia"}</span>
            </div>
          </div>

          {/* Quick Photo Upload Trigger (Hover) */}
          <button
            onClick={() => setShowUploadModal(true)}
            className="absolute bottom-3.5 right-3.5 p-2.5 bg-black/75 hover:bg-amber-300 hover:text-black backdrop-blur-md border border-white/20 text-white rounded-2xl transition-all duration-300 opacity-0 group-hover:opacity-100 z-30 shadow-xl flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider"
            title="Change Profile Photo"
          >
            <Camera size={13} />
            <span>Edit Photo</span>
          </button>

          {/* User Name & Title Overlay */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col gap-0.5">
            <h3 className="text-xl sm:text-2xl font-black font-sans text-white uppercase tracking-tight drop-shadow-md">
              Ilhan Haffiyan Juldan
            </h3>
            <p className="text-xs text-amber-200/90 font-mono uppercase tracking-wider flex items-center gap-2">
              <span>Frontend &amp; UI/UX Architect</span>
              <Sparkles size={11} className="text-amber-400" />
            </p>
          </div>
        </div>

        {/* 2. Direct Primary Contact Hub */}
        <div className="flex flex-col gap-2.5 pt-1">
          {/* Main Action Button with Pastel Gradient Hover */}
          <a
            href={`mailto:${email}`}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-5 bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 hover:from-amber-300 hover:to-emerald-300 text-black rounded-2xl text-xs font-sans font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 hover:shadow-[0_0_25px_rgba(251,191,36,0.3)]"
          >
            <Send size={14} className="text-black" />
            <span>{language === "EN" ? "Get In Touch" : "Hubungi Saya"}</span>
          </a>

          {/* Secondary Action: Direct Email Copy Bar */}
          <button
            onClick={handleCopyEmail}
            className="w-full flex items-center justify-between px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/30 rounded-2xl text-neutral-300 text-xs font-mono transition-all group/copy"
          >
            <div className="flex items-center gap-2 truncate">
              <Mail size={13} className="text-amber-400 shrink-0" />
              <span className="truncate text-[11px]">{email}</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-bold shrink-0 ml-2">
              {copiedEmail ? (
                <span className="text-emerald-400 flex items-center gap-1">
                  <Check size={12} />
                  <span>COPIED</span>
                </span>
              ) : (
                <span className="text-neutral-400 group-hover/copy:text-amber-300 flex items-center gap-1">
                  <Copy size={12} />
                  <span>COPY</span>
                </span>
              )}
            </div>
          </button>

          {/* Social Icons Bar */}
          <div className="flex items-center justify-between pt-1">
            <span className="font-mono text-[9px] text-amber-400/70 uppercase tracking-widest">
              // DIRECT CONNECT
            </span>

            <div className="flex items-center gap-2">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-white/5 hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/40 rounded-xl text-neutral-300 hover:text-rose-300 transition-all hover:scale-110 active:scale-95"
                title="GitHub"
              >
                <Github size={14} />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-white/5 hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/40 rounded-xl text-neutral-300 hover:text-sky-300 transition-all hover:scale-110 active:scale-95"
                title="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-white/5 hover:bg-pink-500/20 border border-white/10 hover:border-pink-400/40 rounded-xl text-neutral-300 hover:text-pink-300 transition-all hover:scale-110 active:scale-95"
                title="Instagram"
              >
                <Instagram size={14} />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Change Photo Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0e0e1a] border border-amber-400/30 rounded-3xl p-6 w-full max-w-md text-left flex flex-col gap-5 shadow-2xl relative">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h3 className="text-base font-bold font-sans uppercase tracking-tight text-white flex items-center gap-2">
                <Camera size={16} className="text-amber-400" />
                <span>Update Profile Photo</span>
              </h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="text-neutral-400 hover:text-white font-mono text-xs uppercase"
              >
                ✕ Close
              </button>
            </div>

            <p className="text-xs text-neutral-300 font-sans leading-relaxed">
              Select an image file from your device or paste an image URL to customize your portrait.
            </p>

            <div className="flex flex-col gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center gap-2 text-xs font-mono text-white transition-all uppercase tracking-wider"
              >
                <Upload size={14} className="text-amber-400" />
                <span>Upload From Device</span>
              </button>
            </div>

            <form onSubmit={handleUrlSubmit} className="flex flex-col gap-2 pt-2 border-t border-white/10">
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://example.com/my-photo.jpg"
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-xs text-white outline-none focus:border-amber-400/50 transition-all font-mono placeholder:text-neutral-600"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-black font-mono font-bold text-xs uppercase tracking-wider rounded-2xl transition-all shadow-lg"
                >
                  Set
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
