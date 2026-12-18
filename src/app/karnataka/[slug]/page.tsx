import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bus,
  ChevronRight,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { KARNATAKA_DISTRICTS } from "@/data/karnatakaDistricts";
import { TRAVEL_BLOGS_2027 } from "@/data/blogs2027";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppEnquiryUrl } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return KARNATAKA_DISTRICTS.map((d) => ({ slug: d.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const district = KARNATAKA_DISTRICTS.find((d) => d.id === slug);
  if (!district) return {};

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
    ),
    title: `${district.name} Tourism & Vehicle Rental | ${SITE_CONFIG.brandName}`,
    description: `${district.tagline}. ${district.description}`,
    alternates: { canonical: `/karnataka/${district.id}` },
    openGraph: {
      title: `${district.name} Tourism Guide | ${SITE_CONFIG.brandName}`,
      description: district.description,
      images: [district.images[0].src],
    },
  };
}

export default async function KarnatakaDistrictPage({ params }: PageProps) {
  const { slug } = await params;
  const district = KARNATAKA_DISTRICTS.find((d) => d.id === slug);
  if (!district) notFound();

  const shortName = district.name.split(" (")[0];
  const districtBlog = TRAVEL_BLOGS_2027.find(
    (b) =>
      b.destination.toLowerCase().includes(shortName.toLowerCase()) ||
      b.slug.includes(district.id)
  );

  const whatsappUrl = getWhatsAppEnquiryUrl(
    `Hello Khushi Travels, I want to plan a trip / rent a vehicle for ${district.name}, Karnataka.`
  );

  const faqs = [
    {
      question: `What are the top tourism places to visit in ${district.name}?`,
      answer: `The must-visit landmarks in ${district.name} include ${district.topPlaces
        .map((p) => p.name)
        .join(", ")}.`,
    },
    {
      question: `Which vehicles can we rent from Bangalore to ${shortName}?`,
      answer:
        "Khushi Tours And Travels offers white Executive Sedans (₹13/km), Toyota Innova Crysta (₹18/km), 9–16 Seater Maharaja Tempo Travellers, Force Urbania, and 21–50 Seater AC Coaches.",
    },
    {
      question: `Can we book a custom family or group package for ${shortName}?`,
      answer:
        "Yes! Choose Silver (transport only), Gold (transport + 3-star/4-star hotel), or Platinum (all-inclusive with tour coordinator).",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#0D4A3E] via-[#0F5C4D] to-[#1769AA] text-white">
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
                  <Link href="/destinations/karnataka" className="hover:text-white">
                    Karnataka
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-white/60" />
                </li>
                <li className="font-semibold text-white">{district.name}</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#FDE047]">
                  <MapPin className="h-3.5 w-3.5" />
                  Karnataka District Tourism Guide
                </span>
                <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  Explore {district.name}
                </h1>
                <p className="mt-2 text-sm font-semibold text-white/95 sm:text-base">
                  {district.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {district.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                {district.images.map((img) => (
                  <div
                    key={img.src + img.alt}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/20 shadow-xl"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 48vw, 24vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Top Tourism Places */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0D4A3E] sm:text-3xl">
                Top Tourism Places in {shortName}
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                Curated landmarks, heritage sites, and nature escapes across{" "}
                {shortName}.
              </p>
            </div>
            {districtBlog ? (
              <Link
                href={`/blog/${districtBlog.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1769AA]/30 bg-[#EEF5FC] px-4 py-2 text-xs font-semibold text-[#1769AA] hover:bg-[#1769AA] hover:text-white sm:text-sm"
              >
                <Compass className="h-4 w-4" />
                <span>Read 2027 {shortName} Travel Blog</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : null}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {district.topPlaces.map((place) => (
              <article
                key={place.name}
                className="group overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#0D4A3E]/40 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F8FC]">
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#171717]">
                    {place.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475467]">
                    {place.highlight}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Booking / Rental CTA */}
          <div className="mt-12 grid grid-cols-1 items-center gap-6 rounded-3xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-xl font-bold text-[#103B63] sm:text-2xl">
                Plan Your {shortName} Tour or Vehicle Rental from Bangalore
              </h2>
              <p className="mt-2 text-sm text-[#475467]">
                Book a sanitized white Sedan, Toyota Innova Crysta, 9–16 Seater
                Tempo Traveller, Force Urbania, or AC Bus with transparent
                per-km rates.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0D4A3E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103B63]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Quote</span>
              </a>
              <Link
                href="/fleet"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-semibold text-[#103B63] hover:border-[#1769AA]"
              >
                <Bus className="h-4 w-4" />
                <span>View Fleet</span>
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#103B63]"
              >
                <Phone className="h-4 w-4" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </section>

        <PageFAQ
          title={`${shortName} Tourism FAQ`}
          subtitle={`Everything you need to know about visiting ${shortName}, Karnataka.`}
          items={faqs}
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
