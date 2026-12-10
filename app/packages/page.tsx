import { PageHero } from "@/components/ui/PageHero";
import { PackagesShowcase } from "@/components/packages/PackagesShowcase";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Luxury Tour Packages | Dubai, Maldives, Switzerland & More | ZAFRAH",
  description:
    "Explore handcrafted holiday packages from ZAFRAH TOUR & TRAVELS including Dubai Luxury Holiday, Maldives Romantic Getaway, Switzerland Scenic Experience, Turkey & Southeast Asia.",
  path: "/packages",
  keywords: [
    "Dubai Holiday Packages",
    "UAE Tour Packages",
    "Maldives Honeymoon Packages",
    "Switzerland Tour Packages from Dubai",
  ],
});

export default function PackagesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Tour Packages", path: "/packages" },
        ])}
      />

      <PageHero
        badge="Tailor-Made Holidays"
        title="Signature Tour Packages Curated for Effortless Discovery"
        subtitle="Filter by travel style or switch currencies between AED and USD. Every itinerary is customizable to your preferred flights, hotel tier, and dates."
        image="/images/dest-switzerland.jpg"
        breadcrumbs={[{ name: "Tour Packages" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PackagesShowcase />
        </div>
      </section>

      <section className="bg-[#F5F9FD] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <EnquiryForm defaultService="Holiday Package" />
        </div>
      </section>
    </>
  );
}
