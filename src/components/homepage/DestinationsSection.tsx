"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerCard, StaggerGrid } from "@/components/shared/MotionPrimitives";
import { MASTER_DESTINATIONS } from "@/data/masterCatalogue";

export function DestinationsSection() {
  return (
    <section
      id="destinations"
      aria-label="Popular destinations"
      className="border-t border-[#E5E7EB] bg-white py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Popular Destinations"
          actionLabel="Explore All Destinations"
          actionHref="/destinations"
        />

        <StaggerGrid className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {MASTER_DESTINATIONS.slice(0, 6).map((destination) => (
            <StaggerCard key={destination.id}>
              <Link
                href={`/destinations/${destination.slug}`}
                className="group relative block aspect-[16/11] overflow-hidden rounded-2xl bg-[#103B63] shadow-sm transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] sm:aspect-[4/3]"
              >
                <Image
                  src={destination.image}
                  alt={destination.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle dark gradient at the bottom */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B2946]/90 via-[#171717]/30 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#93C5FD] sm:text-xs">
                      {destination.region}
                    </p>
                    <h3 className="mt-0.5 text-xl font-bold text-white sm:text-2xl">
                      {destination.name}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs font-medium text-white/90">
                      {destination.topAttractions.slice(0, 3).join(" • ")}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:border-[#1769AA] group-hover:bg-[#1769AA]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
