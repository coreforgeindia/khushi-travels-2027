import Link from "next/link";
import { ChevronRight, Clock, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function ContactHero() {
  return (
    <section
      aria-label="Contact page header"
      className="bg-gradient-to-br from-[#103B63] via-[#145187] to-[#1769AA] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-1.5 text-xs font-medium text-white/80 sm:text-sm">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-white/60" />
            </li>
            <li className="font-semibold text-white">Contact</li>
          </ol>
        </nav>

        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Contact {SITE_CONFIG.brandName}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            Planning a holiday, pilgrimage tour, weekend getaway, or vehicle
            rental from Bengaluru? Reach out to our travel desk anytime.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-white/90 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
              <span>Open 24 Hours, 7 Days a Week</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
              <span>Kodigehalli, Vidyaranyapura, Bengaluru</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
