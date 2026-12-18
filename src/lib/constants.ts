import type {
  DestinationItem,
  GalleryItem,
  NavItem,
  TestimonialItem,
  TourPackage,
  WhyChooseUsItem,
} from "@/types";

export const SITE_CONFIG = {
  brandName: "Khushi Tours And Travels",
  brandAliases: "Khushi Travels / Khushi Travels Bangalore",
  tagline: "Curated Domestic Journeys Across India",
  logoPath: "/images/khushi-logo.jpg",
  footerLogoPath: "/images/khushi-logo-white.png",
  // Primary WhatsApp & phone number — optionally override via NEXT_PUBLIC_WHATSAPP_NUMBER
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919901333113",
  phoneDisplay: "+91 99013 33113",
  phoneHref: "tel:+919901333113",
  email: "info@khushitravel.in",
  emailHref: "mailto:info@khushitravel.in",
  address:
    "Ground Floor No: 2, Kodigehalli Main Road, Near Railway Station, Vidyaranyapura, Virupakshapura, Bengaluru, Karnataka - 560097, India",
  coordinates: {
    lat: 13.0624156,
    lng: 77.5742089,
  },
  operatingHours:
    "Open 24 Hours, 7 Days a Week (Monday – Sunday, 00:00 – 23:59)",
  googleMapsLocationUrl:
    "https://maps.google.com/?q=Khushi+tours+and+Travels+Kodigehalli+Bengaluru",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Khushi+Tours+And+Travels,+Ground+Floor+No:+2,+Kodigehalli+Main+Road,+Near+Railway+Station,+Vidyaranyapura,+Virupakshapura,+Bengaluru,+Karnataka+560097",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  {
    label: "Packages",
    href: "/packages",
    children: [
      { label: "All Packages", href: "/packages" },
      { label: "Holiday Packages", href: "/packages?category=holiday" },
      { label: "Pilgrimage Packages", href: "/packages?category=pilgrimage" },
      { label: "Weekend Packages", href: "/weekend-packages" },
      { label: "Special Packages", href: "/packages/goa-holiday-package-december-2026" },
    ],
  },
  { label: "Vehicle Rentals", href: "/fleet" },
  { label: "Blog", href: "/blog" },
];

export const SEARCH_OPTIONS = {
  destinations: [
    "Kashmir",
    "Kerala",
    "Rajasthan",
    "Ladakh",
    "Himachal Pradesh",
    "Goa",
    "Andaman & Nicobar",
    "Uttarakhand",
  ],
  categories: [
    "Family Holidays",
    "Honeymoon & Couples",
    "Adventure & Mountains",
    "Heritage & Culture",
    "Spiritual & Pilgrimage",
    "Beach & Island Retreats",
    "Group Departures",
  ],
  durations: [
    "2 – 3 Nights",
    "4 – 5 Nights",
    "6 – 7 Nights",
    "8+ Nights",
    "Custom Duration",
  ],
  budgets: [
    "Budget Friendly",
    "Standard Comfort",
    "Premium Stays",
    "Luxury & Custom",
  ],
} as const;

/**
 * Temporary placeholder packages for layout and UI structure.
 * Replace with Supabase-backed package records when live itineraries and pricing are available.
 */
export const FEATURED_TOURS_PLACEHOLDERS: TourPackage[] = [
  {
    id: "placeholder-kashmir",
    slug: "sample-kashmir-package",
    title: "Kashmir Valley Tour (Sample Package)",
    category: "Mountains & Valleys",
    image: "/images/hero-kashmir.jpg",
    imageAlt: "Dal Lake and snow-capped Himalayan mountains in Srinagar, Kashmir",
    startingLocation: "Starting Location TBA",
    duration: "Duration TBA",
    startingPrice: null,
    priceLabel: "Price on Request",
    isPlaceholder: true,
  },
  {
    id: "placeholder-kerala",
    slug: "sample-kerala-package",
    title: "Kerala Backwaters & Hills (Sample Package)",
    category: "Nature & Backwaters",
    image: "/images/tour-munnar.jpg",
    imageAlt: "Lush green tea plantations in Munnar, Kerala",
    startingLocation: "Starting Location TBA",
    duration: "Duration TBA",
    startingPrice: null,
    priceLabel: "Price on Request",
    isPlaceholder: true,
  },
  {
    id: "placeholder-rajasthan",
    slug: "sample-rajasthan-package",
    title: "Royal Rajasthan Circuit (Sample Package)",
    category: "Heritage & Culture",
    image: "/images/tour-udaipur.jpg",
    imageAlt: "Historic palace overlooking Lake Pichola in Udaipur, Rajasthan",
    startingLocation: "Starting Location TBA",
    duration: "Duration TBA",
    startingPrice: null,
    priceLabel: "Price on Request",
    isPlaceholder: true,
  },
  {
    id: "placeholder-ladakh",
    slug: "sample-ladakh-package",
    title: "Ladakh High-Altitude Trail (Sample Package)",
    category: "Adventure & Mountains",
    image: "/images/dest-ladakh.jpg",
    imageAlt: "Pangong Lake framed by rugged mountains in Ladakh",
    startingLocation: "Starting Location TBA",
    duration: "Duration TBA",
    startingPrice: null,
    priceLabel: "Price on Request",
    isPlaceholder: true,
  },
];

/**
 * Popular domestic destinations with verified photography.
 * Tour counts and starting prices remain null until real catalog records exist.
 */
