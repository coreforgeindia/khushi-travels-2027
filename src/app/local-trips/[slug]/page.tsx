import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { LOCAL_TRIPS } from "@/data/masterCatalogue";
import { SITE_CONFIG } from "@/lib/constants";
import { formatINR, getWhatsAppEnquiryUrl } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return LOCAL_TRIPS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const trip = LOCAL_TRIPS.find((t) => t.slug === slug);
  if (!trip) return {};

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
    ),
    title: `${trip.name} from Bangalore | ${SITE_CONFIG.brandName}`,
    description: trip.summary,
    alternates: { canonical: `/local-trips/${trip.slug}` },
  };
}

export default async function LocalTripDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const trip = LOCAL_TRIPS.find((t) => t.slug === slug);
  if (!trip) notFound();

  const whatsappUrl = getWhatsAppEnquiryUrl(
    `Hello Khushi Travels, I'd like to book the ${trip.name} (${trip.distance}) from Bangalore.`
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-[#103B63] via-[#145187] to-[#1769AA] text-white">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/80 sm:text-sm">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-white/60" />
                </li>
                <li>
                  <Link href="/local-trips" className="hover:text-white">
                    Local Trips
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-white/60" />
                </li>
                <li className="font-semibold text-white">{trip.name}</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
                  {trip.name}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {trip.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2">
                    <MapPin className="h-4 w-4 text-[#93C5FD]" />
                    {trip.distance} • {trip.travelTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2">
                    <Clock className="h-4 w-4 text-[#93C5FD]" />
                    {trip.bestTime}
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/20 shadow-xl">
                  <Image
                    src={trip.image}
                    alt={trip.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="text-xl font-bold text-[#103B63]">
                  Sightseeing Highlights
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#344054]">
                  {trip.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="text-xl font-bold text-[#103B63]">
                  Timeline &amp; Schedule
                </h2>
                <div className="mt-4 space-y-3">
                  {trip.itinerary.map((step) => (
                    <div
                      key={step.day}
                      className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-4"
                    >
                      <span className="text-xs font-bold text-[#1769AA]">
                        {step.day}
                      </span>
                      <h3 className="mt-0.5 font-bold text-[#171717]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#475467]">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-md">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  Starting From
                </p>
                <p className="mt-1 text-3xl font-bold text-[#103B63]">
                  {formatINR(trip.startingPrice)}
                </p>
                <p className="mt-1 text-xs text-[#667085]">
                  Recommended: {trip.recommendedVehicle}
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1769AA] px-4 py-3 text-sm font-semibold text-white hover:bg-[#103B63]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Book on WhatsApp</span>
                  </a>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#103B63]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <PageFAQ
          title={`${trip.name} FAQ`}
          subtitle="Common questions for this Bangalore local trip."
          items={trip.faqs}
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
