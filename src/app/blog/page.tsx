import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BlogsExplorer } from "@/components/blog/BlogsExplorer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
  ),
  title: `50 Seasonal 2027 India Travel Blogs & Itineraries | ${SITE_CONFIG.brandName}`,
  description:
    "Explore 50 in-depth 2027 travel guides covering Winter, Summer, Monsoon, and Festive itineraries from Bangalore with route maps, specialties, packing tips, and FAQs.",
  alternates: { canonical: "/blog" },
};

const BLOG_INDEX_FAQS = [
  {
    question: "How are the 2027 travel blogs organized?",
    answer:
      "All 50 travel guides are organized by Indian travel seasons—Winter 2027, Summer 2027, Monsoon 2027, and Festive & Autumn 2027—so you can pick the best destination for your travel month.",
  },
  {
    question: "Do the blogs include route maps and vehicle recommendations?",
    answer:
      "Yes, every guide includes highway routes from Bangalore, key stops, drive times, day-by-day itineraries, and recommended vehicles (Sedan, Innova Crysta, Tempo Traveller, or Force Urbania).",
  },
];

export default function BlogIndexPage() {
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
                <li className="font-semibold text-white">2027 Travel Blogs</li>
              </ol>
            </nav>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              2027 India Tourism Guides &amp; Seasonal Itineraries
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              50 detailed seasonal travel guides covering Winter, Summer,
              Monsoon, and Festive 2027 trips with route maps, specialties, and
              day-wise plans.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <BlogsExplorer />
        </section>

        <PageFAQ
          title="2027 Travel Guides FAQ"
          subtitle="Planning tips for seasonal trips across India in 2027."
          items={BLOG_INDEX_FAQS}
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
