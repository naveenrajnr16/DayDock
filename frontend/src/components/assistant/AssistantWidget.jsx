import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Sparkles, X, Send, RotateCcw, ShieldCheck } from 'lucide-react';
import { api } from '../../services/api';

const QUICK_PROMPTS = [
  "What's on my schedule today?",
  'My upcoming events',
  'How are my milestones going?',
];

export default function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const sendMessage = async (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', text }]);
    setLoading(true);

    try {
      const data = await api.queryAssistant(text);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          text: data?.reply || "I couldn't generate a response right now.",
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'error',
          text: err.message || 'Unable to reach the assistant right now.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleClear = () => {
    if (!loading) setMessages([]);
  };

  return (
    <div className="fixed right-4 bottom-20 lg:right-6 lg:bottom-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[380px] h-[min(460px,calc(100dvh-160px))] max-h-[520px] flex flex-col overflow-hidden rounded-3xl border border-black/[0.08] dark:border-white/[0.12] bg-white/80 dark:bg-[#1C1C1E]/80 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-xl bg-[#0071E3]/12 dark:bg-[#0A84FF]/18 text-[#0071E3] dark:text-[#409CFF] flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                    Schedule Assistant
                  </h3>
                </div>
                <span
                  title="Private events are hidden from AI"
                  className="inline-flex items-center text-[#34C759] dark:text-[#30D158] shrink-0 cursor-help"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    disabled={loading}
                    title="Clear chat"
                    aria-label="Clear chat"
                    className="p-1.5 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/[0.05] dark:hover:text-[#F5F5F7] dark:hover:bg-white/[0.08] disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close assistant"
                  className="p-1.5 rounded-full text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/[0.05] dark:hover:text-[#F5F5F7] dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col justify-center">
                  <p className="text-[13.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] text-center">
                    Ask about your schedule
                  </p>
                  <p className="text-[11.5px] text-[#86868B] dark:text-[#98989D] text-center mt-1 mb-5">
                    Private events stay encrypted and are never sent to AI.
                  </p>
                  <div className="flex flex-col gap-2">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="w-full text-left px-3.5 py-2.5 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.05] hover:bg-black/[0.06] dark:hover:bg-white/[0.09] text-[12.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] transition-all active:scale-[0.98] cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                          msg.role === 'user'
                            ? 'rounded-2xl rounded-br-md bg-[#0071E3] dark:bg-[#0A84FF] text-white whitespace-pre-wrap'
                            : msg.role === 'error'
                              ? 'rounded-2xl rounded-bl-md bg-[#FF3B30]/10 dark:bg-[#FF453A]/15 text-[#D70015] dark:text-[#FF6961] whitespace-pre-wrap'
                              : 'rounded-2xl rounded-bl-md bg-black/[0.05] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-[#F5F5F7]'
                        }`}
                      >
                        {msg.role === 'assistant' ? (
                          <ReactMarkdown
                            components={{
                              p: ({ children }) => (
                                <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>
                              ),
                              strong: ({ children }) => (
                                <strong className="font-semibold text-[#1D1D1F] dark:text-white">
                                  {children}
                                </strong>
                              ),
                              em: ({ children }) => (
                                <em className="italic text-[#6E6E73] dark:text-zinc-400 text-xs">
                                  {children}
                                </em>
                              ),
                              ul: ({ children }) => (
                                <ul className="space-y-1 pl-4 list-disc mb-2 last:mb-0">
                                  {children}
                                </ul>
                              ),
                              ol: ({ children }) => (
                                <ol className="space-y-1 pl-4 list-decimal mb-2 last:mb-0">
                                  {children}
                                </ol>
                              ),
                              li: ({ children }) => (
                                <li className="leading-relaxed">{children}</li>
                              ),
                            }}
                          >
                            {msg.text}
                          </ReactMarkdown>
                        ) : (
                          msg.text
                        )}
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <div className="flex justify-start">
                      <div className="rounded-2xl rounded-bl-md bg-black/[0.05] dark:bg-white/[0.08] px-3.5 py-2.5 inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] animate-bounce" />
                      </div>
                    </div>
                  )}
                  <div ref={endRef} />
                </>
              )}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                disabled={loading}
                className="flex-1 min-h-[40px] px-3.5 py-2 rounded-full bg-black/[0.04] dark:bg-white/[0.07] text-[13.5px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] dark:placeholder:text-[#98989D] outline-none focus:ring-2 focus:ring-[#0071E3]/30 dark:focus:ring-[#0A84FF]/40 transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#1E90FF] text-white flex items-center justify-center shrink-0 disabled:opacity-40 transition-all active:scale-[0.94] cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circular Liquid Glass Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Schedule Assistant' : 'Open Schedule Assistant'}
        className="w-11 h-11 lg:w-12 lg:h-12 rounded-full border border-black/[0.08] dark:border-white/[0.14] bg-white/80 dark:bg-[#1C1C1E]/80 backdrop-blur-2xl text-[#0071E3] dark:text-[#409CFF] shadow-[0_8px_24px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center hover:scale-[1.04] active:scale-[0.94] transition-all cursor-pointer"
      >
        {isOpen ? <X className="w-4 h-4 lg:w-5 lg:h-5" /> : <Sparkles className="w-4 h-4 lg:w-5 lg:h-5" />}
      </button>
    </div>
  );
}
