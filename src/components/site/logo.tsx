import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export function Logo({
  tone = "dark",
  className,
  onClick,
}: {
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "group inline-flex min-h-11 items-center gap-3 transition-opacity hover:opacity-80",
        tone === "light" ? "text-ivory" : "text-navy",
        className,
      )}
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="size-7 shrink-0 text-gold transition-transform duration-500 group-hover:-rotate-6"
      >
        <path
          fill="currentColor"
          d="M16 1.5C7.99 1.5 1.5 7.99 1.5 16S7.99 30.5 16 30.5c2.4 0 4.67-.57 6.68-1.57A12.93 12.93 0 0 1 13.4 16 12.93 12.93 0 0 1 22.68 3.07 14.46 14.46 0 0 0 16 1.5Z"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.42rem] tracking-[0.27em]">{siteConfig.wordmark}</span>
        <span className="mt-1.5 text-[0.44rem] font-medium tracking-[0.34em] opacity-70">
          {siteConfig.wordmarkSubline}
        </span>
      </span>
    </Link>
  );
}
