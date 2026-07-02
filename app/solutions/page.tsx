import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Cloud,
  Compass,
  DatabaseZap,
  GitBranch,
  Layers3,
  Lightbulb,
  LineChart,
  Network,
  Puzzle,
  Rocket,
  Scale,
  ServerCog,
  ShieldCheck,
  Target,
  Workflow,
  type LucideIcon
} from "lucide-react";

import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Solutions | APC Ventures",
  description:
    "Business-focused digital engineering solutions for startups, growing businesses, and enterprise teams."
};

type SolutionCategory = {
  title: string;
  description: string;
  bullets: string[];
  Icon: LucideIcon;
};

const solutionCategories: SolutionCategory[] = [
  {
    title: "Startup MVP Development",
    description: "Launch a validated product foundation with the right scope, user experience, and technical runway.",
    bullets: ["Product discovery", "Clickable prototype", "Launch roadmap"],
    Icon: Rocket
  },
  {
    title: "Business Automation",
    description: "Replace repetitive manual work with workflow systems, integrations, alerts, and operational dashboards.",
    bullets: ["Process mapping", "Workflow engines", "Operations visibility"],
    Icon: Workflow
  },
  {
    title: "CRM & ERP Systems",
    description: "Connect sales, finance, support, inventory, and customer operations inside one reliable business system.",
    bullets: ["Custom CRM logic", "ERP workflows", "Role-based access"],
    Icon: DatabaseZap
  },
  {
    title: "AI Integration",
    description: "Move beyond AI experiments with production-grade copilots, agents, dashboards, and intelligent workflows.",
    bullets: ["AI copilots", "OpenAI integrations", "Decision support"],
    Icon: BrainCircuit
  },
  {
    title: "Cloud Modernization",
    description: "Modernize infrastructure, deployments, observability, and security for systems that need to scale.",
    bullets: ["Cloud migration", "CI/CD pipelines", "Monitoring and security"],
    Icon: Cloud
  },
  {
    title: "Digital Transformation",
    description: "Turn disconnected processes and legacy tools into a connected digital operating model.",
    bullets: ["Systems strategy", "Platform architecture", "Change-ready delivery"],
    Icon: GitBranch
  }
];

const businessStages = [
  {
    title: "For Startups",
    description: "MVP, product design, launch roadmap, and a scalable foundation for the first serious release.",
    tags: ["MVP strategy", "Prototype", "Launch plan", "Scalable foundation"],
    Icon: Rocket
  },
  {
    title: "For Growing Businesses",
    description: "Automation, CRM, dashboards, customer portals, and operational systems for teams gaining momentum.",
    tags: ["Automation", "CRM", "Dashboards", "Customer portals"],
    Icon: LineChart
  },
  {
    title: "For Enterprises",
    description: "AI adoption, cloud migration, governance, integrations, and scalable architecture for complex teams.",
    tags: ["AI adoption", "Cloud migration", "Governance", "Integrations"],
    Icon: Building2
  }
];

const problemBlocks = [
  {
    problem: "Manual workflows waste time.",
    solution: "Automation and workflow systems.",
    outcome: "Faster operations and fewer errors.",
    Icon: Workflow
  },
  {
    problem: "Businesses have disconnected tools.",
    solution: "CRM, ERP, and integrations.",
    outcome: "One connected operating system.",
    Icon: Puzzle
  },
  {
    problem: "AI pilots do not reach production.",
    solution: "Production-grade AI integrations.",
    outcome: "Useful AI inside real workflows.",
    Icon: Bot
  },
  {
    problem: "Old systems cannot scale.",
    solution: "Cloud-native modernization.",
    outcome: "Reliable platforms ready for growth.",
    Icon: ServerCog
  }
];

const solutionStrengths = [
  {
    title: "Business-first thinking",
    description: "We start with the operational bottleneck, customer journey, revenue model, or growth constraint.",
    Icon: Target
  },
  {
    title: "Custom architecture",
    description: "Every solution is shaped around your workflows, data, integrations, users, and future scale.",
    Icon: Layers3
  },
  {
    title: "AI-ready engineering",
    description: "We design systems that can support automation, data intelligence, AI features, and secure adoption.",
    Icon: BrainCircuit
  },
  {
    title: "Long-term partnership",
    description: "APC Ventures stays close after launch with support, optimization, cloud improvements, and new releases.",
    Icon: ShieldCheck
  }
];

const solutionMap = [
  { label: "Idea", Icon: Lightbulb },
  { label: "Strategy", Icon: Compass },
  { label: "Product", Icon: Layers3 },
  { label: "Automation", Icon: Workflow },
  { label: "Scale", Icon: Scale }
];

