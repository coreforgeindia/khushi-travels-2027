import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactSection } from "@/components/contact/ContactSection";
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
  title: `Contact Us | ${SITE_CONFIG.brandName}`,
  description: `Get in touch with ${SITE_CONFIG.brandName} in Kodigehalli, Vidyaranyapura, Bengaluru for domestic tour packages, pilgrimage trips, weekend escapes, and vehicle rentals. Open 24/7.`,
  alternates: { canonical: "/contact" },
};

const CONTACT_FAQS = [
  {
    question: "Where is Khushi Tours And Travels located in Bangalore?",
    answer:
      "We are located at Ground Floor No: 2, Kodigehalli Main Road, Near Railway Station, Vidyaranyapura, Virupakshapura, Bengaluru - 560097.",
  },
  {
    question: "What are your operating hours for bookings and vehicle dispatch?",
    answer:
      "We operate 24 hours a day, 7 days a week (Monday to Sunday) for airport transfers, early morning outstation departures, and WhatsApp enquiries.",
  },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <Header />

      <main className="flex-1">
        <ContactHero />
        <ContactSection />
        <PageFAQ
          title="Contact & Booking FAQ"
          subtitle="Office location, 24/7 dispatch, and quotation details."
          items={CONTACT_FAQS}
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
