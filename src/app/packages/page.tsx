import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PackagesExplorer } from "@/components/packages/PackagesExplorer";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
  ),
  title: `Tour Packages from Bangalore | ${SITE_CONFIG.brandName}`,
  description:
    "Explore curated holiday, pilgrimage, wildlife, weekend, and special fixed-departure tour packages from Bangalore with transparent Silver, Gold, and Platinum tiers.",
  alternates: { canonical: "/packages" },
};

const PACKAGES_FAQS = [
  {
    question: "What is the difference between Silver, Gold, and Platinum packages?",
    answer:
      "Silver covers sanitized AC transport, driver, fuel, and tolls. Gold adds verified 3-star/4-star hotel stays. Platinum is all-inclusive with a dedicated tour coordinator for groups of 15+.",
  },
  {
    question: "Are displayed starting prices per person or per vehicle?",
    answer:
      "Fixed-departure tours like the Goa December 25 package (₹13,999) are priced per person. Private road-trip starting prices reflect base transport/package starting quotes and are confirmed in your written WhatsApp quotation.",
  },
  {
    question: "Can we customize pickup locations in Bangalore?",
    answer:
      "Yes! We provide doorstep pickup across all 15+ Bangalore localities including Marathahalli, Whitefield, Koramangala, HSR, Indiranagar, Hebbal, Yelahanka, Jayanagar, and Electronic City.",
  },
];

export default function PackagesPage() {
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
                <li className="font-semibold text-white">Tour Packages</li>
              </ol>
            </nav>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Curated Tour Packages from Bangalore
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Browse holiday retreats, sacred pilgrimage circuits, wildlife
              safaris, and fixed-departure group tours with Silver, Gold &amp;
              Platinum options.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <PackagesExplorer />
        </section>

        <PageFAQ
          title="Tour Packages FAQ"
          subtitle="Everything you need to know before booking a package from Bangalore."
          items={PACKAGES_FAQS}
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
