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

  // Initialize Gemini AI Client securely
  // Checking if the GEMINI_API_KEY env is set. If not, we will still allow the app to boot, 
  // but report missing key errors gracefully.
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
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
- Name: Ilhan
- Roles: Frontend Developer & English Tutor
- Stack: React, Next.js, TypeScript, Tailwind CSS, Framer Motion, React Native, Vite, Node.js
- Featured Works: Omni Studio (Agency Web), Kallos (E-Commerce), Synergy (Workspace Mobile App), Aura Sound (Wellness App)
- Contact / Hiring: Open for full-time remote engineering roles, freelance design systems, and creative dev contracts. Mail: ilhanzuldan11@gmail.com
`;

  // API Chat Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      if (!ai) {
        // Fallback response when GEMINI_API_KEY is not configured
        const lower = message.toLowerCase();
        let reply = "I'm Ilhan's digital portfolio assistant 🚀 Ask me anything about my frontend development experience, Next.js tech stack, or featured projects!";
        if (lower.includes("hobby") || lower.includes("personal") || lower.includes("hobi") || lower.includes("coffee") || lower.includes("run") || lower.includes("book")) {
          reply = "I keep my focus strictly on frontend engineering and digital design 🚀 What would you like to know about my Next.js projects or tech stack?";
        } else if (lower.includes("project") || lower.includes("work") || lower.includes("portfolio") || lower.includes("build")) {
          reply = "I've built featured products like Omni Studio, Kallos E-Commerce, Synergy Workspace App, and Aura Sound 🚀 Check out the Works section for detailed specs!";
        } else if (lower.includes("stack") || lower.includes("tech") || lower.includes("react") || lower.includes("next")) {
          reply = "My primary stack includes React, Next.js, TypeScript, Tailwind CSS, and Framer Motion for crafting high-performance interactive UIs 💡";
        } else if (lower.includes("contact") || lower.includes("email") || lower.includes("hire") || lower.includes("collab")) {
          reply = "I'm open for freelance contracts and full-time remote engineering roles. Feel free to drop a line at ilhanzuldan11@gmail.com ✌️";
        }

        return res.json({ text: reply });
      }

      // Convert history to structure compatible with @google/genai chats if provided
      const chat = ai.chats.create({
        model: "gemini-3.5-flash",
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.8,
        }
      });

      // Simple implementation of sending the message
      const response = await chat.sendMessage({ message: message });
      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini Chat API Error:", error);
      res.status(500).json({ error: error?.message || "An error occurred while generating response" });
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
