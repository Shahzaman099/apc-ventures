import type { Metadata } from "next";
import {
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers3,
  MonitorSmartphone,
  ServerCog,
  Smartphone,
  Sparkles,
  type LucideIcon
} from "lucide-react";

import { InternalPageHero } from "@/components/InternalPageHero";
import { PremiumCTA } from "@/components/PremiumCTA";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Technologies | APC Ventures",
  description:
    "Modern technology stacks for scalable products across frontend, backend, databases, cloud, DevOps, AI, automation, and mobile."
};

type TechCategory = {
  title: string;
  description: string;
  items: string[];
  Icon: LucideIcon;
};

const techCategories: TechCategory[] = [
  {
    title: "Frontend",
    description: "Premium interfaces, dashboards, portals, and design systems built for clarity and speed.",
    items: ["React", "Next.js", "TypeScript", "Tailwind"],
    Icon: Code2
  },
  {
    title: "Backend",
    description: "Reliable APIs, product logic, integrations, background jobs, and secure application services.",
    items: ["Node.js", "Express", "Laravel"],
    Icon: ServerCog
  },
  {
    title: "Database",
    description: "Structured data models, analytics stores, transactional systems, and scalable persistence.",
    items: ["MongoDB", "PostgreSQL", "MySQL"],
    Icon: Database
  },
  {
    title: "Cloud/DevOps",
    description: "Production deployment, observability, infrastructure automation, and release confidence.",
    items: ["AWS", "Docker", "Vercel", "CI/CD"],
    Icon: Cloud
  },
  {
    title: "AI",
    description: "AI copilots, workflow automation, document intelligence, data tools, and production AI agents.",
    items: ["OpenAI", "Python", "Automation", "AI Agents"],
    Icon: Bot
  },
  {
    title: "Mobile",
    description: "Cross-platform mobile apps with clean APIs, smooth onboarding, and scalable product flows.",
    items: ["Flutter", "React Native"],
    Icon: Smartphone
  }
];

const featuredStack = [
  "React",
  "Next.js",
  "Node.js",
  "MongoDB",
  "TypeScript",
  "Tailwind",
  "AWS",
  "Docker",
  "Python",
  "OpenAI",
  "Flutter",
  "Laravel"
];

const selectionRules = [
  {
    title: "Fit the product stage",
    description: "An MVP, internal system, SaaS platform, and enterprise modernization program need different technical tradeoffs.",
    Icon: Layers3
  },
  {
    title: "Protect ownership",
    description: "We choose maintainable tools with strong hiring markets, clear documentation, and healthy ecosystems.",
    Icon: GitBranch
  },
  {
    title: "Design for scale",
    description: "Architecture includes performance, security, observability, and cloud growth from the first serious release.",
    Icon: Cpu
  },
  {
    title: "Support AI readiness",
    description: "Data models, APIs, and workflows are planned so AI features can become production systems, not demos.",
    Icon: Sparkles
  }
];

function TechnologiesHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem]">
      <div className="absolute inset-0 rounded-[2.25rem] bg-brand-gradient opacity-30 blur-2xl" />
      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_32px_120px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-5">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-navy/75 p-5 sm:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(6,182,212,0.22),transparent_34%),radial-gradient(circle_at_84%_10%,rgba(124,58,237,0.24),transparent_36%)]" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Stack architecture</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white">
                Product layers that scale
              </h2>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
              <MonitorSmartphone className="h-6 w-6" aria-hidden="true" />
            </span>
          </div>
          <div className="relative mt-8 space-y-3">
            {techCategories.map(({ title, items, Icon }, index) => (
              <div key={title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-cyan ring-1 ring-white/10">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="font-heading text-sm font-semibold text-white">{title}</p>
                    <span className="text-xs font-bold text-white/40">0{index + 1}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {items.slice(0, 3).map((item) => (
                      <span key={item} className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white/60">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TechnologiesPage() {
  return (
    <>
      <InternalPageHero
        eyebrow="Technology / Architecture / Scale"
        title={
          <>
            Modern Technology Stacks for <span className="gradient-text">Scalable Products.</span>
          </>
        }
        description="APC Ventures selects practical, modern technologies for software products that need premium interfaces, reliable systems, AI readiness, and production-grade cloud foundations."
        secondaryLabel="Explore Products"
        secondaryHref="/products"
        visual={<TechnologiesHeroVisual />}
      />

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Core Stack"
            title="Technology choices organized around product capability."
            description="We do not chase tools for novelty. Each stack decision is tied to the product model, security needs, team ownership, release plan, and long-term maintenance."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {techCategories.map(({ title, description, items, Icon }, index) => (
              <Reveal key={title} delay={index * 0.04}>
                <article className="group h-full rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-card">
                  <div className="mb-7 flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-cyan transition group-hover:bg-brand-gradient group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-sm font-semibold text-slate-400">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-navy">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span key={item} className="rounded-full border border-slate-200 bg-light px-3 py-2 text-xs font-bold text-slate-700 transition group-hover:border-primary/20 group-hover:bg-[#F3F8FF] group-hover:text-primary">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
        <div className="aurora-layer opacity-70" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Technology Cloud"
            title="A practical toolkit for premium product delivery."
            description="These are common tools in our delivery system. The exact combination is selected after product discovery and architecture planning."
            dark
          />
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {featuredStack.map((tech, index) => (
              <Reveal key={tech} delay={index * 0.025}>
                <div className="group flex items-center gap-3 rounded-[1.35rem] border border-white/10 bg-white/[0.06] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:bg-white/[0.1]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 font-heading text-sm font-bold text-cyan transition group-hover:bg-brand-gradient group-hover:text-white">
                    {tech.slice(0, 2)}
                  </span>
                  <span className="font-heading text-lg font-semibold text-white">{tech}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How We Choose Technology"
            title="Architecture decisions made for the life of the product."
            description="The best stack is the one your business can launch with, scale with, and confidently own after release."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {selectionRules.map(({ title, description, Icon }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <article className="h-full rounded-[1.65rem] border border-slate-200 bg-light p-6 shadow-sm">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-navy">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Engineering standards</p>
                <h3 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-navy">Technology is only valuable when it improves delivery.</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {["Type-safe foundations", "Secure role access", "Cloud observability", "Performance budgets"].map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl bg-light p-4 text-sm font-medium text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PremiumCTA
        eyebrow="Build on the right foundation."
        title="Need a technology stack that can grow with your product?"
        description="Tell us what you are building. APC Ventures will recommend the architecture, roadmap, and implementation path that fits the business."
        primaryLabel="Start Your Project"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
