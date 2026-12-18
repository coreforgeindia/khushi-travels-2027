import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Bus,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Users,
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

const HERO_BADGES = [
  { icon: Users, label: "Family Travel" },
  { icon: Compass, label: "Pilgrimage Tours" },
  { icon: Bus, label: "Group Trips" },
];

const STATS = [
  { icon: Briefcase, value: "1,500+", label: "Trips Organised" },
  { icon: Users, value: "25,000+", label: "Happy Travellers" },
  { icon: MapPin, value: "100+", label: "Destinations" },
  { icon: Star, value: "4.8/5", label: "Traveller Rating" },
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
    desc: "From all 31 Karnataka districts to Pan-India holidays, pilgrimages, and 110 seasonal 2027 travel guides.",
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
        {/* Scenic Hero with Curved Wave Bottom (matching reference) */}
        <section className="relative overflow-hidden bg-[#072642] text-white">
          <Image
            src="/images/weekend-packages/chikmagalur.jpg"
            alt="Misty Western Ghats hills in Karnataka"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#062038]/95 via-[#082E4F]/85 to-[#0A3A63]/70"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 sm:pt-12 sm:pb-24 lg:px-8">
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

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  About Khushi{" "}
                  <span className="block text-[#FACC15]">
                    Tours And Travels
                  </span>
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                  Bengaluru&apos;s trusted Karnataka Vehicle Rental &amp;
                  Domestic Tourism partner—connecting families, pilgrims, and
                  corporate teams with safe vehicles and thoughtfully paced
                  itineraries.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 max-w-md border-t border-white/15 pt-5">
                  {HERO_BADGES.map((b) => {
                    const Icon = b.icon;
                    return (
                      <div key={b.label} className="flex items-center gap-2">
                        <Icon className="h-5 w-5 shrink-0 text-[#FACC15]" />
                        <span className="text-xs font-semibold sm:text-sm">
                          {b.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/25 bg-white shadow-2xl">
                  <Image
                    src="/images/fleet/white-deluxe-bus.jpg"
                    alt="Khushi Tours And Travels White Luxury Touring Bus"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-contain p-3"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Curved White Wave Separator */}
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-10 w-full fill-white sm:h-14"
          >
            <path d="M0,32 C360,72 1080,0 1440,38 L1440,70 L0,70 Z" />
          </svg>
        </section>

        {/* Our Story + Postcards + Dispatch Card */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Story */}
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center gap-2">
                <span className="h-4 w-1 rounded-full bg-[#FACC15]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">
                  Our Story
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold leading-snug text-[#0A2E4D] sm:text-3xl">
                Built for Comfortable, Hassle-Free Travel Across{" "}
                <span className="text-[#1769AA]">Karnataka &amp; India</span>
              </h2>
              <p className="text-sm leading-relaxed text-[#475467]">
                At <strong>{SITE_CONFIG.brandName}</strong> (also known as{" "}
                <em>{SITE_CONFIG.brandAliases}</em>), we believe great road trips
                and holidays begin with reliable vehicles, experienced highway
                chauffeurs, and honest pricing.
              </p>
              <p className="text-sm leading-relaxed text-[#475467]">
                Whether you are exploring all 31 districts of Karnataka—from
                Mysuru Palace and Coorg coffee estates to Hampi, Gokarna, and
                Badami—or planning pan-India journeys to Kashmir, Rajasthan,
                Kerala, Varanasi, or Goa, our team coordinates every detail from
                doorstep pickup to safe return.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/fleet"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#103B63] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1769AA]"
                >
                  <span>View Vehicle Fleet</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-5 py-2.5 text-sm font-semibold text-[#103B63] hover:border-[#1769AA]"
                >
                  <span>Explore Packages</span>
                </Link>
              </div>
            </div>

            {/* Center Dual Tilted Postcards */}
            <div className="flex flex-col items-center justify-center gap-4 py-2 lg:col-span-3">
              <div className="relative h-40 w-56 overflow-hidden rounded-2xl border-4 border-white shadow-lg -rotate-3">
                <Image
                  src="/images/weekend-packages/hampi.jpg"
                  alt="Hampi Stone Chariot Karnataka"
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </div>
              <div className="relative -mt-6 ml-8 h-36 w-48 overflow-hidden rounded-2xl border-4 border-white shadow-lg rotate-3">
                <Image
                  src="/images/karnataka/chamundi-hills-mysuru.jpg"
                  alt="Chamundi Hills Temple Mysuru"
                  fill
                  sizes="192px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Head Office & 24/7 Dispatch Card */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 shadow-sm lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F2FB] text-[#1769AA]">
                  <Clock className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-[#103B63]">
                  Head Office &amp; 24/7 Dispatch
                </h3>
              </div>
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
                className="mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0D7A3E] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0A6131]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* 4-Column Trust Stats Bar (matching reference) */}
          <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-5 sm:grid-cols-4 sm:divide-x sm:divide-[#E5E7EB]">
            {STATS.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.label}
                  className="flex items-center justify-center gap-3 px-2"
                >
                  <Icon
                    className="h-6 w-6 shrink-0 text-[#1769AA]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-lg font-bold text-[#103B63] sm:text-xl">
                      {st.value}
                    </p>
                    <p className="text-[11px] font-medium text-[#667085] sm:text-xs">
                      {st.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4 Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
