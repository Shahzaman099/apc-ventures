import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Layers3,
  LineChart,
  Palette,
  Repeat2,
  Rocket,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Zap,
  type LucideIcon
} from "lucide-react";

import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Services | APC Ventures",
  description:
    "Premium software development, AI, SaaS, mobile, UI/UX, cloud engineering, enterprise software, and automation services from APC Ventures."
};

type ServiceItem = {
  title: string;
  description: string;
  bullets: string[];
  Icon: LucideIcon;
};

const serviceItems: ServiceItem[] = [
  {
    title: "Web Development",
    description: "Fast, polished websites, portals, dashboards, and web platforms built for growth and reliability.",
    bullets: ["Next.js platforms", "CMS and commerce", "Performance optimization"],
    Icon: Code2
  },
  {
    title: "Mobile App Development",
    description: "Customer-ready iOS and Android apps with secure APIs, smooth onboarding, and scalable product logic.",
    bullets: ["Flutter and React Native", "App store delivery", "Realtime product flows"],
    Icon: Smartphone
  },
  {
    title: "AI Solutions",
    description: "Practical AI systems that automate work, surface insights, and support real business decisions.",
    bullets: ["AI agents and copilots", "OpenAI integrations", "Analytics dashboards"],
    Icon: Bot
  },
  {
    title: "SaaS Development",
    description: "Subscription platforms with accounts, roles, billing flows, reporting, and scalable foundations.",
    bullets: ["Multi-tenant architecture", "Billing and permissions", "Product analytics"],
    Icon: Layers3
  },
  {
    title: "UI/UX Design",
    description: "Premium product interfaces, design systems, and user journeys for complex digital experiences.",
    bullets: ["Product discovery", "Interactive prototypes", "Design systems"],
    Icon: Palette
  },
  {
    title: "Cloud Engineering",
    description: "Cloud architecture, deployment pipelines, observability, and security for production systems.",
    bullets: ["AWS deployments", "CI/CD pipelines", "Monitoring and cost control"],
    Icon: Cloud
  },
  {
    title: "Enterprise Software",
    description: "Custom business systems for teams that need workflows, approvals, integrations, and governance.",
    bullets: ["Role-based access", "CRM/ERP integration", "Workflow engines"],
    Icon: ServerCog
  },
  {
    title: "Business Automation",
    description: "Automation systems that reduce repetitive work across sales, finance, support, and operations.",
    bullets: ["Process mapping", "Custom integrations", "Operations dashboards"],
    Icon: Repeat2
  }
];

const detailedServices = [
  {
    title: "Web Development",
    eyebrow: "Digital Experiences",
    problem: "Business websites and portals often look good at launch but become slow, hard to update, and disconnected from sales or operations.",
    build:
      "We build high-performance websites, customer portals, dashboards, ecommerce experiences, CMS-backed platforms, and web apps with clean front-end architecture.",
    outcome:
      "Your team gets a fast, secure, conversion-ready digital platform that can evolve with campaigns, content, products, and customer needs.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "CMS", "Analytics"],
    Icon: Code2
  },
  {
    title: "AI Solutions",
    eyebrow: "Intelligent Systems",
    problem: "Companies want AI, but many pilots stay as demos because they are not connected to workflows, data quality, or operational value.",
    build:
      "We design AI copilots, automation agents, predictive dashboards, document intelligence tools, and OpenAI-powered product features.",
    outcome:
      "You get practical AI that saves time, improves decisions, and fits into the way your team already works.",
    tags: ["OpenAI", "Python", "Vector Search", "Agents", "Dashboards", "Automation"],
    Icon: Bot
  },
  {
    title: "SaaS Development",
    eyebrow: "Product Platforms",
    problem: "SaaS products need more than screens: billing, roles, onboarding, reporting, security, and product analytics all have to work together.",
    build:
      "We build MVPs and mature SaaS platforms with multi-tenant architecture, subscription flows, admin panels, notifications, and scalable APIs.",
    outcome:
      "Your product launches with the foundations needed for customers, revenue, usage data, and future feature growth.",
    tags: ["SaaS", "Node.js", "Laravel", "Stripe", "PostgreSQL", "AWS"],
    Icon: Layers3
  },
  {
    title: "Business Automation",
    eyebrow: "Operational Leverage",
    problem: "Manual processes create delays, errors, and invisible work across sales, support, finance, logistics, and back-office teams.",
    build:
      "We map workflows and build custom automations, CRM logic, approval systems, integrations, alerts, and reporting dashboards.",
    outcome:
      "Your team spends less time moving data manually and more time serving customers, improving operations, and growing the business.",
    tags: ["CRM", "APIs", "Workflows", "Dashboards", "Integrations", "Reporting"],
    Icon: Workflow
  }
];

const packages = [
  {
    name: "Starter",
    bestFor: "Best for startups",
    description: "A focused service package for founders validating a product, website, MVP, or automation concept.",
    features: ["Discovery workshop", "Product roadmap", "Clickable prototype or MVP scope", "Launch-ready first milestone"],
    Icon: Rocket
  },
  {
    name: "Growth",
    bestFor: "Best for growing businesses",
    description: "A cross-functional delivery program for businesses modernizing customer experiences or internal systems.",
    features: ["Dedicated build team", "UI/UX and engineering", "Cloud deployment", "Analytics and iteration plan"],
    Icon: LineChart
  },
  {
    name: "Enterprise",
    bestFor: "Best for enterprise teams",
    description: "A senior delivery partnership for larger platforms, AI adoption, cloud modernization, and complex workflows.",
    features: ["Architecture planning", "Governance and security", "System integrations", "Long-term support model"],
    Icon: Building2
  }
];

