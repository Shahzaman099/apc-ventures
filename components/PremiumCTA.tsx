import { Button } from "./Button";
import { Reveal } from "./Reveal";

type PremiumCTAProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function PremiumCTA({
  eyebrow = "Ready when you are.",
  title,
  description,
  primaryLabel = "Start Your Project",
  primaryHref = "/contact",
  secondaryLabel = "Contact Us",
  secondaryHref = "/contact"
}: PremiumCTAProps) {
  return (
    <section className="relative overflow-hidden bg-navy px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
      <div className="aurora-layer opacity-80" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20" />
      <Reveal className="relative mx-auto max-w-7xl rounded-[2.25rem] border border-white/10 bg-white/[0.06] px-6 py-14 text-center shadow-[0_30px_120px_rgba(37,99,235,0.18)] backdrop-blur-2xl sm:px-10 lg:px-16">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.26em] text-cyan">{eyebrow}</p>
        <h2 className="mx-auto max-w-3xl break-words font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">{description}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={primaryHref} variant="light" className="w-full sm:w-auto">
            {primaryLabel}
          </Button>
          <Button href={secondaryHref} variant="secondary" className="w-full sm:w-auto">
            {secondaryLabel}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
