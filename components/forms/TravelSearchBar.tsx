"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Compass, MapPin, Search, Users } from "lucide-react";
import { destinations } from "@/data/destinations";

export function TravelSearchBar() {
  const router = useRouter();
  const [destinationSlug, setDestinationSlug] = useState("dubai");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2 Adults");
  const [tripStyle, setTripStyle] = useState("Luxury Holiday");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destinationSlug) params.set("destination", destinationSlug);
    if (travelDate) params.set("date", travelDate);
    if (travellers) params.set("travellers", travellers);
    if (tripStyle) params.set("style", tripStyle);
    router.push(`/packages?${params.toString()}`);
  };

  return (
    <section
      id="travel-search"
      aria-label="Quick Travel Search"
      className="relative z-20 mx-auto -mt-16 max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <form
        onSubmit={handleSearch}
        className="rounded-3xl border border-[#0876D9]/15 bg-white p-4 shadow-[0_24px_60px_-15px_rgba(6,69,138,0.2)] sm:p-6"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:items-end">
          {/* Destination */}
          <div className="lg:col-span-3">
            <label
              htmlFor="search-destination"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#06458A]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#0876D9]" aria-hidden="true" />
              <span>Destination</span>
            </label>
            <select
              id="search-destination"
              value={destinationSlug}
              onChange={(e) => setDestinationSlug(e.target.value)}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-3 text-sm font-medium text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/40"
            >
              <option value="all">All Global Destinations</option>
              {destinations.map((dest) => (
                <option key={dest.slug} value={dest.slug}>
                  {dest.name} ({dest.country})
                </option>
              ))}
            </select>
          </div>

          {/* Departure Date */}
          <div className="lg:col-span-3">
            <label
              htmlFor="search-date"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#06458A]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#0876D9]" aria-hidden="true" />
              <span>Preferred Date</span>
            </label>
            <input
              id="search-date"
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-3 text-sm font-medium text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/40"
            />
          </div>

          {/* Travellers */}
          <div className="lg:col-span-2">
            <label
              htmlFor="search-travellers"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#06458A]"
            >
              <Users className="h-3.5 w-3.5 text-[#0876D9]" aria-hidden="true" />
              <span>Travellers</span>
            </label>
            <select
              id="search-travellers"
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-3 text-sm font-medium text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/40"
            >
              <option value="1 Adult">1 Adult</option>
              <option value="2 Adults">2 Adults</option>
              <option value="2 Adults, 2 Children">Family (2A + 2C)</option>
              <option value="4+ Group">Group (4+ Travellers)</option>
            </select>
          </div>

          {/* Travel Style */}
          <div className="lg:col-span-2">
            <label
              htmlFor="search-style"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#06458A]"
            >
              <Compass className="h-3.5 w-3.5 text-[#0876D9]" aria-hidden="true" />
              <span>Style</span>
            </label>
            <select
              id="search-style"
              value={tripStyle}
              onChange={(e) => setTripStyle(e.target.value)}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-3 text-sm font-medium text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/40"
            >
              <option value="Luxury Holiday">Luxury Holiday</option>
              <option value="Family Vacation">Family Vacation</option>
              <option value="Honeymoon Escape">Honeymoon Escape</option>
              <option value="Cultural & City">Cultural &amp; City</option>
            </select>
          </div>

          {/* Submit */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06458A] via-[#0876D9] to-[#009FE8] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0876D9]/25 transition-all hover:scale-[1.01] hover:from-[#0876D9] hover:to-[#20B9E8]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Find Packages</span>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
