import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Globe2,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Mail,
  ShieldCheck,
  Star,
} from "lucide-react";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { DestinationsShowcase } from "@/components/destinations/DestinationsShowcase";
import { PackagesShowcase } from "@/components/packages/PackagesShowcase";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { NewsletterSection } from "@/components/forms/NewsletterSection";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  AnimatedCounter,
  ImageReveal,
  ParallaxLayer,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getFaqSchema } from "@/lib/seo";
import { homeFaqs } from "@/data/faqs";
import { testimonials } from "@/data/testimonials";
import { CONTACT_INFO, buildWhatsAppUrl } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "ZAFRAH TOUR & TRAVELS | Luxury International, Dubai & GCC Travel Agency",
  description:
    "Explore the world with ZAFRAH TOUR & TRAVELS. Curated Dubai holiday packages, UAE & GCC travel services, global visa assistance, international flights, and luxury tours.",
  path: "/",
  keywords: [
    "Dubai Travel Agency",
    "Dubai Holiday Packages",
    "UAE Tour Packages",
    "GCC Travel Agency",
    "International Tours from UAE",
  ],
});

const galleryItems = [
  {
    src: "/images/dest-maldives.jpg",
    title: "Maldives Overwater Serenity",
    location: "Indian Ocean",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/dest-switzerland.jpg",
    title: "Swiss Alpine Panoramic Rail",
    location: "Switzerland",
    span: "",
  },
  {
    src: "/images/dest-turkey.jpg",
    title: "Cappadocia Sunrise Balloons",
    location: "Turkey",
    span: "",
  },
  {
    src: "/images/dest-dubai.jpg",
    title: "Dubai Marina Yachting",
    location: "Dubai, UAE",
    span: "",
  },
  {
    src: "/images/dest-saudi.jpg",
    title: "Ancient AlUla Canyons",
    location: "Saudi Arabia",
    span: "",
  },
];

