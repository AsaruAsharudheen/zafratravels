import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/seo/Breadcrumbs";

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  image?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({
  badge,
  title,
  subtitle,
  image = "/images/hero-travel.jpg",
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#06458A] pt-32 pb-20 text-white sm:pt-36 sm:pb-24">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#06458A]/95 via-[#06458A]/80 to-[#0876D9]/65" />
        <div className="bg-travel-grid-dark pointer-events-none absolute inset-0 opacity-70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} light />
        {badge && (
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#20B9E8]">
            {badge}
          </span>
        )}
        <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
