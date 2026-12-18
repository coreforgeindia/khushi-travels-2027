"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Heart,
  MapPin,
} from "lucide-react";
import { MASTER_PACKAGES } from "@/data/masterCatalogue";
import { formatINR } from "@/lib/utils";

export function FeaturedTours() {
  const featured = MASTER_PACKAGES.slice(0, 8);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const scrollByCards = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.85;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      id="featured-tours"
      aria-label="Upcoming and featured tours"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-[#F5F8FC] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B45309]">
              <span className="h-px w-6 bg-[#D97706]" />
              <span>Explore Our Tours</span>
              <span className="h-px w-6 bg-[#D97706]" />
            </div>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0A2E4D] sm:text-4xl">
              Upcoming &amp;{" "}
              <span className="italic text-[#1769AA]">Featured</span> Tours
            </h2>
            <p className="mt-1.5 text-sm text-[#475467] sm:text-base">
              Handpicked holiday packages, pilgrimages and weekend getaways from
              Bengaluru.
            </p>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              aria-label="Scroll tours left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D0D5DD] bg-white text-[#103B63] shadow-2xs transition-colors hover:border-[#1769AA] hover:text-[#1769AA]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              aria-label="Scroll tours right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0066FF] text-white shadow-sm transition-colors hover:bg-[#0052CC]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Full-Bleed Image Cards Carousel */}
        <div
          ref={scrollRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const idx = Math.round(el.scrollLeft / 280);
            setActiveSlide(Math.min(Math.max(idx, 0), 2));
          }}
          className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 no-scrollbar sm:mx-0 sm:px-0"
        >
          {featured.map((tour, idx) => {
            const isLiked = !!liked[tour.id];
            return (
              <motion.article
                key={tour.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className={`group relative h-[370px] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#0A2E4D] shadow-md transition-shadow hover:shadow-xl sm:h-[390px] sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)] ${
                  idx === 0 ? "ring-2 ring-[#1769AA]/60" : ""
                }`}
              >
                <Image
                  src={tour.image}
                  alt={tour.imageAlt}
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 48vw, 24vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Rich dark gradient overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#04182B]/95 via-[#072642]/40 to-[#072642]/20"
                />

                {/* Top Badge + Wishlist Heart */}
                <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#103B63] shadow-sm">
                    <Calendar className="h-3 w-3 text-[#1769AA]" />
                    <span>
                      {tour.isSpecialDeparture
                        ? tour.departureDate
                        : tour.categoryLabel.split(" ")[0]}
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setLiked((prev) => ({ ...prev, [tour.id]: !prev[tour.id] }))
                    }
                    aria-label={`Save ${tour.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/35 bg-black/25 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-rose-500"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        isLiked ? "fill-rose-500 text-rose-500" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Bottom Details */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white">
                  <h3 className="line-clamp-2 text-lg font-bold leading-snug">
                    <Link
                      href={`/packages/${tour.slug}`}
                      className="hover:text-[#93C5FD]"
                    >
                      {tour.name}
                    </Link>
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-white/85">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-[#93C5FD]" />
                      {tour.duration}
                    </span>
                    <span className="text-white/40">|</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#93C5FD]" />
                      From Bengaluru
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/15 pt-3">
                    <div>
                      <p className="text-[10px] text-white/75">From</p>
                      <p className="text-base font-bold text-white">
                        {formatINR(tour.startingPrice)}
                        <span className="text-[10px] font-normal text-white/75">
                          {" "}
                          / {tour.priceUnit === "per person" ? "person" : "pkg"}
                        </span>
                      </p>
                    </div>

                    <Link
                      href={`/packages/${tour.slug}`}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        idx === 0
                          ? "bg-[#0066FF] text-white hover:bg-[#0052CC]"
                          : "border border-white/40 bg-white/15 text-white backdrop-blur-sm hover:bg-white hover:text-[#103B63]"
                      }`}
                    >
                      <span>View Trip</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Carousel Indicator Dots + View All Link */}
        <div className="mt-3 flex items-center justify-center gap-2">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className={`h-2 rounded-full transition-all ${
                activeSlide === dot
                  ? "w-5 bg-[#0066FF]"
                  : "w-2 bg-[#CBD5E1]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
