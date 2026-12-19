"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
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
  const [areasOpenFor, setAreasOpenFor] = useState<string | null>(null);
  const areasOpen = areasOpenFor === pathname;
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const areasRef = useRef<HTMLDivElement>(null);
  const areasTriggerRef = useRef<HTMLButtonElement>(null);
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
    if (!areasOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!areasRef.current?.contains(event.target as Node)) setAreasOpenFor(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAreasOpenFor(null);
        areasTriggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [areasOpen]);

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

  function onAreasKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const links = Array.from(
      areasRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? [],
    );
    if (links.length === 0) return;

    event.preventDefault();
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    const nextIndex =
      event.key === "ArrowDown"
        ? (current + 1) % links.length
        : (current - 1 + links.length) % links.length;
    links[nextIndex]?.focus();
  }

  const setMenuOpen = (open: boolean, restoreFocus = true) => {
    if (open) {
      setAreasOpenFor(null);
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
      {overlay ? (
        <div
          className="pointer-events-none fixed inset-x-0 top-0 z-[39] h-44 bg-gradient-to-b from-navy-deep/90 via-navy-deep/45 to-transparent transition-opacity duration-500"
          aria-hidden="true"
        />
      ) : null}

      {/* Utility strip */}
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-[60] hidden h-8 border-b text-ivory transition-colors duration-500 md:block",
          overlay ? "border-ivory/15 bg-transparent" : "border-transparent bg-navy",
        )}
      >
        <div className="container-editorial flex h-full items-center justify-between gap-6 text-[0.66rem] uppercase tracking-[0.14em]">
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
            : "border-navy/10 bg-ivory/95 shadow-[0_12px_40px_-32px_rgba(15,23,34,0.55)] backdrop-blur-md",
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
                  <div
                    key={item.href}
                    ref={areasRef}
                    className="relative"
                    onMouseEnter={() => setAreasOpenFor(pathname)}
                    onMouseLeave={() => {
                      if (!areasRef.current?.contains(document.activeElement)) setAreasOpenFor(null);
                    }}
                    onFocusCapture={() => setAreasOpenFor(pathname)}
                    onBlurCapture={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setAreasOpenFor(null);
                      }
                    }}
                    onKeyDown={onAreasKeyDown}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "link-underline inline-flex min-h-11 items-center py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors",
                          active && "link-underline-active",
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
                      <button
                        ref={areasTriggerRef}
                        type="button"
                        aria-label={areasOpen ? "Hide areas" : "Show areas"}
                        aria-expanded={areasOpen}
                        aria-controls="areas-menu"
                        aria-haspopup="true"
                        onClick={() => setAreasOpenFor(areasOpen ? null : pathname)}
                        className={cn(
                          "inline-flex size-6 items-center justify-center transition-colors",
                          overlay
                            ? "text-ivory/70 hover:text-gold"
                            : "text-navy/60 hover:text-gold-deep",
                        )}
                      >
                        <ChevronDown
                          className={cn(
                            "size-3 transition-transform duration-300",
                            areasOpen && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    <div
                      id="areas-menu"
                      className={cn(
                        "absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-4 transition-all duration-200",
                        areasOpen
                          ? "visible translate-y-0 opacity-100"
                          : "invisible -translate-y-1 opacity-0",
                      )}
                    >
                      <div className="border border-navy/10 bg-ivory p-2 shadow-[0_24px_60px_-30px_rgba(15,23,34,0.35)]">
                        {areas.map((area) => {
                          const areaActive = pathname === `/areas/${area.slug}`;
                          return (
                            <Link
                              key={area.slug}
                              href={`/areas/${area.slug}`}
                              aria-current={areaActive ? "page" : undefined}
                              className={cn(
                                "block min-h-11 px-4 py-2.5 text-[0.82rem] transition-colors hover:bg-paper hover:text-gold-deep",
                                areaActive
                                  ? "text-gold-deep"
                                  : "text-navy/75",
                              )}
                            >
                              {area.name}
                            </Link>
                          );
                        })}
                        <Link
                          href="/areas"
                          aria-current={pathname === "/areas" ? "page" : undefined}
                          className="mt-1 flex min-h-11 items-center justify-between border-t border-navy/10 px-4 py-3 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:text-gold-deep"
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
                    active && "link-underline-active",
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
            <Link
              href="/properties#property-search"
              aria-label="Search residences"
              className={cn(
                "hidden size-11 items-center justify-center border transition-colors sm:inline-flex",
                overlay
                  ? "border-ivory/25 bg-navy-deep/25 text-ivory hover:border-gold hover:text-gold"
                  : "border-navy/15 text-navy hover:border-gold hover:text-gold-deep",
              )}
            >
              <Search className="size-4" aria-hidden="true" />
            </Link>
            {siteConfig.instagram ? (
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Qamar on Instagram"
                className={cn(
                  "hidden size-11 items-center justify-center border transition-colors sm:inline-flex",
                  overlay
                    ? "border-ivory/25 bg-navy-deep/25 text-ivory hover:border-gold hover:text-gold"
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
                  ? "border-ivory/30 bg-navy-deep/30 text-ivory hover:border-gold hover:text-gold"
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
            className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-navy-deep text-ivory lg:hidden"
          >
            <div className="container-editorial flex min-h-svh flex-col py-4 sm:py-5">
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

              <nav aria-label="Mobile" className="mt-8 flex flex-col sm:mt-12">
                {primaryNav.map((item, index) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 + index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false, false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group flex items-center justify-between border-b border-ivory/12 py-4 transition-colors sm:py-5",
                          active ? "text-gold" : "text-ivory hover:text-gold",
                        )}
                      >
                        <span className="font-serif text-[1.75rem] tracking-[-0.01em] sm:text-3xl">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          className={cn(
                            "size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                            active ? "text-gold" : "text-gold/70",
                          )}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-8 sm:mt-10">
                <p className="mb-3 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/45">
                  Areas
                </p>
                <div className="grid grid-cols-1 gap-x-5 gap-y-0.5 min-[380px]:grid-cols-2 sm:gap-y-1">
                  {areas.map((area) => {
                    const areaActive = pathname === `/areas/${area.slug}`;
                    return (
                      <Link
                        key={area.slug}
                        href={`/areas/${area.slug}`}
                        onClick={() => setMenuOpen(false, false)}
                        aria-current={areaActive ? "page" : undefined}
                        className={cn(
                          "inline-flex min-h-11 items-center text-[0.82rem] transition-colors hover:text-gold sm:text-sm",
                          areaActive ? "text-gold" : "text-ivory/65",
                        )}
                      >
                        {area.name}
                      </Link>
                    );
                  })}
                  <Link
                    href="/areas"
                    onClick={() => setMenuOpen(false, false)}
                    aria-current={pathname === "/areas" ? "page" : undefined}
                    className="inline-flex min-h-11 items-center gap-1.5 text-[0.82rem] text-gold transition-colors hover:text-ivory sm:text-sm"
                  >
                    All areas
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false, false)}
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 bg-gold px-6 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-navy-deep transition-colors hover:bg-ivory sm:mt-10"
              >
                Enquire about a stay
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>

              <div className="mt-8 flex flex-col gap-3 border-t border-ivory/12 pt-6 sm:mt-10">
                {siteConfig.phone ? (
                  <a
                    href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    <Phone className="size-3.5 shrink-0" aria-hidden="true" />
                    {siteConfig.phone}
                  </a>
                ) : null}
                {siteConfig.email ? (
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-ivory/70 transition-colors hover:text-gold"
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
