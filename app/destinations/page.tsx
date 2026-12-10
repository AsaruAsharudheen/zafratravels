import { PageHero } from "@/components/ui/PageHero";
import { DestinationsShowcase } from "@/components/destinations/DestinationsShowcase";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Luxury Travel Destinations | Dubai, Maldives, Switzerland & More | ZAFRAH",
  description:
    "Browse 12 curated international and GCC travel destinations from ZAFRAH TOUR & TRAVELS: Dubai, Abu Dhabi, Maldives, Switzerland, Turkey, Singapore, Malaysia, Thailand, Bali, Qatar, Saudi Arabia & Azerbaijan.",
  path: "/destinations",
  keywords: [
    "Travel Destinations from Dubai",
    "UAE & GCC Destinations",
    "Maldives Switzerland Turkey Tours",
  ],
});

export default function DestinationsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Destinations", path: "/destinations" },
        ])}
      />

      <PageHero
        badge="16 Signature Destinations"
        title="Explore Extraordinary Destinations Worldwide"
        subtitle="Filter across UAE & GCC regional gems, Indian heritage & Himalayan retreats, idyllic islands, and European journeys—each backed by bespoke ZAFRAH planning."
        image="/images/dest-maldives.jpg"
        breadcrumbs={[{ name: "Destinations" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DestinationsShowcase showAll />
        </div>
      </section>

      <section className="bg-[#F5F9FD] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
