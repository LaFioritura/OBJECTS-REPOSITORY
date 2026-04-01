import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Robust API key retrieval for Vite (Vercel/GitHub) and AI Studio
const getApiKey = () => {
  try {
    // @ts-ignore
    return import.meta.env.VITE_GEMINI_API_KEY || (typeof process !== 'undefined' ? process.env.GEMINI_API_KEY : '');
  } catch (e) {
    return '';
  }
};

const apiKey = getApiKey();
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Welcome to the Atelier. I am your digital assistant. How can I guide you through our collection?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    // Demo Mode: If no AI is configured, provide mock responses
    if (!ai) {
      setTimeout(() => {
        const mockResponses = [
          "The Atelier archive is currently in read-only mode. Our collection reflects the synthesis of matter and digital form.",
          "Membership tiers like Obsidian and Chrome offer unique access to our structural objects. How can I assist your journey?",
          "Every object in our collection is forged with precision. The 'Matter Synthesis' process ensures permanence.",
          "Our digital assistant is currently operating on local protocols. Connect to the cloud for full cognitive capabilities.",
          "Sophistication is our standard. The collection is evolving as we speak.",
          "Form follows function, but here, form is the function. Explore our 'Matter Series' for more details."
        ];
        const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
        setMessages(prev => [...prev, { role: 'model', text: randomResponse }]);
        setIsLoading(false);
      }, 1500);
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })), { role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction: "You are an AI assistant for 'Atelier', a high-end digital fashion and object archive. Your tone is sophisticated, minimal, and slightly mysterious. You help users understand the membership tiers (Nebula, Obsidian, Chrome, Matter), the collection, and the 'Matter Synthesis' process. Keep responses concise and elegant.",
        }
      });

      const text = response.text;
      if (text) {
        setMessages(prev => [...prev, { role: 'model', text }]);
      }
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "The archive connection is currently unstable. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[calc(100vw-40px)] sm:w-[300px] h-[400px] bg-brand-bg/95 backdrop-blur-xl border border-brand-border shadow-2xl flex flex-col overflow-hidden rounded-lg"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-brand-border flex justify-between items-center bg-brand-ink text-brand-bg">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-bg animate-pulse" />
                  <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-brand-bg/40 animate-ping" />
                </div>
                <span className="font-mono text-[8px] uppercase tracking-[0.4em] font-bold">Atelier Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="opacity-60 hover:opacity-100 transition-opacity p-1">
                <X size={12} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 text-[10px] font-serif italic leading-relaxed transition-all duration-500 ${
                    msg.role === 'user' 
                      ? 'bg-brand-ink/5 border border-brand-border text-brand-ink' 
                      : 'bg-brand-ink text-brand-bg shadow-lg'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="p-2 bg-brand-ink text-brand-bg animate-pulse shadow-md">
                    <Sparkles size={8} className="animate-spin" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-brand-border bg-brand-bg/50">
              <div className="flex gap-2 items-center bg-brand-bg border border-brand-border p-1 focus-within:border-brand-ink transition-colors">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Inquire..."
                  className="flex-1 bg-transparent p-1.5 font-mono text-[8px] uppercase tracking-widest outline-none"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="p-1.5 bg-brand-ink text-brand-bg hover:opacity-80 transition-opacity disabled:opacity-50"
                >
                  <Send size={12} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 md:w-14 md:h-14 bg-brand-ink text-brand-bg rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-500 group relative"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="relative"
            >
              <MessageSquare size={20} />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-brand-bg rounded-full border border-brand-ink animate-bounce" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
};
