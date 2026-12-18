export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export interface SearchFilters {
  destination: string;
  category: string;
  duration: string;
  budget: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  startingLocation: string;
  duration: string;
  startingPrice: number | null;
  priceLabel: string;
  isPlaceholder: boolean;
}

export interface DestinationItem {
  id: string;
  slug: string;
  name: string;
  region: string;
  image: string;
  imageAlt: string;
  tourCount: number | null;
  tourCountLabel: string;
  startingPrice: number | null;
  isPlaceholder: boolean;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: "badge-indian-rupee" | "shield-check" | "clipboard-list" | "headphones";
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  image: string;
  imageAlt: string;
  aspectClass?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  tripLabel: string;
  isPlaceholder: boolean;
}
