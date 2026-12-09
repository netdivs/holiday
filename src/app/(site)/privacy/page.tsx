import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { Markdown } from "@/components/site/markdown";
import { PageIntro } from "@/components/site/page-intro";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Qamar Holiday Homes handles enquiry and website information.",
  robots: { index: false, follow: false },
};

const content = `## Working draft

This privacy notice is a working draft. It will be finalised with Qamar's legal entity details and reviewed before the website is launched publicly. If you have a privacy question in the meantime, please contact us directly.

## What we collect

When you send an enquiry, we collect the details you choose to provide: your name, email address, an optional phone number, your message and, where relevant, the residence you are asking about. We also record the time of the enquiry and whether it came from the website.

## How we use it

We use your details only to respond to your enquiry, to advise on residences and availability, and to manage the next steps if you decide to proceed. We do not sell your personal information.

## Where it is stored

Enquiries are stored in our enquiry system. During the current preview phase, they may be stored locally by the website's development environment. In production, enquiry records will be held in our managed database with access limited to the Qamar team.

## How long we keep it

We keep enquiry records for as long as needed to respond and to maintain a record of the conversation, and for any period required by applicable law. You can ask us to delete your enquiry details at any time.

## Your choices

You can ask us to access, correct or delete the personal information you have sent us. You can also withdraw your consent to be contacted. To do any of these, email ${siteConfig.email}.

## Contact

For any question about this notice or how your information is handled, contact ${siteConfig.email}.`;

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title="Privacy."
        description="How we handle the information you share when you enquire with Qamar."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]}
      />
      <Container className="py-14 md:py-20">
        <div className="max-w-2xl">
          <Markdown content={content} className="text-[0.95rem]" />
          <p className="mt-10 border-t border-navy/12 pt-5 text-xs text-navy/70">
            Last updated: December 2026. Legal entity details and the final reviewed notice will be
            added before launch.
          </p>
        </div>
      </Container>
    </>
  );
}
