import Image from "next/image";
import Link from "next/link";
import { Award, Compass, Globe2, HeartHandshake, ShieldCheck, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { AnimatedCounter, ImageReveal, Reveal } from "@/components/animations/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About ZAFRAH TOUR & TRAVELS | Dubai & GCC Luxury Travel Agency",
  description:
    "Learn about ZAFRAH TOUR & TRAVELS—a premier international travel agency in Downtown Dubai dedicated to bespoke holidays, corporate mobility, and seamless visa support.",
  path: "/about",
  keywords: ["About ZAFRAH TOUR & TRAVELS", "Dubai Travel Agency", "UAE Tour Operators"],
});

const values = [
  {
    icon: Compass,
    title: "Curated Precision",
    description:
      "Every resort, airline connection, and private transfer is personally vetted for comfort, safety, and authenticity.",
  },
  {
    icon: HeartHandshake,
    title: "Arabian Hospitality",
    description:
      "Warm, attentive service that anticipates family, cultural, and halal-friendly travel needs across every continent.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Advisory",
    description:
      "Honest destination guidance, clear AED/USD package breakdowns, and zero surprise surcharges.",
  },
  {
    icon: Globe2,
    title: "Global Connectivity",
    description:
      "Seamless travel solutions linking Dubai, Abu Dhabi, and the wider GCC with Europe, Asia, and island sanctuaries.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <PageHero
        badge="Our Heritage & Vision"
        title="Designing Journeys That Feel Effortless From Takeoff to Return"
        subtitle="Based in Pattambi, Choorakode, Athani and serving travellers across India, Dubai, the UAE, and GCC with trusted global hospitality partnerships."
        image="/images/about-luxury.jpg"
        breadcrumbs={[{ name: "About Us" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <h2 className="text-3xl font-extrabold text-[#06458A] sm:text-4xl">
                Your Trusted Partner for Luxury International &amp; Regional Travel
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#102B4E]/80">
                Founded with a mission to elevate travel planning beyond impersonal online checklists,
                ZAFRAH TOUR &amp; TRAVELS delivers attentive human expertise at every milestone of your
                journey. From welcoming global visitors to Dubai&apos;s iconic skyline and desert reserves to
                arranging Swiss alpine rail adventures and Maldives island retreats for GCC families, we
                treat every itinerary as a signature craft.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#102B4E]/80">
                Our dedicated desks cover international flight ticketing, 5-star hotel contracting,
                private chauffeur transfers, corporate mobility, and comprehensive visa documentation
                guidance—ensuring your travel story unfolds smoothly.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl bg-[#F5F9FD] p-6 text-center">
                <div>
                  <p className="text-2xl font-extrabold text-[#06458A] sm:text-3xl">
                    <AnimatedCounter target={15000} suffix="+" />
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#0876D9]">Travellers Served</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#06458A] sm:text-3xl">
                    <AnimatedCounter target={50} suffix="+" />
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#0876D9]">Destinations</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#06458A] sm:text-3xl">
                    <AnimatedCounter target={12} suffix="+" />
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#0876D9]">Years Experience</p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <ImageReveal className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="/images/hero-travel.jpg"
                  alt="Airplane soaring above clouds overlooking Dubai skyline"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F9FD] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-[#06458A]">Our Core Pillars</h2>
            <p className="mt-3 text-base text-[#102B4E]/75">
              Principles guiding every consultation, visa review, and luxury itinerary.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-3xl border border-[#0876D9]/12 bg-white p-7 shadow-sm"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F9FD] text-[#0876D9]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#06458A]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#102B4E]/75">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#06458A] to-[#0876D9] p-8 text-white sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <Award className="h-10 w-10 shrink-0 text-[#20B9E8]" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-bold sm:text-2xl">Ready to Plan With ZAFRAH?</h3>
                  <p className="mt-1 text-sm text-white/85">
                    Explore our curated holiday packages or connect with a travel advisor today.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#06458A] hover:bg-[#20B9E8]"
                >
                  <span>View Packages</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