export default function SolutionsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="aurora-layer" />
        <div className="floating-particles" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:62px_62px] opacity-20" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
          <Reveal>
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-[10px] font-bold uppercase leading-5 tracking-[0.12em] text-cyan shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:text-xs sm:tracking-[0.2em]">
              <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_18px_rgba(6,182,212,0.9)]" />
              Digital Solutions / AI / Cloud / Transformation
            </div>
            <h1 className="mt-7 max-w-5xl break-words font-heading text-[clamp(2.4rem,10vw,4rem)] font-semibold leading-[1.04] tracking-tight lg:text-7xl lg:leading-[0.98]">
              Solutions Built Around{" "}
              <span className="gradient-text">Real Business Problems.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70 sm:text-xl">
              APC Ventures helps startups, growing businesses, and enterprises solve complex challenges with software,
              AI, automation, cloud systems, and product engineering.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Start Your Project</Button>
              <Button href="/case-studies" variant="secondary">
                Explore Case Studies
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem]">
              <div className="absolute inset-0 rounded-[2.25rem] bg-brand-gradient opacity-30 blur-2xl" />
              <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_32px_120px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-5">
                <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-navy/75 p-5 sm:p-6">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(6,182,212,0.22),transparent_34%),radial-gradient(circle_at_80%_10%,rgba(124,58,237,0.22),transparent_36%)]" />
                  <div className="relative mb-8 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Solution map</p>
                      <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white">
                        From signal to scale
                      </h2>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
                      <Network className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="relative">
                    <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-cyan/70 via-primary/40 to-purple/70 sm:left-1/2 sm:top-10 sm:bottom-auto sm:h-px sm:w-auto sm:-translate-x-1/2 sm:right-8 sm:left-8" />
                    <div className="relative grid gap-4 sm:grid-cols-5">
                      {solutionMap.map(({ label, Icon }, index) => (
                        <div
                          key={label}
                          className="group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.08] p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:bg-white/[0.12] sm:flex-col sm:text-center"
                        >
                          <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-cyan ring-1 ring-white/10 transition group-hover:bg-brand-gradient group-hover:text-white">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-heading text-sm font-semibold text-white">{label}</p>
                            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/45">
                              {String(index + 1).padStart(2, "0")}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Solution Categories"
            title="Business solutions shaped for launch, scale, and transformation."
            description="APC Ventures combines product thinking, engineering discipline, AI readiness, automation, and cloud architecture to solve business problems that software alone cannot fix."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {solutionCategories.map(({ title, description, bullets, Icon }, index) => (
              <Reveal key={title} delay={index * 0.04}>
                <article className="group relative h-full rounded-[1.65rem] bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 p-px shadow-sm transition duration-300 hover:-translate-y-2 hover:from-primary hover:via-purple hover:to-cyan hover:shadow-[0_24px_80px_rgba(37,99,235,0.18)]">
                  <div className="flex h-full flex-col rounded-[1.6rem] bg-white p-6 transition duration-300 group-hover:bg-[#FBFDFF]">
                    <div className="mb-7 flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-cyan shadow-[0_18px_45px_rgba(11,16,32,0.22)]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-sm font-semibold text-slate-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-navy">{title}</h3>
                    <p className="mt-3 flex-1 leading-7 text-slate-600">{description}</p>
                    <ul className="mt-6 space-y-3">
                      {bullets.map((item) => (
                        <li key={item} className="flex gap-3 text-sm font-medium text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition group-hover:text-purple"
                    >
                      Explore Solution
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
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
            eyebrow="Solutions by Business Stage"
            title="The right digital program for where your company is going next."
            description="A startup MVP, a growing business automation program, and an enterprise modernization roadmap need different operating models. We shape the solution around the stage."
            dark
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {businessStages.map(({ title, description, tags, Icon }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className="group h-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan/40 hover:bg-white/[0.09] sm:p-8">
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-cyan">
                      Stage 0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-3xl font-semibold tracking-tight text-white">{title}</h3>
                  <p className="mt-4 leading-8 text-white/70">{description}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Problem to Outcome"
            title="Clear solution paths for business friction."
            description="We translate operational problems into practical digital systems, then connect the technical build to outcomes that leaders can measure."
          />
          <div className="space-y-5">
            {problemBlocks.map(({ problem, solution, outcome, Icon }, index) => (
              <Reveal key={problem} delay={index * 0.05}>
                <article className="grid gap-4 rounded-[1.75rem] border border-slate-200 bg-light p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-white hover:shadow-card md:grid-cols-[0.9fr_1fr_0.9fr] md:items-stretch md:p-6">
                  <div className="rounded-[1.25rem] border border-slate-200 bg-white p-5">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Problem</p>
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F3F8FF] text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="font-heading text-lg font-semibold text-navy">{problem}</p>
                    </div>
                  </div>
                  <div className="rounded-[1.25rem] border border-primary/15 bg-white p-5">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary">Solution</p>
                    <p className="font-heading text-lg font-semibold text-navy">{solution}</p>
                    <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-brand-gradient" />
                    </div>
                  </div>
                  <div className="rounded-[1.25rem] border border-slate-200 bg-navy p-5 text-white">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-cyan">Outcome</p>
                    <p className="font-heading text-lg font-semibold">{outcome}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why APC Ventures"
            title="A solution partner with product, engineering, and business depth."
            description="The best digital solutions come from teams that understand the business context, the technical constraints, and the product experience in one conversation."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {solutionStrengths.map(({ title, description, Icon }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <article className="group h-full rounded-[1.65rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3F8FF] text-primary transition group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-navy">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
        <div className="aurora-layer opacity-80" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20" />
        <Reveal className="relative mx-auto max-w-7xl rounded-[2.25rem] border border-white/10 bg-white/[0.06] px-6 py-14 text-center shadow-[0_30px_120px_rgba(37,99,235,0.18)] backdrop-blur-2xl sm:px-10 lg:px-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.26em] text-cyan">Turn friction into leverage.</p>
          <h2 className="mx-auto max-w-3xl break-words font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
            Have a Business Problem Worth Solving?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
            Tell us what is slowing you down. We&apos;ll help turn it into a digital solution roadmap.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="light" className="w-full sm:w-auto">
              Start Your Project
            </Button>
            <Button href="/contact" variant="secondary" className="w-full sm:w-auto">
              Contact Us
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
