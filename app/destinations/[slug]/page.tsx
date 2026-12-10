import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Coins,
  FileCheck2,
  Languages,
  Plane,
  ArrowRight,
} from "lucide-react";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import { tourPackages } from "@/data/packages";
import { PageHero } from "@/components/ui/PageHero";
import { CurrencyPrice } from "@/components/currency/CurrencyPrice";
import { CurrencySwitcher } from "@/components/currency/CurrencyProvider";
import { PackageCard } from "@/components/packages/PackageCard";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { SITE_URL } from "@/lib/utils";

export function generateStaticParams() {
  return destinations.map((dest) => ({ slug: dest.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) {
    return createPageMetadata({
      title: "Destination Not Found | ZAFRAH TOUR & TRAVELS",
      description: "Requested travel destination could not be found.",
      path: "/destinations",
    });
  }

  return createPageMetadata({
    title: destination.seoTitle,
    description: destination.seoDescription,
    path: `/destinations/${destination.slug}`,
    keywords: destination.keywords,
    image: destination.image,
  });
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  const relatedPackages = tourPackages.filter(
    (p) => p.destinationSlug === destination.slug
  );

  const touristDestinationSchema = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: `${destination.name}, ${destination.country}`,
    description: destination.fullDescription,
    url: `${SITE_URL}/destinations/${destination.slug}/`,
    image: `${SITE_URL}${destination.image}`,
    touristType: ["Luxury Travellers", "Families", "Couples", "Cultural Explorers"],
  };

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Destinations", path: "/destinations" },
            { name: destination.name, path: `/destinations/${destination.slug}` },
          ]),
          touristDestinationSchema,
        ]}
      />

      <PageHero
        badge={destination.region}
        title={`${destination.name} — ${destination.tagline}`}
        subtitle={destination.shortDescription}
        image={destination.image}
        breadcrumbs={[
          { name: "Destinations", href: "/destinations" },
          { name: destination.name },
        ]}
      />

      {/* Quick Facts Strip */}
      <section className="border-b border-[#0876D9]/10 bg-[#F5F9FD] py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-sm">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#102B4E]/60">
                Packages Starting From
              </p>
              <p className="text-xl font-extrabold text-[#06458A]">
                <CurrencyPrice
                  aed={destination.startingPriceAed}
                  inr={destination.startingPriceInr}
                  usd={destination.startingPriceUsd}
                  showSecondary
                />
              </p>
            </div>
            <CurrencySwitcher compact />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
            <Calendar className="h-5 w-5 shrink-0 text-[#0876D9]" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#102B4E]/60">
                Best Season
              </p>
              <p className="text-sm font-bold text-[#06458A]">{destination.bestTime}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
            <Plane className="h-5 w-5 shrink-0 text-[#0876D9]" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#102B4E]/60">
                From Dubai
              </p>
              <p className="text-sm font-bold text-[#06458A]">{destination.flightFromDubai}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
            <Coins className="h-5 w-5 shrink-0 text-[#0876D9]" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#102B4E]/60">
                Local Currency
              </p>
              <p className="text-sm font-bold text-[#06458A]">{destination.currency}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
            <Languages className="h-5 w-5 shrink-0 text-[#0876D9]" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#102B4E]/60">
                Languages
              </p>
              <p className="text-sm font-bold text-[#06458A]">{destination.language}</p>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Main Content + Enquiry */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <h2 className="text-2xl font-bold text-[#06458A] sm:text-3xl">
                  Discover {destination.name} With ZAFRAH
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#102B4E]/80">
                  {destination.fullDescription}
                </p>
              </div>

              {/* Feature Image */}
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              {/* Highlights */}
              <div>
                <h3 className="text-xl font-bold text-[#06458A]">Signature Highlights</h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {destination.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 rounded-2xl border border-[#0876D9]/12 bg-[#F5F9FD] p-4 text-sm font-medium text-[#102B4E]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0876D9]" aria-hidden="true" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Experiences */}
              <div>
                <h3 className="text-xl font-bold text-[#06458A]">Curated Experiences</h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {destination.experiences.map((exp) => (
                    <div
                      key={exp.title}
                      className="rounded-2xl border border-[#0876D9]/15 bg-white p-5 shadow-sm"
                    >
                      <h4 className="text-base font-bold text-[#06458A]">{exp.title}</h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#102B4E]/75">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visa Info */}
              <div className="flex items-start gap-4 rounded-3xl border border-[#20B9E8]/40 bg-[#F5F9FD] p-6">
                <FileCheck2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0876D9]" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-bold text-[#06458A]">
                    Visa &amp; Entry Guidance for {destination.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#102B4E]/80">{destination.visaInfo}</p>
                  <Link
                    href="/visa-assistance"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0876D9] hover:text-[#06458A]"
                  >
                    <span>Explore Our Visa Assistance Desk</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <EnquiryForm defaultDestination={destination.name} compact />
            </div>
          </div>
        </div>
      </section>

      {/* Related Packages */}
      {relatedPackages.length > 0 && (
        <section className="bg-[#F5F9FD] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-[#06458A] sm:text-3xl">
              {destination.name} Tour Packages
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedPackages.map((pkg) => (
                <PackageCard key={pkg.slug} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
