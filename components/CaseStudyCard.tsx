"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

type CaseStudyCardProps = {
  title: string;
  category: string;
  description: string;
  result: string;
  metrics: string[];
  index?: number;
};

export function CaseStudyCard({
  title,
  category,
  description,
  result,
  metrics,
  index = 0
}: CaseStudyCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-[1.85rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:border-primary/25 hover:shadow-[0_28px_90px_rgba(11,16,32,0.14)]"
    >
      <div className="case-mockup relative h-52 overflow-hidden bg-navy p-4 sm:h-56 sm:p-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(6,182,212,0.42),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(124,58,237,0.45),transparent_35%),linear-gradient(135deg,#0B1020,#10183A)]" />
        <div className="relative z-10 rounded-2xl border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan" />
            <span className="h-2.5 w-2.5 rounded-full bg-purple" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          </div>
          <div className="grid grid-cols-[1fr_0.7fr] gap-3">
            <div className="space-y-3">
              <span className="block h-4 rounded-full bg-white/25" />
              <span className="block h-20 rounded-2xl bg-gradient-to-br from-cyan/70 via-primary/60 to-purple/70" />
              <div className="grid grid-cols-3 gap-2">
                <span className="h-10 rounded-xl bg-white/[0.15]" />
                <span className="h-10 rounded-xl bg-white/[0.15]" />
                <span className="h-10 rounded-xl bg-white/[0.15]" />
              </div>
            </div>
            <div className="space-y-2">
              <span className="block h-8 rounded-xl bg-white/[0.15]" />
              <span className="block h-8 rounded-xl bg-white/[0.15]" />
              <span className="block h-8 rounded-xl bg-white/[0.15]" />
              <span className="block h-8 rounded-xl bg-white/[0.15]" />
            </div>
          </div>
        </div>
      </div>
      <div className="p-6 sm:p-7">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            {category}
          </span>
          <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold leading-5 text-white">{result}</span>
        </div>
        <h3 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-navy">{title}</h3>
        <p className="mt-4 leading-7 text-slate-600">{description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {metrics.map((metric) => (
            <span key={metric} className="rounded-full border border-slate-200 bg-light px-3 py-1 text-xs font-semibold text-slate-700">
              {metric}
            </span>
          ))}
        </div>
        <a href="/case-studies" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition group-hover:text-purple">
          View case study
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}
