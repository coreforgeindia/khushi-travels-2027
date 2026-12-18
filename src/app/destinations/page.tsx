import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { ExploreIndiaMap } from "@/components/homepage/ExploreIndiaMap";
import { ExploreKarnatakaMap } from "@/components/homepage/ExploreKarnatakaMap";
import { StaggerCard, StaggerGrid } from "@/components/shared/MotionPrimitives";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { MASTER_DESTINATIONS } from "@/data/masterCatalogue";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
  ),
  title: `Popular Travel Destinations Across India | ${SITE_CONFIG.brandName}`,
  description:
    "Explore Karnataka, Tamil Nadu, Kerala, Goa, Andhra Pradesh, Maharashtra, and North India holiday & pilgrimage circuits from Bangalore.",
  alternates: { canonical: "/destinations" },
};

const DESTINATIONS_FAQS = [
  {
    question: "Which states does Khushi Tours And Travels cover from Bangalore?",
    answer:
      "We operate direct road trips across Karnataka, Tamil Nadu, Kerala, Andhra Pradesh, Goa, Pondicherry, and Maharashtra, plus complete air + land packages across North India (Kashmir, Ladakh, Himachal, Rajasthan, Kashi & Ayodhya).",
  },
];

export default function DestinationsPage() {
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
                <li className="font-semibold text-white">Destinations</li>
              </ol>
            </nav>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Travel Destinations Across India
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Pick a region to discover curated attractions, best seasons, and
              tailored tour packages departing from Bangalore.
            </p>
          </div>
        </section>

        <ExploreKarnatakaMap />
        <ExploreIndiaMap />

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {MASTER_DESTINATIONS.map((dest) => (
              <StaggerCard key={dest.id}>
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#103B63] shadow-sm transition-shadow duration-300 hover:shadow-xl"
                >
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B2946]/90 via-[#171717]/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                        {dest.region}
                      </p>
                      <h2 className="mt-0.5 text-xl font-bold text-white sm:text-2xl">
                        {dest.name}
                      </h2>
                      <p className="mt-1 line-clamp-1 text-xs text-white/90">
                        {dest.topAttractions.slice(0, 3).join(" • ")}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-all group-hover:bg-[#1769AA]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </section>

        <PageFAQ
          title="Destinations FAQ"
          subtitle="Regional travel planning questions answered."
          items={DESTINATIONS_FAQS}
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
