import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Bot, AlertCircle } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const ai = apiKey
  ? new GoogleGenAI({ apiKey })
  : null;

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function SafetyAIAssistant() {

  const [isOpen, setIsOpen] = useState(false);

  const [input, setInput] = useState('');

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Hello! I am your AI Safety Officer. How can I help you stay safe on the job today?'
    }
  ]);

  const [isLoading, setIsLoading] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {

    if (scrollRef.current) {
      scrollRef.current.scrollTop =
        scrollRef.current.scrollHeight;
    }

  }, [messages]);

  const handleSend = async () => {

    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();

    setInput('');

    setMessages(prev => [
      ...prev,
      { role: 'user', content: userMessage }
    ]);

    setIsLoading(true);

    try {

      if (!ai) {
        throw new Error('API key missing');
      }

      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: `
You are a professional Industrial Safety Officer.

Provide concise and professional safety guidance.

User Question:
${userMessage}

Keep answers under 100 words.
Use bullet points when needed.
`
      });

      const responseText =
        response.text ||
        "Unable to generate response currently.";

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: responseText
        }
      ]);

    } catch (error) {

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content:
            "I'm having trouble connecting to AI safety services right now."
        }
      ]);

    } finally {

      setIsLoading(false);

    }

  };

  return (
    <>
      {/* Floating Button */}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 bg-amber-500 text-black p-4 rounded-full shadow-2xl z-50 flex items-center gap-2 border-2 border-black"
      >

        <Bot size={24} />

        <span className="font-black uppercase text-xs tracking-tight">
          Ask Safety AI
        </span>

      </motion.button>

      {/* Chat Window */}

      <AnimatePresence>

        {isOpen && (

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 left-6 w-96 max-w-[calc(100vw-48px)] h-[500px] bg-black border-2 border-zinc-800 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >

            {/* Header */}

            <div className="bg-zinc-900 p-4 border-b border-zinc-800 flex justify-between items-center">

              <div className="flex items-center gap-3">

                <div className="bg-yellow-500 p-1.5 rounded text-black">
                  <Bot size={18} />
                </div>

                <div>

                  <h3 className="text-sm font-black uppercase tracking-tight text-white">
                    Safety Officer AI
                  </h3>

                  <div className="flex items-center gap-1">

                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />

                    <span className="text-[10px] font-bold text-zinc-500 uppercase">
                      Always Active
                    </span>

                  </div>

                </div>

              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

            </div>

            {/* Messages */}

            <div
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-zinc-800"
            >

              {messages.map((m, i) => (

                <div
                  key={i}
                  className={`flex ${m.role === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                    }`}
                >

                  <div
                    className={cn(
                      "max-w-[85%] p-3 rounded-lg text-xs leading-relaxed",
                      m.role === 'user'
                        ? "bg-yellow-500 text-black font-bold rounded-tr-none"
                        : "bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-tl-none"
                    )}
                  >

                    {m.content}

                  </div>

                </div>

              ))}

              {isLoading && (

                <div className="flex justify-start">

                  <div className="bg-zinc-900 p-3 rounded-lg rounded-tl-none border border-zinc-800">

                    <div className="flex gap-1">

                      <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" />

                      <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:0.2s]" />

                      <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:0.4s]" />

                    </div>

                  </div>

                </div>

              )}

            </div>

            {/* Footer */}

            <div className="px-4 py-2 bg-red-500/5 flex items-center gap-2 border-t border-zinc-800">

              <AlertCircle
                size={12}
                className="text-red-500"
              />

              <p className="text-[9px] font-bold text-zinc-500 uppercase">
                AI advice does not replace official site protocols.
              </p>

            </div>

            {/* Input */}

            <div className="p-4 bg-zinc-900 border-t border-zinc-800">

              <div className="relative">

                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === 'Enter' && handleSend()
                  }
                  placeholder="Ask about safety..."
                  className="w-full bg-black border border-zinc-800 rounded-lg py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-yellow-500 transition-colors placeholder:text-zinc-700"
                />

                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-yellow-500 hover:text-yellow-400 disabled:text-zinc-800 p-2 transition-colors"
                >

                  <Send size={18} />

                </button>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}