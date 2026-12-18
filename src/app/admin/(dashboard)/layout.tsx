import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  FileText,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  MapPin,
  MessageSquareQuote,
  Upload,
} from "lucide-react";
import { signOutAction } from "@/lib/actions/admin";
import { isAdmin } from "@/lib/cms/auth";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export const instant = false;

const nav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Residences", href: "/admin/properties", icon: Building2 },
  { label: "Upload", href: "/admin/properties/new", icon: Upload },
  { label: "Areas", href: "/admin/areas", icon: MapPin },
  { label: "Homepage", href: "/admin/content", icon: FileText },
  { label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
  { label: "Guest notes", href: "/admin/testimonials", icon: MessageSquareQuote },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");

  return (
    <div className="min-h-svh bg-paper">
      <header className="border-b border-navy/10 bg-ivory">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center border border-gold/50 font-serif text-lg text-gold-deep">
              Q
            </span>
            <div>
              <p className="font-serif text-lg leading-none tracking-[0.02em] text-navy">
                Qamar admin
              </p>
              <p className="mt-1 text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-navy/45">
                Content &amp; residences
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 border border-navy/15 px-3 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:border-navy hover:text-navy"
            >
              View site
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1.5 border border-navy/15 px-3 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:border-navy hover:text-navy"
              >
                <LogOut className="size-3" aria-hidden="true" />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-6 md:flex-row md:px-8 md:py-8">
        <nav aria-label="Admin" className="md:w-52 md:shrink-0">
          <ul className="flex gap-1 overflow-x-auto md:flex-col md:gap-0.5">
            {nav.map((item) => (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  className="flex items-center gap-2.5 whitespace-nowrap px-3 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-navy/60 transition-colors hover:bg-ivory hover:text-navy"
                >
                  <item.icon className="size-3.5" aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
