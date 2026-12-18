import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DestinationsSection } from "@/components/homepage/DestinationsSection";
import { ExploreIndiaMap } from "@/components/homepage/ExploreIndiaMap";
import { ExploreKarnatakaMap } from "@/components/homepage/ExploreKarnatakaMap";
import { FeaturedTours } from "@/components/homepage/FeaturedTours";
import { HeroSection } from "@/components/homepage/HeroSection";
import { PromotionalCTA } from "@/components/homepage/PromotionalCTA";
import { SearchConsole } from "@/components/homepage/SearchConsole";
import { Testimonials } from "@/components/homepage/Testimonials";
import { TravelGallery } from "@/components/homepage/TravelGallery";
import { TreasuresOfKarnataka } from "@/components/homepage/TreasuresOfKarnataka";
import { WeekendPackagesSection } from "@/components/homepage/WeekendPackagesSection";
import { WhyChooseUs } from "@/components/homepage/WhyChooseUs";
import { BackToTop } from "@/components/shared/BackToTop";
import { PageFAQ } from "@/components/shared/PageFAQ";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

const HOME_FAQS = [
  {
    question: "What services does Khushi Tours And Travels offer in Bangalore?",
    answer:
      "We offer curated holiday, pilgrimage, and weekend tour packages across India, 24/7 vehicle rentals (Sedans, Innova Crysta, 9–16 Seater Tempo Travellers, Force Urbania, and 21–50 Seater AC Coaches), and Bangalore local one-day trips.",
  },
  {
    question: "How do I get an instant quotation and book a trip?",
    answer:
      "Select any package, route, or vehicle and click Get WhatsApp Quotation (or call +91 99013 33113). We send a transparent breakdown covering per-km rate, driver allowance, tolls, and Silver/Gold/Platinum inclusions.",
  },
  {
    question: "Which Bangalore areas do you pick up from?",
    answer:
      "We provide doorstep pickup across all 15+ Bangalore localities including Marathahalli, Whitefield, Koramangala, HSR Layout, BTM, Electronic City, JP Nagar, Jayanagar, Indiranagar, Hebbal, Yelahanka, and Rajajinagar.",
  },
  {
    question: "Do you have fixed-departure group packages and 2027 travel guides?",
    answer:
      "Yes! We feature fixed-departure packages like our Goa Holiday Package (25 Dec 2026) and 50 seasonal 2027 travel blogs covering Winter, Summer, Monsoon, and Festive itineraries.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <SearchConsole />
        <ExploreKarnatakaMap />
        <ExploreIndiaMap />
        <FeaturedTours />
        <DestinationsSection />
        <TreasuresOfKarnataka />
        <WeekendPackagesSection />
        <WhyChooseUs />
        <TravelGallery />
        <Testimonials />
        <PageFAQ
          title="Frequently Asked Questions"
          subtitle="Quick answers about Khushi Tours And Travels packages, Tempo Traveller rentals, and bookings."
          items={HOME_FAQS}
        />
        <PromotionalCTA />
      </main>

      <Footer />

      {/* Non-overlapping stacked floating action controls */}
      <div className="pointer-events-none fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
        <BackToTop />
        <WhatsAppButton />
      </div>
    </div>
  );
}
