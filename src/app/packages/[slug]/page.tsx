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
  XCircle,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { MASTER_PACKAGES, PACKAGE_TIERS } from "@/data/masterCatalogue";
import { SITE_CONFIG } from "@/lib/constants";
import { formatINR, getWhatsAppEnquiryUrl } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MASTER_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = MASTER_PACKAGES.find((p) => p.slug === slug);
  if (!pkg) return {};

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
    ),
    title: `${pkg.name} | ${SITE_CONFIG.brandName}`,
    description: pkg.summary,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: {
      title: `${pkg.name} | ${SITE_CONFIG.brandName}`,
      description: pkg.summary,
      images: [pkg.image],
    },
  };
}

export default async function PackageDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pkg = MASTER_PACKAGES.find((p) => p.slug === slug);
  if (!pkg) notFound();

  const whatsappUrl = getWhatsAppEnquiryUrl(
    `Hello Khushi Travels, I would like a quotation for the ${pkg.name} (${pkg.duration}).`
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <Header />

      <main className="flex-1">
        {/* Hero */}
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
                  <Link href="/packages" className="hover:text-white">
                    Packages
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-white/60" />
                </li>
                <li className="font-semibold text-white">{pkg.destination}</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#93C5FD]">
                  {pkg.categoryLabel}
                </span>
                <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">
                  {pkg.name}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {pkg.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-3 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 font-medium">
                    <MapPin className="h-4 w-4 text-[#93C5FD]" />
                    {pkg.distanceKm} from Bangalore
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 font-medium">
                    <Clock className="h-4 w-4 text-[#93C5FD]" />
                    {pkg.duration}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/20 shadow-xl">
                  <Image
                    src={pkg.image}
                    alt={pkg.imageAlt}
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

        {/* Body */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Content */}
            <div className="space-y-8 lg:col-span-8">
              {/* Highlights */}
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xs">
                <h2 className="text-xl font-bold text-[#103B63]">
                  Tour Highlights
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {pkg.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[#344054]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Day-by-day Itinerary */}
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xs">
                <h2 className="text-xl font-bold text-[#103B63]">
                  Suggested Day-by-Day Itinerary
                </h2>
                <div className="mt-5 space-y-4">
                  {pkg.itinerary.map((day) => (
                    <div
                      key={day.day}
                      className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-4"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">
                        {day.day}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-[#171717]">
                        {day.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475467]">
                        {day.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
                  <h2 className="text-lg font-bold text-[#103B63]">
                    Inclusions
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-[#344054]">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
                  <h2 className="text-lg font-bold text-[#103B63]">
                    Exclusions
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-[#344054]">
                    {pkg.exclusions.map((exc) => (
                      <li key={exc} className="flex items-start gap-2">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tiers */}
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                <h2 className="text-lg font-bold text-[#103B63]">
                  Available Package Tiers
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {PACKAGE_TIERS.map((tier) => (
                    <div
                      key={tier.name}
                      className="rounded-xl border border-[#E5E7EB] bg-white p-4"
                    >
                      <h3 className="font-bold text-[#171717]">{tier.name}</h3>
                      <p className="text-xs font-medium text-[#1769AA]">
                        {tier.subtitle}
                      </p>
                      <p className="mt-2 text-xs text-[#667085]">
                        {tier.features[0]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Booking Card */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-md">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  {pkg.priceUnit}
                </p>
                <p className="mt-1 text-3xl font-bold text-[#103B63]">
                  {formatINR(pkg.startingPrice)}
                </p>
                <p className="mt-1 text-xs text-[#667085]">
                  Best Time: {pkg.bestTime}
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1769AA] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#103B63]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Get WhatsApp Quotation</span>
                  </a>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#103B63] transition-colors hover:border-[#1769AA]"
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
          title={`${pkg.destination} Package FAQ`}
          subtitle={`Common questions about the ${pkg.name}.`}
          items={pkg.faqs}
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
