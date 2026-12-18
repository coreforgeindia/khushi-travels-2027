import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { BILLING_RULES, OUTSTATION_ROUTES } from "@/data/masterCatalogue";
import { SITE_CONFIG } from "@/lib/constants";
import { formatINR, getWhatsAppEnquiryUrl } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return OUTSTATION_ROUTES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = OUTSTATION_ROUTES.find((r) => r.slug === slug);
  if (!route) return {};

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
    ),
    title: `Bangalore to ${route.destination} Cab & Tempo Traveller | ${SITE_CONFIG.brandName}`,
    description: `Bangalore to ${route.destination} (${route.distance}, ${route.travelTime}) starting from ${formatINR(route.ratePerKm)}/km. ${route.routeNotes}`,
    alternates: { canonical: `/routes/${route.slug}` },
  };
}

export default async function RouteDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const route = OUTSTATION_ROUTES.find((r) => r.slug === slug);
  if (!route) notFound();

  const whatsappUrl = getWhatsAppEnquiryUrl(
    `Hello Khushi Travels, I need a quote for Bangalore to ${route.destination} (${route.distance}).`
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
                  <Link href="/routes" className="hover:text-white">
                    Outstation Routes
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-white/60" />
                </li>
                <li className="font-semibold text-white">
                  Bangalore to {route.destination}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
                  Bangalore to {route.destination} Route Guide
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {route.routeNotes}
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2">
                    <Navigation className="h-4 w-4 text-[#93C5FD]" />
                    {route.distance}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2">
                    <Clock className="h-4 w-4 text-[#93C5FD]" />
                    {route.travelTime}
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/20 shadow-xl">
                  <Image
                    src={route.image}
                    alt={route.imageAlt}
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
                  Route Stops &amp; Sightseeing
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {route.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-sm text-[#344054]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#1769AA]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                <h2 className="text-xl font-bold text-[#103B63]">
                  Recommended Vehicles &amp; Billing Rules
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {route.recommendedVehicles.map((v) => (
                    <Link
                      key={v}
                      href="/fleet"
                      className="rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#103B63] hover:border-[#1769AA]"
                    >
                      {v}
                    </Link>
                  ))}
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[#344054]">
                  {BILLING_RULES.map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-md">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  Route-Level Listed Rate
                </p>
                <p className="mt-1 text-3xl font-bold text-[#103B63]">
                  {formatINR(route.ratePerKm)}
                  <span className="text-sm font-normal text-[#667085]">/km</span>
                </p>
                <p className="mt-1 text-xs text-[#667085]">
                  Min 300 km/calendar day billing
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1769AA] px-4 py-3 text-sm font-semibold text-white hover:bg-[#103B63]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Request Exact Quote</span>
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
          title={`Bangalore to ${route.destination} FAQ`}
          subtitle="Route-specific answers for travelers."
          items={route.faqs}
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
