"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { Logo } from "@/components/site/logo";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

type AreaLink = { name: string; slug: string };

const primaryNav = [
  { label: "Residences", href: "/properties" },
  { label: "Areas", href: "/areas", areas: true },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function Header({ areas }: { areas: AreaLink[] }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const restoreFocusRef = useRef(true);
  const menuOpen = openPath === pathname;
  const overlay = pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const menu = menuRef.current;
    if (!menu) return;

    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    const header = document.querySelector("header");
    const background = [main, footer, header];
    background.forEach((element) => element?.setAttribute("inert", ""));

    const getFocusable = () =>
      Array.from(
        menu.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

    const closeButton = menu.querySelector<HTMLButtonElement>('button[aria-label="Close menu"]');
    closeButton?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        restoreFocusRef.current = true;
        setOpenPath(null);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !menu.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !menu.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      background.forEach((element) => element?.removeAttribute("inert"));
      if (restoreFocusRef.current) {
        openerRef.current?.focus();
      }
    };
  }, [menuOpen]);

  const setMenuOpen = (open: boolean, restoreFocus = true) => {
    if (open) {
      openerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      restoreFocusRef.current = true;
    } else {
      restoreFocusRef.current = restoreFocus;
    }
    setOpenPath(open ? pathname : null);
  };

  return (
    <>
      {/* Utility strip */}
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-[60] hidden h-8 border-b text-ivory transition-colors duration-500 md:block",
          overlay ? "border-ivory/15 bg-transparent" : "border-transparent bg-navy",
        )}
      >
        <div className="container-editorial flex h-full items-center justify-between gap-6 text-[0.6rem] uppercase tracking-[0.16em]">
          <div className="flex items-center gap-5 lg:gap-7">
            <span className="inline-flex items-center gap-1.5 text-ivory/50">
              <MapPin className="size-3 shrink-0" aria-hidden="true" />
              Dubai, United Arab Emirates
            </span>
            {siteConfig.phone ? (
              <a
                href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                className="inline-flex h-8 items-center gap-1.5 text-ivory/70 transition-colors hover:text-gold"
              >
                <Phone className="size-3 shrink-0" aria-hidden="true" />
                {siteConfig.phone}
              </a>
            ) : null}
            {siteConfig.email ? (
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex h-8 items-center gap-1.5 text-ivory/70 transition-colors hover:text-gold"
              >
                <Mail className="size-3 shrink-0" aria-hidden="true" />
                {siteConfig.email}
              </a>
            ) : null}
          </div>

          <div className="flex items-center gap-5 lg:gap-7">
            <span className="text-ivory/40">Enquiries answered directly</span>
            <Link
              href="/contact"
              className="inline-flex h-8 items-center gap-1 text-ivory/80 transition-colors hover:text-gold"
            >
              Speak with us
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 h-20 border-b transition-colors duration-500 md:top-8 md:h-[5.5rem]",
          overlay
            ? "border-ivory/12 bg-transparent"
            : "border-navy/10 bg-ivory/95 backdrop-blur-md",
        )}
      >
        <div className="container-editorial flex h-full items-center justify-between gap-6">
          <Logo tone={overlay ? "light" : "dark"} onClick={() => setMenuOpen(false)} />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {primaryNav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              if ("areas" in item && item.areas) {
                return (
                  <div key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "link-underline inline-flex min-h-11 items-center gap-1 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors",
                        active
                          ? overlay
                            ? "text-gold"
                            : "text-gold-deep"
                          : overlay
                            ? "text-ivory/75 hover:text-ivory"
                            : "text-navy/70 hover:text-navy",
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className="size-3 opacity-60 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                    <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="border border-navy/10 bg-ivory p-2 shadow-[0_24px_60px_-30px_rgba(15,23,34,0.35)]">
                        {areas.map((area) => (
                          <Link
                            key={area.slug}
                            href={`/areas/${area.slug}`}
                            className="block px-4 py-2.5 text-[0.82rem] text-navy/75 transition-colors hover:bg-paper hover:text-gold-deep"
                          >
                            {area.name}
                          </Link>
                        ))}
                        <Link
                          href="/areas"
                          className="mt-1 flex items-center justify-between border-t border-navy/10 px-4 py-3 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:text-gold-deep"
                        >
                          All areas
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "link-underline inline-flex min-h-11 items-center py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors",
                    active
                      ? overlay
                        ? "text-gold"
                        : "text-gold-deep"
                      : overlay
                        ? "text-ivory/75 hover:text-ivory"
                        : "text-navy/70 hover:text-navy",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {siteConfig.instagram ? (
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Qamar on Instagram"
                className={cn(
                  "hidden size-11 items-center justify-center border transition-colors sm:inline-flex",
                  overlay
                    ? "border-ivory/25 text-ivory hover:border-gold hover:text-gold"
                    : "border-navy/15 text-navy hover:border-gold hover:text-gold-deep",
                )}
              >
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            ) : null}
            <Link
              href="/contact"
              className={cn(
                "hidden h-11 items-center gap-2 px-5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] transition-colors sm:inline-flex",
                overlay
                  ? "bg-gold text-navy-deep hover:bg-ivory hover:text-navy"
                  : "bg-navy text-ivory hover:bg-gold-deep hover:text-navy-deep",
              )}
            >
              Enquire
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className={cn(
                "inline-flex size-11 items-center justify-center border transition-colors lg:hidden",
                overlay
                  ? "border-ivory/30 text-ivory hover:border-gold hover:text-gold"
                  : "border-navy/20 text-navy hover:bg-navy hover:text-ivory",
              )}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-navy-deep text-ivory lg:hidden"
          >
            <div className="container-editorial flex min-h-svh flex-col py-5">
              <div className="flex h-16 items-center justify-between">
                <Logo tone="light" onClick={() => setMenuOpen(false)} />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex size-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="size-5" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-12 flex flex-col">
                {primaryNav.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false, false)}
                      className="group flex items-center justify-between border-b border-ivory/12 py-5"
                    >
                      <span className="font-serif text-3xl tracking-[-0.01em]">{item.label}</span>
                      <ArrowUpRight className="size-4 text-gold/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-3">
                {areas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/areas/${area.slug}`}
                    onClick={() => setMenuOpen(false, false)}
                    className="text-sm text-ivory/65 transition-colors hover:text-gold"
                  >
                    {area.name}
                  </Link>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-3 border-t border-ivory/12 pt-6">
                {siteConfig.phone ? (
                  <a
                    href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                    className="flex items-center gap-2 text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    <Phone className="size-3.5 shrink-0" aria-hidden="true" />
                    {siteConfig.phone}
                  </a>
                ) : null}
                {siteConfig.email ? (
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-2 text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                    {siteConfig.email}
                  </a>
                ) : null}
              </div>

              <div className="mt-auto border-t border-ivory/12 pt-6">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/55">
                  Based in
                </p>
                <p className="mt-1 text-xs tracking-wide text-ivory/55">{siteConfig.address}</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
