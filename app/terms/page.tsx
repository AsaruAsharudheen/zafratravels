import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { CONTACT_INFO } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Terms & Conditions | ZAFRAH TOUR & TRAVELS",
  description:
    "Review general advisory terms, indicative pricing notes, and visa consultation disclaimers for ZAFRAH TOUR & TRAVELS.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms" },
        ])}
      />

      <PageHero
        badge="Legal & Advisory Terms"
        title="Terms & Conditions"
        subtitle={`General terms governing travel package previews, pricing indications, and consultation enquiries with ${CONTACT_INFO.brandName}.`}
        breadcrumbs={[{ name: "Terms & Conditions" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-[#102B4E]/85 sm:px-6 sm:text-base lg:px-8">
          <div>
            <h2 className="text-xl font-bold text-[#06458A]">1. Informational Preview &amp; Quotations</h2>
            <p className="mt-2">
              All itineraries, package descriptions, and starting prices displayed on this website are
              indicative and subject to live hotel, airline, and seasonal availability at the time of
              formal quotation. Submitting an enquiry form prepares a consultation message and does
              not constitute a confirmed reservation or payment.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#06458A]">2. Passport &amp; Visa Responsibility</h2>
            <p className="mt-2">
              Travellers are responsible for ensuring passports hold at least six months of validity
              beyond intended return dates. {CONTACT_INFO.brandName} provides structured visa
              documentation assistance and itinerary support, while final visa issuance rests with
              relevant embassies and immigration authorities.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#06458A]">3. Changes, Cancellations &amp; Force Majeure</h2>
            <p className="mt-2">
              Specific cancellation, amendment, and refund policies vary by airline fare class, hotel
              seasonality, and excursion provider, and are communicated transparently in writing prior
              to confirming any travel arrangement.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#06458A]">4. Advisory Contact</h2>
            <p className="mt-2">
              Questions regarding custom bookings may be directed to{" "}
              <a href={CONTACT_INFO.emailHref} className="font-semibold text-[#0876D9] underline">
                {CONTACT_INFO.email}
              </a>{" "}
              or {CONTACT_INFO.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
