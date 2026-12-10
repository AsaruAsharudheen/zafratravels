"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Mail, MessageCircle, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { destinations } from "@/data/destinations";
import { CONTACT_INFO, buildMailtoUrl, buildWhatsAppUrl } from "@/lib/utils";

export interface EnquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  adults: string;
  childrenCount: string;
  serviceType: string;
  notes: string;
}

interface EnquiryFormProps {
  defaultDestination?: string;
  defaultService?: string;
  compact?: boolean;
}

export function EnquiryForm({
  defaultDestination = "Dubai",
  defaultService = "Holiday Package",
  compact = false,
}: EnquiryFormProps) {
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      destination: defaultDestination,
      departureDate: "",
      returnDate: "",
      adults: "2",
      childrenCount: "0",
      serviceType: defaultService,
      notes: "",
    },
  });

  const watchedValues = watch();

  const formatMessage = (data: EnquiryFormValues) => {
    return [
      `Hello ZAFRAH TOUR & TRAVELS,`,
      `I would like to request a travel consultation / quote:`,
      `• Name: ${data.fullName}`,
      `• Phone / WhatsApp: ${data.phone}`,
      `• Email: ${data.email}`,
      `• Service: ${data.serviceType}`,
      `• Destination: ${data.destination}`,
      `• Dates: ${data.departureDate || "Flexible"} to ${data.returnDate || "Flexible"}`,
      `• Travellers: ${data.adults} Adults, ${data.childrenCount} Children`,
      data.notes ? `• Preferences: ${data.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const onSubmit = (data: EnquiryFormValues) => {
    const message = formatMessage(data);
    setPreparedSummary(message);
  };

  const activeMessage =
    preparedSummary ||
    formatMessage({
      ...watchedValues,
      fullName: watchedValues.fullName || "Prospective Traveller",
    });

  return (
    <div className="rounded-3xl border border-[#0876D9]/15 bg-white p-6 shadow-[0_20px_50px_-15px_rgba(6,69,138,0.12)] sm:p-8">
      <div className="mb-6">
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0876D9]">
          Direct Travel Consultation
        </span>
        <h3 className="mt-2.5 text-2xl font-bold text-[#06458A]">
          Plan Your Custom Itinerary
        </h3>
        <p className="mt-1.5 text-sm text-[#102B4E]/75">
          Complete your preferences below to generate an instant enquiry brief for WhatsApp or email. No automated charges or obligations.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className={`grid grid-cols-1 gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
          {/* Full Name */}
          <div>
            <label htmlFor="enq-name" className="mb-1 block text-xs font-semibold text-[#102B4E]">
              Full Name *
            </label>
            <input
              id="enq-name"
              type="text"
              placeholder="e.g., Amina Al Mansoori"
              {...register("fullName", {
                required: "Please enter your full name.",
                minLength: { value: 2, message: "Name must be at least 2 characters." },
              })}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-2.5 text-sm text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/35"
            />
            {errors.fullName && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="enq-email" className="mb-1 block text-xs font-semibold text-[#102B4E]">
              Email Address *
            </label>
            <input
              id="enq-email"
              type="email"
              placeholder="you@example.com"
              {...register("email", {
                required: "Please enter a valid email address.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email format.",
                },
              })}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-2.5 text-sm text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/35"
            />
            {errors.email && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="enq-phone" className="mb-1 block text-xs font-semibold text-[#102B4E]">
              Phone / WhatsApp Number *
            </label>
            <input
              id="enq-phone"
              type="tel"
              placeholder="+971 50 000 0000"
              {...register("phone", {
                required: "Please enter your contact number.",
                minLength: { value: 7, message: "Enter a valid phone number with country code." },
              })}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-2.5 text-sm text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/35"
            />
            {errors.phone && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Destination */}
          <div>
            <label htmlFor="enq-dest" className="mb-1 block text-xs font-semibold text-[#102B4E]">
              Preferred Destination *
            </label>
            <select
              id="enq-dest"
              {...register("destination", { required: "Select a destination." })}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-2.5 text-sm text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/35"
            >
              {destinations.map((dest) => (
                <option key={dest.slug} value={dest.name}>
                  {dest.name} — {dest.country}
                </option>
              ))}
              <option value="Multi-Destination / Custom">Multi-Destination / Custom</option>
            </select>
          </div>

          {/* Departure Date */}
          <div>
            <label htmlFor="enq-dep" className="mb-1 block text-xs font-semibold text-[#102B4E]">
              Departure Date *
            </label>
            <input
              id="enq-dep"
              type="date"
              {...register("departureDate", { required: "Select an estimated departure date." })}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-2.5 text-sm text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/35"
            />
            {errors.departureDate && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.departureDate.message}
              </p>
            )}
          </div>

          {/* Return Date */}
          <div>
            <label htmlFor="enq-ret" className="mb-1 block text-xs font-semibold text-[#102B4E]">
              Return Date
            </label>
            <input
              id="enq-ret"
              type="date"
              {...register("returnDate")}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-2.5 text-sm text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/35"
            />
          </div>

          {/* Adults & Children */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="enq-adults" className="mb-1 block text-xs font-semibold text-[#102B4E]">
                Adults
              </label>
              <select
                id="enq-adults"
                {...register("adults")}
                className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3 py-2.5 text-sm text-[#102B4E] focus:border-[#0876D9] focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6, "7+"].map((n) => (
                  <option key={n} value={String(n)}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="enq-children" className="mb-1 block text-xs font-semibold text-[#102B4E]">
                Children
              </label>
              <select
                id="enq-children"
                {...register("childrenCount")}
                className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3 py-2.5 text-sm text-[#102B4E] focus:border-[#0876D9] focus:outline-none"
              >
                {[0, 1, 2, 3, 4, "5+"].map((n) => (
                  <option key={n} value={String(n)}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Service Type */}
          <div>
            <label htmlFor="enq-service" className="mb-1 block text-xs font-semibold text-[#102B4E]">
              Service Needed
            </label>
            <select
              id="enq-service"
              {...register("serviceType")}
              className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-2.5 text-sm text-[#102B4E] focus:border-[#0876D9] focus:outline-none"
            >
              <option value="Holiday Package">Holiday Package</option>
              <option value="International Flight Booking">International Flight Booking</option>
              <option value="Visa Assistance">Visa Assistance</option>
              <option value="Dubai / UAE Tour">Dubai / UAE Tour</option>
              <option value="GCC Luxury Travel">GCC Luxury Travel</option>
              <option value="Corporate / Group Travel">Corporate / Group Travel</option>
              <option value="Honeymoon Package">Honeymoon Package</option>
            </select>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label htmlFor="enq-notes" className="mb-1 block text-xs font-semibold text-[#102B4E]">
            Hotel Tier, Airline Class or Special Requests
          </label>
          <textarea
            id="enq-notes"
            rows={3}
            placeholder="e.g., 5-star beachfront resort, Business Class from DXB, private airport transfer, halal-friendly dining..."
            {...register("notes")}
            className="w-full rounded-xl border border-[#0876D9]/20 bg-[#F5F9FD] px-3.5 py-2.5 text-sm text-[#102B4E] focus:border-[#0876D9] focus:outline-none focus:ring-2 focus:ring-[#20B9E8]/35"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06458A] via-[#0876D9] to-[#009FE8] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0876D9]/20 transition-all hover:from-[#0876D9] hover:to-[#20B9E8]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Prepare Travel Enquiry</span>
        </button>
      </form>

      {/* Validated Enquiry Summary & Instant Direct Channels */}
      {preparedSummary && (
        <div className="mt-6 rounded-2xl border border-[#20B9E8]/40 bg-[#F5F9FD] p-5">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0876D9]" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-bold text-[#06458A]">
                Your Enquiry Brief Is Ready to Send
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#102B4E]/80">
                This static preview prepares your message without submitting a reservation. Choose WhatsApp or Email below to send it directly to a ZAFRAH travel advisor.
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(activeMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0876D9] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#06458A]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>
            <a
              href={buildMailtoUrl(
                `Travel Enquiry: ${watchedValues.destination || "Custom Trip"}`,
                activeMessage
              )}
              className="inline-flex items-center gap-2 rounded-xl border border-[#0876D9]/30 bg-white px-4 py-2.5 text-xs font-semibold text-[#06458A] transition-colors hover:border-[#0876D9]"
            >
              <Mail className="h-4 w-4 text-[#0876D9]" aria-hidden="true" />
              <span>Open in Email App</span>
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-[#0876D9]/30 bg-white px-4 py-2.5 text-xs font-semibold text-[#06458A] transition-colors hover:border-[#0876D9]"
            >
              <Phone className="h-4 w-4 text-[#0876D9]" aria-hidden="true" />
              <span>Call {CONTACT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}

      {/* Always-available Quick Connect Bar */}
      {!preparedSummary && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#0876D9]/10 pt-4 text-xs text-[#102B4E]/75">
          <span>Prefer instant messaging?</span>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(activeMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0876D9] hover:text-[#06458A]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp Direct</span>
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0876D9] hover:text-[#06458A]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
