import { Facebook, Globe2, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Radio, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { navLinks, services } from "@/lib/site";

import { Button } from "./Button";

export function Footer() {
  const serviceLinks = services.slice(0, 6);
  const socials = [
    {
      label: "Visit APC Ventures on LinkedIn",
      href: "https://www.linkedin.com/company/apc-ventures/",
      Icon: Linkedin
    },
    {
      label: "Visit APC Ventures on Facebook",
      href: "https://www.facebook.com/apcventures.tech/",
      Icon: Facebook
    },
    {
      label: "Visit APC Ventures on Instagram",
      href: "https://www.instagram.com/apcventures.tech/",
      Icon: Instagram
    },
    {
      label: "Chat with APC Ventures on WhatsApp",
      href: "https://wa.me/923068638070",
      Icon: MessageCircle
    }
  ];

  return (
    <footer className="relative overflow-hidden bg-navy px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent opacity-70" />
      <div className="absolute -right-28 top-0 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
      <div className="absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-purple/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_1.6fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="relative flex h-12 w-12 shrink-0 overflow-hidden rounded-[17px] bg-navy shadow-[0_18px_55px_rgba(37,99,235,0.28)] ring-1 ring-white/15" aria-hidden="true">
              <Image
                src="/apc-ventures-logo.png"
                alt=""
                width={48}
                height={48}
                className="h-full w-full object-contain"
                sizes="48px"
              />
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
                <a href="mailto:apcventures.tech@gmail.com" className="break-words transition hover:text-white">
                  apcventures.tech@gmail.com
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <a href="tel:+923068638070" className="transition hover:text-white">
                  +92 306 8638070
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <a href="https://wa.me/923068638070" className="transition hover:text-white" target="_blank" rel="noreferrer">
                  WhatsApp APC Ventures
                </a>
              </li>
              <li className="flex gap-3">
                <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <a href="https://apc-ventures.vercel.app/" className="break-words transition hover:text-white" target="_blank" rel="noreferrer">
                  apc-ventures.vercel.app
                </a>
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
                  target="_blank"
                  rel="noreferrer"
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
