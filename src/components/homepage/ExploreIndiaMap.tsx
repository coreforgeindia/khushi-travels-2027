"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { INDIA_STATES } from "@/data/indiaStates";

export function ExploreIndiaMap() {
  const [selectedId, setSelectedId] = useState<string>("karnataka");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeState =
    INDIA_STATES.find((s) => s.id === selectedId) ?? INDIA_STATES[0];

  const hoveredState = hoveredId
    ? INDIA_STATES.find((s) => s.id === hoveredId)
    : null;

  return (
    <section
      id="explore-india"
      aria-label="Explore India state-wise interactive map"
      className="border-t border-[#E5E7EB] bg-[#F8FAFC] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive India SVG Map */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="relative mx-auto max-w-[420px]">
              {/* Mobile quick state chips */}
              <div className="-mx-2 mb-4 flex gap-1.5 overflow-x-auto px-2 pb-1 no-scrollbar lg:hidden">
                {INDIA_STATES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedId(st.id)}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      st.id === selectedId
                        ? "bg-[#103B63] text-white"
                        : "border border-[#E5E7EB] bg-white text-[#344054]"
                    }`}
                  >
                    {st.name}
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
                      onClick={() => setSelectedId(state.id)}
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

              <p className="mt-2 text-center text-xs text-[#667085]">
                Tap or hover any Indian state/region to view 5–10 top places
              </p>
            </div>
          </div>

          {/* Right: State Details + 5-10 Top Places */}
          <div className="order-1 lg:order-2 lg:col-span-7">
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
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-[#667085] border border-[#E5E7EB]">
                    {activeState.region}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#475467] sm:text-base">
                  {activeState.description}
                </p>

                {/* 5-10 Top Places Grid */}
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#103B63]">
                    Top Tourism Places in {activeState.name}
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                          <p className="truncate text-xs font-bold text-[#171717] sm:text-sm">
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
    </section>
  );
}
