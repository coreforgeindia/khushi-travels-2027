import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock, MapPin } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { StaggerCard, StaggerGrid } from "@/components/shared/MotionPrimitives";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import {
  BANGALORE_PICKUP_LOCALITIES,
  LOCAL_TRIPS,
} from "@/data/masterCatalogue";
import { SITE_CONFIG } from "@/lib/constants";
import { formatINR } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
  ),
  title: `Bangalore Local Trips & One-Day Sightseeing | ${SITE_CONFIG.brandName}`,
  description:
    "Explore Nandi Hills, Skandagiri Night Trek, Bannerghatta Safari, Mysore Day Tour, Savandurga, and Hogenakkal Falls from Bangalore.",
  alternates: { canonical: "/local-trips" },
};

const LOCAL_TRIPS_FAQS = [
  {
    question: "Can we book an early morning 4 AM pickup for Nandi Hills or Skandagiri?",
    answer:
      "Yes, we operate 24/7 from Bangalore and specialize in early-morning sunrise pickups across all 15+ localities.",
  },
  {
    question: "Are Bangalore local trips available for both Sedans and Tempo Travellers?",
    answer:
      "Yes, you can choose an AC Sedan (4 pax), Innova Crysta (7 pax), or 12/16-Seater Tempo Traveller depending on your group size.",
  },
];

export default function LocalTripsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-[#103B63] via-[#145187] to-[#1769AA] text-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex items-center gap-1.5 text-xs font-medium text-white/80 sm:text-sm">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-white/60" />
                </li>
                <li className="font-semibold text-white">Local Trips</li>
              </ol>
            </nav>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Bangalore Local Trips &amp; One-Day Sightseeing
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Quick sunrise getaways, family safaris, treks, and waterfall
              excursions within 25 to 150 km of Bengaluru.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {LOCAL_TRIPS.map((trip) => (
              <StaggerCard key={trip.id} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all hover:border-[#1769AA]/45 hover:shadow-lg">
                  <Link
                    href={`/local-trips/${trip.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F8FC]"
                  >
                    <Image
                      src={trip.image}
                      alt={trip.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-3 bottom-2.5 rounded-lg bg-[#0B2946]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                      {trip.distance} • {trip.travelTime}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-bold text-[#171717] group-hover:text-[#1769AA]">
                      <Link href={`/local-trips/${trip.slug}`}>{trip.name}</Link>
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-[#475467]">
                      {trip.summary}
                    </p>

                    <div className="mt-3 space-y-1 text-xs text-[#667085]">
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#1769AA]" />
                        <span>{trip.bestTime}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#1769AA]" />
                        <span>{trip.recommendedVehicle}</span>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-[#E5E7EB] pt-4 mt-4">
                      <div>
                        <p className="text-[11px] text-[#667085]">
                          Starting From
                        </p>
                        <p className="text-lg font-bold text-[#103B63]">
                          {formatINR(trip.startingPrice)}
                        </p>
                      </div>
                      <Link
                        href={`/local-trips/${trip.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#1769AA] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B63]"
                      >
                        <span>View Plan</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>

          <div className="mt-12 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
            <h2 className="text-xl font-bold text-[#103B63]">
              Bangalore Pickup Localities
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {BANGALORE_PICKUP_LOCALITIES.map((loc) => (
                <span
                  key={loc.area}
                  className="rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#344054]"
                >
                  {loc.area} ({loc.region})
                </span>
              ))}
            </div>
          </div>
        </section>

        <PageFAQ
          title="Bangalore Local Trips FAQ"
          subtitle="Answers for one-day and sunrise excursions around Bengaluru."
          items={LOCAL_TRIPS_FAQS}
        />
      </main>

      <Footer />

      <div className="pointer-events-none fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
        <BackToTop />
        <WhatsAppButton />
      </div>
    </div>
  );
}
