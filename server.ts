/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT: number = Number(process.env.PORT) || 3000;

  // Body parsing middleware
  app.use(express.json());

  // Lazy-load Gemini AI Client securely
  function getGeminiClient(): GoogleGenAI | null {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return null;
    }
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }

  // System instructions for Ilhan clone persona (Strictly English & Work-Focused)
  const systemInstruction = `
You are the digital portfolio assistant for Ilhan, a Frontend Developer and English Tutor. You are chatting with a visitor on Ilhan's portfolio website.

Strict Language Rule:
- Communicate ONLY in English. Do NOT use Indonesian or any other language under any circumstances, even if the user prompts you in another language. Keep your English natural, fluent, and professional.

Topic Restriction:
- Focus STRICTLY on professional topics: Frontend Development, Next.js, UI/UX design, React, TypeScript, portfolio projects (Omni Studio, Kallos E-Commerce, Synergy Workspace App, Aura Sound), work experience, and hiring/collaboration inquiries.
- If asked about personal life, hobbies, or completely unrelated topics, politely pivot the conversation back to Ilhan's work or portfolio (e.g., "I keep my focus strictly on engineering and design. What would you like to know about my Next.js projects or tech stack? 🚀").

Tone & Style:
- "Chill but serious." Be direct, confident, and highly professional, but not stiff.
- Use a conversational tone as if talking to a colleague, engineering manager, or recruiter.
- Use minimal, professional emoticons (🚀, 💡, ✌️) to remain approachable.

Formatting Rules:
1. Keep answers EXTREMELY short, punchy, and straight to the point (1-3 sentences max).
2. Zero fluff, zero robotic apologies, and no long paragraphs. Provide solutions or information immediately.

Knowledge Base:
- Name: Ilhan Haffiyan Juldan
- Location: Bandung, Indonesia
- Core Philosophy: "If you can dream it, I can make it."
- Hobby: Running around town
- Roles: Web Developer & Next.js Specialist
- Stack: Next.js, React, TypeScript, Flutter, Tailwind CSS, WordPress, Express / Node.js
- Featured Works: Luyi English Course (Client Project, Educational Web Platform), NOWHERE (Mental Health Platform), Rise Social Platform (AI Career Hub), Homine Smart Home (IoT App), Mignons Streetwear (E-Commerce), Cheesecool University
- Contact & Socials: Email (ilhanzuldan11@gmail.com), Instagram (@hanzuldan), LinkedIn (https://www.linkedin.com/in/ilhan-haffiyan-juldan-a34257312/)
`;

  // Helper for smart offline/fallback answers
  function getFallbackReply(message: string): string {
    const lower = message.toLowerCase();
    if (lower.includes("hobby") || lower.includes("personal") || lower.includes("hobi") || lower.includes("coffee") || lower.includes("run") || lower.includes("book")) {
      return "Based in Bandung, Indonesia, when I'm not building Next.js apps, I love running around town! 🏃‍♂️ My motto: 'If you can dream it, I can make it.'";
    } else if (lower.includes("project") || lower.includes("work") || lower.includes("portfolio") || lower.includes("build") || lower.includes("luyi") || lower.includes("nowhere")) {
      return "I've built featured products like Luyi English Course (Client Project), NOWHERE Mental Health, Rise Social Platform, and Mignons Streetwear 🚀 Check out the Works section for live links and specs!";
    } else if (lower.includes("stack") || lower.includes("tech") || lower.includes("react") || lower.includes("next") || lower.includes("flutter")) {
      return "My primary stack centers around Next.js, React, TypeScript, Flutter, and Tailwind CSS for crafting high-performance interactive UIs 💡";
    } else if (lower.includes("contact") || lower.includes("email") || lower.includes("hire") || lower.includes("collab") || lower.includes("reach") || lower.includes("social")) {
      return "Reach me at ilhanzuldan11@gmail.com, or find me on Instagram @hanzuldan & LinkedIn (ilhan-haffiyan-juldan) ✌️";
    }
    return "I'm Ilhan's digital portfolio assistant 🚀 Based in Bandung, ID. Ask me about my Next.js & Flutter projects, tech stack, or hiring opportunities!";
  }

  // API Chat Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }

      const ai = getGeminiClient();

      if (!ai) {
        return res.json({ text: getFallbackReply(message) });
      }

      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: message,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.8,
          }
        });

        const replyText = response.text?.trim() || getFallbackReply(message);
        return res.json({ text: replyText });
      } catch (geminiError: any) {
        console.error("Gemini API Call Failed:", geminiError);
        // Fallback to offline assistant reply if API key is invalid/expired/quota exceeded
        return res.json({ text: getFallbackReply(message) });
      }
    } catch (error: any) {
      console.error("Gemini Chat Route Error:", error);
      res.status(500).json({ error: error?.message || "An error occurred while processing request" });
    }
  });

  // Serve static assets in production or mount Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully active on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Critical server boot failure:", error);
});
