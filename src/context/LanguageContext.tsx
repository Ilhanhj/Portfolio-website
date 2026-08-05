/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, ReactNode } from "react";

export type Language = "EN" | "ID";

export interface Translations {
  // Nav & Header
  portfolioVer: string;
  botButton: string;
  cvButton: string;
  cvFeedback: string;
  navHome: string;
  navAbout: string;
  navProjects: string;
  navContact: string;
  hireMe: string;
  
  // Hero
  heroSub: string;
  heroRole: string;
  cmdButton: string;
  locationLabel: string;
  locationValue: string;
  availabilityLabel: string;
  availabilityValue: string;
  scrollExplore: string;

  // About Section
  aboutTag: string;
  aboutTitle: string;
  philosophyTag: string;
  hiTitle: string;
  bioParagraph: string;
  metricsTag: string;
  metric1Label: string;
  metric2Label: string;
  metric3Label: string;
  toolkitTag: string;
  processTag: string;
  process1Title: string;
  process1Desc: string;
  process2Title: string;
  process2Desc: string;
  process3Title: string;
  process3Desc: string;

  // Bento Projects
  worksTag: string;
  worksTitle: string;
  deeperTag: string;
  deeperTitle: string;
  deeperDesc: string;
  exploreAllBtn: string;

  // All Projects View
  archiveTitle: string;
  archiveSubtitle: string;
  backToHome: string;
  searchPlaceholder: string;
  allSolutions: string;
  webSolutions: string;
  mobileSolutions: string;
  noResults: string;
  inspectionPreview: string;
  productSummary: string;
  targetTooling: string;
  releaseStage: string;
  licenseLabel: string;
  exploreSource: string;
  browseLive: string;

  // Terminal / AI Chatbot
  aiTitle: string;
  aiStatus: string;
  aiWelcome: string;
  askPlaceholder: string;
  quickPrompt1: string;
  quickPrompt1Text: string;
  quickPrompt2: string;
  quickPrompt2Text: string;
  quickPrompt3: string;
  quickPrompt3Text: string;
  quickPrompt4: string;
  quickPrompt4Text: string;

  // Footer
  nextDest: string;
  ctaHeading: string;
  ctaSubheading: string;
  localTimeLabel: string;
  statusText: string;
  clickToCopy: string;
  copiedText: string;
  codedWith: string;
  rightsPreserved: string;
}

