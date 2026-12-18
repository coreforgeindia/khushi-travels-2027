"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Hand,
  ListFilter,
  MapPin,
  Star,
  X,
} from "lucide-react";
import { INDIA_STATES } from "@/data/indiaStates";

export function ExploreIndiaMap() {
  const [selectedId, setSelectedId] = useState<string>("karnataka");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [placeIndex, setPlaceIndex] = useState(0);

  const activeState =
    INDIA_STATES.find((s) => s.id === selectedId) ?? INDIA_STATES[0];

  const hoveredState = hoveredId
    ? INDIA_STATES.find((s) => s.id === hoveredId)
    : null;

  const places = activeState.topPlaces;
  const activePlace = places[placeIndex % places.length] ?? places[0];

  const handleSelectState = (id: string, openSheetOnMobile = false) => {
    setSelectedId(id);
    setPlaceIndex(0);
    if (openSheetOnMobile) {
      setMobileSheetOpen(true);
    }
  };

  const handleNextPlace = () => {
    setPlaceIndex((prev) => (prev + 1) % places.length);
  };

  const handlePrevPlace = () => {
    setPlaceIndex((prev) => (prev - 1 + places.length) % places.length);
  };

  return (
    <section
      id="explore-india"
      aria-label="Explore India state-wise interactive map"
      className="border-t border-[#E5E7EB] bg-[#F8FAFC] py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Interactive India SVG Map (Full width on Mobile, Left Column on Desktop) */}
          <div className="lg:col-span-5">
            {/* Mobile Compact Header */}
            <div className="mb-3 lg:hidden">
              <span className="inline-block rounded-full bg-[#E8F2FB] px-2.5 py-0.5 text-[10px] font-semibold text-[#1769AA]">
                Pan-India Tourism Guide
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#103B63]">
                Explore India State-by-State
              </h2>
              <p className="mt-1 text-xs text-[#475467]">
                Tap any state to discover 5–10 must-visit places, images, and
                packages.
              </p>
              <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-[#103B63] px-3 py-1.5 text-[11px] font-semibold text-white shadow-xs">
                <Hand className="h-3.5 w-3.5 text-[#FDE047]" />
                <span>Tap a state to explore</span>
              </div>
            </div>

            <div className="relative mx-auto max-w-[340px] sm:max-w-[400px] lg:max-w-[420px]">
              {/* Mobile quick state chips */}
              <div className="-mx-2 mb-3 flex gap-1.5 overflow-x-auto px-2 pb-1 no-scrollbar lg:hidden">
                {INDIA_STATES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleSelectState(st.id, true)}
                    className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                      st.id === selectedId
                        ? "bg-[#103B63] text-white"
                        : "border border-[#E5E7EB] bg-white text-[#344054]"
                    }`}
                  >
                    {st.name.split(" (")[0]}
                  </button>
                ))}
              </div>

              <svg
                viewBox="35 35 720 845"
                role="img"
                aria-label="Interactive state-wise map of India"
                className="h-auto w-full drop-shadow-sm select-none"
              >
                {INDIA_STATES.map((state) => {
                  const isSelected = state.id === selectedId;
                  const isHovered = state.id === hoveredId;

                  return (
                    <g
                      key={state.id}
                      onClick={() => handleSelectState(state.id, true)}
                      onMouseEnter={() => setHoveredId(state.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="cursor-pointer"
                    >
                      <path
                        d={state.path}
                        fill={isSelected || isHovered ? "#FBBF24" : "#103B63"}
                        stroke="#FFFFFF"
                        strokeWidth={2.2}
                        strokeLinejoin="round"
                        className="transition-colors duration-200"
                      />
                    </g>
                  );
                })}

                {(hoveredState ?? activeState) ? (
                  <g
                    transform={`translate(${
                      (hoveredState ?? activeState).labelX
                    }, ${(hoveredState ?? activeState).labelY})`}
                    className="pointer-events-none"
                  >
                    <rect
                      x="-74"
                      y="-16"
                      width="148"
                      height="30"
                      rx="8"
                      fill="#FFFFFF"
                      stroke="#E5E7EB"
                      strokeWidth="1.5"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill="#171717"
                    >
                      {(hoveredState ?? activeState).name.split(" (")[0]}
                    </text>
                  </g>
                ) : null}
              </svg>

              <p className="mt-2 hidden text-center text-xs text-[#667085] lg:block">
                Tap or hover any Indian state/region to view 5–10 top places
              </p>
            </div>

            {/* Mobile quick preview strip below India map */}
            <div className="mt-4 lg:hidden">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#171717]">
                  Top Places in {activeState.name.split(" (")[0]}
                </p>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(true)}
                  className="text-xs font-semibold text-[#1769AA] underline"
                >
                  Open Explorer
                </button>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {activeState.topPlaces.slice(0, 3).map((pl, idx) => (
                  <button
                    key={pl.name}
                    type="button"
                    onClick={() => {
                      setPlaceIndex(idx);
                      setMobileSheetOpen(true);
                    }}
                    className="group text-left"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white shadow-2xs">
                      <Image
                        src={pl.image}
                        alt={pl.name}
                        fill
                        sizes="30vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-1 truncate text-[11px] font-semibold text-[#171717]">
                      {pl.name}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Right Column: State Details + 5-10 Top Places (hidden on mobile in favor of bottom sheet) */}
          <div className="hidden lg:col-span-7 lg:block">
            <span className="inline-block rounded-full bg-[#E8F2FB] px-3 py-1 text-xs font-semibold text-[#1769AA]">
              Pan-India Tourism Guide
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#103B63] sm:text-4xl">
              Explore India State-by-State
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeState.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="mt-4"
              >
                <div className="flex items-center gap-2 text-[#171717]">
                  <MapPin
                    className="h-5 w-5 shrink-0 text-[#1769AA]"
                    aria-hidden="true"
                  />
                  <h3 className="text-xl font-bold sm:text-2xl">
                    {activeState.name}
                  </h3>
                  <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-xs font-medium text-[#667085]">
                    {activeState.region}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#475467] sm:text-base">
                  {activeState.description}
                </p>

                {/* Two Side-by-Side Rounded State Photos (matching Karnataka Map) */}
                <div className="mt-5 grid grid-cols-2 gap-4">
                  {activeState.images.map((img) => (
                    <div
                      key={img.src + img.alt}
                      className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-sm"
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="280px"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#103B63]">
                    Top Tourism Places in {activeState.name}
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    {activeState.topPlaces.map((place) => (
                      <div
                        key={place.name}
                        className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white p-2.5 shadow-2xs"
                      >
                        <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-[#F5F8FC]">
                          <Image
                            src={place.image}
                            alt={place.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#171717]">
                            {place.name}
                          </p>
                          <p className="line-clamp-1 text-[11px] text-[#667085]">
                            {place.highlight}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/india/${activeState.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1769AA] px-6 py-2.5 text-sm font-semibold text-white shadow-2xs transition-colors hover:bg-[#103B63]"
                  >
                    <span>Explore {activeState.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/blog"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D0D5DD] bg-white px-5 py-2.5 text-sm font-semibold text-[#171717] hover:border-[#1769AA] hover:text-[#1769AA]"
                  >
                    <span>2027 Travel Blogs</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet Place Explorer */}
      <AnimatePresence>
        {mobileSheetOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSheetOpen(false)}
            className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-[2px] lg:hidden"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-3xl bg-white p-4 pb-6 shadow-2xl"
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#D0D5DD]" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-[#1769AA]" />
                  <h3 className="text-lg font-bold text-[#171717]">
                    {activeState.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label="Close state explorer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F9] text-[#475467]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Place Carousel */}
              <div className="relative mt-3 aspect-[16/9] overflow-hidden rounded-2xl bg-[#F5F8FC]">
                <Image
                  src={activePlace.image}
                  alt={activePlace.name}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />

                <button
                  type="button"
                  onClick={handlePrevPlace}
                  aria-label="Previous place"
                  className="absolute top-1/2 left-2.5 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-md"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextPlace}
                  aria-label="Next place"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-md"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5">
                  {places.map((p, i) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setPlaceIndex(i)}
                      aria-label={`View ${p.name}`}
                      className={`h-2 rounded-full transition-all ${
                        i === placeIndex % places.length
                          ? "w-5 bg-white"
                          : "w-2 bg-white/55"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-3.5">
                <h4 className="text-base font-bold text-[#171717]">
                  {activePlace.name}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#475467]">
                  {activePlace.highlight}
                </p>

                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#F1F5F9] pt-3 text-[11px]">
                  <div className="flex items-start gap-1.5">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1769AA]" />
                    <div>
                      <p className="font-semibold text-[#171717]">Best Time</p>
                      <p className="text-[#667085]">Seasonal</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1769AA]" />
                    <div>
                      <p className="font-semibold text-[#171717]">Region</p>
                      <p className="text-[#667085]">{activeState.region}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Star className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1769AA]" />
                    <div>
                      <p className="font-semibold text-[#171717]">Ideal For</p>
                      <p className="text-[#667085]">Holidays &amp; Tours</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleNextPlace}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#103B63] px-3 py-2.5 text-xs font-semibold text-white"
                >
                  <span>Next Place</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <Link
                  href={`/india/${activeState.id}`}
                  onClick={() => setMobileSheetOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#D0D5DD] bg-white px-3 py-2.5 text-xs font-semibold text-[#171717]"
                >
                  <ListFilter className="h-3.5 w-3.5" />
                  <span>View All in {activeState.name.split(" (")[0]}</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
