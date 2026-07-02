"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

import { Button } from "./Button";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[rgba(11,16,32,0.75)] backdrop-blur-xl transition-all duration-300",
        isScrolled ? "shadow-[0_18px_80px_rgba(0,0,0,0.28)]" : "shadow-none"
      )}
    >
      <div className="mx-auto flex h-[82px] max-w-[92rem] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="apv-logo-mark nav-logo-mark" aria-hidden="true">
            <svg viewBox="0 0 56 56" width="40" height="40" className="h-10 w-10 max-h-10 max-w-10">
              <defs>
                <linearGradient id="apvMark" x1="6" x2="50" y1="8" y2="48">
                  <stop offset="0%" stopColor="#06B6D4" />
                  <stop offset="48%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="apvInner" x1="10" x2="46" y1="8" y2="48">
                  <stop offset="0%" stopColor="#172554" />
                  <stop offset="100%" stopColor="#0B1020" />
                </linearGradient>
              </defs>
              <rect width="56" height="56" rx="18" fill="url(#apvMark)" />
              <rect x="3" y="3" width="50" height="50" rx="16" fill="url(#apvInner)" />
              <path d="M12 39L21 17h5l9 22h-5l-1.8-4.8H18.8L17 39h-5zm8.3-9h6.4L23.5 21 20.3 30z" fill="#FFFFFF" />
              <path d="M32 39V17h8.2c5 0 8 2.7 8 7.1 0 4.5-3 7.2-8 7.2h-3.4V39H32zm4.8-11.8h3c2.2 0 3.5-1.1 3.5-3.1 0-1.9-1.3-3-3.5-3h-3v6.1z" fill="#7DD3FC" />
              <path d="M41.5 17h5.2l-7.2 22h-4.1l6.1-22z" fill="#A78BFA" opacity="0.95" />
              <text
                x="28.4"
                y="42.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Sora, Inter, sans-serif"
                fontSize="6"
                fontWeight="800"
                letterSpacing="1.2"
              >
                APV
              </text>
            </svg>
          </span>
          <span>
            <span className="block font-heading text-lg font-semibold tracking-tight text-white">APC Ventures</span>
            <span className="hidden whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.22em] text-cyan sm:block">
              Innovate / Build / Grow
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 min-[1320px]:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-semibold tracking-[0.01em] transition duration-300",
                isActive(link.href) ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/10 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden min-[1320px]:block">
          <Button href="/contact" variant="primary" showArrow={false} className="h-10 px-4 text-xs">
            Start Your Project
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 min-[1320px]:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-4 top-[5.75rem] max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-[1.5rem] border border-white/20 bg-navy/95 p-4 shadow-2xl backdrop-blur-2xl min-[1320px]:hidden"
          >
            <div className="grid gap-1 sm:grid-cols-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm font-semibold transition",
                    isActive(link.href) ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-4">
              <Button href="/contact" variant="primary" className="w-full" showArrow={false}>
                Start Your Project
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
