"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { KARNATAKA_DISTRICTS } from "@/data/karnatakaDistricts";

export function ExploreKarnatakaMap() {
  const [selectedId, setSelectedId] = useState<string>("mysuru");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeDistrict =
    KARNATAKA_DISTRICTS.find((d) => d.id === selectedId) ??
    KARNATAKA_DISTRICTS[0];

  const hoveredDistrict = hoveredId
    ? KARNATAKA_DISTRICTS.find((d) => d.id === hoveredId)
    : null;

  return (
    <section
      id="explore-karnataka"
      aria-label="Explore Karnataka interactive district map"
      className="border-t border-[#E5E7EB] bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: District Details + 2 Photos + View More */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight text-[#0D4A3E] sm:text-4xl">
              Explore Karnataka
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDistrict.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="mt-5"
              >
                <div className="flex items-center gap-2 text-[#171717]">
                  <MapPin
                    className="h-5 w-5 shrink-0 text-[#0D4A3E]"
                    aria-hidden="true"
                  />
                  <h3 className="text-xl font-bold sm:text-2xl">
                    {activeDistrict.name}
                  </h3>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#475467] sm:text-base">
                  {activeDistrict.description}
                </p>

                {/* Two Side-by-Side Rounded District Photos */}
                <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-4">
                  {activeDistrict.images.map((img) => (
                    <div
                      key={img.src + img.alt}
                      className="relative aspect-square overflow-hidden rounded-2xl bg-[#F5F8FC] shadow-sm"
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 46vw, 280px"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>

                {/* 4-5 Top Tourism Places in Selected District */}
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0D4A3E]">
                    Top Tourism Places in {activeDistrict.name.split(" (")[0]}
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeDistrict.topPlaces.map((place) => (
                      <div
                        key={place.name}
                        className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-2"
                      >
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white">
                          <Image
                            src={place.image}
                            alt={place.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-[#171717]">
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
                    href={`/karnataka/${activeDistrict.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D0D5DD] bg-white px-6 py-2.5 text-sm font-semibold text-[#171717] shadow-2xs transition-all hover:border-[#0D4A3E] hover:bg-[#0D4A3E] hover:text-white"
                  >
                    <span>View More</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/fleet"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1769AA] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103B63]"
                  >
                    <span>Rent Karnataka Vehicle</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Interactive Karnataka SVG Map */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[440px]">
              {/* Mobile quick district selector chips */}
              <div className="-mx-2 mb-4 flex gap-1.5 overflow-x-auto px-2 pb-1 no-scrollbar lg:hidden">
                {KARNATAKA_DISTRICTS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedId(d.id)}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      d.id === selectedId
                        ? "bg-[#0D4A3E] text-white"
                        : "border border-[#E5E7EB] bg-[#F8FAFC] text-[#344054]"
                    }`}
                  >
                    {d.name.split(" (")[0]}
                  </button>
                ))}
              </div>

              <svg
                viewBox="35 20 630 990"
                role="img"
                aria-label="Interactive map of all 31 Karnataka districts"
                className="h-auto w-full drop-shadow-sm select-none"
              >
                {KARNATAKA_DISTRICTS.map((district) => {
                  const isSelected = district.id === selectedId;
                  const isHovered = district.id === hoveredId;

                  return (
                    <g
                      key={district.id}
                      onClick={() => setSelectedId(district.id)}
                      onMouseEnter={() => setHoveredId(district.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="cursor-pointer"
                    >
                      <path
                        d={district.path}
                        fill={
                          isSelected || isHovered ? "#FBBF24" : "#0D4A3E"
                        }
                        stroke="#FFFFFF"
                        strokeWidth={2}
                        strokeLinejoin="round"
                        className="transition-colors duration-200"
                      />
                    </g>
                  );
                })}

                {/* Floating label pill for hovered or selected district */}
                {(hoveredDistrict ?? activeDistrict) ? (
                  <g
                    transform={`translate(${
                      (hoveredDistrict ?? activeDistrict).labelX
                    }, ${(hoveredDistrict ?? activeDistrict).labelY})`}
                    className="pointer-events-none"
                  >
                    <rect
                      x="-64"
                      y="-16"
                      width="128"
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
                      {(hoveredDistrict ?? activeDistrict).name.split(" (")[0]}
                    </text>
                  </g>
                ) : null}
              </svg>

              <p className="mt-2 text-center text-xs text-[#667085]">
                Tap or hover any Karnataka district on the map to explore
                highlights &amp; packages
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
