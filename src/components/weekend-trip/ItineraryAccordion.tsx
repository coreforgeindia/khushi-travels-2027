"use client";

import { useState } from "react";
import { BedDouble, ChevronDown, Route, Utensils } from "lucide-react";
import type { TripDay } from "@/types/weekendTrip";

interface ItineraryAccordionProps {
  days: TripDay[];
}

export function ItineraryAccordion({ days }: ItineraryAccordionProps) {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const allExpanded = days.length > 0 && openIndices.length === days.length;

  const toggleDay = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIndices([]);
    } else {
      setOpenIndices(days.map((_, idx) => idx));
    }
  };

  return (
    <section aria-label="Day-wise itinerary">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-5 w-1.5 shrink-0 rounded-full bg-[#1769AA]"
          />
          <h2 className="text-lg font-bold text-[#171717] sm:text-xl">
            Itinerary :
          </h2>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex min-h-[38px] items-center text-[13px] font-semibold text-[#1769AA] transition-colors hover:text-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
        >
          {allExpanded ? "Collapse All" : "Expand All"}
        </button>
      </div>

      <div className="mt-5 space-y-3.5">
        {days.map((day, idx) => {
          const isOpen = openIndices.includes(idx);
          const panelId = `itinerary-day-panel-${day.dayNumber}`;
          const triggerId = `itinerary-day-trigger-${day.dayNumber}`;

          return (
            <div
              key={`${day.dayBadge}-${day.title}`}
              className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition-colors hover:border-[#1769AA]/40"
            >
              <h3>
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => toggleDay(idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#F5F8FC]/60 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1769AA] sm:px-5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0 rounded-md border border-[#E5E7EB] bg-[#F5F8FC] px-3 py-1 text-[13px] font-bold text-[#1769AA]">
                      {day.dayBadge}
                    </span>
                    <span className="text-[15px] font-semibold text-[#171717] sm:text-base">
                      {day.title}
                    </span>
                  </div>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#667085] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#1769AA]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              {isOpen ? (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="border-t border-[#E5E7EB] bg-[#F5F8FC]/45 px-4 py-5 sm:px-5"
                >
                  {day.route ? (
                    <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-[13px] leading-relaxed font-medium text-[#103B63]">
                      <Route
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold">Route:</strong>{" "}
                        {day.route}
                      </span>
                    </div>
                  ) : null}

                  <ul className="space-y-2.5">
                    {day.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#171717]/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1769AA]"
                        />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>

                  {day.notes ? (
                    <p className="mt-4 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-[13px] leading-relaxed text-[#667085]">
                      {day.notes}
                    </p>
                  ) : null}

                  {day.stay || day.meals ? (
                    <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#E5E7EB] pt-4">
                      {day.stay ? (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-[13px] font-medium text-[#171717]">
                          <BedDouble
                            className="h-4 w-4 text-[#1769AA]"
                            aria-hidden="true"
                          />
                          <span>Stay: {day.stay}</span>
                        </span>
                      ) : null}
                      {day.meals ? (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-[13px] font-medium text-[#171717]">
                          <Utensils
                            className="h-4 w-4 text-[#1769AA]"
                            aria-hidden="true"
                          />
                          <span>Meals: {day.meals}</span>
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
