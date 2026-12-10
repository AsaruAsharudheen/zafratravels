import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, MessageCircle, Globe2, Instagram } from "lucide-react";
import { CONTACT_INFO, buildWhatsAppUrl } from "@/lib/utils";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About ZAFRAH", href: "/about" },
  { label: "All Destinations", href: "/destinations" },
  { label: "Tour Packages", href: "/packages" },
  { label: "Our Services", href: "/services" },
  { label: "Visa Assistance", href: "/visa-assistance" },
  { label: "Travel Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const seoLinks = [
  { label: "Dubai Travel Agency", href: "/dubai-travel" },
  { label: "GCC Travel Agency", href: "/gcc-travel" },
  { label: "India Tour Packages", href: "/india-travel" },
  { label: "Dubai Holiday Packages", href: "/dubai-holiday-packages" },
  { label: "UAE Tour Packages", href: "/uae-tour-packages" },
  { label: "International Tours from UAE", href: "/international-tours-from-uae" },
  { label: "Family Holiday Packages", href: "/family-holiday-packages" },
  { label: "International Flight Booking", href: "/international-flight-booking" },
];

const popularDestinations = [
  { label: "Dubai, UAE", href: "/destinations/dubai" },
  { label: "Abu Dhabi, UAE", href: "/destinations/abu-dhabi" },
  { label: "Kashmir, India", href: "/destinations/kashmir" },
  { label: "Kerala, India", href: "/destinations/kerala" },
  { label: "Rajasthan, India", href: "/destinations/rajasthan" },
  { label: "Maldives", href: "/destinations/maldives" },
  { label: "Switzerland", href: "/destinations/switzerland" },
  { label: "Turkey", href: "/destinations/turkey" },
];

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello ZAFRAH TOUR & TRAVELS, I have a travel enquiry."
  );

  return (
    <footer className="relative overflow-hidden bg-[#06458A] text-white">
      <div className="bg-travel-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block focus:outline-none">
              <Image
                src="/logo/zafrah-logo-white.png"
                alt="ZAFRAH TOUR & TRAVELS"
                width={140}
                height={130}
                className="h-24 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Premier international travel agency based in Pattambi, Choorakode, Athani, crafting
              luxury holidays, seamless flight ticketing, visa assistance, and bespoke India, Dubai,
              GCC &amp; global itineraries.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-white/85">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#20B9E8]" aria-hidden="true" />
                <a href={CONTACT_INFO.phoneHref} className="hover:text-[#20B9E8] transition-colors">
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#20B9E8]" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#20B9E8] transition-colors"
                >
                  {CONTACT_INFO.whatsappDisplay} (WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#20B9E8]" aria-hidden="true" />
                <a href={CONTACT_INFO.emailHref} className="hover:text-[#20B9E8] transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-[#20B9E8]" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#20B9E8] transition-colors"
                >
                  {CONTACT_INFO.instagramHandle}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#20B9E8]" aria-hidden="true" />
                <span>{CONTACT_INFO.address}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#20B9E8] px-4 py-2 text-xs font-semibold text-[#06458A] transition-colors hover:bg-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Concierge</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#20B9E8] hover:text-[#20B9E8]"
              >
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <span>Request Custom Quote</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#20B9E8]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Destinations */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#20B9E8]">
              Popular Destinations
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-white/80 sm:grid-cols-2 lg:grid-cols-1">
              {popularDestinations.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dubai & GCC Travel Hubs */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#20B9E8]">
              Dubai &amp; GCC Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {seoLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/70 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
