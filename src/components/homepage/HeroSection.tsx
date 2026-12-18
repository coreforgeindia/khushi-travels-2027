"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Car,
  CheckCircle2,
  Compass,
  Headphones,
  MapPin,
  MessageCircle,
  Mountain,
  Tag,
  Users,
} from "lucide-react";
import { getWhatsAppEnquiryUrl } from "@/lib/utils";

const TRUST_ITEMS = [
  {
    icon: Calendar,
    title: "Personalised Itineraries",
    subtitle: "Trips designed for your style and budget",
  },
  {
    icon: Car,
    title: "Verified Vehicles",
    subtitle: "Well-maintained and reliable fleet",
  },
  {
    icon: Headphones,
    title: "Trip Support Always",
    subtitle: "From planning to a safe return",
  },
];

export function HeroSection() {
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("");

  const handleQuoteSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parts = [
      destination.trim() && `Destination: ${destination.trim()}`,
      travelDate && `Date: ${travelDate}`,
      travellers && `Travellers: ${travellers}`,
    ].filter(Boolean);

    const msg =
      parts.length > 0
        ? `Hello Khushi Tours And Travels, I'd like a Quick Trip Quote (${parts.join(", ")}).`
        : "Hello Khushi Tours And Travels, I'd like a Quick Trip Quote from Bengaluru.";

    window.open(getWhatsAppEnquiryUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="top"
      aria-label="Hero"
      className="flex min-h-[calc(100svh-70px)] flex-col justify-between bg-white lg:min-h-[calc(100svh-80px)]"
    >
      {/* Full-bleed Scenic Hero Banner */}
      <div className="relative flex flex-1 items-center overflow-hidden bg-[#0A2E4D]">
        <Image
          src="/images/hero-kashmir.jpg"
          alt="Scenic Himalayan peaks and Dal Lake shikara in Kashmir, India"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Deep Blue Gradient Overlay matching reference */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#072642]/90 via-[#0A3459]/75 to-[#072642]/85 lg:bg-gradient-to-r lg:from-[#072642]/92 lg:via-[#0B3960]/72 lg:to-[#072642]/45"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <div className="text-white lg:col-span-7">
              {/* Top Tagline */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38 }}
                className="flex items-center gap-2.5 text-xs font-semibold tracking-wide text-white/95 sm:text-sm"
              >
                <span className="h-4 w-0.5 bg-[#FACC15] lg:hidden" />
                <span className="hidden items-center gap-1.5 lg:inline-flex">
                  <Compass className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                  <span>Tour Packages</span>
                </span>
                <span className="hidden text-white/40 lg:inline">|</span>
                <span className="hidden items-center gap-1.5 lg:inline-flex">
                  <Car className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                  <span>Vehicle Rentals</span>
                </span>
                <span className="lg:hidden">Tour Packages &amp; Vehicle Rentals</span>
              </motion.div>

              {/* Editorial Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.46, delay: 0.06 }}
                className="mt-3 font-serif text-[32px] font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[48px]"
              >
                Your Journey Across India,{" "}
                <span className="italic text-[#FACC15]">Beautifully</span>{" "}
                Planned.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.46, delay: 0.14 }}
                className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:mt-4 sm:text-base"
              >
                Curated tours, comfortable vehicles and hassle-free travel — all
                starting from Bengaluru.
              </motion.p>

              {/* Desktop Trust Checkmarks */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.46, delay: 0.2 }}
                className="mt-5 hidden flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/95 lg:flex"
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FACC15]" />
                  Custom Packages
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FACC15]" />
                  Well-Maintained Vehicles
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FACC15]" />
                  Trusted Travel Partner
                </span>
              </motion.div>

              {/* Desktop Action Row */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.46, delay: 0.26 }}
                className="mt-6 hidden flex-wrap items-center gap-3 lg:flex"
              >
                <Link
                  href="#search-console"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0066FF] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#0052CC]"
                >
                  <span>Plan My Trip</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/fleet"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/40 bg-[#0A2E4D]/60 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-[#0A2E4D]/85"
                >
                  <Car className="h-4 w-4 text-white/90" aria-hidden="true" />
                  <span>Rent a Vehicle</span>
                </Link>

                <Link
                  href="/packages"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/40 bg-[#0A2E4D]/60 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-[#0A2E4D]/85"
                >
                  <Compass className="h-4 w-4 text-white/90" aria-hidden="true" />
                  <span>View Packages</span>
                </Link>

                <a
                  href={getWhatsAppEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Enquiry"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-transform hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </a>
              </motion.div>

              {/* Mobile Floating White Card (matching mobile reference!) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.2 }}
                className="mt-6 rounded-2xl bg-white p-4 text-[#171717] shadow-xl lg:hidden"
              >
                <div className="grid grid-cols-3 divide-x divide-[#E5E7EB] text-center">
                  <Link
                    href="/packages"
                    className="flex flex-col items-center gap-1.5 px-2 py-1 text-[#103B63] transition-colors hover:text-[#1769AA]"
                  >
                    <Mountain className="h-5 w-5" aria-hidden="true" />
                    <span className="text-[11px] font-semibold">Packages</span>
                  </Link>
                  <Link
                    href="/fleet"
                    className="flex flex-col items-center gap-1.5 px-2 py-1 text-[#103B63] transition-colors hover:text-[#1769AA]"
                  >
                    <Car className="h-5 w-5" aria-hidden="true" />
                    <span className="text-[11px] font-semibold">
                      Vehicle Rental
                    </span>
                  </Link>
                  <Link
                    href="/packages/goa-holiday-package-december-2026"
                    className="flex flex-col items-center gap-1.5 px-2 py-1 text-[#103B63] transition-colors hover:text-[#1769AA]"
                  >
                    <Tag className="h-5 w-5" aria-hidden="true" />
                    <span className="text-[11px] font-semibold">Deals</span>
                  </Link>
                </div>

                <Link
                  href="#search-console"
                  className="mt-3.5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FBBF24] px-5 py-2.5 text-sm font-bold text-[#171717] shadow-sm transition-colors hover:bg-[#F59E0B]"
                >
                  <span>Get a Quick Trip Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>

            {/* Desktop Right Column: Floating Quick Trip Quote Card */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="hidden lg:col-span-5 lg:block"
            >
              <form
                onSubmit={handleQuoteSubmit}
                className="ml-auto max-w-[390px] rounded-2xl bg-white p-6 text-[#171717] shadow-2xl"
              >
                <div className="flex items-center gap-2.5 border-b border-[#F1F5F9] pb-3.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#D97706]">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-lg font-bold text-[#103B63]">
                    Get a Quick Trip Quote
                  </h2>
                </div>

                <div className="mt-4 space-y-3.5">
                  <div>
                    <label
                      htmlFor="hero-destination"
                      className="flex items-center gap-1.5 text-xs font-bold text-[#171717]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#1769AA]" />
                      <span>Where would you like to go?</span>
                    </label>
                    <input
                      id="hero-destination"
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="e.g. Kashmir, Coorg, Tirupati..."
                      className="mt-1.5 w-full rounded-xl border border-[#D0D5DD] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#667085] focus:border-[#1769AA] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-date"
                      className="flex items-center gap-1.5 text-xs font-bold text-[#171717]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#1769AA]" />
                      <span>When?</span>
                    </label>
                    <input
                      id="hero-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D0D5DD] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#1769AA] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-travellers"
                      className="flex items-center gap-1.5 text-xs font-bold text-[#171717]"
                    >
                      <Users className="h-3.5 w-3.5 text-[#1769AA]" />
                      <span>Travellers</span>
                    </label>
                    <select
                      id="hero-travellers"
                      value={travellers}
                      onChange={(e) => setTravellers(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D0D5DD] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#1769AA] focus:bg-white focus:outline-none"
                    >
                      <option value="">Choose travellers</option>
                      <option value="2 Travellers (Sedan)">
                        2 Travellers (Sedan)
                      </option>
                      <option value="3–7 Travellers (Innova Crysta)">
                        3–7 Travellers (Innova Crysta)
                      </option>
                      <option value="8–12 Travellers (Tempo Traveller)">
                        8–12 Travellers (Tempo Traveller)
                      </option>
                      <option value="13–17 Travellers (Force Urbania)">
                        13–17 Travellers (Force Urbania)
                      </option>
                      <option value="18–50 Group (Mini / Luxury Bus)">
                        18–50 Group (Mini / Luxury Bus)
                      </option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-1 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B4F9E] to-[#1769AA] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95"
                  >
                    <span>Get My Trip Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Trust Bar (matching reference) */}
      <div className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#F1F5F9] px-4 py-3 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 sm:py-4 lg:px-8">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3 py-2.5 sm:justify-center sm:px-4 sm:py-1"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#103B63] border border-[#E5E7EB]">
                  <Icon className="h-5 w-5 text-[#1769AA]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#171717] sm:text-sm">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[#667085] sm:text-xs">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
