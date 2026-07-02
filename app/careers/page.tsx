import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  GraduationCap,
  Handshake,
  Laptop,
  Megaphone,
  Palette,
  Rocket,
  Sparkles,
  Users,
  type LucideIcon
} from "lucide-react";

import { InternalPageHero } from "@/components/InternalPageHero";
import { PremiumCTA } from "@/components/PremiumCTA";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Careers | APC Ventures",
  description:
    "Careers at APC Ventures for full-stack developers, UI/UX designers, AI engineers, business development executives, social media marketers, and interns."
};

type Role = {
  title: string;
  team: string;
  type: string;
  description: string;
  Icon: LucideIcon;
};

const roles: Role[] = [
  {
    title: "Full-Stack Developer",
    team: "Engineering",
    type: "Remote / Full-time",
    description: "Build polished web platforms, APIs, dashboards, SaaS products, and client-facing systems.",
    Icon: Code2
  },
  {
    title: "UI/UX Designer",
    team: "Product Design",
    type: "Remote / Full-time",
    description: "Design premium interfaces, user flows, prototypes, and design systems for serious products.",
    Icon: Palette
  },
  {
    title: "AI Engineer",
    team: "AI Solutions",
    type: "Remote / Full-time",
    description: "Create AI assistants, workflow automation, dashboards, document intelligence, and production AI features.",
    Icon: Bot
  },
  {
    title: "Business Development Executive",
    team: "Growth",
    type: "Hybrid or Remote",
    description: "Build client relationships, qualify opportunities, and help teams understand APC Ventures solutions.",
    Icon: BriefcaseBusiness
  },
  {
    title: "Social Media Marketer",
    team: "Brand",
    type: "Remote / Full-time",
    description: "Create content, campaigns, and distribution systems that communicate our product and engineering work.",
    Icon: Megaphone
  }
];

const culture = [
  {
    title: "Craft with momentum",
    description: "We care about polished interfaces, reliable systems, and progress that stays visible to clients and teams.",
    Icon: Sparkles
  },
  {
    title: "Remote-first clarity",
    description: "Async documentation, focused meetings, clear roadmaps, and thoughtful handoffs keep distributed work calm.",
    Icon: Laptop
  },
  {
    title: "Product ownership",
    description: "Everyone is expected to understand the user, the business context, and the outcome behind the task.",
    Icon: Rocket
  }
];

const benefits = [
  "Flexible remote work",
  "Global client exposure",
  "Mentorship and growth paths",
  "Premium design and engineering tools",
  "Calm delivery culture",
  "Portfolio-worthy product work"
];

function CareersHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem]">
      <div className="absolute inset-0 rounded-[2.25rem] bg-brand-gradient opacity-30 blur-2xl" />
      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_32px_120px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-5">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-navy/75 p-5 sm:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(6,182,212,0.22),transparent_34%),radial-gradient(circle_at_84%_10%,rgba(124,58,237,0.24),transparent_36%)]" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Team system</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white">
                Product talent in motion
              </h2>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
              <Users className="h-6 w-6" aria-hidden="true" />
            </span>
          </div>
          <div className="relative mt-8 grid gap-3">
            {roles.slice(0, 4).map(({ title, team, Icon }, index) => (
              <div key={title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-heading text-sm font-semibold text-white">{title}</p>
                  <p className="mt-1 text-xs text-white/40">{team}</p>
                </div>
                <span className="text-xs font-bold text-white/40">0{index + 1}</span>
              </div>
            ))}
          </div>
          <div className="relative mt-4 rounded-2xl border border-white/10 bg-white/[0.08] p-4">
            <div className="flex items-center gap-3">
              <Handshake className="h-5 w-5 text-cyan" aria-hidden="true" />
              <p className="text-sm font-medium text-white/75">Remote-first team. International delivery standards.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CareersPage() {
  return (
    <>
      <InternalPageHero
        eyebrow="Careers / Remote-first / Product Teams"
        title={
          <>
            Build the Future With <span className="gradient-text">APC Ventures.</span>
          </>
        }
        description="Join a growing software engineering company working on premium websites, SaaS platforms, AI systems, automation, cloud products, and digital experiences for ambitious teams."
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
        visual={<CareersHeroVisual />}
      />

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Culture"
            title="A serious team culture for people who care about the work."
            description="APC Ventures is building a calm, high-trust environment for designers, engineers, AI builders, and growth operators who want to ship meaningful digital products."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {culture.map(({ title, description, Icon }, index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article className="h-full rounded-[1.75rem] border border-slate-200 bg-light p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-white hover:shadow-card">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-cyan">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-navy">{title}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Benefits"
            title="Work that helps you grow with the company."
            description="We are still growing, so the best benefits are ownership, learning, client exposure, and the chance to shape how APC Ventures works."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit} delay={index * 0.035}>
                <div className="flex items-center gap-3 rounded-[1.25rem] border border-slate-200 bg-white p-5 font-semibold text-slate-700 shadow-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  {benefit}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Open Roles"
            title="Help us build premium digital products for global clients."
            description="We hire for craft, communication, curiosity, and the ability to think beyond assigned tasks."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {roles.map(({ title, team, type, description, Icon }, index) => (
              <Reveal key={title} delay={index * 0.04}>
                <article className="group rounded-[1.75rem] border border-slate-200 bg-light p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-white hover:shadow-card">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-cyan transition group-hover:bg-brand-gradient group-hover:text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">{team}</p>
                        <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-navy">{title}</h3>
                        <p className="mt-2 text-sm font-semibold text-slate-500">{type}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-500 shadow-sm">Role 0{index + 1}</span>
                  </div>
                  <p className="mt-5 leading-7 text-slate-600">{description}</p>
                  <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:text-purple">
                    Apply for role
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
        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan">Internships</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
              Start your career with real product exposure.
            </h2>
            <p className="mt-5 leading-8 text-white/70">
              APC Ventures offers internship opportunities for motivated learners in engineering, design, AI, marketing,
              and business development. Interns work with guided tasks, product context, and mentorship.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: "Mentored learning", Icon: GraduationCap },
              { title: "Client project context", Icon: BriefcaseBusiness },
              { title: "Portfolio outcomes", Icon: BadgeCheck },
              { title: "Remote collaboration", Icon: Laptop }
            ].map(({ title, Icon }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl">
                  <Icon className="h-7 w-7 text-cyan" aria-hidden="true" />
                  <p className="mt-5 font-heading text-xl font-semibold text-white">{title}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PremiumCTA
        eyebrow="Build your next chapter."
        title="Want to work with APC Ventures?"
        description="Send your profile, portfolio, or a short note about the role you are interested in. We review every relevant application with care."
        primaryLabel="Apply Now"
        secondaryLabel="Contact Us"
      />
    </>
  );
}
