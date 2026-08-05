/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Skill } from './types.ts';

export const PROJECTS_DATA: Project[] = [
  {
    id: "omni-studio",
    title: "Omni Studio",
    category: "Creative Agency Website",
    year: "2026",
    description: "An Awwwards-winning flagship interactive studio website presenting bespoke visual products with butter-smooth custom scroll parallax transitions and deep design layouts.",
    tech: ["React", "Vite", "Motion", "Tailwind CSS", "Three.js"],
    visualType: "sphere",
    accentColor: "from-zinc-900 via-neutral-800 to-black",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "kallos-commerce",
    title: "Kallos",
    category: "Minimalist E-Commerce Web",
    year: "2025",
    description: "An editorial luxury fashion e-commerce storefront with customizable responsive bento modules, smooth filter physics, and micro-interaction cart gestures.",
    tech: ["Next.js", "Radix UI", "Tailwind CSS", "Motion"],
    visualType: "grid",
    accentColor: "from-neutral-900 to-stone-900",
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "prism-mail",
    title: "Prism Mail",
    category: "High-Speed Productivity Web",
    year: "2025",
    description: "A lightning-fast email client constructed for power users with robust command palettes, instant keyboard navigation, and custom real-time inbox synchronization rules.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Zustand", "Express"],
    visualType: "grid",
    accentColor: "from-neutral-950 via-zinc-900 to-neutral-900",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "synergy-app",
    title: "Synergy App",
    category: "AI Workspace Mobile App",
    year: "2025",
    description: "An offline-first task scheduler and collaboration tool for iOS and Android. Backed by local SQLite caching, tactile gesture triggers, and native calendar syncing.",
    tech: ["React Native", "TypeScript", "Expo", "Gemini API", "Tailwind CSS"],
    visualType: "noise",
    accentColor: "from-zinc-950 via-zinc-900 to-neutral-950",
    imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "aura-wellness",
    title: "Aura Sound",
    category: "Ambient Soundscapes Mobile App",
    year: "2024",
    description: "A generative soundscape wellness mobile application designed to guide focus. Features fluid canvas feedback, responsive tactile frequency waves, and custom audio layers.",
    tech: ["React Native", "Web Audio API", "Expo", "TypeScript"],
    visualType: "waves",
    accentColor: "from-neutral-950 to-neutral-900",
    imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "apex-wearable",
    title: "Apex Health",
    category: "Real-Time Sport Mobile App",
    year: "2024",
    description: "A comprehensive biometric-tracking companion mobile app designed for active athletes. Syncs with smart rings and watches to display offline-first cardiovascular reports.",
    tech: ["React Native", "Expo", "Reanimated", "D3.js", "TypeScript"],
    visualType: "sphere",
    accentColor: "from-zinc-900 to-black",
    imageUrl: "https://images.unsplash.com/photo-1510519138161-58446232811f?q=80&w=1200&auto=format&fit=crop"
  }
];

export const SKILLS_DATA: Skill[] = [
  // Core Languages
  { name: "TypeScript", category: "core", level: 5 },
  { name: "JavaScript (ES6+)", category: "core", level: 5 },
  { name: "CSS3 / HTML5", category: "core", level: 5 },
  
  // Frameworks
  { name: "React 19", category: "framework", level: 5 },
  { name: "Next.js", category: "framework", level: 5 },
  { name: "Express / Node.js", category: "framework", level: 4 },
  
  // Creative & Interactive
  { name: "Tailwind CSS", category: "creative", level: 5 },
  { name: "Motion (Framer)", category: "creative", level: 5 },
  { name: "WebGL / Three.js", category: "creative", level: 4 },
  { name: "Custom Canvas / SVG", category: "creative", level: 5 },
  
  // Tools & Workflows
  { name: "Figma", category: "tool", level: 5 },
  { name: "Vite / Build Systems", category: "tool", level: 5 },
  { name: "Git / CI CD", category: "tool", level: 4 }
];

export const TERMINAL_QUICK_COMMANDS = [
  { label: "Help Guide", cmd: "/help" },
  { label: "List Projects", cmd: "/projects" },
  { label: "About Ilhan", cmd: "/about" },
  { label: "How to Hire", cmd: "How can I collaborate or hire you?" },
];
