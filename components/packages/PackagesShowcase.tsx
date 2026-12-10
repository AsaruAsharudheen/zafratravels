"use client";

import { useEffect, useState } from "react";
import { CurrencySwitcher } from "@/components/currency/CurrencyProvider";
import { tourPackages } from "@/data/packages";
import { PackageCard } from "./PackageCard";

const categories = ["All", "India", "Luxury", "Family", "Honeymoon", "Cultural", "Adventure", "City Break"] as const;

export function PackagesShowcase({
  initialDestinationFilter = "all",
  limit,
}: {
  initialDestinationFilter?: string;
  limit?: number;
}) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [destinationFilter, setDestinationFilter] = useState(initialDestinationFilter);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const destParam = params.get("destination");
      if (destParam) {
        setDestinationFilter(destParam);
      }
      const styleParam = params.get("style");
      if (styleParam?.includes("Family")) setCategory("Family");
      else if (styleParam?.includes("Honeymoon")) setCategory("Honeymoon");
      else if (styleParam?.includes("Luxury")) setCategory("Luxury");
    }
  }, []);

  const filtered = tourPackages.filter((pkg) => {
    const matchesCategory =
      category === "All"
        ? true
        : category === "India"
        ? pkg.countryRegion === "India"
        : pkg.category === category;
    const matchesDest =
      destinationFilter === "all" || pkg.destinationSlug === destinationFilter;
    return matchesCategory && matchesDest;
  });

  const displayList = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Filter & Currency Controls */}
      <div className="mb-8 flex flex-col items-center justify-between gap-4 lg:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setDestinationFilter("all");
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                category === cat && destinationFilter === "all"
                  ? "bg-gradient-to-r from-[#06458A] to-[#0876D9] text-white shadow-md"
                  : "border border-[#0876D9]/20 bg-white text-[#102B4E] hover:border-[#0876D9] hover:text-[#0876D9]"
              }`}
            >
              {cat}
            </button>
          ))}
          {destinationFilter !== "all" && (
            <button
              type="button"
              onClick={() => setDestinationFilter("all")}
              className="rounded-full bg-[#20B9E8]/20 px-4 py-2 text-xs font-semibold text-[#06458A]"
            >
              Destination: {destinationFilter.toUpperCase()} ×
            </button>
          )}
        </div>

        {/* Currency Switcher (AED / INR / USD) */}
        <CurrencySwitcher />
      </div>

      {/* Cards */}
      {displayList.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayList.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#0876D9]/15 bg-[#F5F9FD] p-10 text-center">
          <p className="text-lg font-semibold text-[#06458A]">
            Custom itinerary available for this selection
          </p>
          <p className="mt-2 text-sm text-[#102B4E]/75">
            While we don&apos;t list a fixed package matching that exact filter yet, our advisors craft bespoke packages for every destination.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setDestinationFilter("all");
            }}
            className="mt-4 rounded-full bg-[#0876D9] px-5 py-2.5 text-xs font-semibold text-white"
          >
            Show All Packages
          </button>
        </div>
      )}
    </div>
  );
}
