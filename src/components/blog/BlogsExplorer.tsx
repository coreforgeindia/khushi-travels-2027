"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Search } from "lucide-react";
import { StaggerCard, StaggerGrid } from "@/components/shared/MotionPrimitives";
import { TRAVEL_BLOGS_2027, type BlogSeason } from "@/data/blogs2027";

const SEASONS: ("All" | BlogSeason)[] = [
  "All",
  "Winter 2027",
  "Summer 2027",
  "Monsoon 2027",
  "Festive & Autumn 2027",
];

const TOPIC_CIRCLES = [
  {
    label: "Hill Stations",
    query: "Coorg",
    image: "/images/weekend-packages/coorg.jpg",
  },
  {
    label: "UNESCO Heritage",
    query: "Hampi",
    image: "/images/weekend-packages/hampi.jpg",
  },
  {
    label: "Coastal Karnataka",
    query: "Gokarna",
    image: "/images/weekend-packages/gokarna.jpg",
  },
  {
    label: "Wildlife & Safari",
    query: "Kabini",
    image: "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg",
  },
  {
    label: "Royal Mysuru",
    query: "Mysore",
    image: "/images/tour-udaipur.jpg",
  },
];

export function BlogsExplorer() {
  const [season, setSeason] = useState<"All" | BlogSeason>("All");
  const [query, setQuery] = useState("");

  const featuredFour = TRAVEL_BLOGS_2027.filter((b) =>
    [
      "coorg-winter-2027-coffee-harvest-itinerary",
      "hampi-winter-2027-unesco-heritage-guide",
      "gokarna-winter-2027-beach-trek-itinerary",
      "mysore-dasara-2027-royal-festival-guide",
    ].includes(b.slug)
  );

  const filtered = TRAVEL_BLOGS_2027.filter((b) => {
    const matchesSeason = season === "All" || b.season === season;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.destination.toLowerCase().includes(q) ||
      b.region.toLowerCase().includes(q) ||
      b.specialty.toLowerCase().includes(q);
    return matchesSeason && matchesQuery;
  });

  return (
    <div className="space-y-12">
      {/* Our Featured Blogs (4-column overlay cards matching reference) */}
      <div>
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#103B63] sm:text-3xl">
            Our Featured Karnataka &amp; 2027 Travel Blogs
          </h2>
          <p className="mt-1.5 text-sm text-[#667085]">
            Handpicked Karnataka Tourism &amp; road-trip guides with route maps
            and vehicle recommendations.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {featuredFour.map((blog) => (
            <Link
              key={blog.slug}
              href={`/blog/${blog.slug}`}
              className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-[#103B63] shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl sm:aspect-[3/4] sm:rounded-2xl"
            >
              <Image
                src={blog.image}
                alt={blog.imageAlt}
                fill
                sizes="(max-width: 640px) 48vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
              />
              <span className="absolute top-2 left-2 rounded-md bg-white/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                {blog.region}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-2.5 text-white sm:p-4">
                <h3 className="line-clamp-2 text-xs font-bold leading-snug group-hover:text-[#93C5FD] sm:text-base">
                  {blog.title}
                </h3>
                <p className="mt-1 hidden text-[11px] text-white/80 sm:block">
                  Khushi Travels &bull; {blog.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Explore Our Diverse Topics (Circular topic badges matching reference) */}
      <div className="text-center">
        <h2 className="text-lg font-bold text-[#171717] sm:text-xl">
          Explore our diverse Karnataka topics
        </h2>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-5 sm:gap-8">
          {TOPIC_CIRCLES.map((topic) => (
            <button
              key={topic.label}
              type="button"
              onClick={() => setQuery(topic.query)}
              className="group flex flex-col items-center gap-2 focus:outline-none"
            >
              <span className="relative block h-16 w-16 overflow-hidden rounded-full border-2 border-[#E5E7EB] shadow-sm transition-all group-hover:scale-105 group-hover:border-[#1769AA] sm:h-20 sm:w-20">
                <Image
                  src={topic.image}
                  alt={topic.label}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </span>
              <span className="text-xs font-semibold text-[#344054] group-hover:text-[#1769AA]">
                {topic.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {SEASONS.map((s) => {
            const active = season === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setSeason(s)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "bg-[#1769AA] text-white shadow-sm"
                    : "border border-[#E5E7EB] bg-white text-[#475467] hover:border-[#1769AA]/40 hover:text-[#1769AA]"
                }`}
              >
                {s === "All" ? `All (${TRAVEL_BLOGS_2027.length})` : s}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Karnataka, Coorg, Hampi..."
            aria-label="Search 2027 travel blogs"
            className="w-full rounded-xl border border-[#E5E7EB] bg-white py-2.5 pr-4 pl-10 text-sm text-[#171717] placeholder:text-[#667085] focus:border-[#1769AA] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-[#667085] sm:text-sm">
          Showing <strong className="text-[#103B63]">{filtered.length}</strong>{" "}
          of {TRAVEL_BLOGS_2027.length} curated 2027 travel guides
        </p>
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="text-xs font-semibold text-[#1769AA] hover:underline"
          >
            Clear filter
          </button>
        ) : null}
      </div>

      {/* Blog Grid — compact 2-in-a-row on mobile */}
      <StaggerGrid
        key={`${season}-${query}`}
        className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6"
      >
        {filtered.map((blog) => (
          <StaggerCard key={blog.slug} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm transition-all hover:border-[#1769AA]/45 hover:shadow-lg sm:rounded-2xl">
              <Link
                href={`/blog/${blog.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F8FC]"
              >
                <Image
                  src={blog.image}
                  alt={blog.imageAlt}
                  fill
                  sizes="(max-width: 640px) 48vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2 left-2 rounded-full bg-[#103B63]/90 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur-xs sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[11px]">
                  {blog.season}
                </span>
                <span className="absolute right-2 bottom-2 hidden rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#103B63] sm:block">
                  {blog.readTime}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-2.5 sm:p-5">
                <div className="hidden items-center gap-2 text-xs font-semibold text-[#1769AA] sm:flex">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{blog.monthRange}</span>
                </div>

                <h3 className="line-clamp-2 text-xs font-bold leading-snug text-[#171717] group-hover:text-[#1769AA] sm:mt-2 sm:text-lg">
                  <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                </h3>

                <p className="mt-1.5 hidden line-clamp-2 text-xs leading-relaxed text-[#475467] sm:mt-2 sm:block sm:text-sm">
                  {blog.specialty}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#E5E7EB] pt-2 mt-2 text-[10px] sm:pt-3.5 sm:mt-4 sm:text-xs">
                  <span className="inline-flex truncate items-center gap-1 font-medium text-[#667085]">
                    <MapPin className="h-3 w-3 shrink-0 text-[#1769AA] sm:h-3.5 sm:w-3.5" />
                    <span className="truncate">{blog.destination}</span>
                  </span>
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-[#1769AA] hover:text-[#103B63] sm:gap-1"
                  >
                    <span className="hidden sm:inline">Read Guide</span>
                    <span className="sm:hidden">Read</span>
                    <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </StaggerCard>
        ))}
      </StaggerGrid>
    </div>
  );
}
