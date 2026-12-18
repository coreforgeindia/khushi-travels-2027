"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, MessageCircle, Phone, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { cn, getWhatsAppEnquiryUrl } from "@/lib/utils";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const [packagesExpanded, setPackagesExpanded] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      id="mobile-navigation-drawer"
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="fixed inset-0 bg-[#171717]/45 backdrop-blur-[2px]"
      />

      {/* Slide-over Drawer */}
      <div className="fixed inset-y-0 right-0 flex h-dvh w-full max-w-xs flex-col bg-white shadow-2xl">
        <div className="h-1 w-full bg-[#1769AA]" aria-hidden="true" />
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-3.5">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
          >
            <Image
              src={SITE_CONFIG.logoPath}
              alt={SITE_CONFIG.brandName}
              width={835}
              height={361}
              className="block h-auto w-[122px] object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#171717] transition-colors hover:bg-[#F5F8FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Drawer navigation" className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) =>
              item.children && item.children.length > 0 ? (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => setPackagesExpanded((prev) => !prev)}
                    aria-expanded={packagesExpanded}
                    className="flex min-h-[46px] w-full items-center justify-between rounded-xl px-3.5 text-[15px] font-medium text-[#171717] transition-colors hover:bg-[#F5F8FC] hover:text-[#1769AA]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#667085] transition-transform duration-200",
                        packagesExpanded && "rotate-180 text-[#1769AA]"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {packagesExpanded ? (
                    <ul className="mt-1 ml-3 space-y-0.5 border-l border-[#E5E7EB] pl-3">
                      {item.children.map((subItem) => (
                        <li key={subItem.label}>
                          <Link
                            href={subItem.href}
                            onClick={onClose}
                            className="flex min-h-[42px] items-center rounded-lg px-3 text-sm text-[#667085] transition-colors hover:bg-[#F5F8FC] hover:text-[#1769AA]"
                          >
                            {subItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex min-h-[46px] items-center rounded-xl px-3.5 text-[15px] font-medium text-[#171717] transition-colors hover:bg-[#F5F8FC] hover:text-[#1769AA]"
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="space-y-2.5 border-t border-[#E5E7EB] bg-[#F5F8FC] p-4">
          <a
            href={SITE_CONFIG.phoneHref}
            onClick={onClose}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#1769AA] hover:text-[#1769AA]"
          >
            <Phone className="h-4 w-4 text-[#1769AA]" aria-hidden="true" />
            <span>Call {SITE_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href={getWhatsAppEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1769AA] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#103B63]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Enquire Now</span>
          </a>
        </div>
      </div>
    </div>
  );
}
