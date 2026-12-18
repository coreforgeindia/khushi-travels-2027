import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { BILLING_RULES, VEHICLE_FLEET } from "@/data/masterCatalogue";
import { SITE_CONFIG } from "@/lib/constants";
import { formatINR, getWhatsAppEnquiryUrl } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return VEHICLE_FLEET.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const veh = VEHICLE_FLEET.find((v) => v.slug === slug);
  if (!veh) return {};

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
    ),
    title: `${veh.name} — Karnataka Vehicle Rental | ${SITE_CONFIG.brandName}`,
    description: `Karnataka Vehicle Rental: ${veh.name} (${veh.seats}) at ${formatINR(veh.ratePerKm)}/km from Bangalore. ${veh.summary}`,
    alternates: { canonical: `/fleet/${veh.slug}` },
  };
}

export default async function VehicleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const veh = VEHICLE_FLEET.find((v) => v.slug === slug);
  if (!veh) notFound();

  const whatsappUrl = getWhatsAppEnquiryUrl(
    `Hello Khushi Travels, I want to rent the ${veh.name} (${veh.seats}) at ₹${veh.ratePerKm}/km.`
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
                  <Link href="/fleet" className="hover:text-white">
                    Vehicle Rentals
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-white/60" />
                </li>
                <li className="font-semibold text-white">{veh.name}</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#93C5FD]">
                  <Users className="h-3.5 w-3.5" />
                  {veh.seats} • {veh.category}
                </span>
                <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">
                  {veh.name}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {veh.summary}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/20 bg-white shadow-xl">
                  <Image
                    src={veh.image}
                    alt={veh.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-contain p-3"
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
                  Amenities &amp; Ideal Use Cases
                </h2>
                <p className="mt-2 text-sm text-[#475467]">
                  <strong className="text-[#171717]">Ideal for:</strong>{" "}
                  {veh.idealFor}
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {veh.amenities.map((am) => (
                    <li
                      key={am}
                      className="flex items-center gap-2 text-sm text-[#344054]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#1769AA]" />
                      <span>{am}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                <h2 className="text-xl font-bold text-[#103B63]">
                  Billing &amp; Transparency Rules
                </h2>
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
                  Outstation Rate
                </p>
                <p className="mt-1 text-3xl font-bold text-[#103B63]">
                  {formatINR(veh.ratePerKm)}
                  <span className="text-sm font-normal text-[#667085]">/km</span>
                </p>
                <p className="mt-1 text-xs text-[#667085]">
                  Driver Allowance: {formatINR(veh.driverAllowancePerDay)}/day
                  (6 AM – 10 PM)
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
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#103B63] hover:border-[#1769AA]"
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
          title={`${veh.name} Rental FAQ`}
          subtitle="Frequently asked questions for this vehicle."
          items={veh.faqs}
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
