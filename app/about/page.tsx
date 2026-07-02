import type { Metadata } from "next";
import {
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Eye,
  Globe2,
  Handshake,
  Layers3,
  Lightbulb,
  MessageSquareText,
  Palette,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  XCircle,
  Zap
} from "lucide-react";

import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About APC Ventures",
  description:
    "Learn how APC Ventures helps startups, businesses, and enterprises build premium software products, AI systems, and cloud-native platforms."
};

const storyCapabilities = [
  { label: "Strategy", Icon: Compass },
  { label: "Design", Icon: Palette },
  { label: "Development", Icon: Code2 },
  { label: "AI", Icon: BrainCircuit },
  { label: "Cloud", Icon: Cloud },
  { label: "Growth", Icon: Rocket }
];

const values = [
  {
    title: "Innovation",
    description: "We use modern technology with a practical lens, turning new ideas into useful business systems.",
    Icon: Lightbulb
  },
  {
    title: "Quality",
    description: "Every product is shaped around clean architecture, polished interfaces, and production-ready detail.",
    Icon: ShieldCheck
  },
  {
    title: "Transparency",
    description: "Clear communication, visible progress, and honest tradeoffs keep every engagement aligned.",
    Icon: MessageSquareText
  },
  {
    title: "Long-term Partnership",
    description: "We stay close after launch, supporting the product as customers, teams, and markets evolve.",
    Icon: Handshake
  },
  {
    title: "Speed with Strategy",
    description: "We move fast without skipping the thinking that keeps products focused, scalable, and valuable.",
    Icon: Zap
  },
  {
    title: "Customer Success",
    description: "We measure success by business outcomes, user confidence, and the momentum our clients gain.",
    Icon: Target
  }
];

const vendorTraits = ["Template-based work", "Weak communication", "No product strategy", "Limited support"];

const apcTraits = [
  "Custom product thinking",
  "Premium UI/UX",
  "AI-ready architecture",
  "Long-term support",
  "Scalable engineering"
];

const team = [
  {
    role: "Founder / Product Lead",
    focus: "Product strategy, delivery leadership, client growth",
    Icon: UsersRound
  },
  {
    role: "Full-Stack Engineer",
    focus: "Cloud platforms, APIs, SaaS foundations",
    Icon: Code2
  },
  {
    role: "UI/UX Designer",
    focus: "Product flows, design systems, interface polish",
    Icon: Palette
  },
  {
    role: "AI Engineer",
    focus: "AI workflows, automation, data-driven products",
    Icon: Cpu
  }
];

