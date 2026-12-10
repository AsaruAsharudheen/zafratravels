"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Clock, MapPin, MessageCircle } from "lucide-react";
import {
  formatCurrencyAmount,
  useCurrency,
  type CurrencyCode,
} from "@/components/currency/CurrencyProvider";
import type { TourPackage } from "@/data/packages";
import { buildWhatsAppUrl } from "@/lib/utils";

export function PackageCard({
  pkg,
  currency: currencyOverride,
}: {
  pkg: TourPackage;
  currency?: CurrencyCode;
}) {
  const reduced = useReducedMotion();
  const { currency: activeCurrency } = useCurrency();
  const currency = currencyOverride ?? activeCurrency;
  const displayPrice = formatCurrencyAmount(
    { aed: pkg.priceAed, inr: pkg.priceInr, usd: pkg.priceUsd },
    currency
  );

  const whatsappHref = buildWhatsAppUrl(
    `Hello ZAFRAH TOUR & TRAVELS, I would like to enquire about the "${pkg.title}" (${pkg.duration}) package.`
  );

  return (
    <motion.article
      whileHover={reduced ? undefined : { y: -6 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#0876D9]/15 bg-white shadow-[0_14px_40px_-18px_rgba(6,69,138,0.16)] transition-shadow hover:shadow-[0_24px_55px_-16px_rgba(8,118,217,0.28)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06458A]">
        <Image
          src={pkg.image}
          alt={`${pkg.title} - ${pkg.destination}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-106"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06458A]/85 via-transparent to-transparent" />

        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full bg-[#06458A]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {pkg.category}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/95">
            <MapPin className="h-3.5 w-3.5 text-[#20B9E8]" aria-hidden="true" />
            {pkg.destination}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md">
            <Clock className="h-3.5 w-3.5 text-[#20B9E8]" aria-hidden="true" />
            {pkg.duration}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="text-xl font-bold text-[#06458A] group-hover:text-[#0876D9] transition-colors">
            <Link href={`/packages/${pkg.slug}`}>{pkg.title}</Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#102B4E]/80">{pkg.shortSummary}</p>

          <ul className="mt-4 space-y-1.5">
            {pkg.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-[#102B4E]/85">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#009FE8]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-[#0876D9]/10 pt-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#102B4E]/60">
                Starting from
              </p>
              <p className="text-xl font-extrabold text-[#06458A]">
                {displayPrice}{" "}
                <span className="text-xs font-normal text-[#102B4E]/65">/ person</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire on WhatsApp about ${pkg.title}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0876D9]/25 bg-[#F5F9FD] text-[#0876D9] transition-colors hover:bg-[#0876D9] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href={`/packages/${pkg.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0876D9] to-[#009FE8] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:from-[#06458A] hover:to-[#0876D9]"
              >
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
