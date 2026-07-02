import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  Factory,
  Globe2,
  GraduationCap,
  HeartPulse,
  Landmark,
  LineChart,
  Rocket,
  ShoppingBag,
  Target,
  Truck,
  Workflow,
  type LucideIcon
} from "lucide-react";

import { InternalPageHero } from "@/components/InternalPageHero";
import { PremiumCTA } from "@/components/PremiumCTA";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Industries | APC Ventures",
  description:
    "Industry-focused digital platforms, AI systems, automation, and cloud software for healthcare, education, finance, retail, real estate, manufacturing, logistics, and startups."
};

type Industry = {
  title: string;
  description: string;
  problem: string;
  solution: string;
  outcome: string;
  tags: string[];
  Icon: LucideIcon;
};

const industries: Industry[] = [
  {
    title: "Healthcare",
    description: "Secure portals, patient workflows, clinical dashboards, and AI-assisted operational tools.",
    problem: "Manual scheduling, fragmented records, and slow patient communication create avoidable friction.",
    solution: "Patient portals, appointment flows, reporting dashboards, and secure workflow automation.",
    outcome: "Cleaner operations, faster responses, and better visibility for care and admin teams.",
    tags: ["Patient portals", "Dashboards", "Secure workflows"],
    Icon: HeartPulse
  },
  {
    title: "Education",
    description: "Learning platforms, enrollment systems, assessment tools, and student experience portals.",
    problem: "Institutions rely on disconnected tools for admissions, content, assessment, and communication.",
    solution: "Unified learning platforms, student dashboards, enrollment systems, and content delivery portals.",
    outcome: "More organized academic operations and easier digital access for students and teams.",
    tags: ["LMS", "Enrollment", "Assessments"],
    Icon: GraduationCap
  },
  {
    title: "Finance",
    description: "Fintech dashboards, onboarding journeys, reporting systems, and secure digital workflows.",
    problem: "Financial teams need trust, speed, auditability, and clean customer onboarding.",
    solution: "Customer portals, finance dashboards, approval workflows, and compliance-aware reporting.",
    outcome: "Better customer experience, faster reviews, and stronger operational control.",
    tags: ["Fintech", "Reporting", "Approvals"],
    Icon: Landmark
  },
  {
    title: "Retail",
    description: "Commerce platforms, inventory systems, loyalty programs, analytics, and customer journeys.",
    problem: "Retail teams lose margin when commerce, inventory, marketing, and service data are separated.",
    solution: "E-commerce platforms, product catalogs, loyalty tools, inventory visibility, and analytics.",
    outcome: "Higher conversion, clearer operations, and more connected customer experiences.",
    tags: ["Commerce", "Inventory", "Loyalty"],
    Icon: ShoppingBag
  },
  {
    title: "Real Estate",
    description: "Listing portals, lead routing, document workflows, CRM systems, and property dashboards.",
    problem: "Lead follow-up, property data, documents, and client communication often sit in separate tools.",
    solution: "Listing platforms, CRM automation, document workflows, and property management dashboards.",
    outcome: "Faster deal movement, better client tracking, and cleaner team coordination.",
    tags: ["Listings", "CRM", "Documents"],
    Icon: Building2
  },
  {
    title: "Manufacturing",
    description: "Production visibility, quality tracking, maintenance workflows, and supplier portals.",
    problem: "Operational data is hard to act on when production, maintenance, and quality systems are manual.",
    solution: "Factory dashboards, quality tracking, maintenance workflows, and supplier collaboration tools.",
    outcome: "Better visibility, fewer delays, and more reliable production decisions.",
    tags: ["Quality", "Maintenance", "Suppliers"],
    Icon: Factory
  },
  {
    title: "Logistics",
    description: "Shipment tracking, dispatch systems, route intelligence, and customer delivery portals.",
    problem: "Logistics teams need live visibility across dispatch, fleet status, delivery updates, and exceptions.",
    solution: "Tracking systems, dispatch portals, customer updates, route analytics, and operations dashboards.",
    outcome: "Faster coordination, fewer missed updates, and stronger delivery performance.",
    tags: ["Tracking", "Dispatch", "Routes"],
    Icon: Truck
  },
  {
    title: "Startups",
    description: "MVPs, prototypes, SaaS foundations, launch roadmaps, and analytics-ready product systems.",
    problem: "Founders need to validate quickly without building fragile software that blocks future scale.",
    solution: "Product discovery, MVP development, investor-ready prototypes, and scalable architecture.",
    outcome: "A sharper launch, faster learning, and a foundation ready for the next product stage.",
    tags: ["MVP", "SaaS", "Launch"],
    Icon: Rocket
  }
];

