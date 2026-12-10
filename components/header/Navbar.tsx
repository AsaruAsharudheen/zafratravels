"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Phone, X, ChevronDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { CurrencySwitcher } from "@/components/currency/CurrencyProvider";
import { CONTACT_INFO, buildWhatsAppUrl } from "@/lib/utils";

const mainLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Tour Packages", href: "/packages" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Travel Services", href: "/services" },
      { label: "Visa Assistance", href: "/visa-assistance" },
      { label: "Dubai Travel Services", href: "/dubai-travel" },
      { label: "GCC Travel Services", href: "/gcc-travel" },
      { label: "India Tour Packages", href: "/india-travel" },
      { label: "International Flight Booking", href: "/international-flight-booking" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Strict background scroll lock & Escape handler while mobile modal is open
  useEffect(() => {
    if (!mobileOpen) return;

    const scrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyWidth = body.style.width;
    const prevBodyTouchAction = body.style.touchAction;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.touchAction = "none";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);

      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.width = prevBodyWidth;
      body.style.touchAction = prevBodyTouchAction;
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, [mobileOpen]);

  const useDarkHeader = !scrolled;
  const whatsappUrl = buildWhatsAppUrl(
    "Hello ZAFRAH TOUR & TRAVELS, I would like to plan a journey and discuss travel options."
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_10px_35px_-12px_rgba(6,69,138,0.16)] border-b border-[#0876D9]/10"
            : "bg-gradient-to-b from-[#06458A]/75 via-[#06458A]/35 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Logo (Transparent PNG) */}
          <Link
            href="/"
            className="relative flex items-center gap-2.5 focus:outline-none"
            aria-label="ZAFRAH TOUR & TRAVELS Home"
          >
            <Image
              src={useDarkHeader ? "/logo/zafrah-logo-white.png" : "/logo/zafrah-logo.png"}
              alt="ZAFRAH TOUR & TRAVELS"
              width={68}
              height={64}
              priority
              style={{ width: "auto" }}
              className="h-12 object-contain sm:h-13"
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {mainLinks.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      aria-expanded={servicesOpen}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                        useDarkHeader
                          ? "text-white/95 hover:bg-white/10 hover:text-[#20B9E8]"
                          : isActive
                          ? "bg-[#F5F9FD] text-[#0876D9]"
                          : "text-[#102B4E] hover:bg-[#F5F9FD] hover:text-[#0876D9]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-[#0876D9]/15 bg-white p-2 shadow-2xl"
                        >
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#102B4E] transition-colors hover:bg-[#F5F9FD] hover:text-[#0876D9]"
                            >
                              <span>{sub.label}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#009FE8]" aria-hidden="true" />
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    useDarkHeader
                      ? isActive
                        ? "bg-white/15 text-[#20B9E8]"
                        : "text-white/95 hover:bg-white/10 hover:text-[#20B9E8]"
                      : isActive
                      ? "bg-[#F5F9FD] text-[#0876D9]"
                      : "text-[#102B4E] hover:bg-[#F5F9FD] hover:text-[#0876D9]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <CurrencySwitcher dark={useDarkHeader} compact />
            <a
              href={CONTACT_INFO.phoneHref}
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                useDarkHeader
                  ? "text-white/90 hover:text-[#20B9E8]"
                  : "text-[#06458A] hover:text-[#0876D9]"
              }`}
            >
              <Phone className="h-4 w-4 text-[#20B9E8]" aria-hidden="true" />
              <span className="hidden xl:inline">{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0876D9] to-[#009FE8] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#0876D9]/25 transition-all hover:scale-[1.02] hover:from-[#06458A] hover:to-[#0876D9]"
            >
              <span>Plan Your Journey</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className={`inline-flex h-11 w-11 items-center justify-center bg-transparent transition-colors focus:outline-none lg:hidden ${
              useDarkHeader
                ? "text-white hover:text-[#20B9E8]"
                : "text-[#06458A] hover:text-[#0876D9]"
            }`}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Full-Height Mobile Navigation Modal with Strict Scroll Lock */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            className="fixed inset-0 z-[70] flex justify-end lg:hidden"
          >
            {/* Dimmed Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0.1 : 0.24 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#031F44]/70 backdrop-blur-sm"
            />

            {/* Modal Drawer Panel */}
            <motion.div
              initial={reduced ? { opacity: 0 } : { x: "100%" }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: reduced ? 0.12 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-[100dvh] w-full max-w-md flex-col bg-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="relative flex shrink-0 items-center justify-between overflow-hidden bg-[#06458A] px-5 py-4 text-white">
                <div className="bg-travel-grid-dark pointer-events-none absolute inset-0 opacity-60" />
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="relative flex items-center gap-3 focus:outline-none"
                >
                  <Image
                    src="/logo/zafrah-logo-white.png"
                    alt="ZAFRAH TOUR & TRAVELS"
                    width={54}
                    height={50}
                    style={{ width: "auto" }}
                    className="h-11 object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="relative inline-flex h-10 w-10 items-center justify-center bg-transparent text-white transition-colors hover:text-[#20B9E8] focus:outline-none"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Scrollable Navigation Links (Isolated from Background Page Scroll) */}
              <nav
                aria-label="Mobile Navigation"
                className="flex-1 overflow-y-auto overscroll-contain px-5 py-5"
              >
                <div className="space-y-1.5">
                  {mainLinks.map((item) => {
                    const isActive =
                      item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);

                    if (item.children) {
                      return (
                        <div key={item.label} className="rounded-2xl bg-[#F5F9FD]/60 p-1">
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((prev) => !prev)}
                            aria-expanded={mobileServicesOpen}
                            className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                              isActive
                                ? "bg-white text-[#0876D9] shadow-sm"
                                : "text-[#102B4E] hover:bg-white hover:text-[#0876D9]"
                            }`}
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              className={`h-4 w-4 text-[#0876D9] transition-transform duration-200 ${
                                mobileServicesOpen ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {mobileServicesOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l-2 border-[#20B9E8]/50 py-1.5 pl-3">
                                  {item.children.map((sub) => {
                                    const subActive = pathname === sub.href;
                                    return (
                                      <Link
                                        key={sub.href}
                                        href={sub.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                                          subActive
                                            ? "bg-white font-semibold text-[#0876D9] shadow-xs"
                                            : "text-[#102B4E]/80 hover:bg-white hover:text-[#0876D9]"
                                        }`}
                                      >
                                        <span>{sub.label}</span>
                                        <ArrowUpRight className="h-3.5 w-3.5 text-[#009FE8]" aria-hidden="true" />
                                      </Link>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-colors ${
                          isActive
                            ? "bg-[#F5F9FD] text-[#0876D9]"
                            : "text-[#102B4E] hover:bg-[#F5F9FD] hover:text-[#0876D9]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-[#009FE8]" aria-hidden="true" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </nav>

              {/* Pinned Modal Footer Dock */}
              <div className="shrink-0 border-t border-[#0876D9]/15 bg-[#F5F9FD] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <div className="mb-3.5 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#06458A]">
                    Currency
                  </span>
                  <CurrencySwitcher compact />
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0876D9]/25 bg-white px-4 py-3 text-sm font-semibold text-[#06458A] shadow-xs transition-colors hover:border-[#0876D9]"
                  >
                    <Phone className="h-4 w-4 text-[#0876D9]" aria-hidden="true" />
                    <span>Call {CONTACT_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06458A] via-[#0876D9] to-[#009FE8] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-[#0876D9]/25"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
