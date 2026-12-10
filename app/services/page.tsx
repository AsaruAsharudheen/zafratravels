import Link from "next/link";
import {
  Briefcase,
  Building2,
  CarFront,
  CheckCircle2,
  Compass,
  FileCheck2,
  Heart,
  Luggage,
  Plane,
  ShieldCheck,
  Users,
  ArrowRight,
} from "lucide-react";
import { travelServices, type TravelService } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our Travel Services | Flights, Visas, Hotels & Luxury Tours | ZAFRAH",
  description:
    "Explore full-spectrum travel services from ZAFRAH TOUR & TRAVELS: international flight booking, holiday packages, visa assistance, hotel reservations, corporate travel, airport transfers, and travel insurance.",
  path: "/services",
  keywords: [
    "UAE Travel Services",
    "International Flight Booking",
    "Corporate Travel Dubai",
    "Visa Assistance UAE",
  ],
});

const iconMap: Record<TravelService["iconName"], React.ComponentType<{ className?: string }>> = {
  Plane,
  Luggage,
  FileCheck2,
  Building2,
  Briefcase,
  Users,
  Heart,
  Compass,
  CarFront,
  ShieldCheck,
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Services", path: "/services" },
        ])}
      />

      <PageHero
        badge="Comprehensive Travel Desk"
        title="End-to-End Travel Services Built Around Precision & Comfort"
        subtitle="From Business Class flight ticketing and global visa file preparation to private chauffeur arrivals and corporate retreats."
        image="/images/about-luxury.jpg"
        breadcrumbs={[{ name: "Our Services" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {travelServices.map((service) => {
              const Icon = iconMap[service.iconName];
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-28 rounded-3xl border border-[#0876D9]/15 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#06458A] to-[#009FE8] text-white">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#0876D9]">
                        {service.idealFor}
                      </span>
                      <h2 className="mt-1 text-2xl font-bold text-[#06458A]">{service.title}</h2>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#102B4E]/80 sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#0876D9]/10 pt-4">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-[#102B4E]/85">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#009FE8]" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0876D9] hover:text-[#06458A]"
                    >
                      <span>Request Consultation</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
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
