import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Layers3,
  Mail,
  Newspaper,
  PenTool,
  Rocket,
  Send,
  Workflow,
  type LucideIcon
} from "lucide-react";

import { InternalPageHero } from "@/components/InternalPageHero";
import { PremiumCTA } from "@/components/PremiumCTA";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Insights | APC Ventures",
  description:
    "Insights from APC Ventures on software, AI automation, modern websites, SaaS platforms, CRM systems, cloud modernization, and UI/UX."
};

type Insight = {
  title: string;
  category: string;
  readTime: string;
  description: string;
  Icon: LucideIcon;
};

const insights: Insight[] = [
  {
    title: "How AI Automation Helps Businesses Save Time",
    category: "AI Automation",
    readTime: "6 min read",
    description: "A practical view of where AI can reduce repetitive work, improve handoffs, and support better decisions without disrupting teams.",
    Icon: Bot
  },
  {
    title: "Why Every Business Needs a Modern Website",
    category: "Digital Presence",
    readTime: "5 min read",
    description: "How performance, clarity, trust signals, conversion paths, and clean content systems turn a website into a growth asset.",
    Icon: Code2
  },
  {
    title: "Building SaaS Products That Scale",
    category: "SaaS",
    readTime: "8 min read",
    description: "The foundations teams should plan early: roles, billing, onboarding, analytics, support workflows, and cloud architecture.",
    Icon: Layers3
  },
  {
    title: "CRM Systems for Growing Teams",
    category: "Operations",
    readTime: "7 min read",
    description: "Why growing teams eventually need custom CRM logic, connected data, workflow automation, and clean reporting.",
    Icon: Workflow
  },
  {
    title: "Cloud Modernization for Businesses",
    category: "Cloud",
    readTime: "6 min read",
    description: "A leadership-friendly guide to reliability, deployment confidence, observability, cost control, and security.",
    Icon: Cloud
  },
  {
    title: "UI/UX Principles for Better Conversions",
    category: "UI/UX",
    readTime: "5 min read",
    description: "How thoughtful interface design improves trust, reduces friction, and helps customers take the next right action.",
    Icon: PenTool
  }
];

const categories = ["AI Automation", "SaaS", "Cloud", "UI/UX", "Business Automation", "Digital Strategy"];

function InsightsHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem]">
      <div className="absolute inset-0 rounded-[2.25rem] bg-brand-gradient opacity-30 blur-2xl" />
      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_32px_120px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-5">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-navy/75 p-5 sm:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(6,182,212,0.22),transparent_34%),radial-gradient(circle_at_84%_10%,rgba(124,58,237,0.24),transparent_36%)]" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Insight engine</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white">
                Strategy notes for builders
              </h2>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
              <Newspaper className="h-6 w-6" aria-hidden="true" />
            </span>
          </div>
          <div className="relative mt-8 grid gap-3">
            {insights.slice(0, 4).map(({ title, category, Icon }, index) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-heading text-sm font-semibold text-white">{title}</p>
                    <p className="mt-1 text-xs font-semibold text-cyan">{category}</p>
                  </div>
                  <span className="text-xs font-bold text-white/40">0{index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InsightsPage() {
  return (
    <>
      <InternalPageHero
        eyebrow="Insights / Software / AI / Growth"
        title={
          <>
            Insights on Software, AI, and <span className="gradient-text">Digital Growth.</span>
          </>
        }
        description="Explore practical thinking from APC Ventures on AI automation, SaaS architecture, cloud modernization, business systems, conversion-focused UI, and digital product strategy."
        secondaryLabel="Explore Services"
        secondaryHref="/services"
        visual={<InsightsHeroVisual />}
      />

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Featured Articles"
            title="Practical ideas for leaders building better digital systems."
            description="These insight topics reflect the questions founders, operators, and enterprise teams ask when planning modern software and AI initiatives."
          />
          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {insights.map(({ title, category, readTime, description, Icon }, index) => (
              <Reveal key={title} delay={index * 0.04}>
                <article className="group flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-card">
                  <div className="mb-7 flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3F8FF] text-primary transition group-hover:bg-brand-gradient group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-light px-3 py-1 text-xs font-bold text-slate-500">{readTime}</span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">{category}</p>
                  <h3 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-navy">{title}</h3>
                  <p className="mt-4 flex-1 leading-7 text-slate-600">{description}</p>
                  <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:text-purple">
                    Read insight
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Categories"
              title="Explore the themes APC Ventures cares about."
              description="Our insights are written for teams making real product, automation, cloud, and growth decisions."
            />
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <span key={category} className="rounded-full border border-slate-200 bg-light px-4 py-2 text-sm font-bold text-slate-700">
                  {category}
                </span>
              ))}
            </div>
          </div>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-navy p-6 text-white shadow-glow sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(6,182,212,0.2),transparent_34%),radial-gradient(circle_at_86%_18%,rgba(124,58,237,0.22),transparent_36%)]" />
              <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
                    <Mail className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-heading text-3xl font-semibold tracking-tight">Get APC engineering notes.</h3>
                  <p className="mt-4 leading-8 text-white/70">
                    Receive practical guidance on AI, SaaS, automation, cloud, and digital growth from the APC Ventures team.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.08] p-5 backdrop-blur-xl">
                  <div className="flex overflow-hidden rounded-full border border-white/10 bg-white/10 p-1">
                    <input
                      type="email"
                      placeholder="Work email"
                      className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/40"
                    />
                    <button
                      type="button"
                      aria-label="Subscribe"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow transition hover:scale-105"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-5 grid gap-3">
                    {["Monthly strategy brief", "No spam or generic templates", "Built for founders and operators"].map((item) => (
                      <div key={item} className="flex gap-3 text-sm font-medium text-white/75">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {[
            { value: "AI", label: "Production-ready automation", Icon: Bot },
            { value: "SaaS", label: "Scalable platform planning", Icon: Rocket },
            { value: "Growth", label: "Conversion and operations thinking", Icon: BarChart3 }
          ].map(({ value, label, Icon }, index) => (
            <Reveal key={value} delay={index * 0.05}>
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
                <p className="mt-6 font-heading text-3xl font-semibold text-navy">{value}</p>
                <p className="mt-2 leading-7 text-slate-600">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <PremiumCTA
        eyebrow="Turn thinking into a plan."
        title="Need help applying these ideas to your business?"
        description="APC Ventures can review your product, workflow, AI opportunity, or cloud roadmap and recommend a practical next step."
        primaryLabel="Start Your Project"
        secondaryLabel="Contact Us"
      />
    </>
  );
}
