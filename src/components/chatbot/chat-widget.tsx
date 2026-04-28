"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("fill-current", className)} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

export function ChatWidget() {
  const t = useTranslations("chatbot");
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"choice" | "chat">("choice");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => crypto.randomUUID());
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const chips = t.raw("chips") as string[];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen && mode === "chat" && messages.length === 0) {
      setMessages([{ role: "assistant", content: t("greeting") }]);
    }
    if (isOpen && mode === "chat") {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, mode]);

  // Show banner after 3 seconds
  useEffect(() => {
    if (bannerDismissed) return;
    const timer = setTimeout(() => {
      // Banner auto-shows via state (bannerDismissed starts false)
    }, 3000);
    return () => clearTimeout(timer);
  }, [bannerDismissed]);

  const handleOpen = () => {
    setIsOpen(true);
    setMode("choice");
    setBannerDismissed(true);
  };

  const startChat = () => {
    setMode("chat");
  };

  const openWhatsApp = () => {
    window.open("https://wa.me/923272196629?text=Hi%20TSS%20Engineering%2C%20I%20need%20help%20with%20a%20project", "_blank");
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { role: "user", content: text.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          sessionId,
        }),
      });

      if (!res.ok) throw new Error("Chat error");

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let assistantContent = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          assistantContent += chunk;
          setMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = {
              role: "assistant",
              content: assistantContent,
            };
            return updated;
          });
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I'm having trouble right now. Please call us at +92-327-2196629.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Dismissable banner */}
      <AnimatePresence>
        {!isOpen && !bannerDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 16, x: 0 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ delay: 3, duration: 0.3 }}
            className="fixed bottom-24 end-6 z-50 max-w-[260px]"
          >
            <div className="relative rounded-xl bg-white shadow-xl border border-border p-4">
              <button
                onClick={() => setBannerDismissed(true)}
                className="absolute top-2 end-2 h-5 w-5 flex items-center justify-center rounded-full hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Dismiss"
              >
                <X className="h-3 w-3" />
              </button>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-orange/10 flex items-center justify-center shrink-0">
                  <MessageCircle className="h-4 w-4 text-orange" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Need help?</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Chat with us or reach out on WhatsApp
                  </p>
                </div>
              </div>
              {/* Speech bubble tail */}
              <div className="absolute -bottom-2 end-8 w-4 h-4 bg-white border-b border-r border-border rotate-45" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating toggle button */}
      <button
        id="chat-toggle"
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            handleOpen();
          }
        }}
        className={cn(
          "fixed bottom-6 end-6 z-50 h-14 w-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300",
          isOpen
            ? "bg-navy text-white"
            : "bg-orange hover:bg-orange-dark text-white hover:scale-105"
        )}
        aria-label="Chat with TSS Assistant"
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-5 w-5" />
        )}
      </button>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 end-6 z-50 w-[370px] flex flex-col rounded-2xl overflow-hidden shadow-2xl"
            style={{ background: "oklch(0.13 0.03 240)" }}
          >
            {/* ── Choice screen ── */}
            {mode === "choice" && (
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <img src="/logo-light.svg" alt="TSS Engineering" className="h-8 w-auto" />
                </div>

                {/* Channel options */}
                <div className="space-y-3">
                  {/* WhatsApp */}
                  <button
                    onClick={openWhatsApp}
                    className="w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    style={{ background: "oklch(0.45 0.15 150)" }}
                  >
                    <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="h-5 w-5 text-white" />
                    </div>
                    <div className="text-start">
                      <p className="text-sm font-bold text-white">WhatsApp</p>
                      <p className="text-[11px] text-white/70">Chat with our team directly</p>
                    </div>
                    <div className="ms-auto">
                      <div className="h-2 w-2 rounded-full bg-white/60 animate-pulse" />
                    </div>
                  </button>

                  {/* AI Assistant */}
                  <button
                    onClick={startChat}
                    className="w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    style={{ background: "oklch(0.18 0.04 240)" }}
                  >
                    <div className="h-10 w-10 rounded-full bg-orange/20 flex items-center justify-center shrink-0">
                      <Bot className="h-5 w-5 text-orange" />
                    </div>
                    <div className="text-start">
                      <p className="text-sm font-bold text-white">AI Assistant</p>
                      <p className="text-[11px] text-white/50">Get instant answers 24/7</p>
                    </div>
                    <div className="ms-auto">
                      <div className="h-2 w-2 rounded-full bg-orange animate-pulse" />
                    </div>
                  </button>
                </div>

                {/* Footer */}
                <p className="text-[10px] text-white/25 text-center mt-5 uppercase tracking-wider">
                  Powered by TSS Engineering
                </p>
              </div>
            )}

            {/* ── Chat screen ── */}
            {mode === "chat" && (
              <>
                {/* Header */}
                <div className="p-4 border-b border-white/8 flex items-center gap-3" style={{ background: "oklch(0.11 0.025 240)" }}>
                  <button
                    onClick={() => setMode("choice")}
                    className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors text-white/60"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <div className="h-9 w-9 rounded-full bg-orange/15 flex items-center justify-center">
                    <Bot className="h-5 w-5 text-orange" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white">{t("title")}</p>
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <p className="text-[10px] text-white/40 uppercase tracking-wider">Online</p>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[260px] max-h-[320px]">
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className={cn(
                        "flex gap-2",
                        msg.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      {msg.role === "assistant" && (
                        <div className="h-6 w-6 rounded-full bg-orange/15 flex items-center justify-center shrink-0 mt-0.5">
                          <Bot className="h-3 w-3 text-orange" />
                        </div>
                      )}
                      <div
                        className={cn(
                          "max-w-[78%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                          msg.role === "user"
                            ? "bg-orange text-white rounded-br-sm"
                            : "bg-white/8 text-white/85 rounded-bl-sm"
                        )}
                      >
                        {msg.content || (
                          <span className="flex gap-1 py-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                            <span className="w-1.5 h-1.5 rounded-full bg-orange/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                            <span className="w-1.5 h-1.5 rounded-full bg-orange/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Suggested chips */}
                {messages.length <= 1 && (
                  <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                    {chips.map((chip, i) => (
                      <button
                        key={i}
                        onClick={() => sendMessage(chip)}
                        className="text-[11px] px-3 py-1.5 rounded-full border border-white/8 bg-white/4 hover:bg-orange/10 hover:border-orange/30 transition-colors text-white/50 hover:text-white"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}

                {/* Input */}
                <div className="p-3 border-t border-white/8">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendMessage(input);
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={t("placeholder")}
                      disabled={isLoading}
                      className="bg-white/5 border-white/8 text-white text-sm h-10 rounded-xl placeholder:text-white/25 focus:border-orange/40"
                    />
                    <Button
                      type="submit"
                      size="icon"
                      disabled={isLoading || !input.trim()}
                      className="bg-orange hover:bg-orange-dark h-10 w-10 shrink-0 rounded-xl"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
