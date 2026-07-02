import type { ReactNode } from "react";

import { Button } from "./Button";
import { Reveal } from "./Reveal";

type InternalPageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  visual?: ReactNode;
};

export function InternalPageHero({
  eyebrow,
  title,
  description,
  primaryLabel = "Start Your Project",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  visual
}: InternalPageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-40">
      <div className="aurora-layer" />
      <div className="floating-particles" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:62px_62px] opacity-20" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
        <Reveal>
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-[10px] font-bold uppercase leading-5 tracking-[0.12em] text-cyan shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:text-xs sm:tracking-[0.2em]">
            <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_18px_rgba(6,182,212,0.9)]" />
            {eyebrow}
          </div>
          <h1 className="mt-7 max-w-5xl break-words font-heading text-[clamp(2.4rem,10vw,4rem)] font-semibold leading-[1.04] tracking-tight lg:text-7xl lg:leading-[0.98]">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70 sm:text-xl">{description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={primaryHref} className="w-full sm:w-auto">
              {primaryLabel}
            </Button>
            {secondaryLabel && secondaryHref ? (
              <Button href={secondaryHref} variant="secondary" className="w-full sm:w-auto">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        </Reveal>

        {visual ? <Reveal delay={0.08}>{visual}</Reveal> : null}
      </div>
    </section>
  );
}
