"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerCard, StaggerGrid } from "@/components/shared/MotionPrimitives";
import { MASTER_PACKAGES } from "@/data/masterCatalogue";
import { formatINR } from "@/lib/utils";

export function FeaturedTours() {
  const featured = MASTER_PACKAGES.slice(0, 8);

  return (
    <section
      id="featured-tours"
      aria-label="Upcoming and featured tours"
      className="bg-white py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Upcoming & Featured Tours"
          actionLabel="View All Packages"
          actionHref="/packages"
        />

        <StaggerGrid className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:mt-10 lg:grid-cols-4">
          {featured.map((tour) => (
            <StaggerCard key={tour.id} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-200 hover:border-[#1769AA]/45 hover:shadow-lg">
                <Link
                  href={`/packages/${tour.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F8FC] sm:aspect-[4/3]"
                >
                  <Image
                    src={tour.image}
                    alt={tour.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#103B63]/60 via-transparent to-transparent"
                  />
                  {tour.isSpecialDeparture ? (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#F97316] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>{tour.departureDate}</span>
                    </span>
                  ) : (
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#103B63] shadow-sm">
                      {tour.categoryLabel}
                    </span>
                  )}
                  <span className="absolute right-3 bottom-2.5 rounded-lg bg-[#0B2946]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {tour.duration}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="text-base font-bold leading-snug text-[#171717] transition-colors group-hover:text-[#1769AA] sm:text-lg">
                    <Link href={`/packages/${tour.slug}`}>{tour.name}</Link>
                  </h3>

                  <div className="mt-3 space-y-1.5 border-t border-[#F1F5F9] pt-3 text-xs text-[#667085] sm:text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-[#1769AA]"
                        aria-hidden="true"
                      />
                      <span>From Bangalore • {tour.distanceKm}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock
                        className="h-3.5 w-3.5 shrink-0 text-[#1769AA]"
                        aria-hidden="true"
                      />
                      <span>{tour.bestTime}</span>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#E5E7EB] pt-3.5 mt-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-[#667085]">
                        {tour.priceUnit}
                      </p>
                      <p className="text-base font-bold text-[#103B63]">
                        {formatINR(tour.startingPrice)}
                      </p>
                    </div>

                    <Link
                      href={`/packages/${tour.slug}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#1769AA] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
                    >
                      <span>View Trip</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
