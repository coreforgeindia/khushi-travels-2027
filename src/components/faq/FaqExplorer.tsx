"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { ALL_200_FAQS, FAQ_CATEGORIES } from "@/data/faqs200";

export function FaqExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<number | null>(1);

  const filtered = ALL_200_FAQS.filter((item) => {
    const matchesCat =
      selectedCategory === "All" || item.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-8">
      {/* Search & Category Filter */}
      <div className="space-y-4 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:p-6">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 200 FAQs (e.g. Tempo Traveller, Urbania, Coorg, 300 km, Tirupati, refund)..."
            aria-label="Search 200 FAQs"
            className="w-full rounded-xl border border-[#D0D5DD] bg-white py-3 pr-4 pl-10 text-sm text-[#171717] placeholder:text-[#667085] focus:border-[#1769AA] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === "All"
                ? "bg-[#1769AA] text-white"
                : "border border-[#E5E7EB] bg-white text-[#475467] hover:border-[#1769AA]/40"
            }`}
          >
            All ({ALL_200_FAQS.length})
          </button>
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-[#1769AA] text-white"
                  : "border border-[#E5E7EB] bg-white text-[#475467] hover:border-[#1769AA]/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs font-medium text-[#667085] sm:text-sm">
        Showing <strong className="text-[#103B63]">{filtered.length}</strong>{" "}
        questions
      </p>

      {/* Accordion List */}
      <div className="space-y-2.5">
        {filtered.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xs"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#171717] hover:bg-[#F8FAFC] sm:px-6 sm:text-base"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 rounded-md bg-[#EEF5FC] px-2 py-0.5 text-[11px] font-bold text-[#1769AA]">
                    #{faq.id}
                  </span>
                  <span>{faq.question}</span>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#1769AA] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen ? (
                <div className="border-t border-[#F1F5F9] bg-[#F8FAFC]/60 px-5 py-4 text-sm leading-relaxed text-[#475467] sm:px-6">
                  <span className="mb-1.5 inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#1769AA] border border-[#E5E7EB]">
                    {faq.category}
                  </span>
                  <p>{faq.answer}</p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