const translations: Record<Language, Translations> = {
  EN: {
    // Nav & Header
    portfolioVer: "ILHAN H. JULDAN // V3 PORTFOLIO",
    botButton: "Ask Me",
    cvButton: "Download CV",
    cvFeedback: "Simulating CV Download (Ilhan_Zuldan_CV.pdf)",
    navHome: "Home",
    navAbout: "About",
    navProjects: "Works",
    navContact: "Contact",
    hireMe: "Hire Me",

    // Hero
    heroSub: "I am a Frontend Developer & UI/UX Designer meticulously building highly digital, pixel-perfect, and motion-rich visual web interfaces.",
    heroRole: "Frontend Developer & UI/UX Designer",
    cmdButton: "Initiate AI Clone",
    locationLabel: "current location",
    locationValue: "Indonesia",
    availabilityLabel: "availability",
    availabilityValue: "● Active For Projects",
    scrollExplore: "scroll to explore",

    // About Section
    aboutTag: "// COMPREHENSIVE ABOUT",
    aboutTitle: "BACKGROUND & METHODOLOGY",
    philosophyTag: "PHILOSOPHY",
    hiTitle: "Hi, I'm Ilhan —",
    bioParagraph: "A passionate Creative Developer & UI/UX Designer specializing in building high-end digital experiences. I merge technical precision with aesthetic elegance to craft software that feels alive.",
    metricsTag: "METRICS",
    metric1Label: "YEARS EXP",
    metric2Label: "COMPLETED WORKS",
    metric3Label: "CLIENT SATISFACTION",
    toolkitTag: "TOOLKIT",
    processTag: "PROCESS",
    process1Title: "01 / Architecture & UI Strategy",
    process1Desc: "Designing system layout hierarchies, typography scales, and modular design tokens prior to code implementation.",
    process2Title: "02 / Interactive Engineering",
    process2Desc: "Building fluid component architectures with React, TypeScript, and Tailwind CSS powered by motion physics.",
    process3Title: "03 / Optimization & Polish",
    process3Desc: "Fine-tuning performance metrics, accessibility contrast, micro-interactions, and visual responsiveness.",

    // Bento Projects
    worksTag: "// FEATURED WORKS",
    worksTitle: "SELECTED PROJECTS & PRODUCTS",
    deeperTag: "// DEEPER PORTFOLIO",
    deeperTitle: "Looking for more custom products?",
    deeperDesc: "Browse fully documented source specifications, product stats, and responsive designs inside the exhibition room.",
    exploreAllBtn: "Explore All Work (6)",

    // All Projects View
    archiveTitle: "EXHIBITION ARCHIVE",
    archiveSubtitle: "// COMPLETE CATALOG OF DIGITAL PRODUCTS, DESIGN SYSTEMS & INTERACTIVE PLATFORMS",
    backToHome: "Back to Showcase",
    searchPlaceholder: "Search specs, platforms, stacks...",
    allSolutions: "All Solutions",
    webSolutions: "Web Solutions",
    mobileSolutions: "Mobile Solutions",
    noResults: "// NO RECOGNIZED REPOS MATCH YOUR SEARCH",
    inspectionPreview: "INSPECTION PREVIEW",
    productSummary: "// Product summary",
    targetTooling: "// Target Tooling System",
    releaseStage: "PRODUCTION READY",
    licenseLabel: "MIT / PROPRIETARY",
    exploreSource: "Explore Source",
    browseLive: "Browse Live",

    // Terminal / AI Chatbot
    aiTitle: "Ilhan AI",
    aiStatus: "online assistant",
    aiWelcome: "Hello! I'm Ilhan's AI Clone. I know everything about his active works, workflows, and development toolkit. How can I facilitate your team's vision today?",
    askPlaceholder: "Ask me anything, e.g. 'What is your core tech stack?'",
    quickPrompt1: "Active Projects",
    quickPrompt1Text: "Show me your featured design projects",
    quickPrompt2: "Core Stack",
    quickPrompt2Text: "What is your main frontend design toolkit?",
    quickPrompt3: "Availability",
    quickPrompt3Text: "Are you open to freelance contracts or full-time roles?",
    quickPrompt4: "About You",
    quickPrompt4Text: "Tell me about your philosophy on creative development",

    // Footer
    nextDest: "// HAVE A PROJECT IN MIND?",
    ctaHeading: "LET'S WORK TOGETHER",
    ctaSubheading: "Got a crazy idea, a complex product, or a design system challenge? Drop me a line and let's build something remarkable.",
    localTimeLabel: "Local Time in Indonesia",
    statusText: "Currently brewing fresh coffee ☕ • Open for Q3/Q4 Projects",
    clickToCopy: "Click to copy email",
    copiedText: "Copied! ✌️",
    codedWith: "Meticulously coded in React with Motion & Tailwind CSS",
    rightsPreserved: "ILHAN H. JULDAN • INDONESIA"
  },

  ID: {
    // Nav & Header
    portfolioVer: "ILHAN H. JULDAN // PORTOFOLIO V3",
    botButton: "Ask Me",
    cvButton: "Unduh CV",
    cvFeedback: "Mengekstrak berkas CV (Ilhan_Zuldan_CV.pdf)",
    navHome: "Beranda",
    navAbout: "Tentang",
    navProjects: "Karya",
    navContact: "Kontak",
    hireMe: "Rekrut Saya",

    // Hero
    heroSub: "Saya seorang Pengembang Frontend & Desainer UI/UX yang membangun antarmuka web interaktif dengan presisi piksel tinggi dan animasi yang halus.",
    heroRole: "Pengembang Frontend & Desainer UI/UX",
    cmdButton: "Buka AI Asisten",
    locationLabel: "lokasi saat ini",
    locationValue: "Indonesia",
    availabilityLabel: "ketersediaan",
    availabilityValue: "● Terbuka Untuk Proyek",
    scrollExplore: "gulir untuk menjelajah",

    // About Section
    aboutTag: "// TENTANG SAYA",
    aboutTitle: "LATAR BELAKANG & METODOLOGI",
    philosophyTag: "FILOSOFI",
    hiTitle: "Halo, Saya Ilhan —",
    bioParagraph: "Pengembang Kreatif & Desainer UI/UX yang berdedikasi menciptakan pengalaman digital kelas atas. Saya memadukan presisi teknis dengan estetika modern untuk menghadirkan perangkat lunak yang hidup.",
    metricsTag: "METRIK",
    metric1Label: "TAHUN PENGALAMAN",
    metric2Label: "PROYEK SELESAI",
    metric3Label: "KEPUASAN KLIEN",
    toolkitTag: "ALAT & TEKNOLOGI",
    processTag: "PROSES KERJA",
    process1Title: "01 / Arsitektur & Strategi UI",
    process1Desc: "Merancang hirarki tata letak sistem, skala tipografi, dan token desain modular sebelum implementasi kode.",
    process2Title: "02 / Rekayasa Interaktif",
    process2Desc: "Membangun arsitektur komponen responsif menggunakan React, TypeScript, dan Tailwind CSS dengan fisika animasi mutakhir.",
    process3Title: "03 / Optimasi & Penyempurnaan",
    process3Desc: "Mengoptimalkan performa, kontras aksesibilitas, mikro-interaksi, dan ketajaman tata letak visual.",

    // Bento Projects
    worksTag: "// KARYA UNGGULAN",
    worksTitle: "PROYEK & PRODUK PILIHAN",
    deeperTag: "// PORTOFOLIO LENGKAP",
    deeperTitle: "Mencari lebih banyak produk kustom?",
    deeperDesc: "Jelajahi dokumentasi sumber, statistik produk, dan desain responsif di ruang eksibisi interaktif.",
    exploreAllBtn: "Jelajahi Semua Karya (6)",

    // All Projects View
    archiveTitle: "ARSIP EKSIBISI",
    archiveSubtitle: "// KATALOG LENGKAP PRODUK DIGITAL, SISTEM DESAIN & PLATFORM INTERAKTIF",
    backToHome: "Kembali ke Beranda",
    searchPlaceholder: "Cari spesifikasi, platform, teknologi...",
    allSolutions: "Semua Solusi",
    webSolutions: "Solusi Web",
    mobileSolutions: "Aplikasi Mobile",
    noResults: "// TIDAK ADA REPOSITORI YANG COCOK DENGAN PENCARIAN",
    inspectionPreview: "PREVIEW INSPEKSI",
    productSummary: "// Ringkasan Produk",
    targetTooling: "// Alat & Teknologi Utama",
    releaseStage: "SIAP PRODUKSI",
    licenseLabel: "MIT / PROPRIETARI",
    exploreSource: "Lihat Kode Sumber",
    browseLive: "Buka Aplikasi Live",

    // Terminal / AI Chatbot
    aiTitle: "Ilhan AI",
    aiStatus: "asisten online",
    aiWelcome: "Halo! Saya Kloning AI Ilhan. Saya mengetahui semua tentang proyek aktif, alur kerja, dan teknologi yang dikuasai Ilhan. Ada yang bisa saya bantu hari ini?",
    askPlaceholder: "Tanyakan apa saja, contoh: 'Apa saja teknologi utamamu?'",
    quickPrompt1: "Proyek Aktif",
    quickPrompt1Text: "Tampilkan proyek desain unggulanmu",
    quickPrompt2: "Teknologi Utama",
    quickPrompt2Text: "Apa saja perangkat utama pengembangannya?",
    quickPrompt3: "Ketersediaan",
    quickPrompt3Text: "Apakah kamu menerima kontrak freelance atau posisi full-time?",
    quickPrompt4: "Filosofi",
    quickPrompt4Text: "Ceritakan filosofimu tentang pengembangan kreatif",

    // Footer
    nextDest: "// ADA PROYEK DALAM PIKIRAN?",
    ctaHeading: "MARI BEKERJA SAMA",
    ctaSubheading: "Punya ide menarik, produk kompleks, atau tantangan desain sistem? Kirim pesan dan mari ciptakan sesuatu yang luar biasa.",
    localTimeLabel: "Waktu Lokal di Indonesia",
    statusText: "Sedang menyeduh kopi segar ☕ • Terbuka Proyek Q3/Q4",
    clickToCopy: "Klik untuk salin email",
    copiedText: "Tersalin! ✌️",
    codedWith: "Dirancang presisi menggunakan React, Motion & Tailwind CSS",
    rightsPreserved: "ILHAN H. JULDAN • INDONESIA"
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("EN");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "EN" ? "ID" : "EN"));
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
