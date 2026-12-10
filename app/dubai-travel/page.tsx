import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { PackageCard } from "@/components/packages/PackageCard";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { tourPackages } from "@/data/packages";
import { createPageMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Dubai Travel Agency & Dubai Travel Services | ZAFRAH TOUR & TRAVELS",
  description:
    "Premier Dubai travel agency offering 5-star hotel stays, VIP DXB airport transfers, private Marina yacht charters, desert safaris, UAE tourist visas & Abu Dhabi tours.",
  path: "/dubai-travel",
  keywords: [
    "Dubai Travel Agency",
    "Dubai Travel Services",
    "Dubai Holiday Packages",
    "Dubai Luxury Tours",
  ],
});

const dubaiFaqs = [
  {
    question: "What makes ZAFRAH a trusted Dubai travel agency for inbound and resident travellers?",
    answer:
      "Located in Downtown Dubai, our team combines direct partnerships with premier Dubai and Abu Dhabi resorts, vetted private chauffeur fleets, and 24/7 WhatsApp concierge support.",
  },
  {
    question: "Can you customize Dubai itineraries for families, honeymooners, or corporate groups?",
    answer:
      "Yes. From Palm Jumeirah family suites and Yas Island passes to private desert conservation dinners and executive MICE retreats, every schedule is tailored.",
  },
];

export default function DubaiTravelPage() {
  const dubaiPackages = tourPackages.filter((p) => p.destinationSlug === "dubai");

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Dubai Travel Services", path: "/dubai-travel" },
          ]),
          getFaqSchema(dubaiFaqs),
        ]}
      />

      <PageHero
        badge="Dubai Travel Agency"
        title="Luxury Dubai Travel Services & Curated Emirate Experiences"
        subtitle="Experience Dubai through a local luxury lens—from private Marina yacht charters and Burj Khalifa VIP lounges to heritage desert conservation safaris and seamless DXB airport arrivals."
        image="/images/dest-dubai.jpg"
        breadcrumbs={[{ name: "Dubai Travel Services" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
                Inbound &amp; Local Concierge
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-[#06458A] sm:text-4xl">
                Every Corner of Dubai &amp; the UAE, Effortlessly Orchestrated
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#102B4E]/80">
                As a full-service Dubai travel agency, ZAFRAH TOUR &amp; TRAVELS designs unforgettable
                stays for global tourists, transit stopovers, and UAE residents. Whether you require
                private chauffeur airport transfers, 5-star beachfront reservations along Palm Jumeirah
                and JBR, or UAE tourist visa assistance, our team delivers smooth execution.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "DXB & DWC VIP Terminal Meet & Greet",
                  "Burj Khalifa & Museum VIP Passes",
                  "Private Yachts at Dubai Marina",
                  "Platinum Heritage Desert Safaris",
                  "30 & 60-Day UAE Tourist Visas",
                  "Abu Dhabi & Multi-Emirate Tours",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm font-medium text-[#102B4E]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0876D9]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dubai-holiday-packages"
                  className="inline-flex items-center gap-2 rounded-full bg-[#06458A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0876D9]"
                >
                  <span>Dubai Holiday Packages</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/uae-tour-packages"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0876D9]/25 px-6 py-3 text-sm font-semibold text-[#06458A] hover:bg-[#F5F9FD]"
                >
                  <span>UAE Tour Packages</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="/images/about-luxury.jpg"
                  alt="Burj Khalifa and Downtown Dubai skyline"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F9FD] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-[#06458A] sm:text-3xl">
            Featured Dubai Tour Packages
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {dubaiPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h2 className="mb-6 text-2xl font-bold text-[#06458A] sm:text-3xl">
                Dubai Travel FAQs
              </h2>
              <FaqAccordion items={dubaiFaqs} />
            </div>
            <div className="lg:col-span-6">
              <EnquiryForm defaultDestination="Dubai" defaultService="Dubai / UAE Tour" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
