import type { Metadata } from "next";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock3,
  Globe2,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Phone,
  Radio,
  Sparkles,
  Workflow
} from "lucide-react";

import { Button } from "@/components/Button";
import { InternalPageHero } from "@/components/InternalPageHero";
import { PremiumCTA } from "@/components/PremiumCTA";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact | APC Ventures",
  description:
    "Contact APC Ventures to discuss software development, AI products, SaaS platforms, cloud engineering, automation, and digital transformation projects."
};

const projectTypes = [
  "Website or web platform",
  "Mobile app",
  "AI automation",
  "SaaS product",
  "CRM or ERP system",
  "Cloud modernization",
  "Not sure yet"
];

const budgetRanges = ["Under $5k", "$5k - $15k", "$15k - $50k", "$50k+", "Need guidance"];

const contactCards = [
  {
    title: "Email",
    value: "apcventures.tech@gmail.com",
    description: "Send project briefs, partnership requests, or general inquiries.",
    href: "mailto:apcventures.tech@gmail.com",
    actionLabel: "Email APC Ventures",
    Icon: Mail
  },
  {
    title: "Phone / WhatsApp",
    value: "+92 306 8638070",
    description: "Call directly or start a WhatsApp conversation about your project.",
    href: "tel:+923068638070",
    actionLabel: "Call Now",
    secondaryHref: "https://wa.me/923068638070",
    secondaryLabel: "Open WhatsApp",
    Icon: Phone
  },
  {
    title: "Website",
    value: "apc-ventures.vercel.app",
    description: "Visit the official APC Ventures website for services, solutions, and project inquiries.",
    href: "https://apc-ventures.vercel.app/",
    actionLabel: "Visit Website",
    external: true,
    Icon: Globe2
  },
  {
    title: "Location",
    value: "Lahore, Pakistan",
    description: "Built locally with international delivery standards.",
    Icon: MapPin
  },
  {
    title: "Delivery",
    value: "Remote-first delivery",
    description: "Async communication, clear milestones, and global collaboration.",
    Icon: Radio
  }
];

const inquirySteps = [
  "Share your goals, timeline, and current business context.",
  "We review the opportunity and recommend the right discovery or build path.",
  "You receive a practical roadmap for scope, team, timeline, and next steps."
];

const faqs = [
  {
    question: "What kind of projects does APC Ventures accept?",
    answer: "We work on websites, web platforms, mobile apps, SaaS products, AI automation, cloud systems, CRM/ERP workflows, and business automation."
  },
  {
    question: "Can you help if we only have an idea?",
    answer: "Yes. We can start with discovery, product strategy, prototype planning, and a phased MVP roadmap before development begins."
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. APC Ventures uses a remote-first delivery model with async updates, clear milestones, and international software standards."
  },
  {
    question: "How soon can a project start?",
    answer: "Start timing depends on scope and team availability. After reviewing your brief, we can recommend a realistic start and delivery plan."
  }
];

function ContactHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem]">
      <div className="absolute inset-0 rounded-[2.25rem] bg-brand-gradient opacity-30 blur-2xl" />
      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-[0_32px_120px_rgba(37,99,235,0.22)] backdrop-blur-2xl sm:p-5">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-navy/75 p-5 sm:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(6,182,212,0.22),transparent_34%),radial-gradient(circle_at_84%_10%,rgba(124,58,237,0.24),transparent_36%)]" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Project intake</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white">
                From first note to roadmap
              </h2>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
              <MessageSquareText className="h-6 w-6" aria-hidden="true" />
            </span>
          </div>
          <div className="relative mt-8 space-y-3">
            {[
              { label: "Project brief received", Icon: Mail },
              { label: "Scope review with APC team", Icon: Workflow },
              { label: "Roadmap and next steps", Icon: Sparkles }
            ].map(({ label, Icon }, index) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-sm font-semibold text-white">{label}</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${58 + index * 15}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
            <div className="relative mt-4 rounded-2xl border border-white/10 bg-white/[0.08] p-4">
            <div className="flex items-center gap-3">
              <Clock3 className="h-5 w-5 text-cyan" aria-hidden="true" />
              <p className="text-sm font-medium text-white/75">Most inquiries receive a practical response within one business day.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <InternalPageHero
        eyebrow="Contact / Project Inquiry"
        title={
          <>
            Let&apos;s Build <span className="gradient-text">Something Amazing.</span>
          </>
        }
        description="Tell us what you want to launch, improve, automate, or scale. APC Ventures will help turn your idea or business problem into a clear digital product roadmap."
        primaryLabel="Start Your Project"
        primaryHref="#contact-form"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
        visual={<ContactHeroVisual />}
      />

      <section id="contact-form" className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <Reveal>
            <form className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card sm:p-8">
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Project brief</p>
                <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-navy">Tell us what you need.</h2>
                <p className="mt-3 leading-7 text-slate-600">
                  Share enough context for a useful first response. No pressure, no generic sales script.
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block min-w-0">
                  <span className="text-sm font-semibold text-navy">Name</span>
                  <input
                    className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-light px-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                    placeholder="Your name"
                    type="text"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="text-sm font-semibold text-navy">Email</span>
                  <input
                    className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-light px-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                    placeholder="you@company.com"
                    type="email"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="text-sm font-semibold text-navy">Company</span>
                  <input
                    className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-light px-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                    placeholder="Company name"
                    type="text"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="text-sm font-semibold text-navy">Project Type</span>
                  <select className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-light px-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10">
                    {projectTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>
                <label className="block min-w-0 sm:col-span-2">
                  <span className="text-sm font-semibold text-navy">Budget Range</span>
                  <select className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-light px-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10">
                    {budgetRanges.map((range) => (
                      <option key={range}>{range}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="mt-5 block min-w-0">
                <span className="text-sm font-semibold text-navy">Message</span>
                <textarea
                  className="mt-2 min-h-36 w-full rounded-2xl border border-slate-200 bg-light px-4 py-3 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                  placeholder="Share your goals, timeline, features, current tools, audience, or business problem."
                />
              </label>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-6 text-slate-500">We typically respond within one business day.</p>
                <Button type="button" className="w-full sm:w-auto">
                  Send Inquiry
                </Button>
              </div>
            </form>
          </Reveal>

          <div className="space-y-5">
            {contactCards.map(({ title, value, description, href, actionLabel, secondaryHref, secondaryLabel, external, Icon }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <article className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card">
                  <div className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-cyan">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">{title}</p>
                      {href ? (
                        <a
                          href={href}
                          className="mt-2 block break-words font-heading text-2xl font-semibold tracking-tight text-navy transition hover:text-primary"
                          target={external ? "_blank" : undefined}
                          rel={external ? "noreferrer" : undefined}
                        >
                          {value}
                        </a>
                      ) : (
                        <h3 className="mt-2 break-words font-heading text-2xl font-semibold tracking-tight text-navy">{value}</h3>
                      )}
                      <p className="mt-3 leading-7 text-slate-600">{description}</p>
                      {actionLabel && href ? (
                        <div className="mt-4 flex flex-wrap gap-2">
                          <a
                            href={href}
                            className="rounded-full bg-[#F3F8FF] px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary hover:text-white"
                            target={external ? "_blank" : undefined}
                            rel={external ? "noreferrer" : undefined}
                          >
                            {actionLabel}
                          </a>
                          {secondaryHref && secondaryLabel ? (
                            <a
                              href={secondaryHref}
                              className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3 py-2 text-xs font-bold text-white transition hover:bg-[#111936]"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              {secondaryLabel}
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.18}>
              <div className="rounded-[1.75rem] bg-navy p-6 text-white shadow-glow">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
                    <Bot className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-2xl font-semibold">Need quick guidance?</h3>
                    <p className="mt-3 leading-7 text-white/70">
                      Use APC AI Assistant in the corner to explore services, pricing guidance, project types, or contact next steps.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            align="left"
            eyebrow="Project Inquiry"
            title="What happens after you reach out."
            description="A good first conversation should give you clarity, not confusion. Here is the simple APC Ventures intake flow."
          />
          <div className="grid gap-4">
            {inquirySteps.map((step, index) => (
              <Reveal key={step} delay={index * 0.05}>
                <div className="flex gap-4 rounded-[1.5rem] border border-slate-200 bg-light p-5 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient font-heading text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-heading text-xl font-semibold text-navy">Step 0{index + 1}</p>
                    <p className="mt-2 leading-7 text-slate-600">{step}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions before starting a project."
            description="If you are still shaping the idea, that is fine. APC Ventures can help you clarify scope before you commit to a full build."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {faqs.map(({ question, answer }, index) => (
              <Reveal key={question} delay={index * 0.05}>
                <article className="h-full rounded-[1.65rem] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex gap-4">
                    <HelpCircle className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-navy">{question}</h3>
                      <p className="mt-3 leading-7 text-slate-600">{answer}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex flex-col gap-4 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <p className="leading-7 text-slate-600">
                You do not need a perfect brief. Start with the problem, outcome, or idea and we will help shape the path.
              </p>
            </div>
            <ArrowRight className="hidden h-6 w-6 shrink-0 text-primary sm:block" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      <PremiumCTA
        eyebrow="Start the conversation."
        title="Ready to build with APC Ventures?"
        description="Share your idea, workflow problem, product vision, or transformation goal. We will help turn it into a practical plan."
        primaryLabel="Start Your Project"
        primaryHref="#contact-form"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
