import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { Markdown } from "@/components/site/markdown";
import { PageIntro } from "@/components/site/page-intro";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the Qamar Holiday Homes website.",
  robots: { index: false, follow: false },
};

const content = `## Working draft

These website terms are a working draft. They will be finalised with Qamar's legal entity details and reviewed before the website is launched publicly.

## Using this website

This website presents the Qamar Holiday Homes collection and allows you to send an enquiry. You may browse the site for your own personal use. You may not copy, scrape or republish the photography, text or design without our written permission.

## No online booking or payment

This website does not offer online booking or take payment. Sending an enquiry does not create a booking or a contract. Any stay is subject to availability and a separate written confirmation between you and Qamar, including the full rate, terms and cancellation policy.

## Rates and availability

Rates, availability and residence details are confirmed directly. Where a guide rate is shown, it is indicative and may change with season, length of stay and residence. Where no rate is shown, the stay is priced on request.

## Photography and details

Photography is representative of the residences and their settings. Layouts, furnishings and views may change. Full residence details are shared on request and confirmed before booking.

## Third-party links

The website may link to third-party services such as maps or messaging apps. We are not responsible for their content or privacy practices.

## Liability

We take care to keep the website accurate, but it is provided for general information. To the extent permitted by law, Qamar is not liable for any loss arising from reliance on the website content.

## Contact

For any question about these terms, contact ${siteConfig.email}.`;

export default function TermsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title="Terms."
        description="The terms that apply to using the Qamar Holiday Homes website."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
      />
      <Container className="py-14 md:py-20">
        <div className="max-w-2xl">
          <Markdown content={content} className="text-[0.95rem]" />
          <p className="mt-10 border-t border-navy/12 pt-5 text-xs text-navy/70">
            Last updated: December 2026. Legal entity details and the final reviewed terms will be
            added before launch.
          </p>
        </div>
      </Container>
    </>
  );
}
