import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronRight, MessageCircle } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { MASTER_DESTINATIONS, MASTER_PACKAGES } from "@/data/masterCatalogue";
import { SITE_CONFIG } from "@/lib/constants";
import { formatINR, getWhatsAppEnquiryUrl } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MASTER_DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dest = MASTER_DESTINATIONS.find((d) => d.slug === slug);
  if (!dest) return {};

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
    ),
    title: `${dest.name} Tour Packages & Travel Guide | ${SITE_CONFIG.brandName}`,
    description: dest.overview,
    alternates: { canonical: `/destinations/${dest.slug}` },
  };
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const dest = MASTER_DESTINATIONS.find((d) => d.slug === slug);
  if (!dest) notFound();

  const relatedPackages = MASTER_PACKAGES.filter((p) =>
    dest.relatedPackageSlugs.includes(p.slug)
  );

  const whatsappUrl = getWhatsAppEnquiryUrl(
    `Hello Khushi Travels, I want to plan a family/group tour to ${dest.name}.`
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
                  <Link href="/destinations" className="hover:text-white">
                    Destinations
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-white/60" />
                </li>
                <li className="font-semibold text-white">{dest.name}</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#93C5FD]">
                  {dest.region} • Best Season: {dest.bestSeason}
                </span>
                <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">
                  {dest.name} Tours &amp; Travel Guide
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {dest.overview}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/20 shadow-xl">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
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
            <div className="space-y-8 lg:col-span-8">
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="text-xl font-bold text-[#103B63]">
                  Top Attractions in {dest.name}
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {dest.topAttractions.map((attr) => (
                    <li
                      key={attr}
                      className="flex items-center gap-2 text-sm text-[#344054]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#1769AA]" />
                      <span>{attr}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {relatedPackages.length > 0 ? (
                <div>
                  <h2 className="text-xl font-bold text-[#103B63]">
                    Featured Packages for {dest.name}
                  </h2>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {relatedPackages.map((pkg) => (
                      <Link
                        key={pkg.id}
                        href={`/packages/${pkg.slug}`}
                        className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all hover:border-[#1769AA]/45 hover:shadow-md"
                      >
                        <div>
                          <span className="text-xs font-semibold text-[#1769AA]">
                            {pkg.duration}
                          </span>
                          <h3 className="mt-1 text-base font-bold text-[#171717] group-hover:text-[#1769AA]">
                            {pkg.name}
                          </h3>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-[#F1F5F9] pt-3">
                          <span className="font-bold text-[#103B63]">
                            From {formatINR(pkg.startingPrice)}
                          </span>
                          <ArrowRight className="h-4 w-4 text-[#1769AA]" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                <h2 className="text-lg font-bold text-[#103B63]">
                  Plan Your {dest.name} Trip
                </h2>
                <p className="mt-2 text-sm text-[#475467]">
                  Get a custom itinerary with Silver, Gold, or Platinum options.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1769AA] px-4 py-3 text-sm font-semibold text-white hover:bg-[#103B63]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </aside>
          </div>
        </section>

        <PageFAQ
          title={`${dest.name} Travel FAQ`}
          subtitle={`Frequently asked questions about traveling to ${dest.name}.`}
          items={dest.faqs}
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
