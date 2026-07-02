"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Layers3,
  Palette,
  Repeat2,
  ServerCog,
  Smartphone
} from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type ServiceCardProps = {
  title: string;
  description: string;
  bullets?: string[];
  index?: number;
};

export function ServiceCard({ title, description, bullets = [], index = 0 }: ServiceCardProps) {
  const icons = [Code2, Smartphone, Bot, Layers3, Palette, Cloud, ServerCog, Repeat2];
  const Icon = icons[index % icons.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.55, delay: index * 0.04 }}
      whileHover={{ y: -8 }}
      className="group relative h-full rounded-[1.65rem] bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 p-px shadow-sm transition duration-300 hover:from-primary hover:via-purple hover:to-cyan hover:shadow-[0_24px_80px_rgba(37,99,235,0.18)]"
    >
      <div
        className={cn(
          "flex h-full flex-col rounded-[1.6rem] p-6 transition duration-300",
          index % 2 === 0 ? "bg-white" : "bg-[#F3F8FF]"
        )}
      >
        <div className="mb-7 flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-cyan shadow-[0_18px_45px_rgba(11,16,32,0.22)]">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="font-heading text-sm font-semibold text-slate-400">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="font-heading text-xl font-semibold text-navy">{title}</h3>
        <p className="mt-3 flex-1 leading-7 text-slate-600">{description}</p>
        {bullets.length ? (
          <ul className="mt-6 space-y-3">
            {bullets.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        <Link
          href="/services"
          className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition group-hover:text-purple"
        >
          Explore service
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
