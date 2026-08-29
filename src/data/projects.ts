/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project } from '../types.ts';

export const projects: Project[] = [
  {
    id: "luyi-english-course",
    title: "Luyi English Course",
    category: "Educational Web Platform",
    year: "2025",
    description: "A production-ready educational web platform built for a local English course. Features include WhatsApp direct messaging integration for lead generation, custom domain configuration, and Vercel Analytics for performance monitoring.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    visualType: "sphere",
    accentColor: "from-emerald-950 via-teal-950 to-black",
    imageUrl: "/projects/project-0.png",
    link: "https://luyienglishcourse.com",
    badge: "Client Project",
    isLive: true
  },
  {
    id: "nowhere-mental-health",
    title: "NOWHERE",
    category: "Mental Health Platform",
    year: "2025",
    description: "A dedicated mental health platform designed to combat student stress and burnout using the DASS-21 assessment. Built with the belief that mental well-being is just as crucial as academic success.",
    tech: ["Next.js", "MongoDB", "Tailwind CSS"],
    visualType: "waves",
    accentColor: "from-emerald-950 via-teal-900 to-black",
    imageUrl: "/projects/project-1.png",
    link: "https://mental-health-platform-pi.vercel.app/"
  },

  {
    id: "rise-social-platform",
    title: "Rise Social Platform",
    category: "AI Career Hub",
    year: "2025",
    description: "An AI-driven career hub empowering Southeast Asian youth. Discover grants, internships, and mentorships through a seamless digital experience.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript"],
    visualType: "sphere",
    accentColor: "from-sky-950 via-indigo-950 to-black",
    imageUrl: "/projects/project-2.png",
    link: "https://risesocial.org/"
  },
  {
    id: "homine-smart-home",
    title: "Homine Smart Home",
    category: "IoT Mobile App",
    year: "2024",
    description: "A smart home controller built for a seamless living experience. Features a futuristic UI, custom themes, and smooth interactions.",
    tech: ["Flutter", "UI/UX", "Dart"],
    visualType: "noise",
    accentColor: "from-rose-950 via-purple-950 to-black",
    imageUrl: "/projects/project-5.png",
    link: "https://github.com/Ilhanhj/smart-home-homine"
  },
  {
    id: "mignons-streetwear",
    title: "Mignons Streetwear",
    category: "E-Commerce",
    year: "2026",
    description: "A premium streetwear e-commerce experience inspired by high-end minimal aesthetics. Built for seamless browsing, offering a luxurious and modern digital storefront.",
    tech: ["React", "Tailwind CSS", "Redux"],
    visualType: "grid",
    accentColor: "from-amber-900 via-neutral-900 to-black",
    imageUrl: "/projects/project-4.png",
    link: "https://mignons-streetwear.vercel.app/"
  },
  {
    id: "cheesecool-university",
    title: "Cheesecool University",
    category: "University Website",
    year: "2024",
    description: "An innovative, student-centered platform empowering students and educators. We build inspiring environments that drive academic excellence, personal growth, and professional development.",
    tech: ["Laravel", "Figma"],
    visualType: "noise",
    accentColor: "from-rose-950 via-purple-950 to-black",
    imageUrl: "/projects/project-3.png",
    link: "https://github.com/Ilhanhj/cheesecool-project"
  }
];
