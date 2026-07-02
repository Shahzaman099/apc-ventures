import { Github, Linkedin, Mail, MapPin, Radio, Send } from "lucide-react";
import Link from "next/link";

import { navLinks, services } from "@/lib/site";

import { Button } from "./Button";

export function Footer() {
  const serviceLinks = services.slice(0, 6);
  const socials = [
    { label: "LinkedIn", href: "https://www.linkedin.com", Icon: Linkedin },
    { label: "GitHub", href: "https://www.github.com", Icon: Github },
    { label: "Email", href: "mailto:hello@apcventures.com", Icon: Mail }
  ];

  return (
    <footer className="relative overflow-hidden bg-navy px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent opacity-70" />
      <div className="absolute -right-28 top-0 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
      <div className="absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-purple/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_1.6fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="apv-logo-mark" aria-hidden="true">
              <svg viewBox="0 0 56 56" className="h-11 w-11">
                <defs>
                  <linearGradient id="apvFooterMark" x1="6" x2="50" y1="8" y2="48">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="48%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                </defs>
                <rect width="56" height="56" rx="18" fill="url(#apvFooterMark)" />
                <text
                  x="28"
                  y="34"
                  textAnchor="middle"
                  fill="white"
                  fontFamily="Sora, Inter, sans-serif"
                  fontSize="14"
                  fontWeight="800"
                  letterSpacing="-0.8"
                >
                  APV
                </text>
              </svg>
            </span>
            <span>
              <span className="block font-heading text-2xl font-semibold tracking-tight">APC Ventures</span>
              <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
                Innovate / Build / Grow
              </span>
            </span>
          </Link>
          <p className="mt-6 max-w-md leading-8 text-white/70">
            APC Ventures is an international software engineering partner for startups, businesses, and enterprise teams
            building AI products, SaaS platforms, and cloud-native digital operations.
          </p>
          <div className="mt-8">
            <Button href="/contact" variant="light">
              Start Your Project
            </Button>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.slice(1, 8).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white">Services</h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((service) => (
                <li key={service.title}>
                  <Link href="/services" className="text-sm text-white/70 transition hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                hello@apcventures.com
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                Lahore, Pakistan
              </li>
              <li className="flex gap-3">
                <Radio className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                Remote-first delivery
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:-translate-y-0.5 hover:border-cyan/40 hover:bg-cyan/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur">
          <h3 className="font-heading text-lg font-semibold">Engineering insights</h3>
          <p className="mt-3 text-sm leading-6 text-white/60">
            Get product strategy notes, AI implementation lessons, and cloud engineering ideas from the APC team.
          </p>
          <div className="mt-6 flex overflow-hidden rounded-full border border-white/10 bg-white/10 p-1">
            <input
              type="email"
              placeholder="Work email"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/40"
            />
            <button
              type="button"
              aria-label="Subscribe"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow transition hover:scale-105"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-14 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright 2026 APC Ventures. All rights reserved.</p>
        <p>Built for ambitious teams shipping digital products worldwide.</p>
      </div>
    </footer>
  );
}
