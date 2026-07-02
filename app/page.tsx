"use client";

import { motion, type Variants } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  Cloud,
  Compass,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers3,
  LineChart,
  PackageCheck,
  Rocket,
  Settings2,
  Sparkles,
  Store,
  TestTube2,
  Truck,
  Workflow
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/Button";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CTASection } from "@/components/CTASection";
import { GradientGlobe } from "@/components/GradientGlobe";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { Stats } from "@/components/Stats";
import { TechCloud } from "@/components/TechCloud";
import { caseStudies, industryDetails, processSteps, services, solutions, stats, technologies } from "@/lib/site";

const trustLogos = ["Startup Teams", "SaaS Brands", "Retail Groups", "Healthcare Teams", "Enterprise Teams"];
const solutionIcons = [Rocket, Workflow, Building2];
const industryIcons = [HeartPulse, GraduationCap, Landmark, Store, Building2, Settings2, Truck, Rocket];
const processIcons = [Compass, LineChart, Sparkles, Layers3, TestTube2, PackageCheck, Cloud];

const heroContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08
    }
  }
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function Home() {
  return (
    <>
      <section className="relative min-h-[calc(100vh-90px)] overflow-hidden bg-navy px-4 pb-20 pt-28 text-white sm:px-6 lg:px-8 lg:pb-20 lg:pt-28 xl:pt-32">
        <div className="aurora-layer" />
        <div className="floating-particles" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:62px_62px] opacity-20" />
        <div className="relative mx-auto grid min-h-[calc(100vh-210px)] max-w-7xl items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] xl:min-h-[calc(100vh-220px)]">
          <motion.div variants={heroContainer} initial="hidden" animate="visible" className="relative z-10">
            <motion.div
              variants={heroItem}
              className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-[10px] font-bold uppercase leading-5 tracking-[0.1em] text-cyan shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl min-[380px]:tracking-[0.14em] sm:text-xs sm:tracking-[0.2em]"
            >
              <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_18px_rgba(6,182,212,0.9)]" />
              <span className="min-w-0">Digital Engineering / AI / Cloud / SaaS</span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="max-w-4xl break-words font-heading text-[clamp(2.35rem,11vw,3rem)] font-semibold leading-[1.06] tracking-tight sm:text-6xl sm:leading-[1.02] lg:text-[4.35rem] lg:leading-[0.98] xl:text-7xl"
            >
              Build Digital Products That{" "}
              <span className="gradient-text">Move Businesses Forward.</span>
            </motion.h1>

            <motion.p variants={heroItem} className="mt-5 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
              We help startups and enterprises build world-class software, AI products, and digital experiences.
            </motion.p>

            <motion.div variants={heroItem} className="mt-7 flex flex-col gap-3 sm:flex-row xl:mt-8">
              <Button href="/contact">Book Consultation</Button>
              <Button href="/case-studies" variant="secondary">
                View Case Studies
              </Button>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-6 flex max-w-xl flex-col gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between xl:mt-7"
            >
              <div className="flex -space-x-3">
                {["A", "P", "C", "V"].map((letter, index) => (
                  <span
                    key={letter}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-navy bg-brand-gradient font-heading text-sm font-bold text-white"
                    style={{ filter: `hue-rotate(${index * 28}deg)` }}
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <div>
                <p className="font-heading text-lg font-semibold text-white">5.0 client rating</p>
                <p className="text-sm text-white/60">Trusted by product and operations leaders worldwide.</p>
              </div>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="pointer-events-none mx-auto mt-8 w-full max-w-[280px] opacity-80 sm:max-w-[340px] md:max-w-[390px] lg:hidden"
            >
              <GradientGlobe />
            </motion.div>
          </motion.div>

          <div className="relative z-10 hidden overflow-visible lg:block lg:pl-2 lg:pr-10 xl:pr-14 2xl:pr-20">
            <GradientGlobe />
          </div>
        </div>
      </section>

      <Stats items={stats} />

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal className="mx-auto max-w-7xl">
          <p className="text-center text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
            Trusted by ambitious startups and growing businesses worldwide.
          </p>
          <div className="mt-8 grid overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm sm:grid-cols-2 lg:grid-cols-5">
            {trustLogos.map((logo) => (
              <div
                key={logo}
                className="group flex min-h-24 items-center justify-center border-b border-slate-200 px-5 text-center font-heading text-lg font-semibold text-slate-400 grayscale transition duration-300 hover:bg-[#F3F8FF] hover:text-navy hover:grayscale-0 lg:border-b-0 lg:border-r last:lg:border-r-0"
              >
                {logo}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-[#F3F8FF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Services"
            title="Product, engineering, and automation under one roof."
            description="From first prototype to enterprise transformation, APC Ventures combines strategy, design, development, AI, and cloud engineering in one delivery team."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
        <div className="aurora-layer opacity-70" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Solutions"
            title="Serious software programs for every stage of growth."
            description="We shape the engagement around the outcome: launch faster, operate smarter, or transform systems that already serve thousands of users."
            dark
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {solutions.map((solution, index) => {
              const Icon = solutionIcons[index % solutionIcons.length];

              return (
                <Reveal key={solution.title} delay={index * 0.08}>
                  <article className="group h-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan/40 hover:bg-white/[0.09] sm:p-7">
                    <div className="mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="max-w-full rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase leading-5 tracking-[0.16em] text-cyan sm:text-xs sm:tracking-[0.18em]">
                        {solution.subtitle}
                      </span>
                    </div>
                    <h3 className="font-heading text-3xl font-semibold tracking-tight">{solution.title}</h3>
                    <p className="mt-4 leading-8 text-white/70">{solution.description}</p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {solution.highlights.map((highlight) => (
                        <span key={highlight} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                          {highlight}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/solutions"
                      className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-cyan transition group-hover:text-white"
                    >
                      Explore solution
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(37,99,235,0.08),transparent_28%),radial-gradient(circle_at_90%_10%,rgba(6,182,212,0.08),transparent_32%)]" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Industries"
            title="Digital platforms for sectors where execution matters."
            description="APC Ventures works with teams across healthcare, education, finance, commerce, operations, and high-growth startup markets."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industryDetails.map((industry, index) => {
              const Icon = industryIcons[index % industryIcons.length];

              return (
                <Reveal key={industry.title} delay={index * 0.03}>
                  <article className="group h-full rounded-[1.6rem] border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3F8FF] text-primary transition group-hover:bg-brand-gradient group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-navy">{industry.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{industry.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-light px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Featured Case Studies"
            title="Premium builds for measurable business outcomes."
            description="A few representative examples of the systems APC Ventures creates for teams that need polished products and operational leverage."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <CaseStudyCard key={study.title} {...study} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(37,99,235,0.22),transparent_30%),radial-gradient(circle_at_85%_30%,rgba(124,58,237,0.18),transparent_34%)]" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Technologies"
            title="Modern stacks for modern product teams."
            description="We choose proven tools that help products launch quickly, scale cleanly, and stay maintainable as the business grows."
            dark
          />
          <TechCloud items={technologies} />
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Process"
            title="A connected delivery system from idea to support."
            description="A clear operating model keeps strategy, design, engineering, QA, launch, and iteration moving in one direction."
          />
          <div className="relative grid gap-5 lg:grid-cols-7">
            <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block" />
            {processSteps.map((step, index) => {
              const Icon = processIcons[index % processIcons.length];

              return (
                <Reveal key={step.title} delay={index * 0.04}>
                  <article className="relative h-full rounded-[1.45rem] border border-slate-200 bg-light p-5 shadow-sm transition hover:-translate-y-1 hover:border-primary/25 hover:bg-white hover:shadow-card">
                    <span className="relative z-10 mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-navy font-heading text-sm font-semibold text-white shadow-glow">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-semibold text-navy">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
