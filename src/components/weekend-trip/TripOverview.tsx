"use client";

import { useState } from "react";

interface TripOverviewProps {
  summary: string;
  extended: string;
}

export function TripOverview({ summary, extended }: TripOverviewProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      aria-label="Trip overview"
      className="mt-7 rounded-2xl border border-[#1769AA]/12 bg-[#F5F8FC] p-5 sm:mt-8 sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-5 w-1.5 shrink-0 rounded-full bg-[#1769AA]"
        />
        <h2 className="text-lg font-bold text-[#171717] sm:text-xl">
          Trip Overview
        </h2>
      </div>

      <div className="mt-3.5 space-y-3 text-[15px] leading-[1.7] text-[#667085]">
        <p>{summary}</p>
        {expanded && extended ? <p>{extended}</p> : null}
      </div>

      {extended ? (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-3.5 inline-flex min-h-[38px] items-center text-[13px] font-semibold text-[#1769AA] transition-colors hover:text-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
        >
          {expanded ? "View Less" : "View More"}
        </button>
      ) : null}
    </section>
  );
}
