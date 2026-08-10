/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types.ts";
import { useLanguage } from "../context/LanguageContext.tsx";
import { X, Sparkles, Send } from "lucide-react";

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_PROMPTS = [
  { label: "Featured Works 🚀", text: "What portfolio projects have you built?" },
  { label: "Tech Stack 💡", text: "What is your main frontend tech stack?" },
  { label: "Experience 💻", text: "Tell me about your background in frontend development." },
  { label: "Hire / Contact ✉️", text: "How can we collaborate or hire you for a project?" }
];

const ILHAN_AVATAR = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop";

export default function TerminalModal({ isOpen, onClose }: TerminalModalProps) {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isPending, setIsPending] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize warm welcoming prompt on open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeText = "Hey! I'm Ilhan's digital portfolio assistant ✌️ Ask me anything about my frontend development projects, Next.js tech stack, or engineering experience!";

      setMessages([
        {
          id: "welcome",
          sender: "bot",
          text: welcomeText,
          timestamp: new Date()
        }
      ]);
    }
  }, [isOpen]);

  // Focus input automatically
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  // Always keep scroll aligned
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending]);

  const handleMessageSubmit = async (messageText: string) => {
    const trimmed = messageText.trim();
    if (!trimmed || isPending) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: trimmed,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsPending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: trimmed
        })
      });

      const data = await response.json();
      const replyText = data.text || (language === "EN" ? "I'm Ilhan's digital portfolio assistant 🚀 Ask me about my Next.js & Flutter projects, tech stack, or hiring opportunities!" : "I'm Ilhan's digital portfolio assistant 🚀 Ask me about my Next.js & Flutter projects, tech stack, or hiring opportunities!");

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: replyText,
          timestamp: new Date()
        }
      ]);
      setIsPending(false);

    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: "I'm Ilhan's digital portfolio assistant 🚀 Ask me about my Next.js & Flutter projects, tech stack, or hiring opportunities!",
          timestamp: new Date()
        }
      ]);
      setIsPending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleMessageSubmit(inputValue);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl"
        >
          {/* Main Modern Glassmorphic Chat Widget Container */}
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="w-full max-w-xl h-[620px] rounded-[2.5rem] bg-[#0d0d18]/90 border border-amber-400/30 shadow-[0_25px_70px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden font-sans text-xs text-neutral-200 backdrop-blur-2xl relative"
          >
            {/* Ambient Mesh Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-rose-500/10 to-emerald-500/10 animate-pulse pointer-events-none" />

            {/* Header */}
            <div className="relative z-10 w-full px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/40 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={ILHAN_AVATAR}
                    alt="Ilhan Juldan"
                    className="w-10 h-10 rounded-full object-cover border-2 border-amber-400/40 shadow-lg"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#0d0d18] rounded-full animate-pulse" />
                </div>

                <div className="text-left flex flex-col">
                  <h3 className="font-bold text-base text-white tracking-tight flex items-center gap-1.5">
                    <span>Ask Me</span>
                    <Sparkles size={14} className="text-amber-400" />
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-amber-300 font-mono font-medium">
                      Online • Indonesia
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 text-neutral-400 hover:text-white transition-all active:scale-95 shadow-md"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Bubbles Container */}
            <div className="relative z-10 flex-1 p-6 overflow-y-auto space-y-4 text-left scrollbar-thin scrollbar-thumb-white/10">
              {messages.map((m) => {
                const isUser = m.sender === "user";
                const isSystem = m.sender === "system";

                if (isSystem) {
                  return (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-2 px-4 self-center mx-auto text-[11px] text-amber-400/90 bg-amber-500/10 rounded-full border border-amber-500/20 max-w-xs font-mono"
                    >
                      {m.text}
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 20 }}
                    className={`flex items-start gap-2.5 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                  >
                    {!isUser && (
                      <img
                        src={ILHAN_AVATAR}
                        alt="Ilhan"
                        className="w-7 h-7 rounded-full object-cover border border-amber-400/30 shrink-0 mt-1 shadow-sm"
                      />
                    )}

                    <div className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
                      <span className="text-[10px] text-amber-300/80 font-mono mb-1 px-1">
                        {isUser ? "You" : "Ilhan"}
                      </span>
                      <div
                        className={`px-4 py-3 rounded-2xl text-xs sm:text-sm font-sans leading-relaxed shadow-lg ${
                          isUser
                            ? "bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 text-black font-semibold rounded-tr-xs"
                            : "bg-white/10 border border-white/10 text-neutral-100 rounded-tl-xs backdrop-blur-md"
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Typing Indicator */}
              {isPending && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2.5 max-w-[80%]"
                >
                  <img
                    src={ILHAN_AVATAR}
                    alt="Ilhan"
                    className="w-7 h-7 rounded-full object-cover border border-amber-400/30 shrink-0 mt-1"
                  />
                  <div className="flex flex-col items-start">
                    <span className="text-[10px] text-amber-300/80 font-mono mb-1 px-1">Ilhan</span>
                    <div className="flex items-center gap-1.5 px-4 py-3 bg-white/10 border border-white/10 rounded-2xl rounded-tl-xs backdrop-blur-md">
                      <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: "180ms" }} />
                      <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "360ms" }} />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={logEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="relative z-10 px-6 py-2.5 border-t border-white/10 flex flex-wrap items-center gap-2 bg-black/20 backdrop-blur-md">
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleMessageSubmit(prompt.text)}
                  disabled={isPending}
                  className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-gradient-to-r hover:from-amber-200 hover:to-rose-200 hover:text-black text-[11px] font-sans text-neutral-300 transition-all active:scale-95 disabled:pointer-events-none disabled:opacity-30 shadow-sm"
                >
                  {prompt.label}
                </button>
              ))}
            </div>

            {/* Input Form Bar */}
            <div className="relative z-10 p-4 bg-black/40 border-t border-white/10 flex items-center gap-3 backdrop-blur-md">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                disabled={isPending}
                placeholder="Ask about projects, tech stack, hiring..."
                className="flex-1 bg-white/5 hover:bg-white/10 rounded-2xl px-4 py-3 text-xs sm:text-sm outline-none focus:ring-1 focus:ring-amber-400/50 text-white placeholder-neutral-500 transition-all border border-white/10 disabled:opacity-50 font-sans"
              />

              <button
                onClick={() => handleMessageSubmit(inputValue)}
                disabled={isPending || !inputValue.trim()}
                className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 text-black hover:scale-105 transition-all active:scale-95 disabled:opacity-40 flex items-center justify-center shrink-0 shadow-xl"
              >
                <Send size={14} strokeWidth={2.5} />
              </button>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
