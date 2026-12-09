import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  align?: "left" | "center";
  tone?: "dark" | "light";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  tone = "dark",
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center",
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow ? (
          <p className={cn("eyebrow", isLight && "eyebrow-light")}>{eyebrow}</p>
        ) : null}
        <h2
          className={cn(
            "type-h2 font-serif text-balance",
            eyebrow ? "mt-4" : "",
            isLight ? "text-ivory" : "text-navy",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "mt-5 max-w-xl text-sm leading-relaxed text-pretty md:text-base",
              isLight ? "text-ivory/65" : "text-navy/70",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? (
        <Link
          href={action.href}
          className={cn(
            "group inline-flex min-h-11 shrink-0 items-center gap-2 border-b pb-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] transition-colors",
            isLight
              ? "border-gold/40 text-gold hover:border-gold hover:text-ivory"
              : "border-navy/25 text-navy hover:border-gold-deep hover:text-gold-deep",
          )}
        >
          {action.label}
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </div>
  );
}
