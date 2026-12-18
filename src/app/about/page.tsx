import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bus,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppEnquiryUrl } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushitravel.in"
  ),
  title: `About Us | ${SITE_CONFIG.brandName} — Karnataka Vehicle Rental & Tours`,
  description:
    "Learn about Khushi Tours And Travels in Kodigehalli, Vidyaranyapura, Bengaluru — 24/7 Karnataka vehicle rentals, white-fleet Tempo Travellers, Force Urbania, and curated India & Karnataka tour packages.",
  alternates: { canonical: "/about" },
};

const ABOUT_FAQS = [
  {
    question: "Where is Khushi Tours And Travels headquartered?",
    answer:
      "Our office and 24/7 dispatch hub is located at Ground Floor No: 2, Kodigehalli Main Road, Near Railway Station, Vidyaranyapura, Virupakshapura, Bengaluru - 560097.",
  },
  {
    question: "What makes Khushi Travels different for Karnataka & India trips?",
    answer:
      "We maintain a transparent, centralized per-km vehicle rate card, pure-white sanitized fleet (Sedans, Innova Crysta, Maharaja Tempo Travellers, Force Urbania, and AC Coaches), and flexible Silver, Gold & Platinum tour tiers.",
  },
  {
    question: "Do you operate 24/7 for airport transfers and early morning trips?",
    answer:
      "Yes, our operations team is active 24 hours a day, 7 days a week for Kempegowda International Airport transfers, 4 AM Nandi Hills pickups, and outstation departures.",
  },
];

const PILLARS = [
  {
    icon: Bus,
    title: "White-Fleet Karnataka Vehicle Rental",
    desc: "Clean, sanitized white Sedans, Innova Crysta, 9–16 Seater Tempo Travellers, Force Urbania, and 21–50 Seater AC Coaches.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Rate Card & Billing",
    desc: "No hidden surprises—clear per-km rates, 300 km/day outstation minimum, actual FASTag tolls, and written WhatsApp quotations.",
  },
  {
    icon: Compass,
    title: "Curated Karnataka & India Tours",
    desc: "From all 31 Karnataka districts to Pan-India holidays, pilgrimages, and 50 seasonal 2027 travel guides.",
  },
  {
    icon: Clock,
    title: "24/7 Bangalore Dispatch",
    desc: "Doorstep pickup across 15+ Bengaluru localities—Marathahalli, Whitefield, Koramangala, HSR, Indiranagar, Hebbal & Yelahanka.",
  },
];

export default function AboutPage() {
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
                <li className="font-semibold text-white">About Us</li>
              </ol>
            </nav>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              About {SITE_CONFIG.brandName}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Bengaluru&apos;s trusted Karnataka Vehicle Rental &amp; Domestic
              Tourism partner—connecting families, pilgrims, and corporate teams
              with safe vehicles and thoughtfully paced itineraries.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F2FB] px-3 py-1 text-xs font-semibold text-[#1769AA]">
                <Award className="h-3.5 w-3.5" />
                <span>Kodigehalli, Bengaluru • Open 24/7</span>
              </span>
              <h2 className="text-2xl font-bold text-[#103B63] sm:text-3xl">
                Built for Comfortable Family, Pilgrimage &amp; Group Travel
              </h2>
              <p className="text-sm leading-relaxed text-[#475467] sm:text-base">
                At <strong>{SITE_CONFIG.brandName}</strong> (also known as{" "}
                <em>{SITE_CONFIG.brandAliases}</em>), we believe great road trips
                and holidays begin with reliable vehicles, experienced highway
                chauffeurs, and honest pricing.
              </p>
              <p className="text-sm leading-relaxed text-[#475467] sm:text-base">
                Whether you are exploring all 31 districts of Karnataka—from
                Mysuru Palace and Coorg coffee estates to Hampi, Gokarna, and
                Badami—or planning pan-India journeys to Kashmir, Rajasthan,
                Kerala, Varanasi, or Goa, our team coordinates every detail from
                doorstep pickup to safe return.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/fleet"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1769AA] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103B63]"
                >
                  <span>View Vehicle Fleet</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-semibold text-[#103B63] hover:border-[#1769AA]"
                >
                  <span>Explore Packages</span>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 lg:col-span-5">
              <h3 className="text-lg font-bold text-[#103B63]">
                Head Office &amp; 24/7 Dispatch
              </h3>
              <div className="mt-4 space-y-3 text-sm text-[#344054]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
                  <span>{SITE_CONFIG.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
                  <span>{SITE_CONFIG.operatingHours}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#1769AA]" />
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="font-semibold text-[#103B63] hover:underline"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </p>
              </div>
              <a
                href={getWhatsAppEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0D4A3E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#103B63]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 4 Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F2FB] text-[#1769AA]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475467]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <PageFAQ
          title="About Khushi Tours And Travels FAQ"
          subtitle="Common questions about our Bengaluru office, fleet, and services."
          items={ABOUT_FAQS}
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