const whyChooseItems = [
  {
    icon: Globe2,
    title: "Dubai Roots, Global Reach",
    description:
      "Headquartered in Downtown Dubai with trusted hospitality and aviation networks across 50+ international destinations.",
  },
  {
    icon: Compass,
    title: "100% Bespoke Curation",
    description:
      "Every journey is customized to your family size, hotel tier, halal preferences, and flight schedule—never rigid templates.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent & Visa-Ready",
    description:
      "Clear upfront AED/USD pricing paired with meticulous UAE, Schengen, and global visa documentation support.",
  },
  {
    icon: Clock,
    title: "24/7 WhatsApp Concierge",
    description:
      "Dedicated human travel advisors accessible before departure and throughout your trip for effortless peace of mind.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={getFaqSchema(homeFaqs)} />

      {/* 1 & 2. Sticky Navbar (in layout) + Cinematic Full-Screen Hero */}
      <CinematicHero />

      {/* 3. Company Statistics */}
      <section id="company-stats" aria-label="Company Statistics" className="bg-travel-grid py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 rounded-3xl border border-[#0876D9]/12 bg-[#F5F9FD] p-8 sm:p-10 lg:grid-cols-4">
            <div className="text-center">
              <p className="text-3xl font-extrabold text-[#06458A] sm:text-4xl">
                <AnimatedCounter target={15000} suffix="+" />
              </p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#0876D9] sm:text-sm">
                Happy Travellers
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-extrabold text-[#06458A] sm:text-4xl">
                <AnimatedCounter target={50} suffix="+" />
              </p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#0876D9] sm:text-sm">
                Global Destinations
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-extrabold text-[#06458A] sm:text-4xl">
                <AnimatedCounter target={12} suffix="+" />
              </p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#0876D9] sm:text-sm">
                Years of Excellence
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-extrabold text-[#06458A] sm:text-4xl">
                <AnimatedCounter target={98} suffix="%" />
              </p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#0876D9] sm:text-sm">
                Client Satisfaction
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. About ZAFRAH */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative lg:col-span-6">
              <ImageReveal className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-[#06458A]/15">
                <Image
                  src="/images/about-luxury.jpg"
                  alt="Burj Khalifa and Dubai skyline reflecting ZAFRAH TOUR & TRAVELS luxury heritage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#06458A]/50 via-transparent to-transparent" />
              </ImageReveal>
              <ParallaxLayer
                yOffset={-24}
                className="mt-4 rounded-2xl border border-[#0876D9]/15 bg-white p-5 shadow-xl sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#06458A] to-[#009FE8] text-white">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#06458A]">Dubai &amp; GCC Concierge</p>
                    <p className="text-xs text-[#102B4E]/75">
                      Personalized itineraries crafted by regional destination experts.
                    </p>
                  </div>
                </div>
              </ParallaxLayer>
            </div>

            <Reveal className="lg:col-span-6">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
                About ZAFRAH TOUR &amp; TRAVELS
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-[#06458A] sm:text-4xl lg:leading-tight">
                Crafting Seamless Luxury Journeys from Dubai to the World
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#102B4E]/80">
                Born in the heart of Dubai, ZAFRAH TOUR &amp; TRAVELS bridges Arabian hospitality
                with global travel sophistication. Whether welcoming international visitors to the
                United Arab Emirates or flying UAE and GCC families to alpine lakes, coral atolls,
                and cosmopolitan capitals, we orchestrate every flight, hotel suite, chauffeur, and
                visa detail with precision.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {[
                  "Dubai & UAE Inbound Holidays",
                  "GCC Family & Honeymoon Escapes",
                  "Global Flight & Lounge Ticketing",
                  "Schengen & UAE Visa Assistance",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm font-medium text-[#102B4E]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#009FE8]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#06458A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0876D9]"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0876D9]/25 px-6 py-3.5 text-sm font-semibold text-[#06458A] transition-colors hover:border-[#0876D9] hover:bg-[#F5F9FD]"
                >
                  <span>Speak With an Advisor</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Popular Destinations */}
      <section className="bg-[#F5F9FD] bg-travel-dots py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
              Popular Destinations
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#06458A] sm:text-4xl">
              Curated Corners of the Globe
            </h2>
            <p className="mt-3 text-base text-[#102B4E]/75">
              From Arabian skyline icons in Dubai and Riyadh to turquoise Maldives lagoons and Swiss alpine peaks.
            </p>
          </Reveal>

          <DestinationsShowcase showAll />

          <div className="mt-10 text-center">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 rounded-full border border-[#0876D9]/30 bg-white px-7 py-3.5 text-sm font-semibold text-[#06458A] shadow-sm transition-all hover:bg-[#06458A] hover:text-white"
            >
              <span>View All 16 Destination Guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Featured Tour Packages */}
      <section className="bg-travel-grid py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
              Signature Holidays
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#06458A] sm:text-4xl">
              Featured Tour Packages
            </h2>
            <p className="mt-3 text-base text-[#102B4E]/75">
              Thoughtfully paced itineraries with 4-star &amp; 5-star stays, private airport transfers, and local experts.
            </p>
          </Reveal>

          <PackagesShowcase limit={6} />

          <div className="mt-10 text-center">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#06458A] via-[#0876D9] to-[#009FE8] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0876D9]/25 transition-all hover:scale-[1.02]"
            >
              <span>Explore All Tour Packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. GCC and Dubai Travel Services */}
      <section className="relative overflow-hidden bg-[#06458A] py-20 text-white">
        <div className="bg-travel-grid-dark pointer-events-none absolute inset-0 opacity-65" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#20B9E8]">
                Regional Expertise
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                Dubai, GCC &amp; India Travel Specialists
              </h2>
            </div>
            <p className="max-w-md text-sm text-white/80">
              Dedicated inbound hospitality across the UAE, seamless GCC journeys, and handcrafted luxury holidays across India.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Dubai Travel Services Card */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur-md">
              <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src="/images/dest-dubai.jpg"
                  alt="Dubai skyline and Marina luxury travel services"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06458A]/80 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-[#20B9E8] px-3.5 py-1 text-xs font-bold text-[#06458A]">
                  Dubai &amp; UAE Inbound
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white">Dubai Travel Services</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                VIP DXB airport meet-and-greet, Downtown &amp; Palm Jumeirah stays, private yacht charters, desert safaris, and UAE tourist visas.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/dubai-travel"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#06458A] transition-colors hover:bg-[#20B9E8]"
                >
                  <span>Explore Dubai</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/dubai-holiday-packages"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#20B9E8]"
                >
                  <span>Dubai Packages</span>
                </Link>
              </div>
            </div>

            {/* GCC Travel Services Card */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur-md">
              <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src="/images/dest-saudi.jpg"
                  alt="Saudi Arabia AlUla and GCC luxury travel services"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06458A]/80 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-[#20B9E8] px-3.5 py-1 text-xs font-bold text-[#06458A]">
                  GCC Regional &amp; Outbound
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white">GCC Travel Services</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Curated escapes across Riyadh, AlUla, Doha, Muscat, and Manama, plus halal-friendly international holidays from every GCC hub.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/gcc-travel"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#06458A] transition-colors hover:bg-[#20B9E8]"
                >
                  <span>Explore GCC</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/international-tours-from-uae"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#20B9E8]"
                >
                  <span>Global from UAE</span>
                </Link>
              </div>
            </div>

            {/* India Travel Services Card */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur-md">
              <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src="/images/dest-kashmir.jpg"
                  alt="Kashmir Dal Lake and Indian luxury holiday packages"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06458A]/80 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-[#20B9E8] px-3.5 py-1 text-xs font-bold text-[#06458A]">
                  India Heritage &amp; Retreats
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white">India Travel &amp; Holidays</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Kashmir Dal Lake houseboats, Kerala backwaters, Udaipur royal palaces, and sunrise Taj Mahal journeys priced in INR &amp; AED.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/india-travel"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#06458A] transition-colors hover:bg-[#20B9E8]"
                >
                  <span>Explore India</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/india-tour-packages"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#20B9E8]"
                >
                  <span>India Packages</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Our Travel Services */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
              End-to-End Care
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#06458A] sm:text-4xl">
              Our Travel Services
            </h2>
            <p className="mt-3 text-base text-[#102B4E]/75">
              Comprehensive ticketing, visa guidance, hotel contracting, corporate travel, and VIP ground handling under one roof.
            </p>
          </Reveal>

          <ServicesGrid compact />
        </div>
      </section>

      {/* 10. Why Choose ZAFRAH */}
      <section className="bg-[#F5F9FD] bg-travel-grid py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
              The ZAFRAH Standard
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#06458A] sm:text-4xl">
              Why Discerning Travellers Choose ZAFRAH
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-3xl border border-[#0876D9]/12 bg-white p-7 shadow-sm">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#06458A] to-[#009FE8] text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#06458A]">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#102B4E]/75">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 11. Travel Experience Gallery */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
                Visual Inspiration
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#06458A] sm:text-4xl">
                Travel Experience Gallery
              </h2>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0876D9] hover:text-[#06458A]"
            >
              <span>Browse All Destinations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2">
            {galleryItems.map((item) => (
              <div
                key={item.title}
                className={`group relative min-h-[230px] overflow-hidden rounded-3xl bg-[#06458A] ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06458A]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#20B9E8]">
                    {item.location}
                  </p>
                  <p className="text-base font-bold sm:text-lg">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Customer Testimonials */}
      <section className="bg-[#F5F9FD] bg-travel-dots py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
              Traveller Stories
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#06458A] sm:text-4xl">
              Trusted by Families &amp; Explorers Worldwide
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <StaggerItem key={t.id}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-[#0876D9]/12 bg-white p-6 shadow-sm">
                  <div>
                    <div className="mb-3 flex items-center gap-1 text-[#009FE8]">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#102B4E]/85">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#0876D9]/10 pt-4">
                    <p className="text-sm font-bold text-[#06458A]">{t.name}</p>
                    <p className="text-xs text-[#102B4E]/65">
                      {t.location} · {t.trip}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 13. Frequently Asked Questions */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
              Answers &amp; Clarity
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#06458A] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <FaqAccordion items={homeFaqs} />
        </div>
      </section>

      {/* 14. Premium Contact and Enquiry Section */}
      <section id="enquiry-section" className="bg-[#F5F9FD] bg-travel-grid py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
                Start Your Story
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#06458A] sm:text-4xl">
                Speak With a ZAFRAH Travel Advisor
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#102B4E]/80">
                Share your destination, preferred travel window, and group size. We prepare clear, personalized flight, hotel, and tour recommendations without pressure or automated booking traps.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-4 rounded-2xl border border-[#0876D9]/15 bg-white p-4 transition-all hover:border-[#0876D9] hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F9FD] text-[#0876D9]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#06458A]">Call: {CONTACT_INFO.phoneDisplay}</p>
                    <p className="text-xs text-[#102B4E]/75">{CONTACT_INFO.workingHours}</p>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl("Hello ZAFRAH TOUR & TRAVELS, I would like to plan a custom holiday.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-[#0876D9]/15 bg-white p-4 transition-all hover:border-[#0876D9] hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0876D9] text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#06458A]">
                      WhatsApp: {CONTACT_INFO.whatsappDisplay}
                    </p>
                    <p className="text-xs text-[#102B4E]/75">Instant replies from our travel desk</p>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-4 rounded-2xl border border-[#0876D9]/15 bg-white p-4 transition-all hover:border-[#0876D9] hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F9FD] text-[#0876D9]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#06458A]">{CONTACT_INFO.email}</p>
                    <p className="text-xs text-[#102B4E]/75">Detailed itinerary &amp; corporate requests</p>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-[#0876D9]/15 bg-white p-4 transition-all hover:border-[#0876D9] hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F9FD] text-[#0876D9]">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#06458A]">@{CONTACT_INFO.instagramHandle}</p>
                    <p className="text-xs text-[#102B4E]/75">Follow our latest travel highlights</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 px-2 pt-2 text-xs text-[#102B4E]/75">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0876D9]" aria-hidden="true" />
                  <span>{CONTACT_INFO.address}</span>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* 15. Newsletter Interface */}
      <NewsletterSection />
    </>
  );
}
