/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { useLanguage, Language } from "../context/LanguageContext.tsx";
import { Globe } from "lucide-react";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const handleSelect = (lang: Language) => {
    if (lang !== language) {
      setLanguage(lang);
    }
  };

  return (
    <div className="relative flex items-center bg-black/40 backdrop-blur-md border border-white/10 p-1 rounded-full text-xs font-mono select-none">
      {/* Globe Icon with subtle rotation micro-animation */}
      <motion.div
        animate={{ rotate: language === "ID" ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="pl-2 pr-1 text-neutral-400"
      >
        <Globe size={12} />
      </motion.div>

      {/* EN Option */}
      <button
        onClick={() => handleSelect("EN")}
        className={`relative px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider transition-colors z-10 uppercase ${
          language === "EN" ? "text-black" : "text-neutral-400 hover:text-white"
        }`}
      >
        {language === "EN" && (
          <motion.div
            layoutId="activeLangPill"
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="absolute inset-0 bg-white rounded-full -z-10 shadow-sm"
          />
        )}
        EN
      </button>

      {/* ID Option */}
      <button
        onClick={() => handleSelect("ID")}
        className={`relative px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider transition-colors z-10 uppercase ${
          language === "ID" ? "text-black" : "text-neutral-400 hover:text-white"
        }`}
      >
        {language === "ID" && (
          <motion.div
            layoutId="activeLangPill"
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="absolute inset-0 bg-white rounded-full -z-10 shadow-sm"
          />
        )}
        ID
      </button>
    </div>
  );
}
