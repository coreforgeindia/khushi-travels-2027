"use client";

import { useState } from "react";
import { CheckCircle2, Info, MessageCircle, XCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { cn, getWhatsAppEnquiryUrl } from "@/lib/utils";

interface InclusionExclusionTabsProps {
  tripName: string;
  inclusions: string[];
  exclusions: string[];
  bookingNote?: string;
}

export function InclusionExclusionTabs({
  tripName,
  inclusions,
  exclusions,
  bookingNote,
}: InclusionExclusionTabsProps) {
  const [activeTab, setActiveTab] = useState<"inclusions" | "exclusions">(
    "inclusions"
  );

  const whatsappUrl = getWhatsAppEnquiryUrl(
    `Hello ${SITE_CONFIG.brandName}, please share complete inclusions, exclusions, and pricing details for the ${tripName} weekend trip.`
  );

  const items = activeTab === "inclusions" ? inclusions : exclusions;

  return (
    <section aria-label="Inclusions and exclusions">
      {/* Pill Tab Header matching reference design */}
      <div
        role="tablist"
        aria-label="Inclusions and Exclusions"
        className="flex items-center gap-4"
      >
        <button
          id="tab-inclusions"
          type="button"
          role="tab"
          aria-selected={activeTab === "inclusions"}
          aria-controls="panel-inclusions"
          onClick={() => setActiveTab("inclusions")}
          className={cn(
            "inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-base font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] sm:text-lg",
            activeTab === "inclusions"
              ? "border border-[#E5E7EB] bg-white text-[#171717] shadow-sm"
              : "text-[#667085] hover:text-[#171717]"
          )}
        >
          {activeTab === "inclusions" ? (
            <span
              aria-hidden="true"
              className="h-4 w-1 shrink-0 rounded-full bg-[#1769AA]"
            />
          ) : null}
          <span>Inclusion</span>
        </button>

        <button
          id="tab-exclusions"
          type="button"
          role="tab"
          aria-selected={activeTab === "exclusions"}
          aria-controls="panel-exclusions"
          onClick={() => setActiveTab("exclusions")}
          className={cn(
            "inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-base font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] sm:text-lg",
            activeTab === "exclusions"
              ? "border border-[#E5E7EB] bg-white text-[#171717] shadow-sm"
              : "text-[#667085] hover:text-[#171717]"
          )}
        >
          {activeTab === "exclusions" ? (
            <span
              aria-hidden="true"
              className="h-4 w-1 shrink-0 rounded-full bg-[#1769AA]"
            />
          ) : null}
          <span>Exclusion</span>
        </button>
      </div>

      {/* Tab Content Panel */}
      <div
        id={
          activeTab === "inclusions" ? "panel-inclusions" : "panel-exclusions"
        }
        role="tabpanel"
        aria-labelledby={
          activeTab === "inclusions" ? "tab-inclusions" : "tab-exclusions"
        }
        className="mt-5"
      >
        {items.length > 0 ? (
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#171717]/90"
              >
                {activeTab === "inclusions" ? (
                  <CheckCircle2
                    className="mt-1 h-[18px] w-[18px] shrink-0 text-[#1769AA]"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className="mt-1 h-[18px] w-[18px] shrink-0 text-[#DC2626]"
                    aria-hidden="true"
                  />
                )}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F5F8FC] p-5">
            <div className="flex items-start gap-3">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[#1769AA]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[15px] font-semibold text-[#171717]">
                  {activeTab === "inclusions"
                    ? `Detailed inclusions for ${tripName} are not listed in the itinerary sheet.`
                    : `Specific exclusions for ${tripName} are not listed in the itinerary sheet.`}
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.65] text-[#667085]">
                  Please submit an enquiry using the form or message our travel
                  desk on WhatsApp for exact package inclusions, exclusions, and
                  departure pricing.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1769AA] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#103B63]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {bookingNote ? (
          <p className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#F5F8FC] px-4 py-3 text-[13px] leading-relaxed text-[#103B63]">
            <span className="font-semibold">Booking Note: </span>
            {bookingNote}
          </p>
        ) : null}
      </div>
    </section>
  );
}
