import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { PackageCard } from "@/components/packages/PackageCard";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { destinations } from "@/data/destinations";
import { tourPackages } from "@/data/packages";
import { createPageMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "India Travel & Luxury Holiday Packages | Kashmir, Kerala & Rajasthan | ZAFRAH",
  description:
    "Explore handcrafted India holiday packages from ZAFRAH TOUR & TRAVELS featuring Kashmir houseboats, Kerala backwaters, Rajasthan palaces, and Golden Triangle Taj Mahal tours in INR & AED.",
  path: "/india-travel",
  keywords: [
    "India Tour Packages",
    "Kashmir Holiday Packages",
    "Kerala Backwater Packages",
    "Rajasthan Luxury Tours",
    "India Travel from Dubai",
  ],
});

const indiaFaqs = [
  {
    question: "Can I view and book consultations for Indian packages in both INR and AED?",
    answer:
      "Yes. You can switch between Indian Rupees (₹ INR), UAE Dirhams (AED), and US Dollars ($ USD) across every package and destination card, and request customized family or honeymoon quotes in your preferred currency.",
  },
  {
    question: "Does ZAFRAH arrange direct flights and Indian e-Visas from Dubai and GCC cities?",
    answer:
      "Yes. We coordinate DXB, AUH, DOH, and RUH flights to Delhi, Mumbai, Cochin, Jaipur, and Srinagar alongside Indian e-Tourist Visa assistance for international passport holders.",
  },
];

export default function IndiaTravelPage() {
  const indiaDestinations = destinations.filter((d) => d.region === "India");
  const indiaPackages = tourPackages.filter((p) => p.countryRegion === "India");

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "India Travel & Holidays", path: "/india-travel" },
          ]),
          getFaqSchema(indiaFaqs),
        ]}
      />

      <PageHero
        badge="India Holiday Specialists"
        title="Extraordinary India Journeys — Himalayas, Backwaters & Royal Palaces"
        subtitle="Seamless Indian tour packages crafted for domestic Indian travellers, NRIs, and UAE & GCC families—complete with INR/AED pricing, luxury heritage stays, and private chauffeurs."
        image="/images/dest-kashmir.jpg"
        breadcrumbs={[{ name: "India Travel & Holidays" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-extrabold text-[#06458A] sm:text-4xl">
                Curated India Escapes Across Every Region &amp; Season
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#102B4E]/80">
                Whether waking up on a carved walnut houseboat in Kashmir, cruising coconut-lined
                Kerala lagoons, witnessing sunrise at the Taj Mahal, or staying inside Udaipur&apos;s
                lakeside palaces, ZAFRAH orchestrates every Indian transfer, flight, and stay with
                discreet luxury.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "Kashmir Houseboats & Gulmarg Gondola",
                  "Private Kerala Backwater Cruises",
                  "Rajasthan Palaces & Udaipur Lakes",
                  "Sunrise Taj Mahal Golden Triangle",
                  "Dual INR (₹) & AED Pricing Support",
                  "Indian e-Visa & DXB–India Flights",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-sm font-medium text-[#102B4E]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0876D9]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/india-tour-packages"
                  className="inline-flex items-center gap-2 rounded-full bg-[#06458A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0876D9]"
                >
                  <span>India Tour Packages Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0876D9]/25 px-6 py-3 text-sm font-semibold text-[#06458A] hover:bg-[#F5F9FD]"
                >
                  <span>Browse All Packages</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EnquiryForm defaultDestination="Kashmir" defaultService="Holiday Package" compact />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F9FD] bg-travel-dots py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-[#06458A] sm:text-3xl">
            Featured Indian Destinations
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {indiaDestinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-travel-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-[#06458A] sm:text-3xl">
            Signature India Tour Packages
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {indiaPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F9FD] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold text-[#06458A] sm:text-3xl">
            India Travel Questions
          </h2>
          <FaqAccordion items={indiaFaqs} />
        </div>
      </section>
    </>
  );
}
