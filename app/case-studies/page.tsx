import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  LineChart,
  MonitorSmartphone,
  ShoppingCart,
  Stethoscope,
  Truck,
  Users,
  Workflow,
  type LucideIcon
} from "lucide-react";

import { InternalPageHero } from "@/components/InternalPageHero";
import { PremiumCTA } from "@/components/PremiumCTA";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Case Studies | APC Ventures",
  description:
    "Representative APC Ventures case studies across AI analytics, ecommerce, CRM automation, healthcare platforms, logistics tracking, and SaaS admin dashboards."
};

type CaseStudy = {
  title: string;
  category: string;
  problem: string;
  solution: string;
  result: string;
  description: string;
  tech: string[];
  accent: string;
  Icon: LucideIcon;
};

const caseStudies: CaseStudy[] = [
  {
    title: "AI Analytics Dashboard",
    category: "AI Product",
    problem: "Leadership teams were waiting days for reports assembled manually across spreadsheets and tools.",
    solution: "We designed a unified analytics dashboard with AI summaries, trend detection, and role-based executive views.",
    result: "42% faster reporting cycles",
    description: "An executive workspace that turns operational data into faster decisions and clear next actions.",
    tech: ["Next.js", "OpenAI", "Python", "AWS"],
    accent: "from-primary/90 via-purple/80 to-cyan/70",
    Icon: Bot
  },
  {
    title: "E-Commerce Growth Platform",
    category: "Digital Commerce",
    problem: "A growing retail brand needed faster storefront performance and better control over orders and inventory.",
    solution: "We built a conversion-focused commerce platform with product workflows, order management, and analytics.",
    result: "3.4x conversion lift",
    description: "A premium storefront and operations layer for a brand expanding into new markets.",
    tech: ["React", "Node.js", "MongoDB", "Payments"],
    accent: "from-cyan/80 via-primary/80 to-purple/80",
    Icon: ShoppingCart
  },
  {
    title: "CRM Automation System",
    category: "Business Automation",
    problem: "Sales and support teams were losing time to manual follow-ups, lead routing, and pipeline updates.",
    solution: "We delivered a custom CRM with scoring, reminders, workflow automation, and management dashboards.",
    result: "68% less manual admin",
    description: "A connected operating system for sales, support, and customer success teams.",
    tech: ["Laravel", "Tailwind", "AWS", "Automation"],
    accent: "from-purple/85 via-primary/85 to-cyan/65",
    Icon: Workflow
  },
  {
    title: "Healthcare Management Platform",
    category: "Healthcare",
    problem: "Clinic teams needed cleaner appointment handling, patient records, and management visibility.",
    solution: "We created a secure healthcare workflow platform with portals, scheduling, reporting, and admin controls.",
    result: "31% faster patient intake",
    description: "A digital healthcare operations layer designed for staff clarity and patient convenience.",
    tech: ["Next.js", "PostgreSQL", "Cloud", "RBAC"],
    accent: "from-cyan/80 via-purple/70 to-primary/80",
    Icon: Stethoscope
  },
  {
    title: "Logistics Tracking System",
    category: "Operations",
    problem: "Dispatch, delivery status, and customer updates were fragmented across phone calls and manual sheets.",
    solution: "We built a tracking platform with shipment visibility, exception alerts, route views, and customer portals.",
    result: "54% fewer status calls",
    description: "A logistics control layer for teams managing deliveries, exceptions, and customer communication.",
    tech: ["React", "Node.js", "Maps", "Docker"],
    accent: "from-primary/85 via-cyan/75 to-purple/70",
    Icon: Truck
  },
  {
    title: "SaaS Admin Dashboard",
    category: "SaaS Platform",
    problem: "A B2B software team needed a clean admin experience for users, billing, analytics, and support.",
    solution: "We designed and engineered a SaaS dashboard with roles, analytics, account settings, and team workflows.",
    result: "2.1x faster support resolution",
    description: "A scalable SaaS control center that gives operators and customers better product visibility.",
    tech: ["TypeScript", "Next.js", "Stripe", "Vercel"],
    accent: "from-purple/80 via-cyan/70 to-primary/85",
    Icon: MonitorSmartphone
  }
];

const deliverySignals = [
  "Business KPIs defined before feature planning",
  "Product journeys validated with realistic workflows",
  "Technical architecture mapped for scale and support",
  "Post-launch analytics reviewed with the client team"
];

function CaseStudyHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem]">
      <div className="absolute inset-0 rounded-[2.25rem] bg-brand-gradient opacity-30 blur-2xl" />
      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_32px_120px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-5">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-navy/75 p-5 sm:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_16%,rgba(6,182,212,0.22),transparent_34%),radial-gradient(circle_at_80%_8%,rgba(124,58,237,0.24),transparent_36%)]" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Outcome dashboard</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white">
                Measurable product lift
              </h2>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
              <BarChart3 className="h-6 w-6" aria-hidden="true" />
            </span>
          </div>
          <div className="relative mt-8 rounded-[1.35rem] border border-white/10 bg-white/[0.08] p-4">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">Portfolio results</p>
                <p className="mt-1 text-xs text-white/40">Representative delivery metrics</p>
              </div>
              <span className="rounded-full bg-cyan/15 px-3 py-1 text-xs font-bold text-cyan">Live signal</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {["42%", "3.4x", "68%"].map((metric, index) => (
                <div key={metric} className="rounded-2xl border border-white/10 bg-navy/60 p-4">
                  <p className="font-heading text-2xl font-semibold text-white">{metric}</p>
                  <p className="mt-2 text-xs leading-5 text-white/50">
                    {["faster reporting", "conversion lift", "less admin"][index]}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-3">
              {[72, 86, 64].map((width, index) => (
                <div key={width} className="flex items-center gap-3">
                  <span className="w-16 text-xs font-semibold text-white/40">Track {index + 1}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${width}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MockupPreview({ study }: { study: CaseStudy }) {
  return (
    <div className={cn("relative h-56 overflow-hidden rounded-[1.4rem] bg-gradient-to-br p-4", study.accent)}>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] bg-[size:34px_34px] opacity-30" />
      <div className="relative h-full rounded-[1.1rem] border border-white/20 bg-navy/70 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cyan">
            {study.category}
          </span>
        </div>
        <div className="grid h-[calc(100%-2rem)] gap-3 sm:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
            <study.Icon className="h-7 w-7 text-cyan" aria-hidden="true" />
            <p className="mt-5 font-heading text-2xl font-semibold text-white">{study.result.split(" ")[0]}</p>
            <p className="mt-2 text-xs leading-5 text-white/50">{study.result.replace(study.result.split(" ")[0], "").trim()}</p>
          </div>
          <div className="space-y-3">
            <div className="h-16 rounded-2xl border border-white/10 bg-white/[0.08] p-3">
              <div className="h-2 w-2/3 rounded-full bg-white/25" />
              <div className="mt-3 h-2 w-full rounded-full bg-cyan/40" />
              <div className="mt-2 h-2 w-4/5 rounded-full bg-purple/40" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[58, 76, 44].map((height) => (
                <div key={height} className="flex h-20 items-end rounded-2xl border border-white/10 bg-white/[0.06] p-2">
                  <div className="w-full rounded-t-xl bg-cyan/60" style={{ height: `${height}%` }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudiesPage() {
  return (
    <>
      <InternalPageHero
        eyebrow="Case Studies / Product Outcomes"
        title={
          <>
            Real Projects. <span className="gradient-text">Measurable Business Outcomes.</span>
          </>
        }
        description="Explore representative digital products, AI systems, commerce platforms, and operational workflows APC Ventures builds for teams that need visible business lift."
        secondaryLabel="Explore Technologies"
        secondaryHref="/technologies"
        visual={<CaseStudyHeroVisual />}
      />

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Selected Work"
            title="Premium software work tied to practical metrics."
            description="Each case study uses a realistic delivery pattern: understand the problem, design the product system, build the platform, and measure what changed."
          />
          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {caseStudies.map((study, index) => (
              <Reveal key={study.title} delay={index * 0.04}>
                <article className="group flex h-full flex-col rounded-[1.9rem] border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-card">
                  <MockupPreview study={study} />
                  <div className="flex flex-1 flex-col p-3 pt-6">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full bg-[#F3F8FF] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                        {study.category}
                      </span>
                      <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-cyan">{study.result}</span>
                    </div>
                    <h3 className="font-heading text-2xl font-semibold tracking-tight text-navy">{study.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{study.description}</p>
                    <div className="mt-5 grid gap-3">
                      <div className="rounded-2xl bg-light p-4">
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Problem</p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">{study.problem}</p>
                      </div>
                      <div className="rounded-2xl bg-[#F3F8FF] p-4">
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Solution</p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">{study.solution}</p>
                      </div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {study.tech.map((tag) => (
                        <span key={tag} className="rounded-full border border-slate-200 bg-light px-3 py-1 text-xs font-semibold text-slate-600">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:text-purple">
                      View case study
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-navy p-4 text-white shadow-glow">
              <MockupPreview study={caseStudies[0]} />
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan">Featured case study</p>
                <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight">AI Analytics Dashboard</h2>
                <p className="mt-4 leading-8 text-white/70">
                  A fragmented reporting process became a single AI-assisted executive workspace with clean data views,
                  trend summaries, and faster leadership decisions.
                </p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="How We Measure"
              title="Case studies are useful only when outcomes stay visible."
              description="APC Ventures defines what success should look like before build starts, then keeps releases tied to business value."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {deliverySignals.map((signal, index) => (
                <Reveal key={signal} delay={index * 0.05}>
                  <div className="flex h-full gap-3 rounded-[1.35rem] border border-slate-200 bg-light p-5">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <p className="font-medium leading-7 text-slate-700">{signal}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-6 rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Users className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xl font-semibold text-navy">Built with client teams</p>
                    <p className="mt-1 text-sm text-slate-500">Strategy, design, engineering, launch, and support.</p>
                  </div>
                </div>
                <LineChart className="h-8 w-8 text-primary" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PremiumCTA
        eyebrow="Create the next result."
        title="Ready to turn your project into a measurable case study?"
        description="Bring us the business problem, product idea, or operational bottleneck. We will help shape the roadmap and build the platform."
        primaryLabel="Start Your Project"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
