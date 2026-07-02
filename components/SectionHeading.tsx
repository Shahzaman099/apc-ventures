import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mb-12 max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-4 text-xs font-bold uppercase tracking-[0.24em]",
            dark ? "text-cyan" : "text-primary"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "break-words font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl",
          dark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-5 text-base leading-8 sm:text-lg", dark ? "text-white/70" : "text-slate-600")}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