const adaptationSteps = [
  {
    title: "Map the operating model",
    description: "We study roles, workflows, decision points, data sources, and customer touchpoints before planning the build.",
    Icon: Compass
  },
  {
    title: "Design for real users",
    description: "Interfaces are shaped around repeated daily actions, not decorative screens that look good only in a deck.",
    Icon: Target
  },
  {
    title: "Connect the right systems",
    description: "CRMs, ERPs, payment tools, analytics, cloud services, and AI workflows are integrated where they create leverage.",
    Icon: Workflow
  },
  {
    title: "Measure what improves",
    description: "Each platform includes useful reporting so teams can see adoption, speed, quality, and growth after launch.",
    Icon: LineChart
  }
];

function IndustryHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem]">
      <div className="absolute inset-0 rounded-[2.25rem] bg-brand-gradient opacity-30 blur-2xl" />
      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_32px_120px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-5">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-navy/75 p-5 sm:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(6,182,212,0.22),transparent_34%),radial-gradient(circle_at_82%_12%,rgba(124,58,237,0.24),transparent_38%)]" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Industry delivery system</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white">
                Domain context to product execution
              </h2>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
              <Globe2 className="h-6 w-6" aria-hidden="true" />
            </span>
          </div>
          <div className="relative mt-8 grid gap-3 sm:grid-cols-2">
            {industries.slice(0, 6).map(({ title, Icon }, index) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-cyan">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold text-white/40">0{index + 1}</span>
                </div>
                <p className="mt-4 font-heading text-sm font-semibold text-white">{title}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${58 + index * 6}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="relative mt-4 rounded-2xl border border-white/10 bg-white/[0.08] p-4 text-sm font-medium text-white/75">
            Strategy, software, AI, cloud, and automation aligned to the market your team serves.
          </div>
        </div>
      </div>
    </div>
  );
}

export default function IndustriesPage() {
  return (
    <>
      <InternalPageHero
        eyebrow="Industries / Platforms / Operations"
        title={
          <>
            Industry-Focused Digital Platforms for <span className="gradient-text">Modern Teams.</span>
          </>
        }
        description="APC Ventures builds software, AI systems, cloud platforms, and automation workflows tailored to the realities of your market, customers, and operating model."
        secondaryLabel="Explore Case Studies"
        secondaryHref="/case-studies"
        visual={<IndustryHeroVisual />}
      />

      <section className="relative overflow-hidden bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(37,99,235,0.08),transparent_30%),radial-gradient(circle_at_88%_18%,rgba(6,182,212,0.08),transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Digital systems designed around real industry workflows."
            description="Every card connects the industry problem to a practical solution path and a measurable operating outcome."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {industries.map(({ title, description, problem, solution, outcome, tags, Icon }, index) => (
              <Reveal key={title} delay={index * 0.04}>
                <article className="group flex h-full flex-col rounded-[1.65rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-card">
                  <div className="mb-7 flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3F8FF] text-primary transition group-hover:bg-brand-gradient group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-sm font-semibold text-slate-400">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-navy">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                  <div className="mt-6 space-y-3">
                    <div className="rounded-2xl bg-light p-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Problem</p>
                      <p className="mt-2 text-sm leading-6 text-slate-700">{problem}</p>
                    </div>
                    <div className="rounded-2xl bg-[#F3F8FF] p-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Solution</p>
                      <p className="mt-2 text-sm leading-6 text-slate-700">{solution}</p>
                    </div>
                    <div className="rounded-2xl bg-navy p-4 text-white">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan">Outcome</p>
                      <p className="mt-2 text-sm leading-6 text-white/75">{outcome}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-slate-200 bg-light px-3 py-1 text-xs font-semibold text-slate-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:text-purple">
                    Discuss this industry
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How We Adapt to Your Industry"
            title="The process changes with the business context."
            description="APC Ventures keeps the same engineering standard while adapting discovery, compliance, UX, integrations, and rollout planning to the domain."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {adaptationSteps.map(({ title, description, Icon }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <article className="h-full rounded-[1.65rem] border border-slate-200 bg-light p-6 shadow-sm">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-cyan">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-navy">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 rounded-[2rem] border border-slate-200 bg-navy p-6 text-white shadow-glow sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan">Delivery principles</p>
                <h3 className="mt-4 font-heading text-3xl font-semibold tracking-tight">Industry-aware without slowing down.</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {["Domain discovery before scope", "Security and role access by design", "Workflow automation where it pays back", "Analytics tied to real decisions"].map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-sm font-medium text-white/80">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PremiumCTA
        eyebrow="Build for your market."
        title="Need a platform that understands your industry?"
        description="Share the workflows, users, and outcomes that matter. APC Ventures will help shape a digital roadmap that fits your market."
        primaryLabel="Start Your Project"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
