import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import type { SeoLandingData } from "@/data/seoLandingPages";
import { tourPackages } from "@/data/packages";
import { destinations } from "@/data/destinations";
import { PageHero } from "@/components/ui/PageHero";
import { PackageCard } from "@/components/packages/PackageCard";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";
import { Reveal } from "@/components/animations/MotionPrimitives";

export function SeoLandingTemplate({ data }: { data: SeoLandingData }) {
  const matchedPackages = tourPackages.filter((p) =>
    data.relatedPackagesSlugs.includes(p.slug)
  );
  const matchedDestinations = destinations.filter((d) =>
    data.relatedDestinationsSlugs.includes(d.slug)
  );

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: data.badge, path: `/${data.slug}` },
          ]),
          getFaqSchema(data.faqs),
        ]}
      />

      <PageHero
        badge={data.badge}
        title={data.h1}
        subtitle={data.subtitle}
        image={data.heroImage}
        breadcrumbs={[{ name: data.badge }]}
      />

      {/* Editorial Overview & Key Offerings */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#06458A] sm:text-3xl">
                {data.introHeading}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#102B4E]/80">
                {data.introParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {data.keyOfferings.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#0876D9]/15 bg-[#F5F9FD] p-5"
                  >
                    <h3 className="text-base font-bold text-[#06458A]">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#102B4E]/75">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {data.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm font-medium text-[#102B4E]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0876D9]" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="lg:col-span-5">
              <EnquiryForm defaultService={data.badge} compact />
            </div>
          </div>
        </div>
      </section>

      {/* Related Packages */}
      {matchedPackages.length > 0 && (
        <section className="bg-[#F5F9FD] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold text-[#06458A] sm:text-3xl">
                  Recommended Packages
                </h2>
                <p className="mt-1.5 text-sm text-[#102B4E]/75">
                  Customizable itineraries aligned with your travel goals.
                </p>
              </div>
              <Link
                href="/packages"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0876D9] hover:text-[#06458A]"
              >
                <span>View All Packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {matchedPackages.map((pkg) => (
                <PackageCard key={pkg.slug} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Destinations */}
      {matchedDestinations.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-[#06458A] sm:text-3xl">
              Featured Destinations
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {matchedDestinations.map((dest) => (
                <DestinationCard key={dest.slug} destination={dest} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="bg-[#F5F9FD] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold text-[#06458A] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={data.faqs} />
        </div>
      </section>
    </>
  );
}
