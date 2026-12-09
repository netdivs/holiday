import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { TextReveal } from "@/components/site/reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  align?: "left" | "center";
  tone?: "dark" | "light";
  animate?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  tone = "dark",
  animate = true,
}: SectionHeadingProps) {
  const eyebrowClass = cn(
    "eyebrow",
    tone === "light" ? "eyebrow-light" : "eyebrow",
    animate ? "" : "opacity-100"
  );

  const titleClass = cn(
    "font-serif text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.96] tracking-[-0.025em] text-balance",
    animate ? "opacity-0" : "opacity-100",
    tone === "light" ? "text-ivory" : "text-navy"
  );

  const descriptionClass = cn(
    "mt-6 max-w-xl text-base leading-relaxed text-pretty",
    animate ? "opacity-0" : "opacity-100",
    tone === "light" ? "text-ivory/65" : "text-navy/70"
  );

  const actionClass = cn(
    "group inline-flex shrink-0 items-center gap-2 border-b pb-2 text-sm font-semibold uppercase tracking-[0.15em] transition-colors",
    animate ? "opacity-0" : "opacity-100",
    tone === "light"
      ? "border-gold/40 text-gold hover:border-gold hover:text-ivory"
      : "border-navy/25 text-navy hover:border-gold-deep hover:text-gold-deep"
  );

  const wrapperClass = cn(
    "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
    align === "center" && "items-center text-center"
  );

  return (
    <div className={wrapperClass}>
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {animate ? (
          <TextReveal delay={0.1} stagger={0.08} className={eyebrowClass}>
            {eyebrow}
          </TextReveal>
        ) : (
          <p className={eyebrowClass}>{eyebrow}</p>
        )}
        {animate ? (
          <TextReveal delay={0.2} stagger={0.06} splitBy="lines" className={titleClass}>
            {title}
          </TextReveal>
        ) : (
          <h2 className={cn(titleClass, "mt-4")}>{title}</h2>
        )}
        {description && (
          <p className={descriptionClass}>{description}</p>
        )}
      </div>

      {action && (
        <Link
          href={action.href}
          className={actionClass}
        >
          {action.label}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}