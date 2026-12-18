"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import type { WeekendPackageDestination } from "@/data/weekendPackages";
import { cn } from "@/lib/utils";

export const WEEKEND_CATEGORIES = [
  "All Destinations",
  "Hill Stations",
  "Beaches",
  "Adventure",
  "Heritage",
  "Pilgrimage",
] as const;

export type WeekendCategory = (typeof WEEKEND_CATEGORIES)[number];

type FilterCategory = Exclude<WeekendCategory, "All Destinations">;

/**
 * Maps each destination slug to verified itinerary themes present in the weekend packages dataset.
 */
const DESTINATION_CATEGORIES: Record<string, readonly FilterCategory[]> = {
  coorg: ["Hill Stations"],
  gokarna: ["Beaches", "Adventure"],
  kodaikanal: ["Hill Stations"],
  chikmagalur: ["Hill Stations", "Adventure"],
  ooty: ["Hill Stations"],
  wayanad: ["Hill Stations"],
  hampi: ["Heritage", "Pilgrimage"],
  dandeli: ["Adventure"],
  sakleshpur: ["Hill Stations", "Adventure", "Heritage"],
  pondicherry: ["Beaches", "Heritage"],
  munnar: ["Hill Stations"],
  thekkady: ["Hill Stations", "Adventure"],
  yercaud: ["Hill Stations"],
  gandikota: ["Adventure", "Heritage"],
  "horsley-hills": ["Hill Stations", "Adventure"],
  "lepakshi-adiyogi": ["Heritage", "Pilgrimage"],
  goa: ["Beaches", "Heritage"],
  "tirupati-vellore": ["Pilgrimage"],
};

/**
 * Replaces the two homepage oval split-collages with seamless full-frame single photos
 * for rectangular 4:5 cards while keeping homepage destination data unchanged.
 */
const INDEX_CARD_MEDIA_OVERRIDES: Record<
  string,
  { src: string; alt: string }
> = {
  "lepakshi-adiyogi": {
    src: "/images/weekend-packages/lepakshi-adiyogi/lepakshee-nandi.jpg",
    alt: "Sunlit carved stone colonnade and monolithic Nandi heritage pillars at Lepakshi",
  },
  "tirupati-vellore": {
    src: "/images/weekend-packages/tirupati-vellore/tirumala.jpg",
    alt: "Tirumala Sri Venkateswara Temple gopuram against misty Tirupati hills",
  },
};

interface WeekendDestinationsExplorerProps {
  destinations: WeekendPackageDestination[];
}

export function WeekendDestinationsExplorer({
  destinations,
}: WeekendDestinationsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<WeekendCategory>("All Destinations");

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilter =
    normalizedQuery.length > 0 || selectedCategory !== "All Destinations";

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesName =
        normalizedQuery.length === 0 ||
        destination.name.toLowerCase().includes(normalizedQuery);

      if (!matchesName) return false;
      if (selectedCategory === "All Destinations") return true;

      const assigned = DESTINATION_CATEGORIES[destination.slug] ?? [];
      return assigned.includes(selectedCategory);
    });
  }, [destinations, normalizedQuery, selectedCategory]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("All Destinations");
  };

  return (
    <section
      aria-labelledby="explore-getaways-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Prominent Left-Aligned Section Heading */}
        <div className="max-w-2xl">
          <h2
            id="explore-getaways-heading"
            className="text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl lg:text-[2rem] lg:leading-[1.2]"
          >
            Explore Weekend Getaways
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.65] text-[#667085] sm:text-base">
            Discover beautiful destinations for your next escape from
            Bengaluru.
          </p>
        </div>

        {/* Search Field & Category Filters */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="weekend-destination-search" className="sr-only">
              Search weekend destinations by name
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
            <input
              id="weekend-destination-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search destinations..."
              className="min-h-[44px] w-full rounded-xl border border-[#E5E7EB] bg-white pr-10 pl-10 text-sm text-[#171717] placeholder:text-[#667085] shadow-2xs transition-colors focus:border-[#1769AA] focus:outline-2 focus:outline-offset-0 focus:outline-[#1769AA]/30"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear destination search"
                className="absolute top-1/2 right-1.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#667085] transition-colors hover:bg-[#F5F8FC] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1769AA]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter destinations by category"
            className="flex flex-wrap items-center gap-2"
          >
            {WEEKEND_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "inline-flex min-h-[40px] items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] motion-reduce:transition-none",
                    isSelected
                      ? "border-[#1769AA] bg-[#1769AA] text-white shadow-2xs"
                      : "border-[#E5E7EB] bg-white text-[#171717] hover:border-[#1769AA]/50 hover:bg-[#F5F8FC] hover:text-[#103B63]"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Summary & Optional Quick Reset */}
        <div
          aria-live="polite"
          className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#667085]"
        >
          <p>
            Showing{" "}
            <span className="font-semibold text-[#171717]">
              {filteredDestinations.length}
            </span>{" "}
            {filteredDestinations.length === 1
              ? "destination"
              : "destinations"}
            {selectedCategory !== "All Destinations"
              ? ` in ${selectedCategory}`
              : ""}
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleReset}
              className="font-medium text-[#1769AA] transition-colors hover:text-[#103B63] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Card Grid or Empty State */}
        {filteredDestinations.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDestinations.map((destination, index) => {
              const cardMedia = INDEX_CARD_MEDIA_OVERRIDES[destination.slug];
              return (
                <Link
                  key={destination.id}
                  href={destination.href}
                  className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[16px] border border-[#E5E7EB] bg-[#103B63] shadow-xs transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <Image
                    src={cardMedia?.src ?? destination.image}
                    alt={cardMedia?.alt ?? destination.imageAlt}
                    fill
                    priority={index < 4}
                    sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 36px), (max-width: 1279px) calc(33vw - 40px), 302px"
                    className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#0A1F33]/90 via-[#0A1F33]/45 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-start p-5">
                    <h3 className="text-[20px] font-bold leading-[1.25] tracking-tight text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
                      {destination.name}
                    </h3>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/90 transition-colors duration-200 group-hover:text-white motion-reduce:transition-none">
                      <span>Explore Trip</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F5F8FC] px-6 py-12 text-center">
            <h3 className="text-lg font-semibold text-[#171717]">
              No destinations found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#667085]">
              No weekend destinations matched your current search or category
              selection. Clear your filters to view all 18 weekend trips from
              Bengaluru.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#1769AA] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
            >
              Clear Search &amp; Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
