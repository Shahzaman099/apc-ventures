"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Send, UserRound, X } from "lucide-react";
import Image from "next/image";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type ChatMessage = {
  id: string;
  role: "bot" | "user";
  content: string;
};

const welcomeMessage: ChatMessage = {
  id: "welcome",
  role: "bot",
  content:
    "Hi, I'm APC AI Assistant. I can help you explore our services, estimate a project, or connect you with the team."
};

const quickActions = [
  "What services do you offer?",
  "I need a website",
  "I need an app",
  "I need AI automation",
  "How much does a project cost?",
  "Contact the team"
];

function createReply(message: string) {
  const text = message.toLowerCase();

  if (text.includes("start project") || text.includes("contact")) {
    return "Great. Please share your name, email, and a short project description.";
  }

  if (text.includes("service") || text.includes("offer")) {
    return "APC Ventures offers web development, mobile apps, AI solutions, SaaS development, UI/UX design, cloud engineering, enterprise software, and business automation.";
  }

  if (text.includes("website") || text.includes("web") || text.includes("landing") || text.includes("e-commerce")) {
    return "We can build corporate websites, landing pages, e-commerce stores, portals, and custom web platforms with premium UI and scalable architecture.";
  }

  if (text.includes("app") || text.includes("android") || text.includes("ios") || text.includes("mobile")) {
    return "We build Android, iOS, and cross-platform mobile apps with clean UI, secure APIs, and scalable backend systems.";
  }

  if (text.includes("ai") || text.includes("automation") || text.includes("chatbot")) {
    return "We help businesses use AI chatbots, workflow automation, document intelligence, dashboards, and AI integrations inside real business processes.";
  }

  if (text.includes("price") || text.includes("cost") || text.includes("budget") || text.includes("package")) {
    return "Project cost depends on scope, pages, features, integrations, and timeline. Share your requirements and our team can suggest the right package.";
  }

  return "Thanks for your message. I can help with services, pricing, project ideas, AI automation, websites, apps, or connecting you with APC Ventures.";
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messageEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [isOpen, messages]);

  const sendMessage = (content: string) => {
    const trimmed = content.trim();

    if (!trimmed) {
      return;
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed
    };

    const botMessage: ChatMessage = {
      id: `bot-${Date.now()}`,
      role: "bot",
      content: createReply(trimmed)
    };

    setMessages((current) => [...current, userMessage, botMessage]);
    setInput("");
    setIsOpen(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-3 right-3 z-[60] max-w-[calc(100dvw_-_24px)] sm:bottom-6 sm:right-6 sm:max-w-none">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex max-h-[calc(100vh_-_140px)] w-[calc(100vw_-_24px)] max-w-[390px] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-navy/90 text-white shadow-[0_28px_110px_rgba(11,16,32,0.45)] backdrop-blur-2xl sm:mb-4 sm:w-[390px]"
          >
            <div className="relative shrink-0 overflow-hidden border-b border-white/10 p-5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(6,182,212,0.22),transparent_32%),radial-gradient(circle_at_86%_10%,rgba(124,58,237,0.24),transparent_34%)]" />
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  <span className="relative flex h-11 w-11 shrink-0 overflow-hidden rounded-2xl bg-navy shadow-glow ring-1 ring-white/15" aria-hidden="true">
                    <Image
                      src="/apc-ventures-logo.png"
                      alt=""
                      width={44}
                      height={44}
                      className="h-full w-full object-contain"
                      sizes="44px"
                    />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-heading text-base font-semibold tracking-tight">APC AI Assistant</h2>
                    <p className="mt-1 text-xs leading-5 text-white/60">Online - Ask about services, pricing, or projects</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close APC AI Assistant"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overflow-x-hidden px-4 py-5">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn("flex min-w-0 gap-3", message.role === "user" ? "justify-end" : "justify-start")}
                >
                  {message.role === "bot" ? (
                    <span className="relative mt-1 flex h-8 w-8 shrink-0 overflow-hidden rounded-full bg-navy ring-1 ring-white/15">
                      <Image
                        src="/apc-ventures-logo.png"
                        alt=""
                        width={32}
                        height={32}
                        className="h-full w-full object-contain"
                        sizes="32px"
                      />
                    </span>
                  ) : null}
                  <div
                    className={cn(
                      "max-w-[calc(100%_-_2.75rem)] overflow-hidden break-words rounded-2xl px-4 py-3 text-sm leading-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] [overflow-wrap:anywhere]",
                      message.role === "user"
                        ? "bg-brand-gradient text-white"
                        : "border border-white/10 bg-white/[0.07] text-white/75"
                    )}
                  >
                    {message.content}
                  </div>
                  {message.role === "user" ? (
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-navy">
                      <UserRound className="h-4 w-4" aria-hidden="true" />
                    </span>
                  ) : null}
                </div>
              ))}
              <div ref={messageEndRef} />
            </div>

            <div className="shrink-0 border-t border-white/10 p-4">
              <div className="scrollbar-hide mb-4 flex flex-wrap gap-2 overflow-hidden pb-1">
                {quickActions.map((action) => (
                  <button
                    key={action}
                    type="button"
                    onClick={() => sendMessage(action)}
                    className="max-w-full rounded-full border border-white/10 bg-white/[0.07] px-3 py-2 text-left text-xs font-semibold leading-5 text-white/70 transition hover:border-cyan/40 hover:bg-cyan/10 hover:text-white"
                  >
                    {action}
                  </button>
                ))}
              </div>
              <form onSubmit={handleSubmit} className="flex min-w-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] p-1.5">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask APC AI..."
                  className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/40"
                  aria-label="Message APC AI Assistant"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow transition hover:scale-105"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="group flex items-center justify-end gap-3">
        <motion.span
          initial={false}
          className="pointer-events-none hidden rounded-full border border-white/10 bg-navy/90 px-4 py-2 text-sm font-semibold text-white opacity-0 shadow-[0_18px_55px_rgba(11,16,32,0.22)] backdrop-blur-xl transition group-hover:opacity-100 sm:block"
        >
          Ask APC AI
        </motion.span>
        <motion.button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close APC AI Assistant" : "Open APC AI Assistant"}
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-brand-gradient text-white shadow-[0_22px_80px_rgba(37,99,235,0.46)] ring-1 ring-white/20"
        >
          <span className="absolute inset-0 rounded-full bg-cyan/20 blur-xl" />
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 45, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="relative"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -45, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="relative"
              >
                <Image
                  src="/apc-ventures-logo.png"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-[14px] object-contain"
                  sizes="40px"
                />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
