import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { getFeaturedAreas } from "@/lib/content/queries";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const areas = getFeaturedAreas().map((area) => ({ name: area.name, slug: area.slug }));

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-navy focus:px-4 focus:py-3 focus:text-[0.65rem] focus:font-semibold focus:tracking-[0.16em] focus:text-ivory focus:uppercase"
      >
        Skip to content
      </a>
      <Header areas={areas} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
