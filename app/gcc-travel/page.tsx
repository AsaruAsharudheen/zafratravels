import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { destinations } from "@/data/destinations";
import { createPageMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "GCC Travel Agency & GCC Travel Services | ZAFRAH TOUR & TRAVELS",
  description:
    "Your trusted GCC travel agency for luxury journeys across UAE, Saudi Arabia (AlUla & Riyadh), Qatar (Doha), Kuwait, Bahrain & Oman plus outbound global tours.",
  path: "/gcc-travel",
  keywords: [
    "GCC Travel Agency",
    "GCC Travel Services",
    "Saudi Arabia AlUla Tours",
    "Qatar Doha Packages",
    "International Tours from UAE",
  ],
});

const gccFaqs = [
  {
    question: "Which GCC countries does ZAFRAH TOUR & TRAVELS serve?",
    answer:
      "We serve travellers across all six GCC nations—United Arab Emirates, Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman—both for intra-GCC luxury getaways and outbound international vacations.",
  },
  {
    question: "Do your international packages accommodate GCC family preferences?",
    answer:
      "Yes. We prioritize connecting family suites, private multi-bedroom villas, halal-friendly dining options, private chauffeur vans, and direct flights from DXB, AUH, RUH, JED, and DOH.",
  },
];

export default function GccTravelPage() {
  const gccDestinations = destinations.filter((d) => d.region === "UAE & GCC");

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "GCC Travel Services", path: "/gcc-travel" },
          ]),
          getFaqSchema(gccFaqs),
        ]}
      />

      <PageHero
        badge="GCC Travel Agency"
        title="Bespoke Travel Across the GCC & Global Journeys From Gulf Hubs"
        subtitle="Connecting travellers across Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, and the UAE with luxury regional sanctuaries and seamless international holidays."
        image="/images/dest-qatar.jpg"
        breadcrumbs={[{ name: "GCC Travel Services" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-extrabold text-[#06458A] sm:text-4xl">
                Designed for Gulf Families, Executive Mobility &amp; Eid Escapes
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#102B4E]/80">
                Travelling within and from the GCC demands cultural fluency, privacy, and seamless
                airline coordination. ZAFRAH curates regional escapes to Saudi Arabia&apos;s ancient
                AlUla canyons, Doha&apos;s waterfront museums, and Abu Dhabi island resorts—alongside
                effortless international tours to Switzerland, Maldives, Turkey, and Southeast Asia.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "AlUla, Diriyah & Red Sea Luxury",
                  "Doha Cultural & Inland Sea Tours",
                  "GCC Flights (DXB, RUH, DOH, MCT)",
                  "Halal-Friendly Resorts & Villas",
                  "Schengen, UK & GCC Visa Support",
                  "Private Mercedes Family Chauffeurs",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-sm font-medium text-[#102B4E]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0876D9]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/international-tours-from-uae"
                  className="inline-flex items-center gap-2 rounded-full bg-[#06458A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0876D9]"
                >
                  <span>International Tours from UAE</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/family-holiday-packages"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0876D9]/25 px-6 py-3 text-sm font-semibold text-[#06458A] hover:bg-[#F5F9FD]"
                >
                  <span>Family Holiday Packages</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EnquiryForm defaultDestination="Saudi Arabia" defaultService="GCC Luxury Travel" compact />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F9FD] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-[#06458A] sm:text-3xl">
            Featured UAE &amp; GCC Destinations
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {gccDestinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold text-[#06458A] sm:text-3xl">
            GCC Travel Questions
          </h2>
          <FaqAccordion items={gccFaqs} />
        </div>
      </section>
    </>
  );
}
