import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  XCircle,
  ArrowLeft,
} from "lucide-react";
import { getPackageBySlug, tourPackages } from "@/data/packages";
import { PageHero } from "@/components/ui/PageHero";
import { PackageDetailPriceBar } from "@/components/currency/CurrencyPrice";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { CONTACT_INFO, SITE_URL, buildWhatsAppUrl } from "@/lib/utils";

export function generateStaticParams() {
  return tourPackages.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    return createPageMetadata({
      title: "Tour Package Not Found | ZAFRAH TOUR & TRAVELS",
      description: "Requested tour package could not be found.",
      path: "/packages",
    });
  }

  return createPageMetadata({
    title: pkg.seoTitle,
    description: pkg.seoDescription,
    path: `/packages/${pkg.slug}`,
    image: pkg.image,
  });
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ZAFRAH TOUR & TRAVELS, I would like a tailored quote for "${pkg.title}" (${pkg.duration}).`
  );

  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.overview,
    touristType: pkg.category,
    url: `${SITE_URL}/packages/${pkg.slug}/`,
    image: `${SITE_URL}${pkg.image}`,
    provider: {
      "@type": "TravelAgency",
      name: CONTACT_INFO.brandName,
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "AED",
      price: pkg.priceAed,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Tour Packages", path: "/packages" },
            { name: pkg.title, path: `/packages/${pkg.slug}` },
          ]),
          tripSchema,
        ]}
      />

      <PageHero
        badge={`${pkg.category} · ${pkg.duration}`}
        title={pkg.title}
        subtitle={pkg.shortSummary}
        image={pkg.image}
        breadcrumbs={[
          { name: "Tour Packages", href: "/packages" },
          { name: pkg.title },
        ]}
      />

      {/* Package Meta Summary */}
      <section className="border-b border-[#0876D9]/10 bg-[#F5F9FD] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#06458A]">
              <MapPin className="h-4 w-4 text-[#0876D9]" aria-hidden="true" />
              <Link href={`/destinations/${pkg.destinationSlug}`} className="hover:underline">
                {pkg.destination}
              </Link>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#06458A]">
              <Clock className="h-4 w-4 text-[#0876D9]" aria-hidden="true" />
              <span>{pkg.duration}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <PackageDetailPriceBar
              aed={pkg.priceAed}
              inr={pkg.priceInr}
              usd={pkg.priceUsd}
            />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#06458A] to-[#0876D9] px-5 py-3 text-sm font-semibold text-white shadow-md hover:from-[#0876D9] hover:to-[#009FE8]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-10 lg:col-span-7">
              <Link
                href="/packages"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0876D9] hover:text-[#06458A]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Tour Packages</span>
              </Link>

              <div>
                <h2 className="text-2xl font-bold text-[#06458A] sm:text-3xl">Package Overview</h2>
                <p className="mt-4 text-base leading-relaxed text-[#102B4E]/80">{pkg.overview}</p>
              </div>

              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              {/* Highlights */}
              <div>
                <h3 className="text-xl font-bold text-[#06458A]">Package Highlights</h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {pkg.highlights.map((hl) => (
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

              {/* Day-by-Day Itinerary */}
              <div>
                <h3 className="text-xl font-bold text-[#06458A]">Day-by-Day Itinerary</h3>
                <div className="mt-5 space-y-4">
                  {pkg.itinerary.map((item) => (
                    <div
                      key={item.day}
                      className="rounded-2xl border border-[#0876D9]/15 bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-8 w-16 shrink-0 items-center justify-center rounded-full bg-[#06458A] text-xs font-bold text-white">
                          Day {item.day}
                        </span>
                        <h4 className="text-base font-bold text-[#06458A]">{item.title}</h4>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#102B4E]/80">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-[#0876D9]/15 bg-[#F5F9FD] p-6">
                  <h3 className="text-lg font-bold text-[#06458A]">What&apos;s Included</h3>
                  <ul className="mt-4 space-y-2.5">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-sm text-[#102B4E]/85">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0876D9]" aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-[#0876D9]/15 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-[#06458A]">What&apos;s Excluded</h3>
                  <ul className="mt-4 space-y-2.5">
                    {pkg.exclusions.map((exc) => (
                      <li key={exc} className="flex items-start gap-2 text-sm text-[#102B4E]/80">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Direct Call Banner */}
              <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#06458A] p-6 text-white sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-bold">Need Flights or Hotel Upgrades?</h3>
                  <p className="mt-1 text-xs text-white/80">
                    Call or WhatsApp our advisors to customize this itinerary for your travel dates.
                  </p>
                </div>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#20B9E8] px-5 py-2.5 text-xs font-bold text-[#06458A] hover:bg-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Sticky Enquiry Form */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <EnquiryForm
                defaultDestination={pkg.destination.split(",")[0]}
                defaultService={`Package: ${pkg.title}`}
                compact
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
