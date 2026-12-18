"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WEEKEND_PACKAGE_DESTINATIONS } from "@/data/weekendPackages";
import { cn } from "@/lib/utils";
import { WEEKEND_CARD_TYPOGRAPHY } from "@/lib/weekendFonts";

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

export function WeekendPackagesSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const animFrameRef = useRef<number | null>(null);
  const coverflowRafRef = useRef<number | null>(null);
  const targetLeftRef = useRef<number | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const tolerance = 6;
    setCanScrollPrev(el.scrollLeft > tolerance);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - tolerance);
  }, []);

  /**
   * Smoothly scales and fades neighbor cards on mobile (<768px) relative to
   * viewport center via direct DOM style updates (zero React re-renders).
   */
  const updateMobileCoverflow = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const isMobileCoverflow = window.innerWidth < 768;
    const cards = cardRefs.current;

    if (!isMobileCoverflow) {
      for (const card of cards) {
        if (!card) continue;
        card.style.transform = "";
        card.style.opacity = "";
      }
      return;
    }

    const firstCard = cards[0];
    if (!firstCard) return;

    const styles = window.getComputedStyle(el);
    const gap = parseFloat(styles.columnGap || styles.gap || "12") || 12;
    const step = firstCard.getBoundingClientRect().width + gap;
    const containerCenter = el.scrollLeft + el.clientWidth / 2;

    for (const card of cards) {
      if (!card) continue;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.min(1, Math.abs(cardCenter - containerCenter) / Math.max(1, step));
      const scale = 1 - 0.14 * dist;
      const opacity = 1 - 0.25 * dist;
      card.style.transform = `scale(${scale.toFixed(4)})`;
      card.style.opacity = opacity.toFixed(4);
    }
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const scheduleSync = () => {
      updateScrollButtons();
      if (coverflowRafRef.current !== null) {
        window.cancelAnimationFrame(coverflowRafRef.current);
      }
      coverflowRafRef.current = window.requestAnimationFrame(() => {
        updateMobileCoverflow();
        coverflowRafRef.current = null;
      });
    };

    scheduleSync();
    el.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);

    return () => {
      el.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      if (animFrameRef.current !== null) {
        window.cancelAnimationFrame(animFrameRef.current);
      }
      if (coverflowRafRef.current !== null) {
        window.cancelAnimationFrame(coverflowRafRef.current);
      }
    };
  }, [updateMobileCoverflow, updateScrollButtons]);

  /**
   * Smoothly animates the carousel by one card step using requestAnimationFrame
   * with scroll-snap suspended mid-glide for silky 60/120fps motion.
   */
  const scrollSingleCard = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;

    const cards = cardRefs.current.filter(
      (c): c is HTMLAnchorElement => c !== null
    );
    if (cards.length === 0) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const isMobileCoverflow = window.innerWidth < 768;

    let nextTarget: number;

    if (isMobileCoverflow) {
      const baseLeft =
        animFrameRef.current !== null && targetLeftRef.current !== null
          ? targetLeftRef.current
          : el.scrollLeft;
      const baseCenter = baseLeft + el.clientWidth / 2;

      let closestIdx = 0;
      let closestDist = Infinity;
      cards.forEach((card, idx) => {
        const center = card.offsetLeft + card.offsetWidth / 2;
        const d = Math.abs(center - baseCenter);
        if (d < closestDist) {
          closestDist = d;
          closestIdx = idx;
        }
      });

      const targetIdx = Math.min(
        cards.length - 1,
        Math.max(0, closestIdx + (direction === "next" ? 1 : -1))
      );
      const targetCard = cards[targetIdx];
      const targetCenter = targetCard.offsetLeft + targetCard.offsetWidth / 2;
      nextTarget = Math.min(
        maxScroll,
        Math.max(0, targetCenter - el.clientWidth / 2)
      );
    } else {
      const styles = window.getComputedStyle(el);
      const gap = parseFloat(styles.columnGap || styles.gap || "16") || 16;
      const step = cards[0].getBoundingClientRect().width + gap;
      const baseLeft =
        animFrameRef.current !== null && targetLeftRef.current !== null
          ? targetLeftRef.current
          : el.scrollLeft;

      nextTarget = Math.min(
        maxScroll,
        Math.max(0, baseLeft + (direction === "next" ? step : -step))
      );
    }

    if (animFrameRef.current !== null) {
      window.cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }

    targetLeftRef.current = nextTarget;
    const startLeft = el.scrollLeft;
    const distance = nextTarget - startLeft;

    if (Math.abs(distance) < 1) {
      targetLeftRef.current = null;
      return;
    }

    const duration = 520;
    const startTime = performance.now();
    el.style.scrollSnapType = "none";

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      el.scrollLeft = startLeft + distance * easeOutQuart(progress);
      updateMobileCoverflow();

      if (progress < 1) {
        animFrameRef.current = window.requestAnimationFrame(tick);
      } else {
        el.scrollLeft = nextTarget;
        el.style.scrollSnapType = "";
        animFrameRef.current = null;
        targetLeftRef.current = null;
        updateMobileCoverflow();
        updateScrollButtons();
      }
    };

    animFrameRef.current = window.requestAnimationFrame(tick);
  };

  return (
    <section
      id="weekend-packages"
      aria-label="Weekend Packages"
      className="overflow-x-clip border-t border-[#E5E7EB] bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <SectionHeading title="Weekend Packages" />

          {/* Compact mobile/tablet top arrow controls */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => scrollSingleCard("prev")}
              disabled={!canScrollPrev}
              aria-label="Previous weekend destination"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1769AA] text-white shadow-sm transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] disabled:cursor-not-allowed disabled:border disabled:border-[#E5E7EB] disabled:bg-white disabled:text-[#667085]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollSingleCard("next")}
              disabled={!canScrollNext}
              aria-label="Next weekend destination"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1769AA] text-white shadow-sm transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] disabled:cursor-not-allowed disabled:border disabled:border-[#E5E7EB] disabled:bg-white disabled:text-[#667085]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Continuous Carousel: edge-to-edge center-peek on mobile, 4-up tablet, 6-up desktop */}
        <div className="relative -mx-4 mt-8 sm:-mx-6 md:mx-0 lg:mt-10">
          {/* Desktop Left Edge Navigation Arrow */}
          <button
            type="button"
            onClick={() => scrollSingleCard("prev")}
            disabled={!canScrollPrev}
            aria-label="Previous weekend destination"
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#1769AA] text-white shadow-md transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] disabled:cursor-not-allowed disabled:border disabled:border-[#E5E7EB] disabled:bg-white disabled:text-[#667085] lg:absolute lg:top-1/2 lg:-left-5 lg:z-20 lg:inline-flex lg:-translate-y-1/2"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            ref={trackRef}
            role="region"
            aria-label="Weekend destination carousel"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                scrollSingleCard("next");
              } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                scrollSingleCard("prev");
              }
            }}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-[calc(50%-25vw)] py-2 [scrollbar-width:none] sm:gap-4 sm:px-[calc(50%-112px)] md:px-0 md:py-1 lg:gap-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769AA] [&::-webkit-scrollbar]:hidden"
          >
            {WEEKEND_PACKAGE_DESTINATIONS.map((destination, index) => (
              <Link
                key={destination.id}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                href={destination.href}
                className="group relative aspect-[3/4.85] w-[50vw] shrink-0 snap-center overflow-hidden rounded-full bg-[#103B63] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] sm:w-[224px] md:w-[calc((100%-48px)/4)] md:snap-start lg:w-[calc((100%-100px)/6)]"
              >
                <Image
                  src={destination.image}
                  alt={destination.imageAlt}
                  fill
                  sizes="(max-width: 640px) 52vw, (max-width: 1024px) 26vw, 17vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Top gradient overlay for crisp destination title contrast */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-[#171717]/80 via-[#171717]/35 to-transparent"
                />

                <div className="relative z-10 flex justify-center px-3 pt-9 text-center sm:px-3.5 sm:pt-10 lg:px-4 lg:pt-11">
                  <h3
                    className={cn(
                      "leading-[1.12] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]",
                      WEEKEND_CARD_TYPOGRAPHY[destination.slug] ??
                        "text-base font-bold"
                    )}
                  >
                    {destination.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop Right Edge Navigation Arrow */}
          <button
            type="button"
            onClick={() => scrollSingleCard("next")}
            disabled={!canScrollNext}
            aria-label="Next weekend destination"
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#1769AA] text-white shadow-md transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] disabled:cursor-not-allowed disabled:border disabled:border-[#E5E7EB] disabled:bg-white disabled:text-[#667085] lg:absolute lg:top-1/2 lg:-right-5 lg:z-20 lg:inline-flex lg:-translate-y-1/2"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Centered Explore All CTA */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            href="/weekend-packages"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1769AA] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#103B63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
          >
            <span>Explore All</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
