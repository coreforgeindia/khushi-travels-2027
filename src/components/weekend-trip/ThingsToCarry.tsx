"use client";

import { useState } from "react";
import type { TripThingsToCarry } from "@/types/weekendTrip";

interface ThingsToCarryProps {
  thingsToCarry: TripThingsToCarry;
}

const COLLAPSED_COUNT = 6;

export function ThingsToCarry({ thingsToCarry }: ThingsToCarryProps) {
  const [expanded, setExpanded] = useState(false);

  if (thingsToCarry.items.length === 0) {
    return null;
  }

  const hasMore = thingsToCarry.items.length > COLLAPSED_COUNT;
  const visibleItems = expanded
    ? thingsToCarry.items
    : thingsToCarry.items.slice(0, COLLAPSED_COUNT);

  return (
    <section aria-label="Things to carry">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-5 w-1.5 shrink-0 rounded-full bg-[#1769AA]"
          />
          <h2 className="text-lg font-bold text-[#171717] sm:text-xl">
            Things to carry
          </h2>
        </div>

        {thingsToCarry.isGenericRecommendation ? (
          <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-[#F5F8FC] px-3.5 py-1 text-xs font-medium text-[#103B63]">
            General Weekend Travel Packing Recommendations
          </span>
        ) : null}
      </div>

      {thingsToCarry.disclaimer ? (
        <p className="mt-2.5 text-[13px] leading-relaxed text-[#667085]">
          {thingsToCarry.disclaimer}
        </p>
      ) : null}

      <ul className="mt-4 space-y-2.5">
        {visibleItems.map((item, idx) => {
          const isLastCollapsedPreview =
            !expanded && hasMore && idx === visibleItems.length - 1;
          return (
            <li
              key={item}
              className={`flex items-start gap-3 text-[15px] leading-[1.65] ${
                isLastCollapsedPreview
                  ? "text-[#667085]/75"
                  : "text-[#171717]/90"
              }`}
            >
              <span
                aria-hidden="true"
                className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                  isLastCollapsedPreview ? "bg-[#667085]/60" : "bg-[#171717]"
                }`}
              />
              <span>{item}</span>
            </li>
          );
        })}
      </ul>

      {hasMore ? (
        <div className="mt-4 flex justify-center sm:justify-start">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex min-h-[38px] items-center text-[13px] font-semibold text-[#1769AA] transition-colors hover:text-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
          >
            {expanded ? "Read Less" : "Read More"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
