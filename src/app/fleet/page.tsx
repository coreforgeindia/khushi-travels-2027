import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { StaggerCard, StaggerGrid } from "@/components/shared/MotionPrimitives";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import {
  BANGALORE_PICKUP_LOCALITIES,
  BILLING_RULES,
  BOOKING_STEPS,
  VEHICLE_FLEET,
} from "@/data/masterCatalogue";
import { SITE_CONFIG } from "@/lib/constants";
import { formatINR } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
  ),
  title: `Karnataka Vehicle Rental | Tempo Traveller, Force Urbania & Bus Hire | ${SITE_CONFIG.brandName}`,
  description:
    "Official Karnataka Vehicle Rental from Bangalore: hire white Force Urbania, 9–16 seater Tempo Travellers, Toyota Innova Crysta, Executive Sedans, and 21–50 seater AC buses with transparent per-km rates.",
  alternates: { canonical: "/fleet" },
};

const FLEET_FAQS = [
  {
    question: "How is outstation vehicle billing calculated?",
    answer:
      "Outstation trips are billed with a minimum of 300 km per calendar day, plus daily driver allowance (6 AM – 10 PM). Highway FASTag tolls, parking, and interstate permits are charged at actuals.",
  },
  {
    question: "Which Tempo Traveller seating options do you offer in Bangalore?",
    answer:
      "We offer 9-Seater Luxury Maharaja, 12-Seater Standard & Luxury Maharaja, 13-Seater Luxury, 16-Seater Luxury, and Force Urbania (12–17 Seater).",
  },
  {
    question: "Do you provide doorstep pickup across Bangalore?",
    answer:
      "Yes, we cover all 15+ major Bangalore localities including Marathahalli, Whitefield, Koramangala, HSR, BTM, Electronic City, JP Nagar, Jayanagar, Indiranagar, Hebbal, Yelahanka, and Rajajinagar.",
  },
];

export default function FleetPage() {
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
                <li className="font-semibold text-white">Vehicle Rentals</li>
              </ol>
            </nav>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Karnataka Vehicle Rental &amp; White-Fleet Showroom
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Book well-maintained white Sedans, Toyota Innova Crysta, Maharaja
              Tempo Travellers, Force Urbania, and 21–50 seater AC buses across
              Karnataka with transparent per-km rates.
            </p>
          </div>
        </section>

        {/* Fleet Grid */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="text-2xl font-bold text-[#103B63] sm:text-3xl">
            Our Fleet &amp; Official Rate Card
          </h2>
          <p className="mt-1.5 text-sm text-[#667085]">
            Tap any vehicle for full specifications, amenities, and instant
            booking.
          </p>

          <StaggerGrid className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {VEHICLE_FLEET.map((veh) => (
              <StaggerCard key={veh.id} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all hover:border-[#1769AA]/45 hover:shadow-lg">
                  <Link
                    href={`/fleet/${veh.slug}`}
                    className="relative aspect-video w-full overflow-hidden border-b border-[#F1F5F9] bg-white p-3"
                  >
                    <Image
                      src={veh.image}
                      alt={veh.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-[#E5E7EB] bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#103B63] shadow-2xs">
                      {veh.category}
                    </span>
                    <span className="absolute right-3 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-[#103B63] px-2.5 py-1 text-[11px] font-semibold text-white">
                      <Users className="h-3 w-3" />
                      {veh.seats}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-[#171717] group-hover:text-[#1769AA]">
                      <Link href={`/fleet/${veh.slug}`}>{veh.name}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[#475467]">
                      {veh.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {veh.amenities.slice(0, 3).map((am) => (
                        <span
                          key={am}
                          className="rounded-md bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#475467]"
                        >
                          {am}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-[#E5E7EB] pt-4 mt-4">
                      <div>
                        <p className="text-lg font-bold text-[#103B63]">
                          {formatINR(veh.ratePerKm)}
                          <span className="text-xs font-normal text-[#667085]">
                            /km
                          </span>
                        </p>
                        <p className="text-[11px] text-[#667085]">
                          Driver bata: {formatINR(veh.driverAllowancePerDay)}/day
                        </p>
                      </div>
                      <Link
                        href={`/fleet/${veh.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#1769AA] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B63]"
                      >
                        <span>Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>

          {/* Billing Rules + Booking Steps */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
              <div className="flex items-center gap-2 text-[#103B63]">
                <ShieldCheck className="h-5 w-5 text-[#1769AA]" />
                <h2 className="text-xl font-bold">Published Billing Rules</h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#344054]">
                {BILLING_RULES.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h2 className="text-xl font-bold text-[#103B63]">
                How Vehicle Booking Works
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BOOKING_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3.5"
                  >
                    <span className="text-xs font-bold text-[#1769AA]">
                      Step {s.step}
                    </span>
                    <h3 className="mt-0.5 text-sm font-bold text-[#171717]">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#667085]">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 15 Bangalore Pickup Localities */}
          <div className="mt-10 rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="text-xl font-bold text-[#103B63]">
              15 Bangalore Pickup &amp; Service Localities
            </h2>
            <p className="mt-1 text-sm text-[#667085]">
              Doorstep pickup across East, South, Central, North, and West
              Bengaluru.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
              {BANGALORE_PICKUP_LOCALITIES.map((loc) => (
                <div
                  key={loc.area}
                  className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2.5 text-xs font-medium text-[#171717]"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1769AA]" />
                  <div>
                    <p className="font-semibold">{loc.area}</p>
                    <p className="text-[10px] text-[#667085]">{loc.region}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PageFAQ
          title="Vehicle Rental & Fleet FAQ"
          subtitle="Clear answers on Tempo Travellers, Innova Crysta, billing, and Bangalore pickups."
          items={FLEET_FAQS}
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
