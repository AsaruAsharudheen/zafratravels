"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export function WhatsAppFloat() {
  const url = buildWhatsAppUrl(
    "Hello ZAFRAH TOUR & TRAVELS, I would like assistance planning my upcoming trip."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ZAFRAH TOUR & TRAVELS on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#06458A] via-[#0876D9] to-[#009FE8] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-6px_rgba(8,118,217,0.55)] ring-2 ring-white/40 transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#20B9E8]"
    >
      <MessageCircle className="h-5 w-5 text-[#20B9E8]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
