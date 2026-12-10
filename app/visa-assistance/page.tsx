import { CheckCircle2, FileCheck2, Globe2, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";
import { visaFaqs } from "@/data/faqs";

export const metadata = createPageMetadata({
  title: "Visa Assistance Dubai & UAE | Schengen, UAE & Global Visas | ZAFRAH",
  description:
    "Professional visa assistance in Dubai for UAE 30/60-day tourist visas, Schengen countries, Switzerland, UK, USA, Turkey, Azerbaijan & Singapore with ZAFRAH TOUR & TRAVELS.",
  path: "/visa-assistance",
  keywords: [
    "Visa Assistance Dubai",
    "Schengen Visa UAE",
    "UAE Tourist Visa Services",
    "Dubai Visa Agency",
  ],
});

const visaCategories = [
  {
    title: "UAE 30 & 60-Day Tourist Visas",
    region: "Inbound to Dubai & UAE",
    summary:
      "Fast, organized tourist entry support for international guests, visiting family members, and stopover travellers arriving in Dubai or Abu Dhabi.",
    points: [
      "Single & multiple-entry tourist visa coordination",
      "Passport & photograph compliance check",
      "Airport meet-and-greet & hotel bundle alignment",
    ],
  },
  {
    title: "Schengen & Switzerland Visa Prep",
    region: "Europe & Alpine Travel",
    summary:
      "End-to-end file compilation, NOC formatting guidance, travel insurance matching, and confirmed flight/hotel itinerary preparation for UAE residents.",
    points: [
      "Complete embassy-specific checklist audit",
      "Aligned flight, rail & hotel reservation schedules",
      "Schengen-compliant medical travel coverage guidance",
    ],
  },
  {
    title: "UK, USA & Canada Consultation",
    region: "Long-Haul Destinations",
    summary:
      "Meticulous application form review, financial statement organization, and appointment scheduling guidance for long-haul visits.",
    points: [
      "Detailed DS-160 / UK online application support",
      "Employment, sponsorship & itinerary cover letters",
      "Clear timeline planning around peak seasons",
    ],
  },
  {
    title: "India, Turkey, Azerbaijan, Saudi & Singapore",
    region: "Short & Mid-Haul e-Visas",
    summary:
      "Rapid regional e-Visa and sticker-visa assistance for UAE residents and GCC travellers heading to India, Istanbul, Baku, AlUla, or Marina Bay.",
    points: [
      "Indian 30-day & 1-year e-Tourist Visa guidance",
      "Azerbaijan ASAN e-Visa & Saudi tourist e-Visa support",
      "Turkey & Singapore authorized file coordination",
    ],
  },
];

export default function VisaAssistancePage() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Visa Assistance", path: "/visa-assistance" },
          ]),
          getFaqSchema(visaFaqs),
        ]}
      />

      <PageHero
        badge="Dedicated Visa Desk"
        title="Clear, Meticulous Visa Assistance for UAE & Global Destinations"
        subtitle="Whether welcoming guests into Dubai or preparing Schengen, UK, Turkey, or Asian visa files as a UAE resident, our consultants simplify every step."
        image="/images/dest-switzerland.jpg"
        breadcrumbs={[{ name: "Visa Assistance" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visaCategories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-3xl border border-[#0876D9]/15 bg-white p-7 shadow-sm"
              >
                <span className="inline-block rounded-full bg-[#F5F9FD] px-3.5 py-1 text-xs font-semibold text-[#0876D9]">
                  {cat.region}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-[#06458A]">{cat.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#102B4E]/80">{cat.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-[#0876D9]/10 pt-4">
                  {cat.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-[#102B4E]/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#009FE8]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Transparent Advisory Note */}
          <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-[#20B9E8]/40 bg-[#F5F9FD] p-6 sm:flex-row sm:items-center">
            <ShieldCheck className="h-8 w-8 shrink-0 text-[#0876D9]" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#102B4E]/85">
              <strong className="text-[#06458A]">Advisory Transparency:</strong> All visa approvals,
              processing durations, and entry permissions remain solely at the discretion of the
              respective embassy, consulate, or immigration authority. ZAFRAH provides document
              preparation, itinerary alignment, and submission guidance.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F9FD] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <div className="mb-6 flex items-center gap-2 text-[#0876D9]">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">Visa FAQs</span>
              </div>
              <h2 className="mb-6 text-2xl font-bold text-[#06458A] sm:text-3xl">
                Common Visa Questions
              </h2>
              <FaqAccordion items={visaFaqs} />

              <div className="mt-8 rounded-2xl bg-[#06458A] p-6 text-white">
                <div className="flex items-center gap-3">
                  <Globe2 className="h-6 w-6 text-[#20B9E8]" aria-hidden="true" />
                  <h3 className="text-base font-bold">Need Urgent Document Review?</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/80">
                  Submit your intended travel dates and destination on the right to connect with our Dubai visa desk via WhatsApp or email.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EnquiryForm defaultService="Visa Assistance" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
