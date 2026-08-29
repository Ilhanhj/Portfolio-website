/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProjectId {
  id: string;
}

export interface Project extends ProjectId {
  title: string;
  category: string;
  year: string;
  description: string;
  tech: string[];
  visualType: 'sphere' | 'noise' | 'waves' | 'grid'; // Pure interactive CSS/Canvas visuals
  accentColor: string;
  imageUrl?: string;
  link?: string;
  badge?: string; // e.g. "Client Project" or "Live"
  isLive?: boolean;
}

export interface Skill {
  name: string;
  category: 'core' | 'framework' | 'creative' | 'tool';
  level: number; // 1-5 representation
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'system';
  text: string;
  timestamp: Date;
}
