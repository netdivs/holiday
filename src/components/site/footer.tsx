import Link from "next/link";
import { ArrowUpRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/site/container";
import { Logo } from "@/components/site/logo";
import { getAreas, getPropertyTypes } from "@/lib/content/queries";
import { mailtoLink, siteConfig, whatsappLink } from "@/lib/site";

const companyLinks = [
  { label: "About Qamar", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Frequently asked questions", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  const areas = getAreas();
  const types = getPropertyTypes();
  const whatsapp = whatsappLink("Hello Qamar, I would like to enquire about a stay.");
  const year = siteConfig.copyrightYear;

  return (
    <footer className="bg-navy-deep text-ivory">
      <Container className="pt-16 pb-8 md:pt-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-ivory/12 pb-12 md:grid-cols-2 md:gap-10 md:pb-14 lg:grid-cols-[1.35fr_0.8fr_1fr_1fr]">
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <Logo tone="light" />
            <p className="mt-7 text-sm leading-relaxed text-ivory/55">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-col gap-2 text-sm">
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold">
                Start an enquiry
              </p>
              <Link
                href="/contact"
                className="group mt-1 inline-flex w-fit items-center gap-2 border-b border-gold/40 pb-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:border-gold hover:text-ivory"
              >
                Speak with the team
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
            {siteConfig.instagram ? (
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex size-11 items-center justify-center rounded-full border border-ivory/20 text-ivory/60 transition-colors hover:border-gold hover:text-gold"
                aria-label="Qamar on Instagram"
              >
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div>
            <p className="eyebrow eyebrow-light">Residences</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/properties"
                  className="inline-block -my-1 py-1 text-ivory/55 transition-colors hover:text-gold"
                >
                  The collection
                </Link>
              </li>
              {types.map((type) => (
                <li key={type.slug}>
                  <Link
                    href={`/property-type/${type.slug}`}
                    className="inline-block -my-1 py-1 text-ivory/55 transition-colors hover:text-gold"
                  >
                    {type.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/areas"
                  className="inline-block -my-1 py-1 text-ivory/55 transition-colors hover:text-gold"
                >
                  Areas
                </Link>
              </li>
              <li>
                <Link
                  href="/areas/burj-khalifa-properties"
                  className="inline-block -my-1 py-1 text-ivory/55 transition-colors hover:text-gold"
                >
                  Burj Khalifa Properties
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow eyebrow-light">Areas</p>
            <ul className="mt-5 space-y-3 text-sm">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/areas/${area.slug}`}
                    className="inline-block -my-1 py-1 text-ivory/55 transition-colors hover:text-gold"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <p className="eyebrow eyebrow-light">Contact</p>
            <ul className="mt-5 space-y-4 text-sm">
              {siteConfig.phone ? (
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 size-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <a
                    href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                    className="leading-relaxed text-ivory/55 transition-colors hover:text-gold"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
              ) : null}
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 size-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                <a
                  href={mailtoLink("Enquiry — Qamar Holiday Homes")}
                  className="leading-relaxed text-ivory/55 transition-colors hover:text-gold"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                <p className="leading-relaxed text-ivory/55">{siteConfig.address}</p>
              </li>
              {whatsapp ? (
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-ivory/55 transition-colors hover:text-gold"
                  >
                    WhatsApp
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </li>
              ) : null}
            </ul>

            <ul className="mt-8 space-y-2 border-t border-ivory/10 pt-5 text-sm">
              {companyLinks.slice(0, 3).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block -my-1 py-1 text-ivory/55 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-7 text-[0.65rem] tracking-wide text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="max-w-md md:text-right">
            Rates and availability are confirmed directly. No online booking or payment is taken
            on this website.
          </p>
          <div className="flex gap-4 sm:gap-6">
            <Link href="/privacy" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 transition-colors hover:text-gold">
              Privacy
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 transition-colors hover:text-gold">
              Terms
            </Link>
            <Link href="/contact" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 transition-colors hover:text-gold">
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
