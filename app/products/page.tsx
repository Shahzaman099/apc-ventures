import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bot,
  CheckCircle2,
  Clock3,
  LayoutDashboard,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon
} from "lucide-react";

import { InternalPageHero } from "@/components/InternalPageHero";
import { PremiumCTA } from "@/components/PremiumCTA";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Products | APC Ventures",
  description:
    "Future-ready APC Ventures product concepts including APC CRM, APC AI Assistant, APC Client Portal, APC Analytics Dashboard, and APC Automation Suite."
};

type Product = {
  title: string;
  status: string;
  description: string;
  features: string[];
  Icon: LucideIcon;
};

const products: Product[] = [
  {
    title: "APC CRM",
    status: "Coming Soon",
    description: "A modern client relationship platform for sales pipelines, follow-ups, support workflows, and team visibility.",
    features: ["Lead management", "Pipeline automation", "Customer timelines"],
    Icon: Users
  },
  {
    title: "APC AI Assistant",
    status: "Active Demo",
    description: "A rule-based assistant layer that helps visitors explore services, project options, and contact pathways.",
    features: ["Service guidance", "Project qualification", "Lead capture prompts"],
    Icon: Bot
  },
  {
    title: "APC Client Portal",
    status: "Coming Soon",
    description: "A secure collaboration portal for milestones, documents, approvals, project updates, and delivery transparency.",
    features: ["Project timelines", "File sharing", "Approval workflows"],
    Icon: LayoutDashboard
  },
  {
    title: "APC Analytics Dashboard",
    status: "Coming Soon",
    description: "A leadership dashboard for tracking performance, operations, product activity, and decision-ready metrics.",
    features: ["Executive KPIs", "Custom reporting", "Data integrations"],
    Icon: BarChart3
  },
  {
    title: "APC Automation Suite",
    status: "Coming Soon",
    description: "A workflow automation toolkit for approvals, alerts, handoffs, document routing, and back-office operations.",
    features: ["Workflow builder", "System triggers", "Operations alerts"],
    Icon: Workflow
  }
];

const visionItems = [
  {
    title: "Accelerators, not templates",
    description: "Product foundations reduce repetitive setup while leaving room for custom workflows, branding, and integrations.",
    Icon: Rocket
  },
  {
    title: "Built around real operations",
    description: "Each product concept starts with common business pain: sales visibility, reporting, client access, and automation.",
    Icon: BadgeCheck
  },
  {
    title: "Secure and scalable by default",
    description: "The roadmap prioritizes permissions, clean data models, audit-friendly workflows, and cloud-ready architecture.",
    Icon: ShieldCheck
  },
  {
    title: "Connected to APC delivery",
    description: "Products can become standalone tools or be customized inside larger software and transformation engagements.",
    Icon: Sparkles
  }
];

function ProductsHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem]">
      <div className="absolute inset-0 rounded-[2.25rem] bg-brand-gradient opacity-30 blur-2xl" />
      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_32px_120px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-5">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-navy/75 p-5 sm:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(6,182,212,0.22),transparent_34%),radial-gradient(circle_at_84%_10%,rgba(124,58,237,0.24),transparent_36%)]" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Product suite</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white">
                APC operating layer
              </h2>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
              <LayoutDashboard className="h-6 w-6" aria-hidden="true" />
            </span>
          </div>
          <div className="relative mt-8 rounded-[1.35rem] border border-white/10 bg-white/[0.08] p-4">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">Product roadmap</p>
                <p className="mt-1 text-xs text-white/40">CRM, AI, portal, analytics, automation</p>
              </div>
              <span className="rounded-full bg-cyan/15 px-3 py-1 text-xs font-bold text-cyan">2026</span>
            </div>
            <div className="space-y-3">
              {products.map(({ title, status, Icon }, index) => (
                <div key={title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-navy/60 p-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-heading text-sm font-semibold text-white">{title}</p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${44 + index * 11}%` }} />
                    </div>
                  </div>
                  <span className="hidden rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white/50 sm:inline-flex">
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      <InternalPageHero
        eyebrow="Products / Accelerators / Roadmap"
        title={
          <>
            Future-Ready Digital Products by <span className="gradient-text">APC Ventures.</span>
          </>
        }
        description="APC Ventures is building a focused product suite that helps teams manage customers, automate operations, collaborate with clients, and understand performance."
        secondaryLabel="Read Insights"
        secondaryHref="/insights"
        visual={<ProductsHeroVisual />}
      />

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Product Suite"
            title="Product foundations designed for useful business workflows."
            description="These product concepts are being shaped around the same needs we see across startups, growing businesses, and enterprise teams."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map(({ title, status, description, features, Icon }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <article className="group flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-card">
                  <div className="mb-7 flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-cyan transition group-hover:bg-brand-gradient group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#F3F8FF] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {status}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-navy">{title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-slate-600">{description}</p>
                  <ul className="mt-6 space-y-3">
                    {features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm font-medium text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:text-purple">
                    Discuss product fit
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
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
            eyebrow="Product Vision"
            title="Reusable business tools with custom engineering depth."
            description="The APC product roadmap is built around common problems we solve repeatedly: customer visibility, reporting, workflow automation, and client collaboration."
            dark
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {visionItems.map(({ title, description, Icon }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <article className="h-full rounded-[1.65rem] border border-white/10 bg-white/[0.06] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:bg-white/[0.09]">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-3 leading-7 text-white/70">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan">Roadmap signal</p>
                <h3 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-white">Products will extend our client delivery model.</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Discovery", Icon: Clock3 },
                  { label: "Pilot", Icon: MessageCircle },
                  { label: "Scale", Icon: Rocket }
                ].map(({ label, Icon }, index) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-navy/60 p-4">
                    <Icon className="h-5 w-5 text-cyan" aria-hidden="true" />
                    <p className="mt-4 font-heading text-lg font-semibold text-white">{label}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-white/40">Phase 0{index + 1}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PremiumCTA
        eyebrow="Shape the next product."
        title="Want early access or a custom version for your business?"
        description="Tell APC Ventures which workflow you want to improve. We can recommend a custom build, product accelerator, or phased roadmap."
        primaryLabel="Start Your Project"
        secondaryLabel="Contact Us"
      />
    </>
  );
}
