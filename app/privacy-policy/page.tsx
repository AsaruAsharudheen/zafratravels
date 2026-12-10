import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { CONTACT_INFO } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Privacy Policy | ZAFRAH TOUR & TRAVELS",
  description:
    "Read the Privacy Policy for ZAFRAH TOUR & TRAVELS detailing how inquiry details and static website interactions are handled.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <PageHero
        badge="Legal & Transparency"
        title="Privacy Policy"
        subtitle={`How ${CONTACT_INFO.brandName} handles traveller communications and respects your data privacy.`}
        breadcrumbs={[{ name: "Privacy Policy" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-[#102B4E]/85 sm:px-6 sm:text-base lg:px-8">
          <div>
            <h2 className="text-xl font-bold text-[#06458A]">1. Website Overview</h2>
            <p className="mt-2">
              This website is operated as a static informational showcase for {CONTACT_INFO.brandName}.
              Entering details into our enquiry or search forms prepares a client-side summary so you
              can choose to contact us directly via WhatsApp, email, or telephone.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#06458A]">2. Information You Voluntarily Share</h2>
            <p className="mt-2">
              When you initiate a WhatsApp message, phone call, or email enquiry with our travel
              advisors, any contact information, travel dates, or passport/visa preferences you share
              are used solely to prepare travel quotations, flight options, hotel availability checks,
              or visa checklists at your request.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#06458A]">3. Third-Party Communication Channels</h2>
            <p className="mt-2">
              Choosing to click WhatsApp click-to-chat or email links opens your selected external
              application, which is governed by that platform&apos;s respective privacy practices. We
              never sell, rent, or distribute client contact records to unrelated marketers.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#06458A]">4. Contact for Privacy Questions</h2>
            <p className="mt-2">
              For questions regarding your travel consultation records, email{" "}
              <a href={CONTACT_INFO.emailHref} className="font-semibold text-[#0876D9] underline">
                {CONTACT_INFO.email}
              </a>{" "}
              or write to {CONTACT_INFO.address}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
