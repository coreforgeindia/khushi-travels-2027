"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CalendarClock,
  Compass,
  IndianRupee,
  MapPin,
  RotateCcw,
  Search,
} from "lucide-react";
import { SEARCH_OPTIONS } from "@/lib/constants";
import { getWhatsAppEnquiryUrl } from "@/lib/utils";
import type { SearchFilters } from "@/types";

interface SearchConsoleProps {
  /**
   * Optional handler designed for future Supabase-backed package queries.
   */
  onSearchSubmit?: (filters: SearchFilters) => void;
}

const INITIAL_FILTERS: SearchFilters = {
  destination: "",
  category: "",
  duration: "",
  budget: "",
};

export function SearchConsole({ onSearchSubmit }: SearchConsoleProps) {
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [submittedFilters, setSubmittedFilters] =
    useState<SearchFilters | null>(null);

  useEffect(() => {
    const handleExternalSearch = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const query = customEvent.detail?.trim().toLowerCase();
      if (!query) return;

      const matched = SEARCH_OPTIONS.destinations.find((dest) =>
        dest.toLowerCase().includes(query)
      );

      if (matched) {
        const nextFilters = { ...INITIAL_FILTERS, destination: matched };
        setFilters(nextFilters);
        setSubmittedFilters(nextFilters);
        onSearchSubmit?.(nextFilters);
      }
    };

    window.addEventListener("khushi:search-query", handleExternalSearch);
    return () => {
      window.removeEventListener("khushi:search-query", handleExternalSearch);
    };
  }, [onSearchSubmit]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedFilters(filters);
    onSearchSubmit?.(filters);
  };

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    setSubmittedFilters(null);
  };

  const activeSelectionSummary = submittedFilters
    ? [
        submittedFilters.destination && `Destination: ${submittedFilters.destination}`,
        submittedFilters.category && `Category: ${submittedFilters.category}`,
        submittedFilters.duration && `Duration: ${submittedFilters.duration}`,
        submittedFilters.budget && `Budget: ${submittedFilters.budget}`,
      ].filter(Boolean)
    : [];

  const whatsappSummaryMessage = submittedFilters
    ? `Hello Khushi Tours And Travels, I am looking for a domestic tour package${
        activeSelectionSummary.length > 0
          ? ` (${activeSelectionSummary.join(", ")})`
          : ""
      }. Please share available options.`
    : undefined;

  return (
    <section
      id="search-console"
      aria-label="Travel package search"
      className="relative z-20 mx-auto mt-2 max-w-7xl px-4 pb-8 sm:mt-4 sm:px-6 sm:pb-12 lg:px-8"
    >
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-lg shadow-[#103B63]/8 sm:p-6 lg:p-7">
        <div className="mb-4 flex flex-col gap-1 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-5 w-1 rounded-full bg-[#1769AA]"
            />
            <h2 className="text-base font-bold text-[#171717] sm:text-lg">
              Find Your Domestic Holiday
            </h2>
          </div>
          <p className="text-xs text-[#667085]">
            Select your preferences to preview search filters
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
        >
          {/* Destination */}
          <div className="lg:col-span-3">
            <label
              htmlFor="search-destination"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#171717]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#1769AA]" aria-hidden="true" />
              <span>Destination</span>
            </label>
            <select
              id="search-destination"
              name="destination"
              value={filters.destination}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, destination: e.target.value }))
              }
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-[#F5F8FC] px-3.5 text-sm text-[#171717] transition-colors focus:border-[#1769AA] focus:bg-white focus:outline-none"
            >
              <option value="">All Indian Destinations</option>
              {SEARCH_OPTIONS.destinations.map((dest) => (
                <option key={dest} value={dest}>
                  {dest}
                </option>
              ))}
            </select>
          </div>

          {/* Travel Category */}
          <div className="lg:col-span-3">
            <label
              htmlFor="search-category"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#171717]"
            >
              <Compass className="h-3.5 w-3.5 text-[#1769AA]" aria-hidden="true" />
              <span>Travel Category</span>
            </label>
            <select
              id="search-category"
              name="category"
              value={filters.category}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, category: e.target.value }))
              }
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-[#F5F8FC] px-3.5 text-sm text-[#171717] transition-colors focus:border-[#1769AA] focus:bg-white focus:outline-none"
            >
              <option value="">Any Category</option>
              {SEARCH_OPTIONS.categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Duration */}
          <div className="lg:col-span-2">
            <label
              htmlFor="search-duration"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#171717]"
            >
              <CalendarClock
                className="h-3.5 w-3.5 text-[#1769AA]"
                aria-hidden="true"
              />
              <span>Duration</span>
            </label>
            <select
              id="search-duration"
              name="duration"
              value={filters.duration}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, duration: e.target.value }))
              }
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-[#F5F8FC] px-3.5 text-sm text-[#171717] transition-colors focus:border-[#1769AA] focus:bg-white focus:outline-none"
            >
              <option value="">Any Duration</option>
              {SEARCH_OPTIONS.durations.map((dur) => (
                <option key={dur} value={dur}>
                  {dur}
                </option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div className="lg:col-span-2">
            <label
              htmlFor="search-budget"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#171717]"
            >
              <IndianRupee
                className="h-3.5 w-3.5 text-[#1769AA]"
                aria-hidden="true"
              />
              <span>Budget</span>
            </label>
            <select
              id="search-budget"
              name="budget"
              value={filters.budget}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, budget: e.target.value }))
              }
              className="min-h-[48px] w-full rounded-xl border border-[#E5E7EB] bg-[#F5F8FC] px-3.5 text-sm text-[#171717] transition-colors focus:border-[#1769AA] focus:bg-white focus:outline-none"
            >
              <option value="">Any Budget</option>
              {SEARCH_OPTIONS.budgets.map((budget) => (
                <option key={budget} value={budget}>
                  {budget}
                </option>
              ))}
            </select>
          </div>

          {/* Search Action */}
          <div className="sm:col-span-2 lg:col-span-2">
            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1769AA] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
            >
              <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Search Packages</span>
            </button>
          </div>
        </form>

        {/* Transparent filter feedback without fabricating package results */}
        {submittedFilters ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 flex flex-col gap-3 rounded-xl border border-[#1769AA]/20 bg-[#F5F8FC] p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="text-sm text-[#171717]">
              <p className="font-semibold text-[#103B63]">
                {activeSelectionSummary.length > 0
                  ? `Search criteria captured: ${activeSelectionSummary.join(" · ")}`
                  : "All domestic travel preferences selected."}
              </p>
              <p className="mt-0.5 text-xs text-[#667085]">
                Live package filtering will connect to the tour catalogue once
                verified package records are added.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={getWhatsAppEnquiryUrl(whatsappSummaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#1769AA] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#103B63]"
              >
                Ask on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-medium text-[#171717] transition-colors hover:bg-[#F5F8FC]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
