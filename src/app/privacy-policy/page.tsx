import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldCheck } from "lucide-react";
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
  title: `Privacy Policy | ${SITE_CONFIG.brandName}`,
  description: `Legally binding Privacy Policy of ${SITE_CONFIG.brandName} governing personal data collection, WhatsApp enquiries, trip bookings, and data protection under Indian law.`,
  alternates: { canonical: "/privacy-policy" },
};

const PRIVACY_FAQS = [
  {
    question: "How does Khushi Tours And Travels use my phone number and pickup address?",
    answer:
      "Your contact number and pickup address are used solely to issue written quotations, coordinate driver dispatch, share vehicle/chauffeur details, and provide 24/7 trip support.",
  },
  {
    question: "Do you sell or share traveller data with third-party marketers?",
    answer:
      "No. We never sell or rent your personal information. Data is shared only with essential travel fulfillment partners (e.g., partner hotels, forest safari portals, or interstate permit authorities) when required for your confirmed booking.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-[#072642] to-[#1769AA] text-white">
          <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex items-center gap-1.5 text-xs text-white/80 sm:text-sm">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li className="font-semibold text-white">Privacy Policy</li>
              </ol>
            </nav>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#FACC15]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Effective Date: December 2026</span>
            </div>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-white/85 sm:text-base">
              Legally binding data protection and privacy commitments of{" "}
              {SITE_CONFIG.brandName}, Bengaluru.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl space-y-8 px-4 py-10 text-sm leading-relaxed text-[#344054] sm:px-6 sm:py-14 sm:text-base lg:px-8">
          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an enquiry via our website, phone, email, or
              WhatsApp, {SITE_CONFIG.brandName} collects information strictly
              necessary to plan and fulfill your travel request, including:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Full name, phone/WhatsApp number, and email address.</li>
              <li>
                Pickup locality, drop destination, travel dates, passenger
                count, and preferred vehicle or package tier.
              </li>
              <li>
                Government-issued ID details (Aadhaar/Passport/Driving Licence)
                only when mandated for hotel check-ins, temple darshan passes,
                wildlife safari permits, or interstate travel compliance.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              2. Legal Basis &amp; Purpose of Processing
            </h2>
            <p className="mt-2">
              In compliance with the Information Technology Act, 2000 and the
              Digital Personal Data Protection (DPDP) Act, 2023 of India, your
              data is processed strictly for:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>
                Preparing written travel quotations, booking references, and
                GST/billing invoices.
              </li>
              <li>
                Assigning chauffeurs, GPS-tracked fleet vehicles, and
                coordinating hotel/sightseeing reservations.
              </li>
              <li>
                Safety monitoring, emergency support, and compliance with
                Karnataka &amp; interstate transport regulations.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              3. Third-Party Sharing &amp; Confidentiality
            </h2>
            <p className="mt-2">
              We do not sell, trade, or lease traveller personal data. Data is
              disclosed solely on a need-to-know basis to assigned chauffeurs,
              partner accommodations (for Gold/Platinum packages), payment
              gateways/banking partners, or government authorities when legally
              required.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              4. Data Retention, Security &amp; Your Rights
            </h2>
            <p className="mt-2">
              Booking records and tax invoices are retained as required under
              Indian accounting and transport laws. You have the right to
              request access, correction, or deletion of your personal contact
              records (subject to statutory retention rules) by writing to{" "}
              <a
                href={SITE_CONFIG.emailHref}
                className="font-semibold text-[#1769AA] underline"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              or calling {SITE_CONFIG.phoneDisplay}.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              5. Grievance Officer &amp; Jurisdiction
            </h2>
            <p className="mt-2">
              Grievance Officer: Operations Manager, {SITE_CONFIG.brandName},{" "}
              {SITE_CONFIG.address}. All disputes relating to privacy or data
              handling are subject to the exclusive jurisdiction of the courts
              in Bengaluru, Karnataka, India.
            </p>
          </div>
        </section>

        <PageFAQ
          title="Privacy Policy FAQ"
          subtitle="Questions on how we protect your booking details."
          items={PRIVACY_FAQS}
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
