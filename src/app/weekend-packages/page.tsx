import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { WeekendDestinationsExplorer } from "@/components/weekend-packages/WeekendDestinationsExplorer";
import { WEEKEND_PACKAGE_DESTINATIONS } from "@/data/weekendPackages";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
  ),
  title: `Weekend Packages from Bangalore | ${SITE_CONFIG.brandName}`,
  description:
    "Explore all 18 weekend trips from Bangalore including Coorg, Gokarna, Kodaikanal, Chikmagalur, Ooty, Wayanad, Hampi, Dandeli, Sakleshpur, Pondicherry, Munnar, Thekkady, Yercaud, Gandikota, Horsley Hills, Lepakshi & Adiyogi, Goa, and Tirupati & Vellore.",
  alternates: {
    canonical: "/weekend-packages",
  },
  openGraph: {
    title: `Weekend Packages from Bangalore | ${SITE_CONFIG.brandName}`,
    description:
      "Browse 18 weekend trip itineraries departing from Bangalore across Karnataka, Tamil Nadu, Kerala, Andhra Pradesh, Pondicherry, and Goa.",
    type: "website",
  },
};

export default function WeekendPackagesIndexPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <Header />

      <main className="flex-1 bg-white">
        {/* Blue Page Hero */}
        <section
          aria-label="Weekend packages header"
          className="bg-gradient-to-br from-[#103B63] via-[#145187] to-[#1769AA] text-white"
        >
          <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex items-center gap-1.5 text-xs font-medium text-white/80 sm:text-sm">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-white/60" />
                </li>
                <li className="font-semibold text-white">Weekend Packages</li>
              </ol>
            </nav>

            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                Weekend Trips from Bangalore
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Browse all 18 overnight weekend itineraries departing from
                Bangalore across misty hill stations, beaches, heritage sites,
                and spiritual circuits.
              </p>
            </div>
          </div>
        </section>

        {/* Redesigned Explore Weekend Getaways Grid & Search/Filters */}
        <WeekendDestinationsExplorer
          destinations={WEEKEND_PACKAGE_DESTINATIONS}
        />
        <PageFAQ
          title="Weekend Packages FAQ"
          subtitle="Everything about our 18 weekend getaways departing from Bangalore."
          items={[
            {
              question: "When do weekend trips depart from Bangalore?",
              answer:
                "Most weekend packages depart Friday night (around 9–10 PM) or Saturday early morning (5–6 AM) with doorstep pickup across Bangalore.",
            },
            {
              question: "Can private families book these 18 weekend itineraries?",
              answer:
                "Yes! Every weekend destination is available for private families (Sedan/Innova) as well as groups (9–16 Seater Tempo Travellers & Urbania).",
            },
          ]}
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
