import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { SITE_CONFIG } from "@/lib/constants";
import type { WeekendTripDetail } from "@/types/weekendTrip";
import { DestinationGallery } from "./DestinationGallery";
import { EnquiryForm } from "./EnquiryForm";
import { InclusionExclusionTabs } from "./InclusionExclusionTabs";
import { ItineraryAccordion } from "./ItineraryAccordion";
import { ThingsToCarry } from "./ThingsToCarry";
import { TripHighlights } from "./TripHighlights";
import { TripInformation } from "./TripInformation";
import { TripOverview } from "./TripOverview";

interface TripDetailPageProps {
  trip: WeekendTripDetail;
}

export function TripDetailPage({ trip }: TripDetailPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <Header />

      <main className="flex-1 bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-5 pb-14 sm:px-6 sm:pt-7 sm:pb-16 lg:px-8 lg:pb-20">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#667085] sm:text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-[#1769AA]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-[#667085]/70" />
              </li>
              <li>
                <Link
                  href="/weekend-packages"
                  className="transition-colors hover:text-[#1769AA]"
                >
                  Weekend Packages
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-[#667085]/70" />
              </li>
              <li className="font-semibold text-[#171717]">{trip.name}</li>
            </ol>
          </nav>

          {/* Top Destination Image Gallery */}
          <DestinationGallery images={trip.images} />

          {/* Two-Column Content & Sticky Enquiry Sidebar */}
          <div className="mt-8 grid grid-cols-1 gap-9 lg:mt-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Main Content Column */}
            <div className="lg:col-span-8">
              <TripInformation trip={trip} />

              <TripOverview
                summary={trip.overviewSummary}
                extended={trip.overviewExtended}
              />

              <TripHighlights highlights={trip.highlights} />

              <hr className="my-8 border-[#E5E7EB] sm:my-10" />

              <ItineraryAccordion days={trip.itinerary} />

              <hr className="my-8 border-[#E5E7EB] sm:my-10" />

              <InclusionExclusionTabs
                tripName={trip.name}
                inclusions={trip.inclusions}
                exclusions={trip.exclusions}
                bookingNote={trip.bookingNote}
              />

              <hr className="my-8 border-[#E5E7EB] sm:my-10" />

              <ThingsToCarry thingsToCarry={trip.thingsToCarry} />
            </div>

            {/* Right Sticky Enquiry Form Column */}
            <div className="lg:col-span-4">
              <EnquiryForm
                tripName={trip.name}
                tripLabel={trip.enquiryTripLabel}
                intro={trip.enquiryIntro}
              />
            </div>
          </div>
        </div>

        <PageFAQ
          title={`${trip.name} Weekend Trip FAQ`}
          subtitle={`Answers for your ${trip.name} trip from Bangalore.`}
          items={[
            {
              question: `How can I book the ${trip.name} weekend package from Bangalore?`,
              answer: `Submit the enquiry form on this page or message us on WhatsApp (${SITE_CONFIG.phoneDisplay}) with your travel dates and group size for an instant quotation.`,
            },
            {
              question: `Which vehicles are available for ${trip.name}?`,
              answer:
                "You can choose from Executive Sedans, Toyota Innova Crysta, 9/12/13/16-Seater Tempo Travellers, Force Urbania, or 21–50 Seater AC Coaches.",
            },
          ]}
        />
      </main>

      <Footer />

      <div className="pointer-events-none fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
        <BackToTop />
        <WhatsAppButton
          message={`Hello ${SITE_CONFIG.brandName}, I would like to enquire about the ${trip.name} weekend trip from Bangalore.`}
        />
      </div>
    </div>
  );
}
