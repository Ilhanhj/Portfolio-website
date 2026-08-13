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
  heroBadge: string;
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
  commTag: string;
  commTitle: string;
  lang1Name: string;
  lang1Level: string;
  lang2Name: string;
  lang2Level: string;
  commSubtext: string;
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
    portfolioVer: "PORTFOLIO ",
    botButton: "Ask Me",
    cvButton: "Download CV",
    cvFeedback: "Simulating CV Download (Ilhan_Zuldan_CV.pdf)",
    navHome: "Home",
    navAbout: "About",
    navProjects: "Works",
    navContact: "Contact",
    hireMe: "Hire Me",

    // Hero
    heroBadge: "Available For New Projects // Bandung, ID",
    heroSub: "You bring the vision, and I build the experience. I design and code beautifully simple things, and I genuinely love what I do. Just simple like that!",
    heroRole: "Web Developer & Next.js Specialist",
    cmdButton: "Initiate AI Assistant",
    locationLabel: "location",
    locationValue: "Bandung, Indonesia",
    availabilityLabel: "availability",
    availabilityValue: "● Active For Projects",
    scrollExplore: "scroll to explore",

    // About Section
    aboutTag: "// ABOUT ME",
    aboutTitle: "BACKGROUND",
    philosophyTag: "CORE PHILOSOPHY",
    hiTitle: "BUILDING DIGITAL PRODUCTS WITH PURPOSE & PRECISION",
    bioParagraph: "Web developer specialized in Next.js, React, and modern UI architectures. Focused on crafting fast, accessible, and intuitive user experiences that scale.",
    metricsTag: "EXPERIENCE",
    metric1Label: "JOURNEY",
    experienceTitle: "Practical Experience",
    experienceParagraph: "Built hands-on expertise through an internship, client freelance work, and custom web products.",
    tagInternship: "Industry Internship",
    tagFreelance: "Freelance Client Work",
    tagPersonal: "Personal Builds & Projects",
    metric2Label: "COMPLETED WORKS",
    metric3Label: "CLIENT SATISFACTION",
    toolkitTag: "TOOLKIT",
    processTag: "ENGINEERING FOCUS",
    commTag: "LANGUAGES & COMMUNICATION",
    commTitle: "Languages & Communication",
    lang1Name: "English",
    lang1Level: "Fluent",
    lang2Name: "Indonesian",
    lang2Level: "Native",
    commSubtext: "Fluent in code, native in human connection. Translating complex logic into clear communication",
    process1Title: "UI/UX Precision",
    process1Desc: "Building clean, responsive React & Next.js interfaces translated directly from design.",
    process2Title: "High Performance",
    process2Desc: "Optimized for fast page loads, lightweight bundles, and smooth 60fps interactions.",
    process3Title: "Scalable Code",
    process3Desc: "Clean, maintainable full-stack architecture built for long-term growth.",

    // Bento Projects
    worksTag: "// FEATURED WORKS",
    worksTitle: "PROJECTS",
    deeperTag: "// DEEPER PORTFOLIO",
    deeperTitle: "Looking for more custom products?",
    deeperDesc: "Browse fully documented source specifications, product stats, and responsive designs inside the exhibition room.",
    exploreAllBtn: "Explore All Work",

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
    portfolioVer: "PORTOFOLIO",
    botButton: "Ask Me",
    cvButton: "Unduh CV",
    cvFeedback: "Mengekstrak berkas CV (Ilhan_Zuldan_CV.pdf)",
    navHome: "Beranda",
    navAbout: "Tentang",
    navProjects: "Karya",
    navContact: "Kontak",
    hireMe: "Rekrut Saya",

    // Hero
    heroBadge: "Terbuka Untuk Proyek Baru // Bandung, ID",
    heroSub: "Anda membawa visi, dan saya membangun pengalamannya. Saya merancang dan mengodekan hal-hal yang indah dan sederhana, serta sangat mencintai apa yang saya lakukan. Sesederhana itu!",
    heroRole: "Web Developer & Spesialis Next.js",
    cmdButton: "Buka AI Asisten",
    locationLabel: "lokasi",
    locationValue: "Bandung, Indonesia",
    availabilityLabel: "ketersediaan",
    availabilityValue: "● Terbuka Untuk Proyek",
    scrollExplore: "gulir untuk menjelajah",

    // About Section
    aboutTag: "// TENTANG SAYA",
    aboutTitle: "LATAR BELAKANG",
    philosophyTag: "FILOSOFI UTAMA",
    hiTitle: "MEMBANGUN PRODUK DIGITAL YANG PRESISI & BERDAMPAT",
    bioParagraph: "Web Developer berfokus pada Next.js, React, dan arsitektur antarmuka modern. Mengutamakan pengalaman pengguna yang cepat, terstruktur, dan intuitif.",
    metricsTag: "PENGALAMAN",
    metric1Label: "PERJALANAN",
    experienceTitle: "Pengalaman Praktis",
    experienceParagraph: "Mengembangkan keterampilan nyata melalui magang, proyek lepas klien, dan pembuatan aplikasi web mandiri.",
    tagInternship: "Magang Industri",
    tagFreelance: "Proyek Freelance Klien",
    tagPersonal: "Proyek Pribadi & Perkuliahan",
    metric2Label: "PROYEK SELESAI",
    metric3Label: "KEPUASAN KLIEN",
    toolkitTag: "ALAT & TEKNOLOGI",
    processTag: "FOKUS REKAYASA",
    commTag: "BAHASA & KOMUNIKASI",
    commTitle: "Bahasa & Komunikasi",
    lang1Name: "Bahasa Inggris",
    lang1Level: "Fasih (Fluent)",
    lang2Name: "Bahasa Indonesia",
    lang2Level: "Penutur Asli (Native)",
    commSubtext: "Fasih dalam kode, alami dalam hubungan manusia. Menerjemahkan logika kompleks menjadi komunikasi yang jelas",
    process1Title: "Presisi UI/UX",
    process1Desc: "Membangun antarmuka React & Next.js yang bersih, responsif, dan presisi.",
    process2Title: "Performa Tinggi",
    process2Desc: "Dioptimalkan untuk kecepatan muat tinggi dan interaksi 60fps yang mulus.",
    process3Title: "Kode Terstruktur",
    process3Desc: "Arsitektur full-stack yang bersih, rapi, dan mudah dikembangkan.",

    // Bento Projects
    worksTag: "// KARYA UNGGULAN",
    worksTitle: "PROYEK & PRODUK PILIHAN",
    deeperTag: "// PORTOFOLIO LENGKAP",
    deeperTitle: "Mencari lebih banyak produk kustom?",
    deeperDesc: "Jelajahi dokumentasi sumber, statistik produk, dan desain responsif di ruang eksibisi interaktif.",
    exploreAllBtn: "Jelajahi Semua Karya",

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
