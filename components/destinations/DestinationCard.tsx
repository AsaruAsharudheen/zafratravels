"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plane } from "lucide-react";
import { CurrencyPrice } from "@/components/currency/CurrencyPrice";
import type { Destination } from "@/data/destinations";

export function DestinationCard({ destination }: { destination: Destination }) {
  const reduced = useReducedMotion();

  return (
    <motion.article
      whileHover={reduced ? undefined : { y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#0876D9]/12 bg-white shadow-[0_14px_40px_-18px_rgba(6,69,138,0.18)] transition-shadow hover:shadow-[0_24px_55px_-16px_rgba(8,118,217,0.28)]"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#06458A]">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country} luxury travel destination`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06458A]/90 via-[#06458A]/20 to-transparent" />

        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#06458A] backdrop-blur-sm">
          {destination.region}
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
          <div>
            <p className="text-xs font-medium text-[#20B9E8]">{destination.country}</p>
            <h3 className="text-2xl font-bold tracking-tight">{destination.name}</h3>
          </div>
          <div className="rounded-xl bg-white/15 px-3 py-1.5 text-right backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-wider text-white/80">From</p>
            <p className="text-sm font-bold text-white">
              <CurrencyPrice
                aed={destination.startingPriceAed}
                inr={destination.startingPriceInr}
                usd={destination.startingPriceUsd}
              />
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="mb-2.5 flex items-center gap-2 text-xs font-medium text-[#0876D9]">
            <Plane className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{destination.flightFromDubai}</span>
          </div>
          <p className="text-sm leading-relaxed text-[#102B4E]/80">
            {destination.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#0876D9]/10 pt-4">
          <span className="text-xs font-medium text-[#102B4E]/65">
            Best: {destination.bestTime}
          </span>
          <Link
            href={`/destinations/${destination.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F9FD] px-4 py-2 text-xs font-semibold text-[#06458A] transition-colors group-hover:bg-[#0876D9] group-hover:text-white"
          >
            <span>Explore</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
