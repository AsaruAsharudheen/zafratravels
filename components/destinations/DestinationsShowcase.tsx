"use client";

import { useState } from "react";
import { destinations } from "@/data/destinations";
import { DestinationCard } from "./DestinationCard";

const regionTabs = ["All", "UAE & GCC", "India", "Asia & Islands", "Europe & Eurasia"] as const;

export function DestinationsShowcase({ showAll = true }: { showAll?: boolean }) {
  const [activeRegion, setActiveRegion] = useState<(typeof regionTabs)[number]>("All");

  const filtered =
    activeRegion === "All"
      ? destinations
      : destinations.filter((d) => d.region === activeRegion);

  const visibleDestinations = showAll ? filtered : filtered.slice(0, 6);

  return (
    <div>
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter destinations by region"
        className="mb-8 flex flex-wrap items-center justify-center gap-2.5"
      >
        {regionTabs.map((region) => {
          const active = activeRegion === region;
          return (
            <button
              key={region}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveRegion(region)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                active
                  ? "bg-gradient-to-r from-[#06458A] to-[#0876D9] text-white shadow-md shadow-[#0876D9]/25"
                  : "border border-[#0876D9]/20 bg-white text-[#102B4E] hover:border-[#0876D9] hover:text-[#0876D9]"
              }`}
            >
              {region}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleDestinations.map((destination) => (
          <DestinationCard key={destination.slug} destination={destination} />
        ))}
      </div>
    </div>
  );
}
