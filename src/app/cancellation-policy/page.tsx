import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, RotateCcw } from "lucide-react";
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
  title: `Cancellation & Refund Policy | ${SITE_CONFIG.brandName}`,
  description: `Legally binding Cancellation & Refund Policy for vehicle rentals, fixed-departure packages, and customized tours with ${SITE_CONFIG.brandName}.`,
  alternates: { canonical: "/cancellation-policy" },
};

const CANCELLATION_FAQS = [
  {
    question: "How long does it take to receive an approved refund?",
    answer:
      "Approved refunds are processed back to the original payment method (UPI/Bank Transfer) within 7 to 10 business days from cancellation confirmation.",
  },
  {
    question: "Can we reschedule our travel date instead of cancelling?",
    answer:
      "Yes, one-time date rescheduling requested at least 7 days before departure is accommodated subject to vehicle/hotel availability and any seasonal fare difference.",
  },
];

export default function CancellationPolicyPage() {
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
                  Cancellation Policy
                </li>
              </ol>
            </nav>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#FACC15]">
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Transparent Refund Slabs</span>
            </div>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Cancellation &amp; Refund Policy
            </h1>
            <p className="mt-2 text-sm text-white/85 sm:text-base">
              Legally binding cancellation slabs and refund timelines for{" "}
              {SITE_CONFIG.brandName}.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl space-y-8 px-4 py-10 text-sm leading-relaxed text-[#344054] sm:px-6 sm:py-14 sm:text-base lg:px-8">
          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              1. Standard Cancellation Slabs (Vehicle Rentals &amp; Private
              Tours)
            </h2>
            <p className="mt-2">
              All cancellation requests must be submitted in writing via email (
              {SITE_CONFIG.email}) or official WhatsApp ({SITE_CONFIG.phoneDisplay}
              ) referencing your Booking ID. Applicable charges:
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#E5E7EB]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#F8FAFC] text-[#103B63]">
                  <tr>
                    <th className="px-4 py-3 font-bold">
                      Cancellation Notice Before Departure
                    </th>
                    <th className="px-4 py-3 font-bold">Cancellation Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  <tr>
                    <td className="px-4 py-3 font-medium">
                      15 days or more before trip start
                    </td>
                    <td className="px-4 py-3">
                      10% of total booking value (admin &amp; blocking fee)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">
                      7 to 14 days before trip start
                    </td>
                    <td className="px-4 py-3">25% of total booking value</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">
                      3 to 6 days before trip start
                    </td>
                    <td className="px-4 py-3">50% of total booking value</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">
                      Less than 48 hours or No-Show
                    </td>
                    <td className="px-4 py-3 font-semibold text-rose-600">
                      100% of advance / no refund
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              2. Fixed-Departure &amp; Peak-Season Packages
            </h2>
            <p className="mt-2">
              Fixed-departure group tours (such as the December 25 Goa Holiday
              Package), long-weekend peak dates, and festival blocks (Dasara,
              Diwali, Christmas/New Year) carry non-refundable hotel and
              transport supplier commitments. Any third-party hotel, flight,
              train, or darshan/safari permit cancellation fees will be deducted
              at actuals in addition to the standard slab.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              3. Cancellation by {SITE_CONFIG.brandName}
            </h2>
            <p className="mt-2">
              In the rare event that we must cancel a trip due to mechanical
              exigency without a suitable replacement or official force majeure
              closures, customers will receive a 100% refund of unused advance
              payments or a full credit note for rescheduling.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#103B63]">
              4. Refund Processing &amp; Jurisdiction
            </h2>
            <p className="mt-2">
              Eligible refunds are credited within{" "}
              <strong>7–10 business days</strong> via original payment mode.
              Disputes are subject to the exclusive jurisdiction of courts in{" "}
              <strong>Bengaluru, Karnataka, India</strong>.
            </p>
          </div>
        </section>

        <PageFAQ
          title="Cancellation & Refund FAQ"
          subtitle="Common questions about rescheduling and refund timelines."
          items={CANCELLATION_FAQS}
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
