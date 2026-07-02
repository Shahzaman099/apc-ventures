import { Button } from "./Button";
import { Reveal } from "./Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showSecondary?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  primaryLabel = "Start Your Project",
  primaryHref = "/contact",
  secondaryLabel = "View Case Studies",
  secondaryHref = "/case-studies",
  showSecondary = true
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-dark-premium px-4 pb-20 pt-36 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:54px_54px] opacity-20" />
      <Reveal className="relative mx-auto max-w-5xl text-center">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-cyan">{eyebrow}</p>
        <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70 sm:text-xl">{description}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={primaryHref} variant="primary">
            {primaryLabel}
          </Button>
          {showSecondary ? (
            <Button href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </Button>
          ) : null}
        </div>
      </Reveal>
    </section>
  );
}
