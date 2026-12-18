"use client";

import { useEffect, useRef, useState } from "react";
import {
  BedDouble,
  Bus,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppEnquiryUrl } from "@/lib/utils";
import type { WeekendTripDetail } from "@/types/weekendTrip";

interface TripInformationProps {
  trip: WeekendTripDetail;
}

export function TripContactCTA({ tripName }: { tripName: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const whatsappUrl = getWhatsAppEnquiryUrl(
    `Hello ${SITE_CONFIG.brandName}, I would like to enquire about the ${tripName} weekend trip from Bangalore.`
  );

  const handleJumpToForm = () => {
    setMenuOpen(false);
    const formSection = document.getElementById("trip-enquiry-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
      const nameInput = document.getElementById("enquiry-name");
      if (nameInput instanceof HTMLElement) {
        window.setTimeout(
          () => nameInput.focus({ preventScroll: true }),
          350
        );
      }
    }
  };

  return (
    <div ref={containerRef} className="relative shrink-0 self-start">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1769AA] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Contact</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-150 ${
            menuOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {menuOpen ? (
        <div
          role="menu"
          aria-label="Trip contact options"
          className="absolute top-full right-0 z-30 mt-2 w-60 rounded-xl border border-[#E5E7EB] bg-white py-1.5 shadow-xl shadow-[#103B63]/10"
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[44px] items-center gap-2.5 px-4 py-2 text-sm font-medium text-[#171717] transition-colors hover:bg-[#F5F8FC] hover:text-[#1769AA]"
          >
            <MessageCircle className="h-4 w-4 text-[#1769AA]" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>

          <a
            href={SITE_CONFIG.phoneHref}
            role="menuitem"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[44px] items-center gap-2.5 px-4 py-2 text-sm font-medium text-[#171717] transition-colors hover:bg-[#F5F8FC] hover:text-[#1769AA]"
          >
            <Phone className="h-4 w-4 text-[#1769AA]" aria-hidden="true" />
            <span>Call {SITE_CONFIG.phoneDisplay}</span>
          </a>

          <button
            type="button"
            role="menuitem"
            onClick={handleJumpToForm}
            className="flex min-h-[44px] w-full items-center gap-2.5 px-4 py-2 text-left text-sm font-medium text-[#171717] transition-colors hover:bg-[#F5F8FC] hover:text-[#1769AA]"
          >
            <Send className="h-4 w-4 text-[#1769AA]" aria-hidden="true" />
            <span>Fill Enquiry Form</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function TripInformation({ trip }: TripInformationProps) {
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <h1 className="text-2xl leading-[1.2] font-bold tracking-tight text-[#171717] sm:text-3xl lg:text-[2rem]">
          {trip.title}
        </h1>

        <TripContactCTA tripName={trip.name} />
      </div>

      {/* Fact-backed metadata pills from itinerary PDF */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F5F8FC] px-3.5 py-1.5 text-[13px] leading-snug font-medium text-[#171717]">
          <MapPin className="h-4 w-4 text-[#1769AA]" aria-hidden="true" />
          <span>{trip.destination}</span>
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F5F8FC] px-3.5 py-1.5 text-[13px] leading-snug font-medium text-[#171717]">
          <Clock className="h-4 w-4 text-[#1769AA]" aria-hidden="true" />
          <span>{trip.durationLabel}</span>
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F5F8FC] px-3.5 py-1.5 text-[13px] leading-snug font-medium text-[#171717]">
          <Bus className="h-4 w-4 text-[#1769AA]" aria-hidden="true" />
          <span>{trip.pickupOrigin}</span>
        </span>

        {trip.staySummary ? (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F5F8FC] px-3.5 py-1.5 text-[13px] leading-snug font-medium text-[#171717]">
            <BedDouble
              className="h-4 w-4 text-[#1769AA]"
              aria-hidden="true"
            />
            <span>{trip.staySummary}</span>
          </span>
        ) : null}
      </div>
    </div>
  );
}
