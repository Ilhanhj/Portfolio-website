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
  experienceTitle: string;
  experienceParagraph: string;
  tagInternship: string;
  tagFreelance: string;
  tagPersonal: string;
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
    portfolioVer: "PORTFOLIO // V3.0",
    botButton: "Ask Me",
    cvButton: "Download CV",
    cvFeedback: "Simulating CV Download (Ilhan_Zuldan_CV.pdf)",
    navHome: "Home",
    navAbout: "About",
    navProjects: "Works",
    navContact: "Contact",
    hireMe: "Hire Me",

    // Hero
    heroSub: "Web Developer based in Bandung, Indonesia. Crafting high-performance web applications using Next.js, React, and Flutter — if you can dream it, I can make it.",
    heroRole: "Web Developer & Next.js Specialist",
    cmdButton: "Initiate AI Assistant",
    locationLabel: "location",
    locationValue: "Bandung, Indonesia",
    availabilityLabel: "availability",
    availabilityValue: "● Active For Projects",
    scrollExplore: "scroll to explore",

    // About Section
    aboutTag: "// ABOUT ME",
    aboutTitle: "BACKGROUND & PHILOSOPHY",
    philosophyTag: "CORE PHILOSOPHY",
    hiTitle: "IF YOU CAN DREAM IT, I CAN MAKE IT —",
    bioParagraph: "I'm a Web Developer based in Bandung, Indonesia, specializing in Next.js and modern frontend architectures. When I'm not crafting fluid user interfaces or writing clean code, you'll find me running around town, clearing my mind for the next big build.",
    metricsTag: "EXPERIENCE",
    metric1Label: "JOURNEY",
    experienceTitle: "Practical Experience",
    experienceParagraph: "Built hands-on expertise through an internship, a client freelance project, and personal web products during college.",
    tagInternship: "Industry Internship",
    tagFreelance: "Freelance Client Work",
    tagPersonal: "Personal Builds & Projects",
    metric2Label: "COMPLETED WORKS",
    metric3Label: "CLIENT SATISFACTION",
    toolkitTag: "TOOLKIT",
    processTag: "ENGINEERING FOCUS",
    process1Title: "Performance & Precision",
    process1Desc: "Building pixel-perfect web applications with clean component architecture, 60fps motion physics, and instant responsiveness.",
    process2Title: "Design System Architecture",
    process2Desc: "Translating complex functional requirements into intuitive, cohesive UI systems with responsive layouts and crisp typography.",
    process3Title: "User Experience Craft",
    process3Desc: "Focusing on human-centric micro-interactions, smooth user flows, and accessible visual ergonomics.",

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
    aiTitle: "Assistant AI",
    aiStatus: "online assistant",
    aiWelcome: "Hello! I'm the digital assistant. I can answer questions about active projects, workflows, and technical stack. How can I help you?",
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
    ctaSubheading: "Got an idea, a complex product, or a design system challenge? Drop a line and let's build something remarkable.",
    localTimeLabel: "Local Time in Indonesia",
    statusText: "Open for Q3/Q4 Projects",
    clickToCopy: "Click to copy email",
    copiedText: "Copied! ✌️",
    codedWith: "Meticulously coded in React with Motion & Tailwind CSS",
    rightsPreserved: "ALL RIGHTS RESERVED • INDONESIA"
  },

  ID: {
    // Nav & Header
    portfolioVer: "PORTOFOLIO // V3.0",
    botButton: "Ask Me",
    cvButton: "Unduh CV",
    cvFeedback: "Mengekstrak berkas CV (Ilhan_Zuldan_CV.pdf)",
    navHome: "Beranda",
    navAbout: "Tentang",
    navProjects: "Karya",
    navContact: "Kontak",
    hireMe: "Rekrut Saya",

    // Hero
    heroSub: "Web Developer berbasis di Bandung, Indonesia. Mengembangkan aplikasi web performa tinggi dengan Next.js, React, dan Flutter — jika kamu bisa memimpikannya, saya bisa membuatnya.",
    heroRole: "Web Developer & Spesialis Next.js",
    cmdButton: "Buka AI Asisten",
    locationLabel: "lokasi",
    locationValue: "Bandung, Indonesia",
    availabilityLabel: "ketersediaan",
    availabilityValue: "● Terbuka Untuk Proyek",
    scrollExplore: "gulir untuk menjelajah",

    // About Section
    aboutTag: "// TENTANG SAYA",
    aboutTitle: "LATAR BELAKANG & FILOSOFI",
    philosophyTag: "FILOSOFI UTAMA",
    hiTitle: "JIKA KAMU BISA MEMIMPIKANNYA, SAYA BISA MEMBUATNYA —",
    bioParagraph: "Saya seorang Web Developer asal Bandung, Indonesia, berfokus pada Next.js dan arsitektur frontend modern. Saat tidak sedang merancang antarmuka yang mulus atau menulis kode bersih, saya biasanya lari keliling kota, menyegarkan pikiran untuk karya berikutnya.",
    metricsTag: "PENGALAMAN",
    metric1Label: "PERJALANAN",
    experienceTitle: "Pengalaman Praktis",
    experienceParagraph: "Mengembangkan keterampilan nyata melalui magang, proyek lepas klien, dan pembuatan berbagai aplikasi web selama masa kuliah.",
    tagInternship: "Magang Industri",
    tagFreelance: "Proyek Freelance Klien",
    tagPersonal: "Proyek Pribadi & Perkuliahan",
    metric2Label: "PROYEK SELESAI",
    metric3Label: "KEPUASAN KLIEN",
    toolkitTag: "ALAT & TEKNOLOGI",
    processTag: "FOKUS REKAYASA",
    process1Title: "Performa & Presisi",
    process1Desc: "Membangun aplikasi web presisi piksel dengan arsitektur komponen bersih, animasi 60fps, dan responsivitas instan.",
    process2Title: "Arsitektur Sistem Desain",
    process2Desc: "Mengubah kebutuhan fungsi kompleks menjadi sistem antarmuka yang intuitif dan terstruktur dengan tata letak responsif.",
    process3Title: "Kualitas Pengalaman Pengguna",
    process3Desc: "Fokus pada mikro-interaksi yang ramah pengguna, alur navigasi yang lancar, dan estetika visual yang nyaman.",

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
    aiTitle: "AI Asisten",
    aiStatus: "asisten online",
    aiWelcome: "Halo! Saya asisten digital. Saya mengetahui tentang proyek aktif, alur kerja, dan teknologi yang dikuasai. Ada yang bisa saya bantu?",
    askPlaceholder: "Tanyakan apa saja, contoh: 'Apa saja teknologi utamamu?'",
    quickPrompt1: "Proyek Aktif",
    quickPrompt1Text: "Tampilkan proyek desain unggulan",
    quickPrompt2: "Teknologi Utama",
    quickPrompt2Text: "Apa saja perangkat utama pengembangannya?",
    quickPrompt3: "Ketersediaan",
    quickPrompt3Text: "Apakah menerima kontrak freelance atau posisi full-time?",
    quickPrompt4: "Filosofi",
    quickPrompt4Text: "Ceritakan filosofi tentang pengembangan kreatif",

    // Footer
    nextDest: "// ADA PROYEK DALAM PIKIRAN?",
    ctaHeading: "MARI BEKERJA SAMA",
    ctaSubheading: "Punya ide menarik, produk kompleks, atau tantangan desain sistem? Kirim pesan dan mari ciptakan sesuatu yang luar biasa.",
    localTimeLabel: "Waktu Lokal di Indonesia",
    statusText: "Terbuka Proyek Q3/Q4",
    clickToCopy: "Klik untuk salin email",
    copiedText: "Tersalin! ✌️",
    codedWith: "Dirancang presisi menggunakan React, Motion & Tailwind CSS",
    rightsPreserved: "HAK CIPTA DILINDUNGI • INDONESIA"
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
