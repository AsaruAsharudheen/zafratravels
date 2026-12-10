"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plane } from "lucide-react";

export function LuxuryLoader() {
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    const duration = reduced ? 250 : 1250;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="zafrah-luxury-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading ZAFRAH TOUR & TRAVELS"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: reduced ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#06458A] text-white"
        >
          {/* Architectural Grid & Atmospheric Glow */}
          <div className="bg-travel-grid-dark pointer-events-none absolute inset-0 opacity-80" />
          <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#009FE8]/20 blur-[110px]" />
          <div className="pointer-events-none absolute h-[260px] w-[260px] rounded-full bg-[#20B9E8]/15 blur-[70px]" />

          {/* Center Emblem + Orbital Flight Ring */}
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
              {/* Outer subtle orbital track */}
              <div className="absolute inset-0 rounded-full border border-white/15" />

              {/* Rotating dashed flight arc + airplane */}
              <motion.div
                animate={reduced ? undefined : { rotate: 360 }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="loaderOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#20B9E8" stopOpacity="1" />
                      <stop offset="60%" stopColor="#0876D9" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#06458A" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="90"
                    cy="90"
                    r="86"
                    fill="none"
                    stroke="url(#loaderOrbitGrad)"
                    strokeWidth="2.5"
                    strokeDasharray="180 360"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#06458A] p-1 text-[#20B9E8] shadow-md shadow-[#20B9E8]/30">
                  <Plane className="h-4 w-4 rotate-45" aria-hidden="true" />
                </div>
              </motion.div>

              {/* Inner pulse ring */}
              <motion.div
                initial={reduced ? undefined : { scale: 0.94, opacity: 0.6 }}
                animate={reduced ? undefined : { scale: [0.94, 1.03, 0.94], opacity: [0.55, 0.9, 0.55] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-4 rounded-full border border-[#20B9E8]/30 bg-white/5 backdrop-blur-sm"
              />

              {/* ZAFRAH Transparent White Logo */}
              <motion.div
                initial={reduced ? undefined : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex items-center justify-center p-6"
              >
                <Image
                  src="/logo/zafrah-logo-white.png"
                  alt="ZAFRAH TOUR & TRAVELS"
                  width={130}
                  height={122}
                  priority
                  className="h-24 w-auto object-contain sm:h-28"
                />
              </motion.div>
            </div>

            {/* Luxury Tagline & Animated Progress Bar */}
            <motion.p
              initial={reduced ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#20B9E8]"
            >
              Curating Your Journey
            </motion.p>

            <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: reduced ? 0.2 : 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#0876D9] via-[#009FE8] to-[#20B9E8]"
              />
            </div>

            <motion.p
              initial={reduced ? undefined : { opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-3 text-[11px] font-medium tracking-widest text-white/75"
            >
              DUBAI · UAE · GCC · WORLDWIDE
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