const deliveryStandards = [
  { label: "Remote-first delivery", Icon: Globe2 },
  { label: "International standards", Icon: ShieldCheck },
  { label: "Async communication", Icon: MessageSquareText },
  { label: "Scalable development process", Icon: Layers3 }
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="aurora-layer" />
        <div className="floating-particles" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:62px_62px] opacity-20" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-[10px] font-bold uppercase leading-5 tracking-[0.12em] text-cyan shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:text-xs sm:tracking-[0.2em]">
              <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_18px_rgba(6,182,212,0.9)]" />
              About APC Ventures
            </div>
            <h1 className="mt-7 max-w-5xl break-words font-heading text-[clamp(2.45rem,10vw,4rem)] font-semibold leading-[1.04] tracking-tight lg:text-7xl lg:leading-[0.98]">
              Engineering Digital Products for{" "}
              <span className="gradient-text">Ambitious Teams.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70 sm:text-xl">
              APC Ventures helps startups, businesses, and enterprises design, build, and scale software products, AI
              systems, and cloud-native digital platforms.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Start Your Project</Button>
              <Button href="/services" variant="secondary">
                Explore Services
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem]">
              <div className="absolute inset-0 rounded-[2.25rem] bg-brand-gradient opacity-30 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_32px_120px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-5">
                <div className="rounded-[1.5rem] border border-white/10 bg-navy/70 p-5 sm:p-6">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Digital engineering</p>
                      <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white">
                        Strategy to scale
                      </h2>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
                      <Sparkles className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {storyCapabilities.map(({ label, Icon }) => (
                      <div
                        key={label}
                        className="group rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:bg-white/[0.1]"
                      >
                        <Icon className="mb-4 h-5 w-5 text-cyan" aria-hidden="true" />
                        <p className="font-heading text-sm font-semibold text-white">{label}</p>
                        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-2/3 rounded-full bg-brand-gradient transition duration-300 group-hover:w-full" />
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

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Company Story</p>
            <h2 className="mt-4 break-words font-heading text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              More Than a Software House.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-slate-600 sm:text-lg">
              <p>
                APC Ventures is a digital engineering partner for leaders who need more than task execution. We help
                teams define the right product strategy, design customer-ready experiences, engineer reliable software,
                and build the systems that support long-term business growth.
              </p>
              <p>
                Our work combines product design, full-stack development, AI, cloud engineering, automation, and ongoing
                optimization. The result is software that feels premium, performs in production, and keeps improving as
                the company grows.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-light p-5 shadow-card sm:p-6">
              <div className="absolute -right-24 -top-24 h-60 w-60 rounded-full bg-cyan/20 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 h-60 w-60 rounded-full bg-purple/15 blur-3xl" />
              <div className="relative rounded-[1.5rem] border border-white bg-white/80 p-5 backdrop-blur sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Operating model</p>
                    <h3 className="mt-2 font-heading text-2xl font-semibold text-navy">One integrated product team</h3>
                  </div>
                  <Layers3 className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {storyCapabilities.map(({ label, Icon }, index) => (
                    <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F8FF] text-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-heading text-sm font-semibold text-navy">{label}</p>
                          <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                            0{index + 1}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          {[
            {
              eyebrow: "Mission",
              title: "Launch faster. Operate smarter.",
              description:
                "To build intelligent digital solutions that help businesses launch faster, operate smarter, and grow with confidence.",
              Icon: Target
            },
            {
              eyebrow: "Vision",
              title: "A trusted global technology partner.",
              description:
                "To become a trusted global technology partner for startups, businesses, and enterprises building the future.",
              Icon: Eye
            }
          ].map(({ eyebrow, title, description, Icon }, index) => (
            <Reveal key={eyebrow} delay={index * 0.08}>
              <article className="group h-full overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card sm:p-8">
                <div className="mb-8 flex items-center justify-between gap-4">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">{eyebrow}</p>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-cyan shadow-[0_18px_45px_rgba(11,16,32,0.22)] transition group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="break-words font-heading text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
                  {title}
                </h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Core Values"
            title="The standards behind every build."
            description="Our values are practical operating principles that shape how we plan, communicate, design, engineer, and support every product."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {values.map(({ title, description, Icon }, index) => (
              <Reveal key={title} delay={index * 0.04}>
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
        <div className="aurora-layer opacity-70" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What Makes Us Different"
            title="Product thinking before production output."
            description="APC Ventures pairs premium execution with strategy, communication, and long-term ownership so digital products have a stronger path from idea to scale."
            dark
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:p-8">
                <div className="mb-8 flex items-center justify-between gap-4">
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-white">
                    Traditional Software Vendors
                  </h3>
                  <XCircle className="h-7 w-7 shrink-0 text-white/40" aria-hidden="true" />
                </div>
                <ul className="space-y-4">
                  {vendorTraits.map((item) => (
                    <li key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-white/65">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-white/35" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="h-full overflow-hidden rounded-[2rem] border border-cyan/30 bg-white/[0.08] p-6 shadow-[0_30px_120px_rgba(6,182,212,0.16)] backdrop-blur-xl sm:p-8">
                <div className="mb-8 flex items-center justify-between gap-4">
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-white">APC Ventures</h3>
                  <CheckCircle2 className="h-7 w-7 shrink-0 text-cyan" aria-hidden="true" />
                </div>
                <ul className="space-y-4">
                  {apcTraits.map((item) => (
                    <li key={item} className="flex gap-3 rounded-2xl border border-cyan/20 bg-cyan/10 p-4 text-white">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Leadership and Team"
            title="Senior thinking across product, design, engineering, and AI."
            description="APC Ventures works as a focused delivery team with clear ownership, practical communication, and the expertise needed to move from roadmap to release."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map(({ role, focus, Icon }, index) => (
              <Reveal key={role} delay={index * 0.05}>
                <article className="group h-full overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card">
                  <div className="relative h-40 bg-navy p-5">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(6,182,212,0.38),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(124,58,237,0.32),transparent_34%)]" />
                    <div className="relative flex h-full items-end justify-between">
                      <span className="flex h-16 w-16 items-center justify-center rounded-[1.4rem] border border-white/15 bg-white/10 text-cyan backdrop-blur">
                        <Icon className="h-8 w-8" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white/70">
                        0{index + 1}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold text-navy">{role}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{focus}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-slate-200 bg-light p-6 shadow-sm sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-10">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Global Delivery</p>
            <h2 className="mt-4 break-words font-heading text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              Built in Pakistan. Ready for the World.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              APC Ventures operates with a remote-first delivery model, international quality standards, async
              communication, and scalable development processes designed for founders, business teams, and enterprises
              working across time zones.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid gap-4 sm:grid-cols-2">
              {deliveryStandards.map(({ label, Icon }) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F3F8FF] text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="font-heading text-lg font-semibold text-navy">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
        <div className="aurora-layer opacity-80" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20" />
        <Reveal className="relative mx-auto max-w-7xl rounded-[2.25rem] border border-white/10 bg-white/[0.06] px-6 py-14 text-center shadow-[0_30px_120px_rgba(37,99,235,0.18)] backdrop-blur-2xl sm:px-10 lg:px-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.26em] text-cyan">From idea to product momentum.</p>
          <h2 className="mx-auto max-w-3xl break-words font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
            Want to Build With APC Ventures?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
            Bring us the ambition, the operational challenge, or the product idea. We will help shape it into a clear
            roadmap and a launch-ready digital system.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="light" className="w-full sm:w-auto">
              Start Your Project
            </Button>
            <Button href="/services" variant="secondary" className="w-full sm:w-auto">
              Explore Services
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
