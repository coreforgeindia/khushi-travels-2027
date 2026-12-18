import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bus,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Navigation,
  Sparkles,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { TRAVEL_BLOGS_2027 } from "@/data/blogs2027";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppEnquiryUrl } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TRAVEL_BLOGS_2027.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = TRAVEL_BLOGS_2027.find((b) => b.slug === slug);
  if (!blog) return {};

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
    ),
    title: `${blog.title} | ${SITE_CONFIG.brandName}`,
    description: blog.excerpt,
    alternates: { canonical: `/blog/${blog.slug}` },
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      images: [blog.image],
    },
  };
}

const GALLERY_TILES = [
  { src: "/images/weekend-packages/coorg.jpg", alt: "Coorg coffee hills" },
  { src: "/images/weekend-packages/hampi.jpg", alt: "Hampi Stone Chariot" },
  { src: "/images/weekend-packages/gokarna.jpg", alt: "Gokarna Om Beach" },
  { src: "/images/weekend-packages/chikmagalur.jpg", alt: "Chikmagalur peaks" },
  { src: "/images/weekend-packages/sakleshpur.jpg", alt: "Sakleshpur green ghats" },
  { src: "/images/weekend-packages/dandeli.jpg", alt: "Dandeli river rafting" },
];

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = TRAVEL_BLOGS_2027.find((b) => b.slug === slug);
  if (!blog) notFound();

  const relatedBlogs = TRAVEL_BLOGS_2027.filter(
    (b) => b.slug !== blog.slug && (b.region === blog.region || b.season === blog.season)
  ).slice(0, 4);

  const whatsappUrl = getWhatsAppEnquiryUrl(
    `Hello Khushi Travels, I read your 2027 guide on ${blog.destination} (${blog.season}) and would like a Karnataka vehicle/tour quote.`
  );

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.excerpt,
    image: blog.image,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <Header />

      <main className="flex-1">
        {/* Clean Editorial Header */}
        <section className="border-b border-[#E5E7EB] bg-[#F8FAFC]">
          <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#667085] sm:text-sm">
                <li>
                  <Link href="/" className="hover:text-[#1769AA]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li>
                  <Link href="/blog" className="hover:text-[#1769AA]">
                    Karnataka &amp; 2027 Blogs
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li className="font-semibold text-[#103B63]">
                  {blog.destination}
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-md bg-[#0D4A3E] px-3 py-1 text-white">
                {blog.region}
              </span>
              <span className="rounded-md bg-[#E8F2FB] px-3 py-1 text-[#1769AA]">
                {blog.season}
              </span>
              <span className="inline-flex items-center gap-1 text-[#475467]">
                <Calendar className="h-3.5 w-3.5 text-[#1769AA]" />
                {blog.monthRange}
              </span>
              <span className="inline-flex items-center gap-1 text-[#475467]">
                <Clock className="h-3.5 w-3.5 text-[#1769AA]" />
                {blog.readTime}
              </span>
            </div>

            <h1 className="mt-3 max-w-4xl text-2xl font-bold leading-tight tracking-tight text-[#103B63] sm:text-4xl">
              {blog.title}
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475467] sm:text-base">
              {blog.excerpt}
            </p>
          </div>
        </section>

        {/* 2-Column Editorial Layout (Main Article + Sticky Sidebar) */}
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Main Article */}
            <article className="space-y-8 lg:col-span-8">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#F5F8FC] shadow-md">
                <Image
                  src={blog.image}
                  alt={blog.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>

              {/* Why Visit & Specialty */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                  <div className="flex items-center gap-2 text-[#103B63]">
                    <Compass className="h-5 w-5 text-[#1769AA]" />
                    <h2 className="text-lg font-bold">
                      Why Visit {blog.destination} in {blog.season}
                    </h2>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#344054]">
                    {blog.whyVisit}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                  <div className="flex items-center gap-2 text-[#103B63]">
                    <Sparkles className="h-5 w-5 text-[#1769AA]" />
                    <h2 className="text-lg font-bold">Place Specialty</h2>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#344054]">
                    {blog.specialty}
                  </p>
                </div>
              </div>

              {/* Visual Route Map Stepper */}
              <section
                aria-label="Route Map"
                className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#103B63]">
                    <Navigation className="h-5 w-5 text-[#1769AA]" />
                    <h2 className="text-xl font-bold">
                      2027 Route Map &amp; Highway Guide
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#E8F2FB] px-3 py-1 text-xs font-semibold text-[#1769AA]">
                    {blog.distanceFromBangalore} &bull;{" "}
                    {blog.routeMapSummary.driveTime}
                  </span>
                </div>

                <p className="mt-2 text-xs text-[#667085] sm:text-sm">
                  Corridor: <strong>{blog.routeMapSummary.highway}</strong>{" "}
                  &bull; Recommended Karnataka Rental:{" "}
                  <Link
                    href="/fleet"
                    className="font-semibold text-[#1769AA] hover:underline"
                  >
                    {blog.routeMapSummary.recommendedVehicle}
                  </Link>
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {blog.routeMapSummary.stops.map((stop, i) => (
                    <div key={stop} className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#1769AA]/25 bg-[#F5F8FC] px-3 py-2 text-xs font-semibold text-[#103B63]">
                        <MapPin className="h-3.5 w-3.5 text-[#1769AA]" />
                        {stop}
                      </span>
                      {i < blog.routeMapSummary.stops.length - 1 ? (
                        <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8]" />
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>

              {/* 2027 Itinerary */}
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="text-xl font-bold text-[#103B63]">
                  Recommended 2027 Itinerary ({blog.idealDuration})
                </h2>
                <div className="mt-4 space-y-4">
                  {blog.itineraryHighlights.map((item) => (
                    <div
                      key={item.day}
                      className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-4"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">
                        {item.day}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-[#171717]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#475467]">
                        {item.details}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Packing & Travel Tips */}
              <section className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                <h2 className="text-xl font-bold text-[#103B63]">
                  {blog.season} Packing &amp; Travel Tips
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#344054]">
                  {blog.packingTips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Internal Linking Hub for Karnataka Tourism & Vehicle Rental */}
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="text-lg font-bold text-[#103B63]">
                  Explore More Karnataka Tourism &amp; Rentals
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Link
                    href="/destinations/karnataka"
                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#103B63] hover:border-[#1769AA]"
                  >
                    <span>Explore Karnataka Destinations</span>
                    <ArrowRight className="h-4 w-4 text-[#1769AA]" />
                  </Link>
                  <Link
                    href="/fleet"
                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#103B63] hover:border-[#1769AA]"
                  >
                    <span>Karnataka Vehicle Rental Tariff</span>
                    <Bus className="h-4 w-4 text-[#1769AA]" />
                  </Link>
                  <Link
                    href="/local-trips"
                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#103B63] hover:border-[#1769AA]"
                  >
                    <span>Bangalore One-Day Local Trips</span>
                    <ArrowRight className="h-4 w-4 text-[#1769AA]" />
                  </Link>
                  <Link
                    href="/routes"
                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#103B63] hover:border-[#1769AA]"
                  >
                    <span>14 Outstation Highway Routes</span>
                    <ArrowRight className="h-4 w-4 text-[#1769AA]" />
                  </Link>
                </div>
              </section>

              {/* CTA Banner */}
              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0D4A3E] p-6 text-white sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold sm:text-xl">
                    Ready to plan {blog.destination} in 2027?
                  </h2>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">
                    Book a white Innova Crysta, Force Urbania, Tempo Traveller,
                    or complete Gold/Platinum tour package.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={blog.relatedPackageHref}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#0D4A3E] hover:bg-[#F5F8FC]"
                  >
                    <span>View Package</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1769AA] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E7BC4]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Quote</span>
                  </a>
                </div>
              </div>
            </article>

            {/* Right Sticky Editorial Sidebar (matching REVIVE / Karnataka Blogs structure) */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                {/* Quick Links / Categories */}
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs">
                  <h2 className="border-b border-[#F1F5F9] pb-3 text-base font-bold text-[#103B63]">
                    Karnataka Tourism Categories
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li>
                      <Link
                        href="/blog"
                        className="flex items-center justify-between py-1 text-[#344054] hover:text-[#1769AA]"
                      >
                        <span>All 2027 Seasonal Guides</span>
                        <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-xs font-semibold">
                          50
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/packages"
                        className="flex items-center justify-between py-1 text-[#344054] hover:text-[#1769AA]"
                      >
                        <span>Tour Packages from Bangalore</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/weekend-packages"
                        className="flex items-center justify-between py-1 text-[#344054] hover:text-[#1769AA]"
                      >
                        <span>18 Weekend Trips</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/fleet"
                        className="flex items-center justify-between py-1 text-[#344054] hover:text-[#1769AA]"
                      >
                        <span>Karnataka Vehicle Rental</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Karnataka Photo Gallery Widget */}
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs">
                  <h2 className="border-b border-[#F1F5F9] pb-3 text-base font-bold text-[#103B63]">
                    Karnataka Visuals
                  </h2>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {GALLERY_TILES.map((tile) => (
                      <Link
                        key={tile.src}
                        href="/destinations/karnataka"
                        className="relative aspect-square overflow-hidden rounded-lg bg-[#F5F8FC]"
                      >
                        <Image
                          src={tile.src}
                          alt={tile.alt}
                          fill
                          sizes="100px"
                          className="object-cover transition-transform duration-300 hover:scale-110"
                        />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Related Posts */}
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5">
                  <h2 className="border-b border-[#E5E7EB] pb-3 text-base font-bold text-[#103B63]">
                    Related Travel Guides
                  </h2>
                  <div className="mt-3 space-y-3">
                    {relatedBlogs.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/blog/${rel.slug}`}
                        className="group flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-2xs transition-colors hover:border-[#1769AA]"
                      >
                        <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={rel.image}
                            alt={rel.imageAlt}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold text-[#1769AA]">
                            {rel.season}
                          </p>
                          <h3 className="line-clamp-2 text-xs font-bold text-[#171717] group-hover:text-[#1769AA]">
                            {rel.title}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        <PageFAQ
          title={`${blog.destination} 2027 FAQ`}
          subtitle={`Frequently asked questions for visiting ${blog.destination} in ${blog.season}.`}
          items={blog.faqs}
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
