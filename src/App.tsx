/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { LanguageProvider } from "./context/LanguageContext.tsx";
import AmbientBackground from "./components/AmbientBackground.tsx";
import CustomCursor from "./components/CustomCursor.tsx";
import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import About from "./components/About.tsx";
import BentoProjects from "./components/BentoProjects.tsx";
import AllProjectsView from "./components/AllProjectsView.tsx";
import TerminalModal from "./components/TerminalModal.tsx";
import Footer from "./components/Footer.tsx";
import { AnimatePresence, motion } from "motion/react";

export default function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<"home" | "archive">("home");

  const handleOpenTerminal = () => {
    setIsTerminalOpen(true);
  };

  const handleCloseTerminal = () => {
    setIsTerminalOpen(false);
  };

  const handleNavigateToArchive = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setCurrentView("archive");
  };

  const handleNavigateToHome = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setCurrentView("home");
  };

  return (
    <LanguageProvider>
      <div id="portfolio-v3" className="w-full bg-[#050509] text-white relative font-sans antialiased selection:bg-white selection:text-black min-h-screen flex flex-col">
        {/* 0. Ambient Visuals (Gaussian Blur & Glassmorphism Orbs) */}
        <AmbientBackground />

        {/* 1. Custom Difference Blend Coordinate Cursor */}
        <CustomCursor />

        {/* 2. Global Floating Pill Navbar */}
        <Navbar
          onOpenTerminal={handleOpenTerminal}
          currentView={currentView}
          onNavigateHome={handleNavigateToHome}
        />

        {/* 2. Primary Page Content Modules wrapper (elevated for curtain reveal effect) */}
        <div className="flex-1 w-full flex flex-col relative z-10 bg-[#08080a] shadow-[0_30px_70px_rgba(0,0,0,0.95)]">
          <AnimatePresence mode="wait">
            {currentView === "home" ? (
              <motion.div
                key="home-page"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full flex flex-col"
              >
                {/* Hero Landing Stage */}
                <Hero onOpenTerminal={handleOpenTerminal} />

                {/* Professional Bento Grid About Pillar */}
                <About />

                {/* Selected Projects Grid Catalog */}
                <BentoProjects onExploreAll={handleNavigateToArchive} />
              </motion.div>
            ) : (
              <motion.div
                key="archive-page"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                {/* Dedicated Immersive Interactive Catalogue Page */}
                <AllProjectsView onBack={handleNavigateToHome} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3. Global Dynamic Year Footer bar */}
        <Footer onOpenTerminal={handleOpenTerminal} />

        {/* 4. AI-Powered Chatbot Assistant Panel */}
        <TerminalModal isOpen={isTerminalOpen} onClose={handleCloseTerminal} />
      </div>
    </LanguageProvider>
  );
}
