export interface TripImage {
  src: string;
  alt: string;
}

export interface TripDay {
  dayNumber: number;
  dayBadge: string;
  title: string;
  route?: string;
  stay?: string;
  meals?: string;
  notes?: string;
  activities: string[];
}

export interface TripThingsToCarry {
  items: string[];
  isGenericRecommendation: boolean;
  disclaimer?: string;
}

export interface WeekendTripSeo {
  title: string;
  description: string;
  keywords: string[];
}

export interface WeekendTripDetail {
  slug: string;
  name: string;
  title: string;
  destination: string;
  pickupOrigin: string;
  durationLabel: string;
  staySummary: string;
  routeSummary: string;
  images: TripImage[];
  overviewSummary: string;
  overviewExtended: string;
  highlights: string[];
  itinerary: TripDay[];
  inclusions: string[];
  exclusions: string[];
  bookingNote?: string;
  thingsToCarry: TripThingsToCarry;
  enquiryIntro: string;
  enquiryTripLabel: string;
  seo: WeekendTripSeo;
}
