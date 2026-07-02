import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "light" | "dark" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  showArrow?: boolean;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-gradient text-white shadow-[0_18px_55px_rgba(37,99,235,0.34)] hover:-translate-y-0.5 hover:shadow-[0_28px_90px_rgba(37,99,235,0.46)]",
  secondary:
    "border border-white/20 bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/20 hover:shadow-[0_20px_65px_rgba(6,182,212,0.18)]",
  light:
    "bg-white text-navy shadow-card hover:-translate-y-0.5 hover:bg-light hover:shadow-[0_22px_70px_rgba(11,16,32,0.16)]",
  dark:
    "bg-navy text-white shadow-card hover:-translate-y-0.5 hover:bg-[#111936] hover:shadow-[0_22px_70px_rgba(11,16,32,0.24)]",
  ghost:
    "border border-slate-200 bg-white text-navy hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary hover:shadow-card"
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  showArrow = true,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-primary/20",
    variants[variant],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow ? <ArrowRight aria-hidden="true" className="h-4 w-4" /> : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
