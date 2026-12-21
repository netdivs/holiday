export const siteConfig = {
  name: "Qamar Holiday Homes",
  shortName: "Qamar",
  wordmark: "QAMAR",
  wordmarkSubline: "HOLIDAY HOMES",
  tagline: "Considered holiday homes in Dubai.",
  description:
    "Considered holiday homes across Dubai's most desirable addresses, with personal service from first enquiry to the end of your stay.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://qamarholidayhomes.com",
  copyrightYear: 2026,
  email: "hello@qamarholidayhomes.com",
  phone: "+971 52 113 8491",
  whatsappNumber: "+971521138491",
  instagram: "https://www.instagram.com/qamarholidayhomes/",
  address: "1904-27, Floor 19, Tecom Damac Executive Heights, Dubai, United Arab Emirates",
  nav: [
    { label: "Residences", href: "/properties" },
    { label: "Areas", href: "/areas" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function whatsappLink(message?: string): string | null {
  if (!siteConfig.whatsappNumber) return null;
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!number) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}

export function propertyWhatsappLink(title: string, slug: string): string | null {
  return whatsappLink(
    `Hello Qamar, I would like to enquire about ${title}: ${absoluteUrl(`/property/${slug}`)}`,
  );
}

export function mailtoLink(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${siteConfig.email}${query ? `?${query}` : ""}`;
}

export const whyQamar = [
  {
    number: "01",
    title: "Personally managed",
    body: "Your enquiry is answered by the same small team that looks after the residences. No call centre, no hand-offs, no scripts.",
  },
  {
    number: "02",
    title: "Address first",
    body: "We choose homes for their neighbourhood, their light and their sense of calm — then for everything else. The address is the stay.",
  },
  {
    number: "03",
    title: "Quietly responsive",
    body: "Before you arrive and throughout your stay, we stay reachable and answer honestly. Considered service, without ceremony.",
  },
];