export const POPULAR_DESTINATIONS: DestinationItem[] = [
  {
    id: "dest-kashmir",
    slug: "kashmir",
    name: "Kashmir",
    region: "North India",
    image: "/images/hero-kashmir.jpg",
    imageAlt: "Scenic view of Dal Lake and mountain ranges in Kashmir",
    tourCount: null,
    tourCountLabel: "Packages Coming Soon",
    startingPrice: null,
    isPlaceholder: true,
  },
  {
    id: "dest-kerala",
    slug: "kerala",
    name: "Kerala",
    region: "South India",
    image: "/images/dest-kerala.jpg",
    imageAlt: "Traditional houseboat cruising through palm-lined Kerala backwaters",
    tourCount: null,
    tourCountLabel: "Packages Coming Soon",
    startingPrice: null,
    isPlaceholder: true,
  },
  {
    id: "dest-rajasthan",
    slug: "rajasthan",
    name: "Rajasthan",
    region: "West India",
    image: "/images/dest-jaipur.jpg",
    imageAlt: "Architectural facade of Hawa Mahal in Jaipur, Rajasthan",
    tourCount: null,
    tourCountLabel: "Packages Coming Soon",
    startingPrice: null,
    isPlaceholder: true,
  },
  {
    id: "dest-himachal",
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    region: "North India",
    image: "/images/dest-manali.jpg",
    imageAlt: "Pine-forested Himalayan valley in Kullu-Manali, Himachal Pradesh",
    tourCount: null,
    tourCountLabel: "Packages Coming Soon",
    startingPrice: null,
    isPlaceholder: true,
  },
  {
    id: "dest-goa",
    slug: "goa",
    name: "Goa",
    region: "Coastal India",
    image: "/images/dest-goa.jpg",
    imageAlt: "Warm sunset over a serene sandy beach in Goa",
    tourCount: null,
    tourCountLabel: "Packages Coming Soon",
    startingPrice: null,
    isPlaceholder: true,
  },
  {
    id: "dest-andaman",
    slug: "andaman",
    name: "Andaman",
    region: "Islands",
    image: "/images/dest-andaman.jpg",
    imageAlt: "Clear turquoise waters at Radhanagar Beach in the Andaman Islands",
    tourCount: null,
    tourCountLabel: "Packages Coming Soon",
    startingPrice: null,
    isPlaceholder: true,
  },
];

export const WHY_CHOOSE_US_ITEMS: WhyChooseUsItem[] = [
  {
    id: "pricing",
    title: "Affordable Pricing",
    description:
      "Clear, transparent quotes tailored to your preferred stay category, group size, and seasonal travel dates.",
    iconName: "badge-indian-rupee",
  },
  {
    id: "reliability",
    title: "Safe & Reliable Travel",
    description:
      "Carefully vetted domestic transport partners, trusted accommodations, and well-paced itineraries across India.",
    iconName: "shield-check",
  },
  {
    id: "enquiry",
    title: "Easy Enquiry Process",
    description:
      "Share your destination, travel dates, and preferences in seconds via our search console or WhatsApp.",
    iconName: "clipboard-list",
  },
  {
    id: "support",
    title: "Dedicated Travel Support",
    description:
      "Responsive trip coordination before departure and throughout your journey for complete peace of mind.",
    iconName: "headphones",
  },
];

export const TRAVEL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-spiti",
    title: "High-Altitude Monasteries",
    location: "Spiti Valley, Himachal Pradesh",
    image: "/images/gallery-spiti.jpg",
    imageAlt: "Key Monastery perched on a mountain ridge in Spiti Valley",
  },
  {
    id: "gal-varanasi",
    title: "Sacred Riverfront Ghats",
    location: "Varanasi, Uttar Pradesh",
    image: "/images/tour-varanasi.jpg",
    imageAlt: "Historic stone ghats along the River Ganga in Varanasi",
  },
  {
    id: "gal-rishikesh",
    title: "Himalayan Foothills",
    location: "Rishikesh, Uttarakhand",
    image: "/images/gallery-rishikesh.jpg",
    imageAlt: "Suspension bridge spanning the emerald waters in Rishikesh",
  },
  {
    id: "gal-munnar",
    title: "Misty Tea Estates",
    location: "Munnar, Kerala",
    image: "/images/tour-munnar.jpg",
    imageAlt: "Rolling tea gardens across the hills of Munnar",
  },
  {
    id: "gal-udaipur",
    title: "Lakeside Heritage",
    location: "Udaipur, Rajasthan",
    image: "/images/tour-udaipur.jpg",
    imageAlt: "Royal architecture reflected in Lake Pichola, Udaipur",
  },
  {
    id: "gal-ladakh",
    title: "Alpine Lake Horizons",
    location: "Pangong Tso, Ladakh",
    image: "/images/dest-ladakh.jpg",
    imageAlt: "Deep blue alpine waters of Pangong Lake in Ladakh",
  },
];

/**
 * Placeholder structure only — no fabricated customer names, reviews, or ratings.
 */
export const TESTIMONIAL_PLACEHOLDERS: TestimonialItem[] = [
  {
    id: "testimonial-slot-1",
    quote:
      "Verified traveller feedback placeholder. Authentic customer experiences and trip reviews will be published here once provided.",
    authorLabel: "Traveller Name Placeholder",
    tripLabel: "Domestic Tour Experience (Pending)",
    isPlaceholder: true,
  },
  {
    id: "testimonial-slot-2",
    quote:
      "Verified traveller feedback placeholder. Authentic family or group tour reviews will be displayed in this slot.",
    authorLabel: "Traveller Name Placeholder",
    tripLabel: "Custom Family Trip (Pending)",
    isPlaceholder: true,
  },
  {
    id: "testimonial-slot-3",
    quote:
      "Verified traveller feedback placeholder. Genuine client testimonials and destination highlights will appear here.",
    authorLabel: "Traveller Name Placeholder",
    tripLabel: "Curated Holiday Package (Pending)",
    isPlaceholder: true,
  },
];

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cancellation Policy", href: "/cancellation-policy" },
] as const;
