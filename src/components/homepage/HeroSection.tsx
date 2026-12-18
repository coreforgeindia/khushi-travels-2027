"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bus,
  Calendar,
  Compass,
  MapPin,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const QUICK_CHIPS = [
  { label: "Tour Packages", href: "/packages", icon: Compass },
  { label: "Vehicle Rentals", href: "/fleet", icon: Bus },
  { label: "Local Trips", href: "/local-trips", icon: MapPin },
  { label: "Outstation Routes", href: "/routes", icon: Calendar },
  { label: "2027 Travel Blogs", href: "/blog", icon: Sparkles },
];

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Hero"
      className="bg-white pt-2.5 pb-2 sm:pt-5 sm:pb-4"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#103B63] shadow-lg sm:rounded-3xl">
          {/* Background Travel Photography */}
          <div className="relative min-h-[300px] w-full sm:min-h-[440px] lg:min-h-[500px]">
            <Image
              src="/images/hero-kashmir.jpg"
              alt="Scenic Himalayan peaks and serene lake waters in Kashmir, India"
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 95vw, 1216px"
              className="object-cover object-center"
            />

            {/* Directional gradient overlay for crisp mobile & desktop contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B2946]/95 via-[#103B63]/70 to-[#103B63]/35 sm:bg-gradient-to-r sm:from-[#0B2946]/92 sm:via-[#103B63]/65 sm:to-transparent"
            />

            {/* Foreground Copy */}
            <div className="relative z-10 flex min-h-[300px] flex-col justify-between p-4 sm:min-h-[440px] sm:justify-center sm:p-10 lg:min-h-[500px] lg:p-14">
              {/* Mobile top compact trust pill */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/25 bg-[#0B2946]/60 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-xs"
              >
                <Compass
                  className="h-3.5 w-3.5 shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <span>Bangalore&apos;s Trusted Travel &amp; Fleet Partner</span>
              </motion.div>

              <div className="mt-4 max-w-xl sm:mt-0">
                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.06 }}
                  className="text-[26px] font-bold leading-[1.16] tracking-tight text-white sm:text-4xl lg:text-5xl"
                >
                  Thoughtfully Planned Journeys Across India
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.14 }}
                  className="mt-2.5 max-w-lg text-[13px] leading-relaxed text-white/90 sm:mt-4 sm:text-base lg:text-lg"
                >
                  Curated holiday, pilgrimage &amp; weekend packages from
                  Bangalore, plus Tempo Travellers, Urbania, Innova Crysta &amp;
                  luxury coaches with transparent per-km rates.
                </motion.p>

                {/* Primary CTAs — 2-col compact on mobile, row on desktop */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.22 }}
                  className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-row sm:items-center sm:gap-3"
                >
                  <Link
                    href="/packages"
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#1769AA] px-3.5 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:bg-[#103B63] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[48px] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
                  >
                    <span>Explore Packages</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/fleet"
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-white/40 bg-[#171717]/55 px-3.5 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition-all hover:bg-[#171717]/80 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[48px] sm:px-6 sm:py-3 sm:text-sm"
                  >
                    <Bus className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    <span>Rent a Vehicle</span>
                  </Link>
                </motion.div>

                {/* Mobile quick call strip */}
                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[11px] text-white/95 backdrop-blur-md sm:hidden">
                  <span className="font-medium">24/7 Dispatch • Kodigehalli</span>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1 font-bold text-[#93C5FD]"
                  >
                    <PhoneCall className="h-3 w-3" aria-hidden="true" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Desktop Quick-Navigation Chips */}
        <div
          aria-label="Quick travel categories"
          className="-mx-3.5 mt-3 flex gap-2 overflow-x-auto px-3.5 pb-1 no-scrollbar sm:mx-0 sm:mt-4 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {QUICK_CHIPS.map((chip) => {
            const Icon = chip.icon;
            return (
              <Link
                key={chip.href}
                href={chip.href}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#103B63] shadow-2xs transition-all hover:border-[#1769AA]/40 hover:bg-[#EEF5FC] hover:text-[#1769AA] active:scale-95"
              >
                <Icon className="h-3.5 w-3.5 text-[#1769AA]" aria-hidden="true" />
                <span>{chip.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
