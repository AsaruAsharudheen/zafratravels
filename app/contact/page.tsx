import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { CONTACT_INFO, buildWhatsAppUrl } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Contact ZAFRAH TOUR & TRAVELS | Pattambi, Dubai & GCC Travel Desk",
  description:
    "Reach ZAFRAH TOUR & TRAVELS in Pattambi, Choorakode, Athani via phone (999 5332 824), WhatsApp (999 5332 823), email (zafrahtravels@gmail.com), or Instagram (@zafrah_travels).",
  path: "/contact",
  keywords: [
    "Contact ZAFRAH TOUR & TRAVELS",
    "Zafrah Travels Pattambi",
    "999 5332 824",
    "zafrahtravels@gmail.com",
  ],
});

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello ZAFRAH TOUR & TRAVELS, I would like to connect with a travel specialist."
  );

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />

      <PageHero
        badge="Concierge Desk"
        title="Connect With ZAFRAH TOUR & TRAVELS"
        subtitle="Visit our office at Pattambi, Choorakode, Athani or reach us anytime via call, WhatsApp, email, or Instagram for bespoke travel planning."
        image="/images/dest-dubai.jpg"
        breadcrumbs={[{ name: "Contact Us" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <h2 className="text-3xl font-extrabold text-[#06458A]">
                Direct Channels
              </h2>
              <p className="text-base leading-relaxed text-[#102B4E]/80">
                We believe travel planning works best through real human conversation. Use our form to prepare your trip brief or message our advisors immediately.
              </p>

              <div className="space-y-4">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-start gap-4 rounded-2xl border border-[#0876D9]/15 bg-white p-5 shadow-sm transition-colors hover:border-[#0876D9]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F9FD] text-[#0876D9]">
                    <Phone className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#06458A]">Call Our Advisors</h3>
                    <p className="mt-1 text-base font-semibold text-[#0876D9]">
                      {CONTACT_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border border-[#0876D9]/20 bg-[#F5F9FD] p-5 transition-colors hover:border-[#0876D9]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0876D9] text-white">
                    <MessageCircle className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#06458A]">WhatsApp Travel Desk</h3>
                    <p className="mt-1 text-base font-semibold text-[#0876D9]">
                      {CONTACT_INFO.whatsappDisplay}
                    </p>
                    <p className="mt-0.5 text-xs text-[#102B4E]/75">
                      Click to start a direct WhatsApp chat for holiday, flight &amp; visa consultations.
                    </p>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-start gap-4 rounded-2xl border border-[#0876D9]/15 bg-white p-5 shadow-sm transition-colors hover:border-[#0876D9]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F9FD] text-[#0876D9]">
                    <Mail className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#06458A]">Email Concierge</h3>
                    <p className="mt-1 text-base font-semibold text-[#0876D9]">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border border-[#0876D9]/15 bg-white p-5 shadow-sm transition-colors hover:border-[#0876D9]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F9FD] text-[#0876D9]">
                    <Instagram className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#06458A]">Instagram</h3>
                    <p className="mt-1 text-base font-semibold text-[#0876D9]">
                      @{CONTACT_INFO.instagramHandle}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-[#0876D9]/15 bg-white p-5 shadow-sm">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F9FD] text-[#0876D9]">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#06458A]">ZAFRAH Office</h3>
                    <p className="mt-1 text-sm font-medium text-[#102B4E]/85">{CONTACT_INFO.address}</p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#0876D9]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{CONTACT_INFO.workingHours}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
