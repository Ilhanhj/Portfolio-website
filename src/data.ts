/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Skill } from './types.ts';
import { projects } from './data/projects.ts';

export const PROJECTS_DATA = projects;

export const SKILLS_DATA: Skill[] = [
  // Core Languages
  { name: "TypeScript", category: "core", level: 5 },
  { name: "JavaScript (ES6+)", category: "core", level: 5 },
  { name: "CSS3 / HTML5", category: "core", level: 5 },
  
  // Frameworks
  { name: "React 19", category: "framework", level: 5 },
  { name: "Next.js", category: "framework", level: 5 },
  { name: "Express / Node.js", category: "framework", level: 4 },
  { name: "Flutter", category: "framework", level: 4 },
  
  // Creative & Interactive
  { name: "Tailwind CSS", category: "creative", level: 5 },
  
  // Tools & Workflows
  { name: "Figma", category: "tool", level: 5 },
  { name: "WordPress", category: "tool", level: 4 },
  { name: "Git / CI CD", category: "tool", level: 4 }
];

export const TERMINAL_QUICK_COMMANDS = [
  { label: "Help Guide", cmd: "/help" },
  { label: "List Projects", cmd: "/projects" },
  { label: "About Ilhan", cmd: "/about" },
  { label: "How to Hire", cmd: "How can I collaborate or hire you?" },
];
