"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("subscribed");
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#06458A] via-[#0876D9] to-[#009FE8] py-16 text-white">
      <div className="bg-travel-grid-dark pointer-events-none absolute inset-0 opacity-65" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#20B9E8]">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ZAFRAH Travel Journal</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Seasonal Escape Guides &amp; Curated Offers
            </h2>
            <p className="mt-2 text-sm text-white/85 sm:text-base">
              Receive handpicked Dubai luxury openings, Eid holiday inspirations, and visa updates curated for UAE &amp; GCC travellers.
            </p>
          </div>

          <div className="w-full max-w-md">
            {status === "subscribed" ? (
              <div className="flex items-center gap-3 rounded-2xl border border-white/25 bg-white/15 p-4 text-sm backdrop-blur-md">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#20B9E8]" aria-hidden="true" />
                <span>
                  Thank you for your interest in ZAFRAH updates. For immediate holiday offers, message our WhatsApp concierge anytime.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-full border border-white/30 bg-white px-5 py-3.5 text-sm text-[#102B4E] placeholder:text-[#102B4E]/55 focus:outline-none focus:ring-4 focus:ring-[#20B9E8]/50"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#06458A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#102B4E]"
                >
                  <span>Subscribe</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="mt-2 text-xs font-medium text-[#FFD9D9]">
                Please enter a valid email address.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