const servicePrinciples = [
  {
    title: "Strategy before code",
    description: "We clarify users, business goals, risks, and measurable outcomes before the first sprint starts.",
    Icon: Compass
  },
  {
    title: "Scalable architecture",
    description: "Products are built with clean foundations so teams can add features without fighting the system.",
    Icon: ShieldCheck
  },
  {
    title: "Premium UI/UX",
    description: "Every interface is shaped for clarity, trust, speed, and repeated use by real customers or teams.",
    Icon: Sparkles
  },
  {
    title: "Long-term support",
    description: "We help after launch with analytics, optimization, automation, cloud improvements, and new releases.",
    Icon: Zap
  }
];

export default function ServicesPage() {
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
              Product / AI / Cloud / Automation
            </div>
            <h1 className="mt-7 max-w-5xl break-words font-heading text-[clamp(2.4rem,10vw,4rem)] font-semibold leading-[1.04] tracking-tight lg:text-7xl lg:leading-[0.98]">
              End-to-End Digital Services for{" "}
              <span className="gradient-text">Modern Businesses.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70 sm:text-xl">
              From websites and mobile apps to AI products, SaaS platforms, cloud systems, and automation, APC Ventures
              helps businesses build technology that grows with them.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Start Your Project</Button>
              <Button href="/solutions" variant="secondary">
                View Solutions
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem]">
              <div className="absolute inset-0 rounded-[2.25rem] bg-brand-gradient opacity-30 blur-2xl" />
              <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_32px_120px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-5">
                <div className="rounded-[1.5rem] border border-white/10 bg-navy/75 p-5 sm:p-6">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Service system</p>
                      <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white">
                        Strategy to support
                      </h2>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
                      <Layers3 className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {["Discover", "Design", "Build", "Launch", "Optimize", "Support"].map((step, index) => (
                      <div key={step} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <p className="font-heading text-sm font-semibold text-white">{step}</p>
                          <span className="text-xs font-bold text-cyan">0{index + 1}</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${58 + index * 7}%` }} />
                        </div>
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
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Services Overview"
            title="Specialized capabilities for every layer of your product."
            description="Choose a single service or combine strategy, design, engineering, AI, cloud, and automation into one focused delivery program."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {serviceItems.map(({ title, description, bullets, Icon }, index) => (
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
                      Explore Service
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
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Detailed Services"
            title="Focused services for outcomes that matter."
            description="Each engagement is shaped around the business problem, the system we need to build, and the measurable outcome your team needs after launch."
          />
          <div className="space-y-8">
            {detailedServices.map(({ title, eyebrow, problem, build, outcome, tags, Icon }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <article className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-light shadow-sm lg:grid-cols-2">
                  <div className={index % 2 === 1 ? "p-6 sm:p-8 lg:order-2 lg:p-10" : "p-6 sm:p-8 lg:p-10"}>
                    <div className="mb-8 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">{eyebrow}</p>
                        <h3 className="mt-3 break-words font-heading text-3xl font-semibold tracking-tight text-navy">
                          {title}
                        </h3>
                      </div>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-cyan shadow-[0_18px_45px_rgba(11,16,32,0.22)]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="space-y-5">
                      <div>
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-400">Problem solved</p>
                        <p className="mt-2 leading-7 text-slate-700">{problem}</p>
                      </div>
                      <div>
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-400">What we build</p>
                        <p className="mt-2 leading-7 text-slate-700">{build}</p>
                      </div>
                      <div>
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-400">Business outcome</p>
                        <p className="mt-2 leading-7 text-slate-700">{outcome}</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative min-h-80 overflow-hidden bg-navy p-6 text-white sm:p-8 lg:p-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(6,182,212,0.32),transparent_32%),radial-gradient(circle_at_84%_18%,rgba(124,58,237,0.3),transparent_34%),linear-gradient(135deg,#0B1020,#10183A)]" />
                    <div className="relative flex h-full flex-col justify-between gap-10">
                      <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.08] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Delivery blueprint</p>
                        <div className="mt-6 space-y-3">
                          {["Discovery", "Design", "Engineering", "Release"].map((step, stepIndex) => (
                            <div key={step} className="flex items-center gap-3">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-cyan">
                                {stepIndex + 1}
                              </span>
                              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                                <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${50 + stepIndex * 13}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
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
            eyebrow="Packages"
            title="Choose the right level of product and engineering support."
            description="No fixed-price templates. Each package defines the engagement shape, then we scope the right roadmap around your goals, timeline, and product risk."
            dark
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map(({ name, bestFor, description, features, Icon }, index) => (
              <Reveal key={name} delay={index * 0.08}>
                <article className="group h-full rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan/40 hover:bg-white/[0.09] sm:p-8">
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-cyan">
                      {bestFor}
                    </span>
                  </div>
                  <h3 className="font-heading text-3xl font-semibold tracking-tight text-white">{name}</h3>
                  <p className="mt-4 leading-8 text-white/70">{description}</p>
                  <ul className="mt-7 space-y-3">
                    {features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm font-medium text-white/80">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button href="/contact" variant={index === 1 ? "light" : "secondary"} className="mt-8 w-full">
                    Start Conversation
                  </Button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Our Services Work"
            title="A delivery model built for useful, scalable software."
            description="Strong services are not just about talent. They depend on product judgment, technical discipline, design quality, and support after the first release."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {servicePrinciples.map(({ title, description, Icon }, index) => (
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
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.26em] text-cyan">Service partnership for serious builds.</p>
          <h2 className="mx-auto max-w-3xl break-words font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
            Need a Reliable Technology Partner?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
            Tell us what you need to launch, improve, automate, or scale. APC Ventures will help shape the right service
            mix and delivery plan.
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
