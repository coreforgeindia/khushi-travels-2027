"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Sparkles } from "lucide-react";
import { StaggerCard, StaggerGrid } from "@/components/shared/MotionPrimitives";
import { MASTER_PACKAGES, PACKAGE_TIERS } from "@/data/masterCatalogue";
import { formatINR } from "@/lib/utils";

const CATEGORIES = [
  { id: "all", label: "All Packages" },
  { id: "holiday", label: "Holiday" },
  { id: "pilgrimage", label: "Pilgrimage" },
  { id: "wildlife", label: "Wildlife & Adventure" },
  { id: "special", label: "Special Departure" },
] as const;

export function PackagesExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filtered =
    selectedCategory === "all"
      ? MASTER_PACKAGES
      : MASTER_PACKAGES.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-12">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                active
                  ? "bg-[#1769AA] text-white shadow-sm"
                  : "border border-[#E5E7EB] bg-white text-[#475467] hover:border-[#1769AA]/40 hover:text-[#1769AA]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
        <Link
          href="/weekend-packages"
          className="rounded-full border border-[#1769AA]/30 bg-[#EEF5FC] px-4 py-2 text-xs font-semibold text-[#1769AA] transition-colors hover:bg-[#1769AA] hover:text-white sm:text-sm"
        >
          18 Weekend Trips &rarr;
        </Link>
      </div>

      {/* Package Cards */}
      <StaggerGrid
        key={selectedCategory}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
      >
        {filtered.map((pkg) => (
          <StaggerCard key={pkg.id} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all hover:border-[#1769AA]/40 hover:shadow-lg">
              <Link
                href={`/packages/${pkg.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F8FC]"
              >
                <Image
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B2946]/60 via-transparent to-transparent"
                />
                {pkg.isSpecialDeparture ? (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#F97316] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{pkg.departureDate}</span>
                  </span>
                ) : (
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#103B63] shadow-sm">
                    {pkg.categoryLabel}
                  </span>
                )}
                <span className="absolute right-3 bottom-2.5 rounded-lg bg-[#0B2946]/80 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {pkg.duration}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-bold leading-snug text-[#171717] group-hover:text-[#1769AA]">
                  <Link href={`/packages/${pkg.slug}`}>{pkg.name}</Link>
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-[#475467]">
                  {pkg.summary}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-[#F1F5F9] pt-3 text-xs text-[#667085] sm:text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#1769AA]" aria-hidden="true" />
                    <span>{pkg.distanceKm} from Bangalore</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#1769AA]" aria-hidden="true" />
                    <span>Best time: {pkg.bestTime}</span>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4 mt-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-[#667085]">
                      {pkg.priceUnit}
                    </p>
                    <p className="text-lg font-bold text-[#103B63]">
                      {formatINR(pkg.startingPrice)}
                    </p>
                  </div>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#1769AA] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#103B63]"
                  >
                    <span>Itinerary</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </StaggerCard>
        ))}
      </StaggerGrid>

      {/* Silver / Gold / Platinum Tiers */}
      <section
        aria-label="Package tiers"
        className="rounded-3xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 sm:p-8"
      >
        <h2 className="text-xl font-bold text-[#103B63] sm:text-2xl">
          Choose Your Package Tier: Silver, Gold or Platinum
        </h2>
        <p className="mt-1.5 text-sm text-[#667085]">
          Every destination can be tailored to your preferred comfort level.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PACKAGE_TIERS.map((tier) => (
            <div
              key={tier.name}
              className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs"
            >
              <span className="w-fit rounded-full bg-[#E8F2FB] px-3 py-1 text-[11px] font-semibold text-[#1769AA]">
                {tier.badge}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#171717]">
                {tier.name}
              </h3>
              <p className="text-xs font-medium text-[#667085]">
                {tier.subtitle}
              </p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-[#344054]">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1769AA]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-[#F1F5F9] pt-3 text-xs text-[#667085]">
                Note: {tier.notIncluded}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
