"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Compass, Globe2, Luggage, Plane } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const quickHubLinks = [
  { label: "Explore Destinations", href: "/destinations", icon: Compass },
  { label: "Tour Packages", href: "/packages", icon: Luggage },
  { label: "International Flights", href: "/international-flight-booking", icon: Plane },
  { label: "Global & GCC Hubs", href: "/gcc-travel", icon: Globe2 },
];

export function CinematicHero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.to(bg, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      return () => tween.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#042A58] pt-24 pb-8 text-white sm:pt-28 sm:pb-12"
    >
      {/* Responsive Art-Directed Mountain Backdrops (Mobile Portrait + Desktop Landscape) */}
      <div ref={bgRef} className="absolute inset-0 -top-6 -bottom-6">
        <picture className="block h-full w-full">
          <source media="(min-width: 768px)" srcSet="/travel-hero.png" />
          <img
            src="/mobile-hero.png"
            alt="Majestic snow-capped mountain peaks beneath crisp azure skies for ZAFRAH TOUR & TRAVELS"
            fetchPriority="high"
            className="hero-ken-burns h-full w-full object-cover object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-[#06458A]/30 via-transparent to-[#04244C]/95" />
        <div className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#031F44] via-[#042A58]/75 to-transparent sm:h-1/2" />
        <div className="bg-travel-grid-dark pointer-events-none absolute inset-0 opacity-30" />
      </div>

      {/* Upper Display Wordmark Spanning Across the Mountain Sky */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-3 text-center sm:px-6 sm:pt-4 lg:px-8">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="select-none"
        >
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-xs sm:tracking-[0.34em]">
            Tour &amp; Travels &nbsp;·&nbsp; Dubai · GCC · India · Worldwide
          </p>
          <span
            aria-hidden="true"
            className="block bg-gradient-to-b from-white via-white/95 to-white/20 bg-clip-text text-[20vw] font-extrabold uppercase leading-[0.86] tracking-[-0.03em] text-transparent sm:text-[15vw] lg:text-[11.5rem]"
          >
            ZAFRAH
          </span>
        </motion.div>
      </div>

      {/* Breathing Space Over Mountain Peaks on Mobile & Desktop */}
      <div className="min-h-[12vh] sm:min-h-[6vh]" aria-hidden="true" />

      {/* Lower Editorial Headline, CTAs & Quick Hub Strip */}
      <div className="relative z-20 mx-auto mt-auto w-full max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-[2rem] font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Explore the World.
              <span className="mt-1 block text-[#7CE2FF]">Create Your Story.</span>
            </h1>
          </motion.div>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Link
              href="/destinations"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#0876D9] via-[#009FE8] to-[#20B9E8] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_-10px_rgba(0,159,232,0.75)] transition-all hover:scale-[1.02] sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              <Compass className="h-5 w-5" aria-hidden="true" />
              <span>Explore Destinations</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#enquiry-section"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-[#042A58]/45 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#20B9E8] hover:bg-white hover:text-[#06458A] sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              <span>Plan Your Journey</span>
            </Link>
          </motion.div>
        </div>

        {/* Bottom Row: Iconic Spots + 4 Circle Quick Links Left, Concise Editorial Description Right */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-7 flex flex-col justify-between gap-5 border-t border-white/15 pt-5 sm:mt-10 sm:gap-6 sm:pt-6 lg:flex-row lg:items-center"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-start sm:gap-5">
            <div className="leading-tight">
              <p className="text-sm font-bold text-white">50+ Iconic</p>
              <p className="text-xs text-white/75">Spots Included</p>
            </div>

            <div className="flex items-center gap-2.5">
              {quickHubLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/90 backdrop-blur-sm transition-all hover:border-[#20B9E8] hover:bg-[#20B9E8] hover:text-[#06458A]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>

            <div className="hidden h-px w-16 bg-white/25 xl:block" />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:max-w-xl lg:gap-6">
            <p className="text-xs leading-relaxed text-white/80 sm:text-sm">
              Discover extraordinary destinations, luxury Dubai &amp; GCC escapes, and seamless Indian &amp; global journeys crafted by ZAFRAH TOUR &amp; TRAVELS.
            </p>
            <Link
              href="#enquiry-section"
              className="shrink-0 text-xs font-semibold uppercase tracking-wider text-[#20B9E8] transition-colors hover:text-white"
            >
              Plan Journey &rarr;
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
