import Image from "next/image";
import { Plane } from "lucide-react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="relative flex min-h-[75vh] flex-col items-center justify-center overflow-hidden bg-[#06458A] px-4 py-24 text-white"
    >
      <div className="bg-travel-grid-dark pointer-events-none absolute inset-0 opacity-75" />
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#009FE8]/20 blur-[90px]" />

      <div className="relative flex flex-col items-center">
        <div className="relative flex h-36 w-36 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-white/15 border-t-[#20B9E8]" />
          <div className="absolute -top-2 rounded-full bg-[#06458A] p-1 text-[#20B9E8]">
            <Plane className="h-4 w-4 rotate-45" aria-hidden="true" />
          </div>
          <Image
            src="/logo/zafrah-logo-white.png"
            alt="ZAFRAH TOUR & TRAVELS"
            width={104}
            height={98}
            priority
            className="h-20 w-auto object-contain"
          />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.26em] text-[#20B9E8]">
          Preparing Your Journey
        </p>
      </div>
    </div>
  );
}
