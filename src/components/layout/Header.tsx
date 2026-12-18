"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, MapPin, Menu, Search } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [navQuery, setNavQuery] = useState("");
  const dropdownRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const scrollToSearchConsole = (query?: string) => {
    const trimmed = query?.trim();
    if (trimmed) {
      window.dispatchEvent(
        new CustomEvent("khushi:search-query", { detail: trimmed })
      );
    }

    const searchSection = document.getElementById("search-console");
    if (searchSection) {
      searchSection.scrollIntoView({ behavior: "smooth" });
      const destinationInput = document.getElementById("search-destination");
      if (destinationInput instanceof HTMLElement) {
        window.setTimeout(
          () => destinationInput.focus({ preventScroll: true }),
          350
        );
      }
    } else {
      router.push("/#search-console");
    }
  };

  const handleNavSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    scrollToSearchConsole(navQuery);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      {/* Slim brand blue top accent strip */}
      <div className="h-1 w-full bg-[#1769AA]" aria-hidden="true" />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[68px] sm:px-6 lg:h-[76px] lg:px-8 xl:h-[78px]">
        {/* Left: Logo + Pill Search Bar */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-5 xl:gap-6">
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.brandName} Home`}
            className="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
          >
            <Image
              src={SITE_CONFIG.logoPath}
              alt={SITE_CONFIG.brandName}
              width={835}
              height={361}
              priority
              className="block h-auto w-[112px] object-contain mix-blend-multiply contrast-[1.06] sm:w-[130px] lg:w-[144px] xl:w-[156px]"
            />
          </Link>

          {/* Rounded pill search bar (tablet & desktop) */}
          <form
            onSubmit={handleNavSearchSubmit}
            role="search"
            aria-label="Quick destination search"
            className="hidden items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 shadow-2xs transition-colors focus-within:border-[#1769AA] md:flex md:w-52 lg:w-52 xl:w-64"
          >
            <MapPin
              className="h-4 w-4 shrink-0 text-[#667085]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={navQuery}
              onChange={(e) => setNavQuery(e.target.value)}
              placeholder="Search destination..."
              aria-label="Search destination"
              className="min-w-0 flex-1 bg-transparent text-xs text-[#171717] placeholder:text-[#667085] focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              aria-label="Submit destination search"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#171717] transition-colors hover:bg-[#F5F8FC] hover:text-[#1769AA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Right: Desktop Nav + Vertical Divider + Menu Button */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4">
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-4 xl:gap-6">
              {NAV_ITEMS.map((item) =>
                item.children && item.children.length > 0 ? (
                  <li
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      aria-expanded={openDropdown === item.label}
                      aria-haspopup="menu"
                      className={cn(
                        "inline-flex items-center gap-1 whitespace-nowrap py-2 text-[13px] font-medium transition-colors xl:text-sm",
                        openDropdown === item.label
                          ? "text-[#1769AA]"
                          : "text-[#171717] hover:text-[#1769AA]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-150",
                          openDropdown === item.label && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {openDropdown === item.label ? (
                      <div
                        role="menu"
                        aria-label={`${item.label} submenu`}
                        className="absolute top-full left-0 z-50 mt-1 w-56 rounded-xl border border-[#E5E7EB] bg-white py-2 shadow-xl shadow-[#103B63]/10"
                      >
                        {item.children.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                            className="flex min-h-[40px] items-center px-4 py-2 text-sm font-medium text-[#171717] transition-colors hover:bg-[#F5F8FC] hover:text-[#1769AA]"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="whitespace-nowrap py-2 text-[13px] font-medium text-[#171717] transition-colors hover:text-[#1769AA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769AA] xl:text-sm"
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          {/* Mobile Search icon (< md) */}
          <button
            type="button"
            onClick={() => scrollToSearchConsole()}
            aria-label="Jump to tour search"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#171717] transition-colors hover:bg-[#F5F8FC] hover:text-[#1769AA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] md:hidden"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Dark rounded-square menu trigger (mobile & tablet only, hidden on desktop) */}
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#171717] text-white shadow-xs transition-colors hover:bg-[#1769AA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      </header>

      <MobileNavigation
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
