import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, FileText } from "lucide-react";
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
  title: `Terms & Conditions | ${SITE_CONFIG.brandName}`,
  description: `Legally binding Terms & Conditions for vehicle rentals, Tempo Travellers, Force Urbania, and tour packages with ${SITE_CONFIG.brandName}, Bengaluru.`,
  alternates: { canonical: "/terms-and-conditions" },
};

const TERMS_FAQS = [
  {
    question: "How is the 300 km minimum per calendar day calculated?",
    answer:
      "For outstation trips, billing is calculated per calendar day (12:00 AM to 11:59 PM) with a minimum of 300 km/day multiplied by the number of trip days, or actual garage-to-garage kilometres—whichever is higher.",
  },
  {
    question: "Are FASTag tolls, parking, and interstate permits included in the per-km rate?",
    answer:
      "No. Unless explicitly stated in a written all-inclusive quote, highway FASTag tolls, parking fees, and interstate state-border permits are billed separately at actuals.",
  },
];

export default function TermsAndConditionsPage() {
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
                <li className="font-semibold text-white">
                  Terms &amp; Conditions
                </li>
              </ol>
            </nav>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#FACC15]">
              <FileText className="h-3.5 w-3.5" />
              <span>Binding Service Agreement</span>
            </div>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 text-sm text-white/85 sm:text-base">
              Legally binding terms governing vehicle rentals and tour packages
              booked with {SITE_CONFIG.brandName}.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl space-y-8 px-4 py-10 text-sm leading-relaxed text-[#344054] sm:px-6 sm:py-14 sm:text-base lg:px-8">
          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              1. Booking Confirmation &amp; Payment Terms
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                All quotations shared via website, email, or WhatsApp are
                subject to vehicle and hotel availability at the time of booking
                confirmation.
              </li>
              <li>
                A booking is confirmed only upon receipt of the agreed advance
                deposit and issuance of a written Booking Reference from{" "}
                {SITE_CONFIG.brandName}.
              </li>
              <li>
                Remaining trip balance must be settled as specified in the
                quotation (typically prior to departure or upon trip start), with
                final extra-kilometre/toll reconciliation at trip completion.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              2. Vehicle Rental Billing &amp; Usage Rules
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                <strong>Minimum Billing:</strong> Outstation rentals carry a
                mandatory minimum of <strong>300 km per calendar day</strong>.
              </li>
              <li>
                <strong>Kilometre &amp; Time Calculation:</strong> Distance and
                hours are measured from garage-to-garage (Bengaluru dispatch hub
                and back).
              </li>
              <li>
                <strong>Driver Allowance (Bata):</strong> Daily driver allowance
                covers standard duty between 6:00 AM and 10:00 PM. Night driving
                or early/late duty outside 6 AM – 10 PM may attract additional
                night bata as disclosed in your quotation.
              </li>
              <li>
                <strong>Tolls, Parking &amp; Permits:</strong> Highway FASTag
                tolls, airport/monument parking charges, hill-station entry
                taxes, and interstate border permits are payable by the customer
                at actuals.
              </li>
              <li>
                <strong>AC Usage in Hills:</strong> For safety and engine
                performance on steep ghats (e.g., Ooty, Kodaikanal, Coorg,
                Chikmagalur, Wayanad), vehicle AC may be switched off during
                steep uphill climbs.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              3. Passenger Conduct, Luggage &amp; Safety
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                Seating capacity must strictly match the booked vehicle limit.
                Overloading beyond RTO-permitted passenger count is prohibited.
              </li>
              <li>
                Smoking, consumption of illegal substances, or carrying
                hazardous/flammable items inside vehicles is strictly prohibited.
                Any interior damage or heavy soiling will be billed at actual
                cleaning/repair cost.
              </li>
              <li>
                Guests are responsible for their personal belongings, valuables,
                and valid photo ID proofs throughout the journey.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              4. Force Majeure &amp; Limitation of Liability
            </h2>
            <p className="mt-2">
              {SITE_CONFIG.brandName} shall not be liable for delays, route
              diversions, or service interruptions caused by natural calamities,
              landslides, highway closures, bandhs/strikes, forest gate night
              curfews (such as Bandipur/Muthanga 9 PM – 6 AM closure), traffic
              accidents, or government orders. Our liability in any dispute is
              strictly limited to the booking amount paid to us for the
              affected service.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              5. Governing Law &amp; Jurisdiction
            </h2>
            <p className="mt-2">
              These Terms &amp; Conditions are governed by the laws of India.
              Any legal dispute arising out of bookings or services with{" "}
              {SITE_CONFIG.brandName} shall fall under the exclusive
              jurisdiction of the competent courts in{" "}
              <strong>Bengaluru, Karnataka, India</strong>.
            </p>
          </div>
        </section>

        <PageFAQ
          title="Terms & Conditions FAQ"
          subtitle="Clarifications on billing rules, permits, and legal terms."
          items={TERMS_FAQS}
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
