import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import {
  X,
  Trash2,
  Minimize2,
  Sparkles,
  ArrowRight,
  Send,
  FileDown,
  Download,
} from "lucide-react";
import avatar from "@/assets/avatar.png";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  suggested_followups?: string[];
  scroll_target?: "about" | "experience" | "tech" | "projects" | "contact" | string | null;
  isError?: boolean;
}

const STARTER_CHIPS = [
  "Who is Rahul?",
  "Download Resume",
  "Tech Stack & Skills",
  "Contact & Availability",
];

const TEASER_MESSAGES = [
  "Hi, I'm Rana AI — ask me about Rahul!",
  "Download Rahul's resume & see skills",
];

// Strips any accidental trailing slash from VITE_RANA_API_URL in Vercel
const API_BASE = (
  import.meta.env.VITE_RANA_API_URL || "http://localhost:8001"
).replace(/\/+$/, "");

export const RanaAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [teaserIndex, setTeaserIndex] = useState(0);
  const [teaserDismissed, setTeaserDismissed] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isWakingServer, setIsWakingServer] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Silent wake-up ping for Render free-tier cold starts as soon as the site loads
  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((res) => {
        if (res.ok) setBackendOnline(true);
      })
      .catch(() => {
        setBackendOnline(false);
      });
  }, []);

  // Teaser bubble timer and rotation
  useEffect(() => {
    if (teaserDismissed) return;

    const timer = setTimeout(() => {
      setShowTeaser(true);
    }, 2000);

    const interval = setInterval(() => {
      setTeaserIndex((prev) => (prev + 1) % TEASER_MESSAGES.length);
    }, 6000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [teaserDismissed]);

  // Auto scroll to bottom
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  const handleScrollToSection = (targetId: string) => {
    const cleanId = targetId.toLowerCase().replace(/[^a-z0-9_-]/g, "");
    const elem = document.getElementById(cleanId);
    if (elem) {
      // Minimize full-screen drawer on mobile so the visitor can see the scrolled section
      if (window.innerWidth < 640) {
        setIsOpen(false);
      }
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    const isDirectResumeRequest =
      query.toLowerCase().includes("download resume") ||
      query.toLowerCase() === "resume";

    // Send only prior turns as history so the current query is not duplicated in the LLM prompt
    const priorHistory = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const userMsg: ChatMessage = { role: "user", content: query };
    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);
    setIsWakingServer(false);

    if (isDirectResumeRequest) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "You can download Rahul's official resume by clicking the button below or using the top navigation bar:",
            sources: ["Rahul_R_Udhand_Resume.pdf"],
            suggested_followups: [
              "What is Rahul's tech stack?",
              "Tell me about Skyllx Technologies internship",
              "What are Rahul's main projects?",
            ],
          },
        ]);
        setIsLoading(false);
      }, 300);
      return;
    }

    // Show a cold-start hint if Render takes more than 4 seconds to wake up
    const wakeNoticeTimer = setTimeout(() => {
      setIsWakingServer(true);
    }, 4000);

    const controller = new AbortController();
    const requestTimeout = setTimeout(() => controller.abort(), 60000);

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          query,
          conversation_history: priorHistory,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();
      setBackendOnline(true);

      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: data.reply || "I couldn't retrieve a response.",
        sources: data.sources || [],
        suggested_followups: data.suggested_followups || [],
        scroll_target: data.scroll_target || null,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Rana AI API Error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Rana AI's backend server is waking up or temporarily unreachable. In the meantime:\n\n**Rahul R Udhand** is an Artificial Intelligence and Backend Developer skilled in Python, SQL, Generative AI, Prompt Engineering, LangChain, RAG pipelines, ChromaDB, and Django.\n\nYou can download his official resume below or jump straight to the Contact section.",
          sources: ["Offline Fallback"],
          suggested_followups: [
            "Download Resume",
            "Who is Rahul?",
            "How can I contact Rahul?",
          ],
          scroll_target: "contact",
        },
      ]);
    } finally {
      clearTimeout(wakeNoticeTimer);
      clearTimeout(requestTimeout);
      setIsWakingServer(false);
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  const getScrollLabel = (target: string) => {
    switch (target.toLowerCase()) {
      case "about":
        return "Jump to About Section";
      case "experience":
        return "View Experience & Education";
      case "tech":
        return "View Technical Arsenal";
      case "projects":
        return "Browse Projects";
      case "contact":
        return "Open Contact Uplink";
      default:
        return `View ${target}`;
    }
  };

  return (
    <>
      {/* Floating Teaser Bubble */}
      {showTeaser && !isOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 max-w-xs animate-fade-in
                     bg-[#0d0f14] border border-zinc-700/80 text-zinc-200
                     px-4 py-2.5 rounded-2xl rounded-br-sm shadow-[0_0_30px_rgba(0,0,0,0.9)]
                     text-xs flex items-center gap-2.5 backdrop-blur-xl"
        >
          <Sparkles className="w-4 h-4 text-zinc-400 flex-shrink-0" />
          <p className="font-mono text-zinc-200 font-medium">
            {TEASER_MESSAGES[teaserIndex]}
          </p>
          <button
            onClick={() => {
              setShowTeaser(false);
              setTeaserDismissed(true);
            }}
            aria-label="Dismiss message"
            className="text-zinc-500 hover:text-zinc-300 ml-auto flex-shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Avatar Trigger Button */}
      <button
        onClick={() => {
          setIsOpen((prev) => !prev);
          setShowTeaser(false);
        }}
        aria-label="Toggle Rana AI Assistant"
        className="fixed bottom-6 right-6 z-50 group flex items-center justify-center focus:outline-none"
      >
        <div className="absolute inset-0 rounded-full bg-zinc-800 blur-md opacity-40 group-hover:opacity-80 transition-opacity" />

        <div className="relative w-14 h-14 rounded-full border-2 border-zinc-700/80 bg-[#0d0f14] p-0.5 shadow-[0_0_25px_rgba(0,0,0,0.9)] overflow-hidden transition-transform duration-300 group-hover:scale-105 active:scale-95">
          <img
            src={avatar}
            alt="Rana AI"
            className="w-full h-full object-cover object-top scale-110"
          />
          <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#0d0f14] shadow-[0_0_8px_#10b981]" />
        </div>
      </button>

      {/* Chat Window Panel - Batman Stealth Theme */}
      {isOpen && (
        <div
          className="fixed z-50 flex flex-col transition-all duration-300
                     inset-x-0 bottom-0 top-14 rounded-t-3xl border-t border-zinc-800
                     sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[420px] sm:h-[620px] sm:max-h-[85vh] sm:rounded-2xl sm:border
                     border-zinc-800 bg-[#0b0d12]/98 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.95)] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-zinc-800/80 bg-[#0d0f14]/80">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full border border-zinc-700 overflow-hidden bg-black/60">
                <img
                  src={avatar}
                  alt="Rana AI"
                  className="w-full h-full object-cover object-top scale-110"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-black shadow-[0_0_6px_#10b981]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-white tracking-wide font-mono">
                    Rana AI
                  </h3>
                  <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-medium rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
                    {backendOnline ? "RAG // LIVE" : "RAG // READY"}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Rahul's AI Assistant</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 text-zinc-400">
              <a
                href="/Rahul_R_Udhand_Resume.pdf"
                download="Rahul_R_Udhand_Resume.pdf"
                title="Download Rahul's Resume"
                className="p-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
              >
                <FileDown className="w-4 h-4" />
              </a>

              {messages.length > 0 && (
                <button
                  onClick={handleClearChat}
                  title="Clear chat"
                  className="p-1.5 rounded-lg hover:text-white hover:bg-zinc-800 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                title="Minimize chat"
                className="p-1.5 rounded-lg hover:text-white hover:bg-zinc-800 transition-colors"
              >
                <Minimize2 className="w-4 h-4 hidden sm:block" />
                <X className="w-4 h-4 sm:hidden" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm scrollbar-thin scrollbar-thumb-zinc-800">
            {/* Welcome Greeting if no messages */}
            {messages.length === 0 && (
              <div className="space-y-4 animate-fade-in pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full border border-zinc-700 overflow-hidden bg-black/60 flex-shrink-0">
                    <img
                      src={avatar}
                      alt="Rana AI"
                      className="w-full h-full object-cover object-top scale-110"
                    />
                  </div>
                  <div className="space-y-2 bg-[#12151d] border border-zinc-800 p-3.5 rounded-2xl rounded-tl-sm text-zinc-200 leading-relaxed shadow-sm">
                    <p>
                      Hey! I'm <strong className="text-white font-mono">Rana AI</strong>, Rahul's interactive portfolio assistant powered by ChromaDB RAG.
                    </p>
                    <p className="text-xs text-zinc-400 font-mono">
                      Ask me anything about Rahul's technical skills, experience, AI &amp; backend projects, or download his resume!
                    </p>
                  </div>
                </div>

                {/* Starter Chips */}
                <div className="pt-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-zinc-400" />
                    Quick Direct Prompts
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {STARTER_CHIPS.map((chip, i) => (
                      <button
                        key={i}
                        onClick={() => handleSendMessage(chip)}
                        className="text-left text-xs font-mono bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 text-zinc-300 px-3 py-2 rounded-xl transition-all duration-200"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Conversation Messages */}
            {messages.map((msg, idx) => {
              const hasResumeMention =
                msg.content.toLowerCase().includes("resume") ||
                msg.content.toLowerCase().includes("credentials") ||
                msg.sources?.some((s) => s.toLowerCase().includes("resume"));

              return (
                <div
                  key={idx}
                  className={`flex flex-col space-y-2 ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`flex items-start gap-2.5 max-w-[88%] ${
                      msg.role === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="w-7 h-7 rounded-full border border-zinc-700 overflow-hidden bg-black/60 flex-shrink-0 mt-0.5">
                        <img
                          src={avatar}
                          alt="Rana AI"
                          className="w-full h-full object-cover object-top scale-110"
                        />
                      </div>
                    )}

                    <div
                      className={`rounded-2xl px-3.5 py-2.5 leading-relaxed text-sm ${
                        msg.role === "user"
                          ? "bg-zinc-800 border border-zinc-700 text-white rounded-tr-sm shadow-md"
                          : msg.isError
                          ? "bg-red-950/40 border border-red-500/40 text-red-200 rounded-tl-sm"
                          : "bg-[#12151d] border border-zinc-800 text-zinc-200 rounded-tl-sm shadow-sm"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <div className="prose prose-invert prose-sm max-w-none [&_p]:my-1.5 [&_ul]:my-1.5 [&_li]:my-0.5 [&_a]:text-zinc-200 [&_a]:underline [&_strong]:text-white">
                          <ReactMarkdown
                            components={{
                              a: ({ href, children }) => (
                                <a
                                  href={href}
                                  download={
                                    href?.endsWith(".pdf")
                                      ? "Rahul_R_Udhand_Resume.pdf"
                                      : undefined
                                  }
                                  target={
                                    href?.endsWith(".pdf") ? undefined : "_blank"
                                  }
                                  rel="noopener noreferrer"
                                  className="text-zinc-200 underline hover:text-white font-medium inline-flex items-center gap-1 font-mono"
                                >
                                  {href?.endsWith(".pdf") && (
                                    <FileDown className="w-3.5 h-3.5 inline" />
                                  )}
                                  {children}
                                </a>
                              ),
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sources, Resume Download, & Scroll Target */}
                  {msg.role === "assistant" && (
                    <div className="pl-9 space-y-2 w-full">
                      {hasResumeMention && (
                        <div className="pt-1">
                          <a
                            href="/Rahul_R_Udhand_Resume.pdf"
                            download="Rahul_R_Udhand_Resume.pdf"
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-500 text-white shadow-md transition-all hover:scale-105"
                          >
                            <Download className="w-3.5 h-3.5 text-zinc-300" />
                            <span>Download Rahul's Resume (PDF)</span>
                          </a>
                        </div>
                      )}

                      {msg.sources && msg.sources.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
                            Source:
                          </span>
                          {msg.sources.map((src, sIdx) => (
                            <span
                              key={sIdx}
                              className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md"
                            >
                              {src}
                            </span>
                          ))}
                        </div>
                      )}

                      {msg.scroll_target && (
                        <button
                          onClick={() => handleScrollToSection(msg.scroll_target!)}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-2.5 py-1 rounded-lg transition-colors group"
                        >
                          <span>{getScrollLabel(msg.scroll_target)}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </button>
                      )}

                      {msg.suggested_followups &&
                        msg.suggested_followups.length > 0 &&
                        idx === messages.length - 1 &&
                        !isLoading && (
                          <div className="pt-1 flex flex-wrap gap-1.5">
                            {msg.suggested_followups.map((followup, fIdx) => (
                              <button
                                key={fIdx}
                                onClick={() => handleSendMessage(followup)}
                                className="text-[11px] font-mono bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-white px-2.5 py-1 rounded-full transition-all"
                              >
                                {followup}
                              </button>
                            ))}
                          </div>
                        )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Thinking Pulse */}
            {isLoading && (
              <div className="flex items-start gap-2.5 animate-fade-in pl-1">
                <div className="w-7 h-7 rounded-full border border-zinc-700 overflow-hidden bg-black/60 flex-shrink-0">
                  <img
                    src={avatar}
                    alt="Rana AI"
                    className="w-full h-full object-cover object-top scale-110"
                  />
                </div>
                <div className="bg-[#12151d] border border-zinc-800 px-3.5 py-2.5 rounded-2xl rounded-tl-sm flex items-center gap-1.5 shadow-sm">
                  <span className="text-xs text-zinc-400 font-mono mr-1">
                    {isWakingServer
                      ? "Waking up Rana AI server (first query takes ~30s)..."
                      : "Rana AI is querying neural context"}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 border-t border-zinc-800 bg-[#0d0f14]/80">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Query Rana AI on technical stack..."
                disabled={isLoading}
                className="flex-1 bg-zinc-900/90 border border-zinc-800 focus:border-zinc-600 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-600 transition-all disabled:opacity-50 font-mono"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all border border-zinc-700 shadow-md flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default RanaAI;
