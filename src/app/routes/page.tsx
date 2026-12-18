import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock, Navigation } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { StaggerCard, StaggerGrid } from "@/components/shared/MotionPrimitives";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { OUTSTATION_ROUTES } from "@/data/masterCatalogue";
import { SITE_CONFIG } from "@/lib/constants";
import { formatINR } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
  ),
  title: `Outstation Routes from Bangalore | ${SITE_CONFIG.brandName}`,
  description:
    "Explore 14 popular outstation routes from Bangalore to Mysuru, Coorg, Ooty, Wayanad, Tirupati, Chikmagalur, Pondicherry, Goa, Hampi, Kodaikanal, Chennai, Hyderabad, Mangalore & Shirdi.",
  alternates: { canonical: "/routes" },
};

const ROUTES_FAQS = [
  {
    question: "Are the listed per-km route rates inclusive of tolls and permits?",
    answer:
      "Listed route rates represent base per-km vehicle rates. Highway FASTag tolls, parking, interstate permits, and driver allowance are itemized transparently in your WhatsApp quotation.",
  },
  {
    question: "What is the minimum daily billing for Bangalore outstation routes?",
    answer:
      "Standard outstation billing uses a 300 km minimum per calendar day.",
  },
];

export default function RoutesPage() {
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
                <li className="font-semibold text-white">Outstation Routes</li>
              </ol>
            </nav>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              14 Popular Outstation Routes from Bangalore
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Verified highway distances, estimated travel times, and route-level
              starting per-km rates across South &amp; West India.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {OUTSTATION_ROUTES.map((route) => (
              <StaggerCard key={route.id} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all hover:border-[#1769AA]/45 hover:shadow-lg">
                  <Link
                    href={`/routes/${route.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F8FC]"
                  >
                    <Image
                      src={route.image}
                      alt={route.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-3 bottom-2.5 rounded-lg bg-[#0B2946]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                      {route.distance}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-bold text-[#171717] group-hover:text-[#1769AA]">
                      <Link href={`/routes/${route.slug}`}>
                        Bangalore to {route.destination}
                      </Link>
                    </h2>
                    <p className="mt-1.5 text-xs text-[#667085] sm:text-sm">
                      {route.routeNotes}
                    </p>

                    <div className="mt-3 flex items-center gap-4 text-xs text-[#475467]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#1769AA]" />
                        {route.travelTime}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Navigation className="h-3.5 w-3.5 text-[#1769AA]" />
                        {route.distance}
                      </span>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-[#E5E7EB] pt-4 mt-4">
                      <div>
                        <p className="text-[11px] text-[#667085]">
                          Listed Rate
                        </p>
                        <p className="text-lg font-bold text-[#103B63]">
                          {formatINR(route.ratePerKm)}
                          <span className="text-xs font-normal text-[#667085]">
                            /km
                          </span>
                        </p>
                      </div>
                      <Link
                        href={`/routes/${route.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#1769AA] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B63]"
                      >
                        <span>Route Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </section>

        <PageFAQ
          title="Outstation Routes FAQ"
          subtitle="Common questions about highway travel from Bangalore."
          items={ROUTES_FAQS}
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
