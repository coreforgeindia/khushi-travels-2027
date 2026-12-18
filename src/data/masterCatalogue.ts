export interface FaqItem {
  question: string;
  answer: string;
}

export interface PackageItineraryDay {
  day: string;
  title: string;
  description: string;
}

export interface MasterPackage {
  id: string;
  slug: string;
  name: string;
  destination: string;
  category: "holiday" | "pilgrimage" | "weekend" | "special" | "wildlife";
  categoryLabel: string;
  distanceKm: string;
  duration: string;
  startingPrice: number;
  priceUnit: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  summary: string;
  bestTime: string;
  itinerary: PackageItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  faqs: FaqItem[];
  isSpecialDeparture?: boolean;
  departureDate?: string;
}

export interface LocalTrip {
  id: string;
  slug: string;
  name: string;
  distance: string;
  travelTime: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  bestTime: string;
  recommendedVehicle: string;
  startingPrice: number;
  itinerary: PackageItineraryDay[];
  faqs: FaqItem[];
}

export interface PickupLocality {
  area: string;
  region: string;
}

export interface OutstationRoute {
  id: string;
  slug: string;
  destination: string;
  distance: string;
  travelTime: string;
  ratePerKm: number;
  image: string;
  imageAlt: string;
  highlights: string[];
  routeNotes: string;
  recommendedVehicles: string[];
  faqs: FaqItem[];
}

export interface FleetVehicle {
  id: string;
  slug: string;
  name: string;
  category: string;
  seats: string;
  ratePerKm: number;
  driverAllowancePerDay: number;
  image: string;
  imageAlt: string;
  amenities: string[];
  idealFor: string;
  summary: string;
  faqs: FaqItem[];
}

export interface MasterDestination {
  id: string;
  slug: string;
  name: string;
  region: string;
  state: string;
  image: string;
  imageAlt: string;
  tagline: string;
  overview: string;
  bestSeason: string;
  topAttractions: string[];
  relatedPackageSlugs: string[];
  faqs: FaqItem[];
}

export const PACKAGE_TIERS = [
  {
    name: "Silver Package",
    subtitle: "Transport Only",
    badge: "Best for Custom Stays",
    features: [
      "Sanitized AC vehicle with professional chauffeur",
      "Fuel & highway tolls included",
      "GPS-tracked fleet for family safety",
      "Flexible sightseeing stops along the route",
    ],
    notIncluded: "Hotel accommodation & dedicated tour guide",
  },
  {
    name: "Gold Package",
    subtitle: "Transport + Accommodation",
    badge: "Most Popular",
    features: [
      "All Silver transport inclusions",
      "Verified 3-star / 4-star hotel stays",
      "End-to-end accommodation coordination",
      "Breakfast included at partner properties",
    ],
    notIncluded: "Dedicated tour guide (available on request)",
  },
  {
    name: "Platinum Package",
    subtitle: "All-Inclusive Group Experience",
    badge: "Groups 15+",
    features: [
      "All Gold transport & hotel inclusions",
      "Dedicated tour coordinator & guide for 15+ pax",
      "Complete sightseeing & activity scheduling",
      "Priority WhatsApp support throughout trip",
    ],
    notIncluded: "Personal shopping & optional water sports unless specified",
  },
] as const;

export const BILLING_RULES = [
  "Minimum 300 km billed per calendar day for outstation trips.",
  "Driver allowance applies to duty between 6:00 AM and 10:00 PM.",
  "Highway tolls charged as per actual FASTag bills.",
  "Interstate permit fees and parking charged additionally at actuals.",
  "Final rates are confirmed in your written WhatsApp quotation before booking.",
] as const;

export const BOOKING_STEPS = [
  {
    step: "01",
    title: "Select Travel Requirement",
    description:
      "Choose local rental, outstation trip, airport transfer, pilgrimage, or curated holiday package.",
  },
  {
    step: "02",
    title: "Share Pickup & Destination",
    description:
      "Tell us your Bangalore pickup locality, destination, travel dates, and passenger count.",
  },
  {
    step: "03",
    title: "Pick Your Vehicle or Tier",
    description:
      "Select from Tempo Travellers, Force Urbania, Innova Crysta, or Silver/Gold/Platinum tiers.",
  },
  {
    step: "04",
    title: "Instant WhatsApp Quotation",
    description:
      "Receive a transparent breakdown with per-km rate, driver allowance, tolls, and booking reference.",
  },
] as const;

export const BANGALORE_PICKUP_LOCALITIES: PickupLocality[] = [
  { area: "Marathahalli", region: "East" },
  { area: "Whitefield", region: "East" },
  { area: "Koramangala", region: "South-East" },
  { area: "HSR Layout", region: "South-East" },
  { area: "BTM Layout", region: "South" },
  { area: "Electronic City", region: "South" },
  { area: "JP Nagar", region: "South" },
  { area: "Jayanagar", region: "South" },
  { area: "Banashankari", region: "South-West" },
  { area: "Indiranagar", region: "Central-East" },
  { area: "MG Road", region: "Central" },
  { area: "Hebbal", region: "North" },
  { area: "Yelahanka", region: "North" },
  { area: "Rajajinagar", region: "West" },
  { area: "Yeshwanthpur & Peenya", region: "North-West" },
];

export const MASTER_PACKAGES: MasterPackage[] = [
  {
    id: "pkg-goa-special",
    slug: "goa-holiday-package-december-2026",
    name: "Goa Fixed-Departure Holiday Package",
    destination: "Goa",
    category: "special",
    categoryLabel: "Special Fixed Departure",
    distanceKm: "590 km",
    duration: "2 Nights / 3 Days",
    startingPrice: 13999,
    priceUnit: "per person",
    image: "/images/dest-goa.jpg",
    imageAlt: "Golden sunset beaches and palm trees in Goa",
    highlights: [
      "AC 3-star hotel accommodation (triple sharing)",
      "2 breakfasts, 2 lunches & 2 dinners included",
      "5 thrilling water sports activities",
      "DJ and disco river cruise dinner",
      "North & South Goa guided sightseeing",
    ],
    summary:
      "Special fixed-departure Goa celebration departing 25 December 2026 from Bangalore with 3-star AC stay, all meals, 5 water sports, and Mandovi DJ cruise dinner.",
    bestTime: "December 25, 2026 Departure",
    isSpecialDeparture: true,
    departureDate: "25 December 2026",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival, North Goa Beaches & DJ Cruise Dinner",
        description:
          "Check into your 3-star AC resort, enjoy breakfast, explore Calangute & Baga beaches, and end the evening with a lively DJ & disco dinner cruise.",
      },
      {
        day: "Day 2",
        title: "5 Water Sports & Fort Aguada Sunset",
        description:
          "Experience parasailing, jet ski, banana ride, bumper ride, and speed boat at Calangute/Baga followed by Fort Aguada and Anjuna sunset views.",
      },
      {
        day: "Day 3",
        title: "Old Goa Heritage & Departure",
        description:
          "Visit Basilica of Bom Jesus, Miramar Beach, and Panaji Fontainhas Latin Quarter before evening return journey to Bangalore.",
      },
    ],
    inclusions: [
      "3-star AC hotel stay (triple sharing)",
      "2 Breakfasts, 2 Lunches, 2 Dinners",
      "5 Water sports activities",
      "DJ & disco cruise dinner",
      "Goa local sightseeing transport",
    ],
    exclusions: [
      "Personal expenses & extra beverages",
      "Entry tickets not listed in itinerary",
      "Travel insurance",
    ],
    faqs: [
      {
        question: "What is the exact departure date for this Goa special package?",
        answer:
          "This fixed-departure Goa Holiday Package is scheduled for 25 December 2026 and runs for 2 Nights / 3 Days at ₹13,999 per person.",
      },
      {
        question: "Are meals and water sports included in ₹13,999?",
        answer:
          "Yes! The published package includes 2 breakfasts, 2 lunches, 2 dinners, 5 water sports activities, and the DJ & disco cruise dinner.",
      },
    ],
  },
  {
    id: "pkg-tirupati",
    slug: "tirupati-balaji-darshan",
    name: "Tirupati Balaji Darshan Package",
    destination: "Tirupati",
    category: "pilgrimage",
    categoryLabel: "Pilgrimage & Temple Tour",
    distanceKm: "250 km",
    duration: "2D / 1N",
    startingPrice: 9500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/tirupati-vellore/tirumala.jpg",
    imageAlt: "Tirumala Sri Venkateswara temple hills in Tirupati",
    highlights: [
      "Tirumala Sri Venkateswara Swamy Darshan coordination",
      "Sri Padmavathi Ammavari Temple, Tiruchanur",
      "Kapila Theertham & Sri Govindaraja Swamy Temple",
      "Comfortable AC Sedan / Innova / Tempo Traveller from Bangalore",
    ],
    summary:
      "Peaceful 2-day pilgrimage from Bangalore to Tirumala and Tiruchanur with sanitized AC transport and experienced highway chauffeurs.",
    bestTime: "Year-round (Sep – Mar pleasant)",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Tirupati & Tiruchanur Darshan",
        description:
          "Early morning pickup from your Bangalore locality, drive via Kolar-Chittoor highway, check in, and visit Padmavathi Temple at Tiruchanur.",
      },
      {
        day: "Day 2",
        title: "Tirumala Balaji Darshan & Return",
        description:
          "Ascend Tirumala Hills for Sri Venkateswara Swamy darshan, collect laddu prasadam, visit Kapila Theertham, and return to Bangalore by night.",
      },
    ],
    inclusions: [
      "Sanitized AC vehicle with experienced driver",
      "Bangalore doorstep pickup and drop",
      "Driver allowance & fuel",
    ],
    exclusions: [
      "Special Entry Darshan tickets (booked as per TTD availability)",
      "Hotel meals & personal offerings",
    ],
    faqs: [
      {
        question: "How far is Tirupati from Bangalore by road?",
        answer:
          "Tirupati is approximately 250 km from Bangalore, taking 4.5 to 5.5 hours via NH75.",
      },
      {
        question: "Can we add Vellore Golden Temple to the Tirupati trip?",
        answer:
          "Yes, we can customize your itinerary to include Sripuram Golden Temple in Vellore on the return leg.",
      },
    ],
  },
  {
    id: "pkg-coorg",
    slug: "coorg-coffee-estates-tour",
    name: "Coorg Coffee Estates & Abbey Falls",
    destination: "Coorg",
    category: "holiday",
    categoryLabel: "Hill Station Holiday",
    distanceKm: "270 km",
    duration: "3D / 2N",
    startingPrice: 14500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/coorg.jpg",
    imageAlt: "Misty coffee estates and green valleys in Coorg",
    highlights: [
      "Abbey Falls & Raja's Seat sunset",
      "Dubare Elephant Camp & Cauvery riverfront",
      "Namdroling Monastery Golden Temple (Bylakuppe)",
      "Talacauvery & Madikeri Fort",
    ],
    summary:
      "Explore Scotland of India with misty coffee plantations, waterfalls, Golden Temple, and Kodava hospitality in a relaxed 3-day itinerary.",
    bestTime: "October to May",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Coorg via Bylakuppe",
        description:
          "Morning pickup in Bangalore, stop at Namdroling Golden Temple in Bylakuppe, check into Coorg resort, and evening sunset at Raja's Seat.",
      },
      {
        day: "Day 2",
        title: "Abbey Falls, Mandalpatti & Coffee Estate Walk",
        description:
          "Visit Abbey Falls, Omkareshwara Temple, Madikeri Fort, and take a guided spice & coffee plantation tour.",
      },
      {
        day: "Day 3",
        title: "Dubare Elephant Camp & Return",
        description:
          "Morning visit to Dubare Elephant Camp and Nisargadhama bamboo forest before driving back to Bangalore.",
      },
    ],
    inclusions: ["AC vehicle & chauffeur", "Sightseeing transfers", "Optional 3-star stay (Gold/Platinum)"],
    exclusions: ["Jeep ride at Mandalpatti", "Entry tickets & rafting fees"],
    faqs: [
      {
        question: "What is the best time to visit Coorg from Bangalore?",
        answer:
          "October to March offers cool misty mornings, while July–September showcases lush monsoon waterfalls.",
      },
      {
        question: "Which vehicle is best for a family trip to Coorg?",
        answer:
          "For 4–7 guests, Toyota Innova Crysta is ideal; for 9–16 guests, our Maharaja Tempo Traveller or Force Urbania offers superior ghat comfort.",
      },
    ],
  },
  {
    id: "pkg-ooty",
    slug: "ooty-nilgiri-hills-tour",
    name: "Ooty & Coonoor Nilgiri Hills Tour",
    destination: "Ooty",
    category: "holiday",
    categoryLabel: "Hill Station Holiday",
    distanceKm: "300 km",
    duration: "3D / 2N",
    startingPrice: 16500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/ooty.jpg",
    imageAlt: "Rolling Nilgiri tea gardens in Ooty",
    highlights: [
      "Ooty Lake boating & Botanical Gardens",
      "Doddabetta Peak & Tea Factory",
      "Pykara Lake & Shooting Point",
      "Coonoor Sim's Park & Dolphin's Nose",
    ],
    summary:
      "Classic 3-day Nilgiri hill station retreat featuring tea estates, misty viewpoints, Bandipur forest drive, and Coonoor sightseeing.",
    bestTime: "March to June & September to February",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Ooty via Bandipur & Mudumalai",
        description:
          "Scenic drive through Bandipur Tiger Reserve, reach Ooty, visit Ooty Lake and Botanical Garden.",
      },
      {
        day: "Day 2",
        title: "Coonoor & Doddabetta Peak",
        description:
          "Morning excursion to Coonoor (Sim's Park, Lamb's Rock, Dolphin's Nose), afternoon Tea Museum and Doddabetta Peak.",
      },
      {
        day: "Day 3",
        title: "Pykara Falls & Return to Bangalore",
        description:
          "Visit Pykara Lake, Pine Forest, and 6th Mile Shooting Point before descending back to Bangalore.",
      },
    ],
    inclusions: ["AC hill-experienced chauffeur", "All sightseeing transfers", "Fuel & tolls"],
    exclusions: ["Toy train tickets", "Boating & garden entry fees"],
    faqs: [
      {
        question: "Are Bandipur forest timings enforced on the Bangalore–Ooty route?",
        answer:
          "Yes, Bandipur National Park closes to traffic from 9:00 PM to 6:00 AM, so we schedule early morning departures from Bangalore.",
      },
      {
        question: "Can we include Mysore on the way to Ooty?",
        answer:
          "Yes, Mysore Palace or Chamundi Hills can be added seamlessly on Day 1.",
      },
    ],
  },
  {
    id: "pkg-mysore",
    slug: "mysore-royal-heritage-tour",
    name: "Mysore Royal Heritage Package",
    destination: "Mysore",
    category: "holiday",
    categoryLabel: "Heritage & Family Holiday",
    distanceKm: "150 km",
    duration: "2D / 1N",
    startingPrice: 8500,
    priceUnit: "starting package",
    image: "/images/karnataka/mysore-palace.jpg",
    imageAlt: "Illuminated Mysore Palace (Amba Vilas) heritage architecture",
    highlights: [
      "Mysore Palace & evening illumination",
      "Chamundi Hills & Nandi Statue",
      "Brindavan Gardens musical fountain",
      "Srirangapatna & Mysore Zoo",
    ],
    summary:
      "Quick 2-day royal getaway from Bangalore covering Srirangapatna, Mysore Palace, Chamundi Hills, and Brindavan Gardens.",
    bestTime: "Year-round (Dasara in Oct is iconic)",
    itinerary: [
      {
        day: "Day 1",
        title: "Srirangapatna, Mysore Palace & Brindavan Gardens",
        description:
          "Stop at Ranganathaswamy Temple & Dariya Daulat Bagh, tour Mysore Palace, and watch the evening musical fountain at KRS Brindavan Gardens.",
      },
      {
        day: "Day 2",
        title: "Chamundi Hills, Mysore Zoo & Return",
        description:
          "Morning darshan at Chamundeshwari Temple, visit Mysore Zoo & St. Philomena's Church, then return via Mysore Expressway.",
      },
    ],
    inclusions: ["AC Sedan / SUV / Tempo Traveller", "Expressway tolls", "Driver allowance"],
    exclusions: ["Palace & Zoo entry tickets", "Meals & accommodation (Silver)"],
    faqs: [
      {
        question: "How long does the Bangalore to Mysore drive take via the Expressway?",
        answer:
          "Via the Bengaluru–Mysuru Expressway, travel time is typically 2.5 to 3 hours.",
      },
    ],
  },
  {
    id: "pkg-chikmagalur",
    slug: "chikmagalur-mullayanagiri-tour",
    name: "Chikmagalur Mullayanagiri & Coffee Hills",
    destination: "Chikmagalur",
    category: "holiday",
    categoryLabel: "Hill Station Holiday",
    distanceKm: "245 km",
    duration: "3D / 2N",
    startingPrice: 13500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/chikmagalur.jpg",
    imageAlt: "Mullayanagiri peaks and green coffee estates in Chikmagalur",
    highlights: [
      "Mullayanagiri Peak (highest peak in Karnataka)",
      "Baba Budangiri & Jhari Waterfalls",
      "Hebbe Falls & Hirekolale Lake",
      "Belur & Halebidu optional en-route",
    ],
    summary:
      "Breathe in fresh Arabica coffee air across Mullayanagiri, Baba Budangiri, and misty waterfalls just 4.5 hours from Bangalore.",
    bestTime: "September to May",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Chikmagalur & Hirekolale Lake",
        description:
          "Drive from Bangalore, optional Belur temple stop, check into your coffee estate homestay/resort, and enjoy sunset at Hirekolale Lake.",
      },
      {
        day: "Day 2",
        title: "Mullayanagiri, Baba Budangiri & Jhari Falls",
        description:
          "Early morning drive to Mullayanagiri Peak, Seethalayanagiri, Baba Budangiri, and jeep ride to Jhari Falls.",
      },
      {
        day: "Day 3",
        title: "Coffee Museum & Return",
        description:
          "Visit Chikmagalur Coffee Museum, pick up fresh estate roast, and drive back to Bangalore.",
      },
    ],
    inclusions: ["AC vehicle & driver", "All local transfers", "Fuel & tolls"],
    exclusions: ["4x4 jeep hire for Jhari/Hebbe Falls", "Homestay meals unless Gold"],
    faqs: [
      {
        question: "Do Tempo Travellers go all the way to Mullayanagiri top?",
        answer:
          "Large vehicles park at the designated base point on peak weekends, and local jeeps operate the final narrow stretch.",
      },
    ],
  },
  {
    id: "pkg-wayanad",
    slug: "wayanad-waterfalls-caves-tour",
    name: "Wayanad Waterfalls, Caves & Forests",
    destination: "Wayanad",
    category: "holiday",
    categoryLabel: "Nature & Hill Holiday",
    distanceKm: "280 km",
    duration: "3D / 2N",
    startingPrice: 15500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/wayanad.jpg",
    imageAlt: "Emerald green hills and Banasura Sagar Dam in Wayanad",
    highlights: [
      "Edakkal Caves prehistoric rock carvings",
      "Banasura Sagar Dam & Pookode Lake",
      "Soochipara Waterfalls & 900 Kandi Glass Bridge",
      "Muthanga Wildlife Sanctuary",
    ],
    summary:
      "Lush Kerala hill escape featuring ancient Edakkal Caves, India's largest earthen dam, and misty rainforest viewpoints.",
    bestTime: "October to May",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Wayanad & Pookode Lake",
        description:
          "Drive through Bandipur–Muthanga forest corridor, check in, and enjoy boating at Pookode Lake & Lakkidi Viewpoint.",
      },
      {
        day: "Day 2",
        title: "Edakkal Caves, Soochipara & 900 Kandi",
        description:
          "Trek up to Edakkal Caves, visit Soochipara Waterfalls, and experience the 900 Kandi skywalk.",
      },
      {
        day: "Day 3",
        title: "Banasura Sagar Dam & Return",
        description:
          "Morning speed boating at Banasura Sagar Dam before returning to Bangalore.",
      },
    ],
    inclusions: ["AC interstate vehicle", "Chauffeur allowance", "Sightseeing"],
    exclusions: ["Kerala interstate permit (at actuals)", "Entry & glass bridge tickets"],
    faqs: [
      {
        question: "Is Kerala interstate permit required for Bangalore vehicles?",
        answer:
          "Yes, interstate permit charges apply at the Karnataka–Kerala border and are billed transparently at actuals.",
      },
    ],
  },
  {
    id: "pkg-hampi",
    slug: "hampi-unesco-heritage-tour",
    name: "Hampi UNESCO Heritage Circuit",
    destination: "Hampi",
    category: "holiday",
    categoryLabel: "Heritage & Culture",
    distanceKm: "350 km",
    duration: "3D / 2N",
    startingPrice: 14500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/hampi.jpg",
    imageAlt: "Stone Chariot and Vittala Temple ruins in Hampi",
    highlights: [
      "Vijaya Vittala Temple & Iconic Stone Chariot",
      "Virupaksha Temple & Hemakuta Hill Sunset",
      "Lotus Mahal, Elephant Stables & Queen's Bath",
      "Anjanadri Hill (Hanuman Birthplace) & Tungabhadra",
    ],
    summary:
      "Walk through the Vijayanagara Empire's boulder-strewn capital with a comfortable 3-day road trip from Bangalore.",
    bestTime: "October to February",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Hampi & Hemakuta Sunset",
        description:
          "Drive via Chitradurga–Hospet, check in, visit Virupaksha Temple and watch sunset over Hemakuta Hill.",
      },
      {
        day: "Day 2",
        title: "Vijaya Vittala, Royal Enclosure & Lotus Mahal",
        description:
          "Full-day exploration of Stone Chariot, Musical Pillars, Lotus Mahal, Elephant Stables, and Matanga Hill.",
      },
      {
        day: "Day 3",
        title: "Anjanadri Hill & Return to Bangalore",
        description:
          "Sunrise climb at Anjanadri Hill, Tungabhadra Dam view, and return drive to Bangalore.",
      },
    ],
    inclusions: ["AC vehicle & driver", "Fuel & tolls", "Doorstep pickup"],
    exclusions: ["ASI monument tickets", "Coracle ride & guide charges"],
    faqs: [
      {
        question: "How many days are enough for Hampi from Bangalore?",
        answer:
          "3 Days / 2 Nights is the ideal duration to cover both the Sacred Centre and Royal Enclosure without rushing.",
      },
    ],
  },
  {
    id: "pkg-pondicherry",
    slug: "pondicherry-french-quarter-tour",
    name: "Pondicherry French Quarter & Auroville",
    destination: "Pondicherry",
    category: "holiday",
    categoryLabel: "Beach & Coastal Holiday",
    distanceKm: "310 km",
    duration: "3D / 2N",
    startingPrice: 12500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/pondicherry.jpg",
    imageAlt: "Yellow colonial buildings and Promenade Beach in Pondicherry",
    highlights: [
      "White Town French Quarter cafes & walks",
      "Promenade (Rock) Beach & Paradise Beach",
      "Auroville Matrimandir & Serenity Beach",
      "Optional Mahabalipuram Shore Temple",
    ],
    summary:
      "Charming coastal getaway blending French colonial boulevards, tranquil beaches, and Auroville's spiritual architecture.",
    bestTime: "October to March",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Pondicherry & White Town",
        description:
          "Morning drive via Krishnagiri–Tiruvannamalai, check in, explore White Town cafes and Promenade Beach.",
      },
      {
        day: "Day 2",
        title: "Auroville, Paradise Beach & Chunnambar",
        description:
          "Visit Auroville Visitor Centre, boat ride to Paradise Beach, and evening stroll along Serenity Beach.",
      },
      {
        day: "Day 3",
        title: "Aurobindo Ashram & Return",
        description:
          "Morning visit to Sri Aurobindo Ashram and Manakula Vinayagar Temple before driving back to Bangalore.",
      },
    ],
    inclusions: ["AC vehicle & driver", "Fuel & highway tolls"],
    exclusions: ["Pondicherry & TN interstate permits", "Ferry & hotel stay (Silver)"],
    faqs: [
      {
        question: "Is Pondicherry suitable for a 3-day weekend from Bangalore?",
        answer:
          "Yes, at 310 km (6–7 hours), Pondicherry is one of the best 3-day coastal road trips from Bangalore.",
      },
    ],
  },
  {
    id: "pkg-kodaikanal",
    slug: "kodaikanal-princess-of-hill-stations",
    name: "Kodaikanal Lakes & Pine Forests",
    destination: "Kodaikanal",
    category: "holiday",
    categoryLabel: "Hill Station Holiday",
    distanceKm: "480 km",
    duration: "4D / 3N",
    startingPrice: 19500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/kodaikanal.jpg",
    imageAlt: "Misty pine forests and Kodai Lake in Kodaikanal",
    highlights: [
      "Coaker's Walk & Bryant Park",
      "Pillar Rocks, Guna Caves & Pine Forest",
      "Dolphin's Nose & Vattakanal",
      "Kodai Lake cycling & boating",
    ],
    summary:
      "4-day serene mountain retreat to the Princess of Hill Stations with misty pine forests, shola valleys, and star-shaped Kodai Lake.",
    bestTime: "September to May",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Kodaikanal Overnight/Morning Drive",
        description:
          "Scenic drive via Salem–Dindigul–Batlagundu ghats, check in, and evening stroll at Coaker's Walk.",
      },
      {
        day: "Day 2",
        title: "Pillar Rocks, Pine Forest & Moir Point",
        description:
          "Full-day sightseeing covering Upper Lake View, Moir Point, Pine Forest, Guna Caves, and Pillar Rocks.",
      },
      {
        day: "Day 3",
        title: "Dolphin's Nose, Silver Cascade & Kodai Lake",
        description:
          "Morning hike to Dolphin's Nose, afternoon boating and cycling around Kodai Lake.",
      },
      {
        day: "Day 4",
        title: "Silver Cascade Falls & Return to Bangalore",
        description:
          "Stop at Silver Cascade Falls and homemade chocolate shops before returning to Bangalore.",
      },
    ],
    inclusions: ["AC vehicle & mountain driver", "Fuel & tolls"],
    exclusions: ["TN permit & parking", "Boating & entry fees"],
    faqs: [
      {
        question: "How long is the drive from Bangalore to Kodaikanal?",
        answer:
          "Approximately 480 km (8.5 to 9.5 hours) via NH44 through Salem and Dindigul.",
      },
    ],
  },
  {
    id: "pkg-gokarna",
    slug: "gokarna-beach-trek-murudeshwara",
    name: "Gokarna Beaches & Murudeshwara",
    destination: "Gokarna",
    category: "holiday",
    categoryLabel: "Beach & Coastal Holiday",
    distanceKm: "490 km",
    duration: "4D / 3N",
    startingPrice: 16500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/gokarna.jpg",
    imageAlt: "Om Beach coastline in Gokarna",
    highlights: [
      "Om Beach, Kudle Beach & Half Moon Beach",
      "Murudeshwara Temple & Raja Gopura",
      "Honnavar backwater boating & Eco Beach",
      "Mirjan Fort & Yana Caves optional",
    ],
    summary:
      "Unwind on Karnataka's pristine Konkan coast combining Gokarna's beach trails, Honnavar mangroves, and Murudeshwara.",
    bestTime: "October to March",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Gokarna & Kudle Sunset",
        description:
          "Drive via Chitradurga–Hubli–Yellapur, check in near Kudle/Om Beach for sunset.",
      },
      {
        day: "Day 2",
        title: "Beach Trail & Mahabaleshwar Temple",
        description:
          "Morning darshan at Mahabaleshwar Temple followed by beach hopping across Om, Half Moon, and Paradise beaches.",
      },
      {
        day: "Day 3",
        title: "Murudeshwara & Honnavar Backwaters",
        description:
          "Day trip to Honnavar mangrove boardwalk and Murudeshwara Shiva Statue overlooking the Arabian Sea.",
      },
      {
        day: "Day 4",
        title: "Mirjan Fort & Return to Bangalore",
        description:
          "Stop at historic Mirjan Fort before heading back to Bangalore.",
      },
    ],
    inclusions: ["AC vehicle & driver", "All transfers", "Fuel & tolls"],
    exclusions: ["Boat rides & water sports", "Meals & accommodation (Silver)"],
    faqs: [
      {
        question: "Can we do Gokarna in 3 days instead of 4?",
        answer:
          "Yes! Our 3D/2N Weekend Gokarna package covers Kudle, Om Beach, and Murudeshwara.",
      },
    ],
  },
  {
    id: "pkg-shirdi",
    slug: "shirdi-nashik-trimbakeshwar",
    name: "Shirdi, Nashik & Trimbakeshwar Yatra",
    destination: "Shirdi",
    category: "pilgrimage",
    categoryLabel: "Pilgrimage & Temple Tour",
    distanceKm: "980 km",
    duration: "4D / 3N",
    startingPrice: 22000,
    priceUnit: "starting package",
    image: "/images/tour-varanasi.jpg",
    imageAlt: "Sacred Indian temple pilgrimage atmosphere",
    highlights: [
      "Shirdi Sai Baba Samadhi Mandir & Dwarkamai",
      "Shani Shingnapur Temple",
      "Trimbakeshwar Jyotirlinga & Panchavati, Nashik",
    ],
    summary:
      "Sacred Maharashtra pilgrimage circuit covering Shirdi Sai Baba Temple, Shani Shingnapur, and Trimbakeshwar Jyotirlinga.",
    bestTime: "Year-round",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Shirdi",
        description: "Comfortable highway journey with planned rest stops via Pune/Solapur corridor.",
      },
      {
        day: "Day 2",
        title: "Shirdi Sai Baba Darshan & Shani Shingnapur",
        description: "Morning darshan at Samadhi Mandir, Chavadi, Lendi Baug, and afternoon trip to Shani Shingnapur.",
      },
      {
        day: "Day 3",
        title: "Nashik Panchavati & Trimbakeshwar Jyotirlinga",
        description: "Full-day darshan at Trimbakeshwar Jyotirlinga and Godavari ghats in Nashik.",
      },
      {
        day: "Day 4",
        title: "Return to Bangalore",
        description: "Morning departure back to Bangalore.",
      },
    ],
    inclusions: ["Long-distance AC vehicle & experienced highway chauffeur"],
    exclusions: ["Maharashtra interstate permit", "Temple VIP passes & hotels"],
    faqs: [
      {
        question: "Do you arrange Tempo Travellers for family Shirdi yatras?",
        answer:
          "Yes, our 9, 12, and 16-seater Maharaja Tempo Travellers and Force Urbania are popular for multi-generational Shirdi trips.",
      },
    ],
  },
  {
    id: "pkg-kashi-ayodhya",
    slug: "kashi-triveni-ayodhya-pilgrimage",
    name: "Kashi, Triveni Sangam & Ayodhya",
    destination: "Varanasi",
    category: "pilgrimage",
    categoryLabel: "Pilgrimage & Temple Tour",
    distanceKm: "1,700 km",
    duration: "5D / 4N",
    startingPrice: 38000,
    priceUnit: "starting package",
    image: "/images/tour-varanasi.jpg",
    imageAlt: "Evening Ganga Aarti at Dashashwamedh Ghat in Varanasi",
    highlights: [
      "Kashi Vishwanath Corridor & Ganga Aarti",
      "Triveni Sangam Snan in Prayagraj",
      "Ram Janmabhoomi Mandir & Hanuman Garhi, Ayodhya",
      "Sarnath Buddhist Circuit",
    ],
    summary:
      "Complete 5-day North India spiritual circuit connecting Varanasi, Prayagraj Sangam, and Ayodhya Ram Mandir.",
    bestTime: "October to March",
    itinerary: [
      {
        day: "Day 1",
        title: "Varanasi Arrival & Evening Ganga Aarti",
        description: "Airport/station pickup, hotel check-in, and boat view of Dashashwamedh Ghat Ganga Aarti.",
      },
      {
        day: "Day 2",
        title: "Kashi Vishwanath Darshan & Sarnath",
        description: "Morning Subah-e-Banaras, Kashi Vishwanath Corridor, Sankat Mochan, and Sarnath excursion.",
      },
      {
        day: "Day 3",
        title: "Prayagraj Triveni Sangam",
        description: "Drive to Prayagraj for holy dip at Triveni Sangam, Anand Bhavan, and Bade Hanuman Temple.",
      },
      {
        day: "Day 4",
        title: "Ayodhya Ram Mandir & Saryu Aarti",
        description: "Darshan at Sri Ram Janmabhoomi Temple, Kanak Bhawan, Hanuman Garhi, and evening Saryu Aarti.",
      },
      {
        day: "Day 5",
        title: "Departure",
        description: "Transfer to Ayodhya or Varanasi airport/railway station.",
      },
    ],
    inclusions: ["Local AC transfers in UP", "Hotel coordination (Gold/Platinum)", "Sightseeing assistance"],
    exclusions: ["Flights/train tickets from Bangalore", "Personal offerings & boat fees"],
    faqs: [
      {
        question: "Can Khushi Travels book flights or trains from Bangalore to Varanasi?",
        answer:
          "We coordinate complete land packages, hotels, and VIP ground transport in Varanasi, Prayagraj, and Ayodhya, and assist with flight/train planning.",
      },
    ],
  },
  {
    id: "pkg-dandeli",
    slug: "dandeli-river-rafting-adventure",
    name: "Dandeli River Rafting & Jungle Camp",
    destination: "Dandeli",
    category: "wildlife",
    categoryLabel: "Wildlife & Adventure",
    distanceKm: "460 km",
    duration: "3D / 2N",
    startingPrice: 14500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/dandeli.jpg",
    imageAlt: "White water rafting on Kali River in Dandeli",
    highlights: [
      "Kali River white-water rafting & kayaking",
      "Syntheri Rocks & Kavala Caves",
      "Kali Tiger Reserve jungle safari",
      "Zorbing, zipline & campfire stays",
    ],
    summary:
      "Action-packed 3-day adventure escape into Karnataka's Western Ghats rainforests and Kali River rapids.",
    bestTime: "October to May",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Dandeli & Resort Activities",
        description: "Reach Dandeli jungle camp, enjoy kayaking, rain dance, and evening bonfire.",
      },
      {
        day: "Day 2",
        title: "Kali River Rafting & Syntheri Rocks",
        description: "Morning white-water rafting session followed by Syntheri Rocks and Supa Dam.",
      },
      {
        day: "Day 3",
        title: "Jungle Safari & Return",
        description: "Early morning birdwatching/safari at Kali Tiger Reserve before returning to Bangalore.",
      },
    ],
    inclusions: ["AC Tempo Traveller / SUV", "Fuel & tolls", "Pickup from Bangalore"],
    exclusions: ["Water sports & safari tickets", "Resort stay (Silver)"],
    faqs: [
      {
        question: "When is white-water rafting open in Dandeli?",
        answer:
          "Rafting on the Kali River typically operates from October through May depending on Supa Dam water release.",
      },
    ],
  },
  {
    id: "pkg-kabini",
    slug: "kabini-wildlife-safari-retreat",
    name: "Kabini Wildlife & Backwater Retreat",
    destination: "Kabini",
    category: "wildlife",
    categoryLabel: "Wildlife & Adventure",
    distanceKm: "220 km",
    duration: "3D / 2N",
    startingPrice: 15500,
    priceUnit: "starting package",
    image: "/images/weekend-packages/sakleshpur.jpg",
    imageAlt: "Lush green forest safari landscape in Kabini",
    highlights: [
      "Nagarhole National Park jeep & boat safari",
      "Kabini backwater elephant sightings",
      "Black panther & tiger territory",
    ],
    summary:
      "India's premier wildlife backwater destination just 4.5 hours from Bangalore, famous for Asiatic elephants and leopards.",
    bestTime: "October to May",
    itinerary: [
      {
        day: "Day 1",
        title: "Bangalore to Kabini",
        description: "Morning drive via Mysore, check into riverfront lodge, and evening coracle/nature walk.",
      },
      {
        day: "Day 2",
        title: "Morning Jeep Safari & Evening Boat Safari",
        description: "Dual safari sessions in Nagarhole & Kabini backwaters.",
      },
      {
        day: "Day 3",
        title: "Nature Trail & Return",
        description: "Relaxed breakfast overlooking the river and drive back to Bangalore.",
      },
    ],
    inclusions: ["AC vehicle & chauffeur", "Doorstep pickup in Bangalore"],
    exclusions: ["Jungle Lodges / Forest department safari permits"],
    faqs: [
      {
        question: "How early should we book Kabini safaris?",
        answer:
          "We recommend booking at least 2–3 weeks in advance for weekend slots.",
      },
    ],
  },
];

export const LOCAL_TRIPS: LocalTrip[] = [
  {
    id: "local-nandi-hills",
    slug: "nandi-hills-sunrise-trip",
    name: "Nandi Hills Sunrise Trip",
    distance: "60 km",
    travelTime: "1.5 hours",
    image: "/images/weekend-packages/horsley-hills.jpg",
    imageAlt: "Misty sunrise hills view near Bangalore",
    summary:
      "Bangalore's favorite early-morning hill escape featuring cloud-kissed sunrise viewpoints, Tipu's Drop, and Bhoga Nandeeshwara Temple.",
    highlights: [
      "Sunrise above the clouds at Nandi Betta",
      "Tipu's Drop & Tipu Sultan Summer Residence",
      "Bhoga Nandeeshwara Temple (9th-century architecture)",
      "Grover Zampa Vineyard optional stop",
    ],
    bestTime: "4:30 AM departure year-round",
    recommendedVehicle: "Sedan / Innova Crysta / 12-Seater Tempo",
    startingPrice: 2800,
    itinerary: [
      {
        day: "4:30 AM",
        title: "Pickup from Bangalore",
        description: "Early morning doorstep pickup via Hebbal–Airport Road.",
      },
      {
        day: "6:00 AM",
        title: "Sunrise & Hilltop Walk",
        description: "Catch golden sunrise, visit Tipu's Drop, Amrita Sarovar, and Yoga Nandeeshwara Temple.",
      },
      {
        day: "10:30 AM",
        title: "Bhoga Nandeeshwara Temple & Return",
        description: "Stop at the base temple and return to Bangalore by lunch.",
      },
    ],
    faqs: [
      {
        question: "What time should we leave Bangalore for Nandi Hills sunrise?",
        answer:
          "Leaving between 4:15 AM and 4:45 AM ensures you reach the hilltop gate before 6:00 AM sunrise.",
      },
    ],
  },
  {
    id: "local-skandagiri",
    slug: "skandagiri-night-trek",
    name: "Skandagiri Night & Sunrise Trek",
    distance: "70 km",
    travelTime: "1.5 hours",
    image: "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg",
    imageAlt: "Mountain trail above clouds at Skandagiri",
    summary:
      "Thrilling night trek to Kalavara Durga (1,350m) rewarded by a surreal sea of clouds at dawn.",
    highlights: [
      "Guided night trek through rocky trails",
      "Sunrise above cloud bed at 1,350m",
      "Papagni Mutt & ancient hill fort ruins",
    ],
    bestTime: "October to March",
    recommendedVehicle: "Innova Crysta / Tempo Traveller",
    startingPrice: 3200,
    itinerary: [
      {
        day: "2:00 AM",
        title: "Bangalore Pickup",
        description: "Midnight/early morning pickup from your locality.",
      },
      {
        day: "3:30 AM",
        title: "Trek Ascent",
        description: "Start trek from Kalavara base with forest permit.",
      },
      {
        day: "6:15 AM",
        title: "Sunrise & Descent",
        description: "Enjoy sunrise views and return to Bangalore by noon.",
      },
    ],
    faqs: [
      {
        question: "Is a forest permit required for Skandagiri?",
        answer:
          "Yes, Karnataka Eco-Tourism online trekking slot passes are mandatory for Skandagiri.",
      },
    ],
  },
  {
    id: "local-bannerghatta",
    slug: "bannerghatta-national-park",
    name: "Bannerghatta National Park Safari",
    distance: "25 km",
    travelTime: "45 minutes",
    image: "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg",
    imageAlt: "Wildlife safari forest in Bannerghatta National Park",
    summary:
      "Family-friendly half-day or full-day excursion to Bannerghatta Biological Park, Grand Safari, and Butterfly Park.",
    highlights: [
      "Lion, Tiger & Bear Grand Safari",
      "India's first Butterfly Park",
      "Zoological Garden & Boating",
    ],
    bestTime: "Year-round (Closed Tuesdays)",
    recommendedVehicle: "Sedan / Innova Crysta",
    startingPrice: 2400,
    itinerary: [
      {
        day: "8:30 AM",
        title: "Bangalore Pickup",
        description: "Convenient morning pickup for families & kids.",
      },
      {
        day: "9:30 AM",
        title: "Safari, Zoo & Butterfly Park",
        description: "Full access to safari bus/jeep, zoo trail, and butterfly conservatory.",
      },
      {
        day: "4:00 PM",
        title: "Return Drop",
        description: "Comfortable return to your home in Bangalore.",
      },
    ],
    faqs: [
      {
        question: "Which day is Bannerghatta Zoo closed?",
        answer: "Bannerghatta Biological Park is closed every Tuesday.",
      },
    ],
  },
  {
    id: "local-mysore-day",
    slug: "mysore-one-day-sightseeing",
    name: "Mysore One-Day Heritage Sightseeing",
    distance: "150 km",
    travelTime: "3 hours",
    image: "/images/karnataka/mysore-palace.jpg",
    imageAlt: "Grand Mysore Palace architecture in Mysuru",
    summary:
      "Same-day royal round trip from Bangalore covering Mysore Palace, Chamundi Hills, Zoo, and Brindavan Gardens.",
    highlights: [
      "Mysore Palace royal halls",
      "Chamundi Hilltop Temple",
      "Srirangapatna & KRS Brindavan Gardens",
    ],
    bestTime: "Year-round",
    recommendedVehicle: "Sedan / Innova / 12-Seater Tempo",
    startingPrice: 4800,
    itinerary: [
      {
        day: "6:00 AM",
        title: "Expressway Departure",
        description: "Morning pickup from Bangalore via Mysuru Expressway.",
      },
      {
        day: "9:30 AM",
        title: "Palace, Chamundi & Zoo",
        description: "Cover major Mysore landmarks with lunch break.",
      },
      {
        day: "7:00 PM",
        title: "Brindavan Fountain & Return",
        description: "Watch musical fountain and return to Bangalore by 10:30 PM.",
      },
    ],
    faqs: [
      {
        question: "Can we visit Mysore and return the same night?",
        answer:
          "Yes, thanks to the Bengaluru–Mysuru Expressway, a full-day Mysore tour easily wraps up in 14–16 hours.",
      },
    ],
  },
  {
    id: "local-savandurga",
    slug: "savandurga-monolith-trek",
    name: "Savandurga Monolith & Manchanabele",
    distance: "60 km",
    travelTime: "1.5 hours",
    image: "/images/weekend-packages/gandikota.jpg",
    imageAlt: "Dramatic granite monolith hill landscape at Savandurga",
    summary:
      "Explore one of Asia's largest monolith hills along with Manchanabele Dam backwaters and Savandi Veerabhadreshwara Temple.",
    highlights: [
      "Savandurga granite monolith trek",
      "Manchanabele Dam scenic reservoir",
      "Big Banyan Tree (Dodda Alada Mara)",
    ],
    bestTime: "September to February",
    recommendedVehicle: "Sedan / Innova Crysta",
    startingPrice: 2800,
    itinerary: [
      {
        day: "5:30 AM",
        title: "Bangalore Pickup",
        description: "Drive via Magadi Road to Savandurga base.",
      },
      {
        day: "7:00 AM",
        title: "Hill Trek & Temple",
        description: "Trek Karigudda/Billigudda and visit the base temple.",
      },
      {
        day: "12:00 PM",
        title: "Manchanabele & Return",
        description: "Relax by Manchanabele Dam and return by afternoon.",
      },
    ],
    faqs: [
      {
        question: "Is Savandurga suitable for beginners?",
        answer:
          "The lower trail and temple area are easy; the upper monolith slope requires good grip shoes and moderate fitness.",
      },
    ],
  },
  {
    id: "local-hogenakkal",
    slug: "hogenakkal-falls-coracle-trip",
    name: "Hogenakkal Falls & Coracle Ride",
    distance: "150 km",
    travelTime: "3 hours",
    image: "/images/weekend-packages/hampi/hemakuta.jpg",
    imageAlt: "Scenic river gorge and waterfalls at Hogenakkal",
    summary:
      "Known as the Niagara of India, Hogenakkal offers thrilling bamboo coracle rides across Cauvery gorges and misty cascades.",
    highlights: [
      "Cauvery River bamboo coracle ride",
      "Hanging bridge & Melagiri hills",
      "Fresh river-side sightseeing",
    ],
    bestTime: "August to February",
    recommendedVehicle: "Sedan / Innova / Tempo Traveller",
    startingPrice: 4900,
    itinerary: [
      {
        day: "6:00 AM",
        title: "Bangalore Departure",
        description: "Drive via Hosur–Rayakottai–Dharmapuri.",
      },
      {
        day: "9:30 AM",
        title: "Coracle Ride & Falls",
        description: "Enjoy guided coracle boat ride and waterfall viewpoints.",
      },
      {
        day: "4:00 PM",
        title: "Return to Bangalore",
        description: "Evening drive back to Bangalore.",
      },
    ],
    faqs: [
      {
        question: "Are coracle rides safe for families?",
        answer:
          "Life jackets are mandatory and provided by licensed boatmen at Hogenakkal.",
      },
    ],
  },
];

export const OUTSTATION_ROUTES: OutstationRoute[] = [
  {
    id: "route-mysuru",
    slug: "bangalore-to-mysuru",
    destination: "Mysuru",
    distance: "150 km",
    travelTime: "2.5–3 hrs",
    ratePerKm: 18,
    image: "/images/karnataka/mysore-palace.jpg",
    imageAlt: "Mysore Palace heritage route",
    highlights: ["Bengaluru–Mysuru Expressway", "Srirangapatna", "Mysore Palace", "Chamundi Hills"],
    routeNotes: "Fastest weekend corridor via NH275 Expressway.",
    recommendedVehicles: ["Executive Sedan", "Toyota Innova Crysta", "12 Seater Tempo Traveller"],
    faqs: [
      {
        question: "What is the listed rate for Bangalore to Mysuru?",
        answer: "Route-level listed rate starts at ₹18/km for SUV/Innova class (Sedans from ₹13/km).",
      },
    ],
  },
  {
    id: "route-coorg",
    slug: "bangalore-to-coorg",
    destination: "Coorg",
    distance: "265 km",
    travelTime: "5–6 hrs",
    ratePerKm: 26,
    image: "/images/weekend-packages/coorg.jpg",
    imageAlt: "Bangalore to Coorg highway and hills",
    highlights: ["Bylakuppe Golden Temple", "Kushalnagar", "Madikeri", "Abbey Falls"],
    routeNotes: "Scenic drive via Mysuru–Hunsur–Kushalnagar.",
    recommendedVehicles: ["Toyota Innova Crysta", "9 Seater Maharaja Tempo", "Force Urbania"],
    faqs: [
      {
        question: "How long does Bangalore to Coorg take by Tempo Traveller?",
        answer: "Approximately 5 to 6 hours depending on your Bangalore pickup point.",
      },
    ],
  },
  {
    id: "route-ooty",
    slug: "bangalore-to-ooty",
    destination: "Ooty",
    distance: "280 km",
    travelTime: "6–7 hrs",
    ratePerKm: 28,
    image: "/images/weekend-packages/ooty.jpg",
    imageAlt: "Nilgiri ghat road to Ooty",
    highlights: ["Bandipur Forest", "Mudumalai", "36 Hairpin Bends / Gudalur", "Ooty Lake"],
    routeNotes: "Bandipur gate open 6:00 AM to 9:00 PM.",
    recommendedVehicles: ["Toyota Innova Crysta", "12 Seater Luxury Tempo", "Mini Bus"],
    faqs: [
      {
        question: "Which route is better for Tempo Travellers to Ooty?",
        answer: "Gudalur route is smoother for larger Tempo Travellers and Mini Buses than the steep Kalhatti 36 bends.",
      },
    ],
  },
  {
    id: "route-wayanad",
    slug: "bangalore-to-wayanad",
    destination: "Wayanad",
    distance: "280 km",
    travelTime: "5.5–6.5 hrs",
    ratePerKm: 26,
    image: "/images/weekend-packages/wayanad.jpg",
    imageAlt: "Wayanad green hills route",
    highlights: ["Bandipur–Muthanga", "Sulthan Bathery", "Edakkal Caves", "Kalpetta"],
    routeNotes: "Crosses Karnataka–Kerala border at Muthanga.",
    recommendedVehicles: ["Toyota Innova Crysta", "12 Seater Tempo Traveller"],
    faqs: [
      {
        question: "Are there night traffic restrictions on Bangalore to Wayanad?",
        answer: "Yes, Bandipur–Muthanga forest stretch closes 9:00 PM – 6:00 AM.",
      },
    ],
  },
  {
    id: "route-tirupati",
    slug: "bangalore-to-nava-tirupati",
    destination: "Nava Tirupati",
    distance: "250 km",
    travelTime: "4–5 hrs",
    ratePerKm: 20,
    image: "/images/weekend-packages/tirupati-vellore.jpg",
    imageAlt: "Tirupati pilgrimage highway route",
    highlights: ["Kolar", "Mulbagal", "Chittoor", "Tirupati & Tirumala"],
    routeNotes: "Smooth 4-lane NH75 highway with great family restaurants.",
    recommendedVehicles: ["Executive Sedan", "Innova Crysta", "12 Seater Tempo"],
    faqs: [
      {
        question: "Can we book a 1-day return cab to Tirupati?",
        answer: "Yes, we offer both 1-day express and 2D/1N Tirupati packages.",
      },
    ],
  },
  {
    id: "route-chikmagalur",
    slug: "bangalore-to-chikmagalur",
    destination: "Chikmagalur",
    distance: "245 km",
    travelTime: "4.5–5 hrs",
    ratePerKm: 24,
    image: "/images/weekend-packages/chikmagalur.jpg",
    imageAlt: "Chikmagalur coffee hills route",
    highlights: ["Hassan", "Belur & Halebidu", "Mullayanagiri", "Baba Budangiri"],
    routeNotes: "Fast NH75 via Kunigal–Hassan–Belur.",
    recommendedVehicles: ["Innova Crysta", "9 Seater Maharaja Tempo", "Force Urbania"],
    faqs: [
      {
        question: "Can we stop at Belur & Halebidu on the way?",
        answer: "Yes, Belur and Halebidu sit right on the Hassan–Chikmagalur corridor.",
      },
    ],
  },
  {
    id: "route-pondicherry",
    slug: "bangalore-to-pondicherry",
    destination: "Pondicherry",
    distance: "310 km",
    travelTime: "6–7 hrs",
    ratePerKm: 26,
    image: "/images/weekend-packages/pondicherry.jpg",
    imageAlt: "Pondicherry coastal highway",
    highlights: ["Hosur", "Krishnagiri", "Tiruvannamalai", "White Town"],
    routeNotes: "Direct NH77 via Tiruvannamalai.",
    recommendedVehicles: ["Executive Sedan", "Innova Crysta", "12 Seater Tempo"],
    faqs: [
      {
        question: "Can we add Tiruvannamalai temple on the way to Pondicherry?",
        answer: "Yes, Arunachaleswarar Temple in Tiruvannamalai is directly en route.",
      },
    ],
  },
  {
    id: "route-goa",
    slug: "bangalore-to-goa",
    destination: "Goa",
    distance: "560 km",
    travelTime: "10–12 hrs",
    ratePerKm: 26,
    image: "/images/weekend-packages/goa.jpg",
    imageAlt: "Goa coastal road trip from Bangalore",
    highlights: ["Tumkur", "Hubli–Dharwad", "Chorla / Anmod Ghat", "North & South Goa"],
    routeNotes: "Overnight or early 5 AM departure recommended.",
    recommendedVehicles: ["Innova Crysta", "12 Seater Luxury Tempo", "Force Urbania"],
    faqs: [
      {
        question: "Which ghat is best for Bangalore to Goa?",
        answer: "Anmod Ghat (via Ramnagar) or Chorla Ghat (via Belgaum) depending on North vs South Goa.",
      },
    ],
  },
  {
    id: "route-hampi-badami",
    slug: "bangalore-to-hampi-badami",
    destination: "Hampi & Badami",
    distance: "350 km",
    travelTime: "6.5–7.5 hrs",
    ratePerKm: 24,
    image: "/images/weekend-packages/hampi.jpg",
    imageAlt: "Hampi and Badami heritage circuit",
    highlights: ["Chitradurga Fort", "Hampi Ruins", "Badami Caves", "Pattadakal"],
    routeNotes: "4-lane NH48 + NH50 highway via Chitradurga.",
    recommendedVehicles: ["Innova Crysta", "12 Seater Tempo", "Mini Bus"],
    faqs: [
      {
        question: "How far is Badami from Hampi?",
        answer: "Badami is around 140 km (3 hours) from Hampi, making a combined 4-day heritage loop ideal.",
      },
    ],
  },
  {
    id: "route-kodaikanal",
    slug: "bangalore-to-kodaikanal",
    destination: "Kodaikanal",
    distance: "460 km",
    travelTime: "8.5–9.5 hrs",
    ratePerKm: 28,
    image: "/images/weekend-packages/kodaikanal.jpg",
    imageAlt: "Kodaikanal hill road trip",
    highlights: ["Salem", "Dindigul", "Silver Cascade", "Kodai Lake"],
    routeNotes: "Smooth NH44 highway until Dindigul, followed by Batlagundu ghat.",
    recommendedVehicles: ["Innova Crysta", "12 Seater Maharaja Tempo", "Force Urbania"],
    faqs: [
      {
        question: "Is overnight departure good for Kodaikanal?",
        answer: "Yes, departing Bangalore at 10 PM lets you ascend the scenic ghats in early morning daylight.",
      },
    ],
  },
  {
    id: "route-chennai",
    slug: "bangalore-to-chennai",
    destination: "Chennai",
    distance: "350 km",
    travelTime: "6–7 hrs",
    ratePerKm: 20,
    image: "/images/dest-andaman.jpg",
    imageAlt: "Chennai Marina coastal city route",
    highlights: ["Hosur", "Vellore Golden Temple", "Kanchipuram", "Chennai"],
    routeNotes: "Fast NH48/NH44 corridor ideal for corporate & family travel.",
    recommendedVehicles: ["Executive Sedan", "Innova Crysta", "Force Urbania"],
    faqs: [
      {
        question: "Do you provide airport & corporate transfers to Chennai?",
        answer: "Yes, we offer one-way drops and round-trip corporate & family rentals to Chennai.",
      },
    ],
  },
  {
    id: "route-hyderabad",
    slug: "bangalore-to-hyderabad",
    destination: "Hyderabad",
    distance: "575 km",
    travelTime: "8.5–9.5 hrs",
    ratePerKm: 22,
    image: "/images/dest-jaipur.jpg",
    imageAlt: "Hyderabad heritage city highway",
    highlights: ["Anantapur", "Kurnool", "Charminar", "Ramoji Film City"],
    routeNotes: "Straight 4-lane NH44 corridor.",
    recommendedVehicles: ["Innova Crysta", "12 Seater Tempo", "35 Seater Deluxe Bus"],
    faqs: [
      {
        question: "Can we book a 35-seater or 50-seater coach to Hyderabad?",
        answer: "Yes, our Deluxe and Luxury Coaches are frequently booked for weddings and corporate events between Bangalore and Hyderabad.",
      },
    ],
  },
  {
    id: "route-mangalore-udupi",
    slug: "bangalore-to-mangalore-udupi",
    destination: "Mangalore & Udupi",
    distance: "350 km",
    travelTime: "7–8 hrs",
    ratePerKm: 26,
    image: "/images/weekend-packages/gokarna/honnavar.jpg",
    imageAlt: "Coastal Karnataka Mangalore and Udupi route",
    highlights: ["Shiradi Ghat", "Dharmasthala", "Udupi Sri Krishna Temple", "Malpe Beach"],
    routeNotes: "Connects coastal temples and beaches via Hassan–Sakleshpur.",
    recommendedVehicles: ["Innova Crysta", "9 Seater Maharaja Tempo", "16 Seater Tempo"],
    faqs: [
      {
        question: "Can we cover Dharmasthala, Kukke Subramanya, and Udupi in one trip?",
        answer: "Yes, our 3D/2N Coastal Temple Circuit covers all three comfortably.",
      },
    ],
  },
  {
    id: "route-shirdi",
    slug: "bangalore-to-shirdi",
    destination: "Shirdi",
    distance: "980 km",
    travelTime: "16–18 hrs",
    ratePerKm: 24,
    image: "/images/tour-varanasi.jpg",
    imageAlt: "Shirdi pilgrimage route from Bangalore",
    highlights: ["Tumkur", "Hubli / Solapur", "Shirdi Sai Baba", "Shani Shingnapur"],
    routeNotes: "Long-distance pilgrimage route with dual-driver option available.",
    recommendedVehicles: ["Innova Crysta", "12 Seater Luxury Tempo", "Force Urbania"],
    faqs: [
      {
        question: "Do you provide experienced drivers for Bangalore to Shirdi?",
        answer: "Yes, all Shirdi trips are assigned veteran highway chauffeurs familiar with Maharashtra routes.",
      },
    ],
  },
];

export const VEHICLE_FLEET: FleetVehicle[] = [
  {
    id: "veh-sedan",
    slug: "executive-sedan-dzire-etios",
    name: "Executive Sedan (Dzire / Etios)",
    category: "Sedan & Executive",
    seats: "4 Seater",
    ratePerKm: 13,
    driverAllowancePerDay: 400,
    image: "/images/fleet/white-sedan.jpg",
    imageAlt: "White Executive Sedan (Dzire / Etios) on pure white background — Karnataka Vehicle Rental",
    amenities: ["Dual AC", "Ample boot space", "GPS tracked", "Sanitized cabin"],
    idealFor: "Couples, solo business travelers & airport transfers",
    summary:
      "Economical, comfortable 4-seater AC sedans ideal for Bangalore airport transfers, Mysore day trips, and small family outings.",
    faqs: [
      {
        question: "What is the minimum km per day for a Sedan?",
        answer: "300 km per calendar day for outstation trips at ₹13/km plus ₹400/day driver allowance.",
      },
    ],
  },
  {
    id: "veh-innova-crysta",
    slug: "toyota-innova-crysta",
    name: "Toyota Innova Crysta",
    category: "Premium SUV / MUV",
    seats: "7 Seater",
    ratePerKm: 18,
    driverAllowancePerDay: 500,
    image: "/images/fleet/white-innova-crysta.jpg",
    imageAlt: "White Toyota Innova Crysta 7 Seater on pure white background — Karnataka Vehicle Rental",
    amenities: ["Captain seats", "Rear AC vents", "Plush suspension", "Roof carrier on request"],
    idealFor: "Families, executive travel & hill-station getaways",
    summary:
      "India's favorite highway MUV with captain seats, commanding suspension for Western Ghats roads, and generous luggage capacity.",
    faqs: [
      {
        question: "Is Innova Crysta comfortable for 6–7 people with luggage?",
        answer:
          "Yes, 6 passengers plus driver fit very comfortably; for 7 passengers with heavy luggage, we provide a roof carrier.",
      },
    ],
  },
  {
    id: "veh-9-maharaja",
    slug: "9-seater-luxury-tempo-traveller",
    name: "9 Seater Luxury Maharaja Tempo Traveller",
    category: "Tempo Traveller",
    seats: "9 Seater",
    ratePerKm: 32,
    driverAllowancePerDay: 600,
    image: "/images/fleet/white-tempo-traveller.jpg",
    imageAlt: "White 9 Seater Luxury Maharaja Tempo Traveller on pure white background",
    amenities: ["1x1 Maharaja pushback seats", "Individual AC vents", "LED TV & Music", "USB charging"],
    idealFor: "Premium family tours & small executive groups",
    summary:
      "Spacious 1x1 Maharaja recliner seating with individual AC vents, LED entertainment, and wide aisle comfort.",
    faqs: [
      {
        question: "What makes the 9-seater Maharaja different from a standard Tempo?",
        answer: "It features wide 1x1 captain-style Maharaja recliners with extra legroom and footrests.",
      },
    ],
  },
  {
    id: "veh-12-standard",
    slug: "12-seater-standard-tempo-traveller",
    name: "12 Seater Standard Tempo Traveller",
    category: "Tempo Traveller",
    seats: "12 Seater",
    ratePerKm: 19,
    driverAllowancePerDay: 500,
    image: "/images/fleet/white-tempo-traveller.jpg",
    imageAlt: "White 12 Seater Standard Tempo Traveller on pure white background",
    amenities: ["Pushback seats", "Strong roof AC", "Panoramic windows", "Dedicated luggage bay"],
    idealFor: "Budget-friendly group & weekend outings",
    summary:
      "Our most popular 12-seater group van offering reliable AC comfort and great value at ₹19/km.",
    faqs: [
      {
        question: "How much luggage fits in a 12-seater Tempo Traveller?",
        answer: "The rear luggage compartment and overhead racks comfortably hold 12 medium suitcases.",
      },
    ],
  },
  {
    id: "veh-12-luxury",
    slug: "12-seater-luxury-maharaja-tempo",
    name: "12 Seater Luxury Maharaja Tempo Traveller",
    category: "Luxury Tempo Traveller",
    seats: "12 Seater",
    ratePerKm: 28,
    driverAllowancePerDay: 600,
    image: "/images/fleet/white-tempo-traveller.jpg",
    imageAlt: "White 12 Seater Luxury Maharaja Tempo Traveller on pure white background",
    amenities: ["Maharaja pushback seats", "Ambient mood lighting", "LED TV & Audio", "USB ports"],
    idealFor: "Family vacations, corporate offsites & multi-day tours",
    summary:
      "Upgraded luxury cabin with plush Maharaja seats, ambient lighting, and smooth suspension for long South India circuits.",
    faqs: [
      {
        question: "Does the 12-seater Luxury Tempo have charging points?",
        answer: "Yes, individual USB charging ports and reading lights are provided.",
      },
    ],
  },
  {
    id: "veh-13-luxury",
    slug: "13-seater-luxury-tempo-traveller",
    name: "13 Seater Luxury Tempo Traveller",
    category: "Luxury Tempo Traveller",
    seats: "13 Seater",
    ratePerKm: 35,
    driverAllowancePerDay: 600,
    image: "/images/fleet/white-tempo-traveller.jpg",
    imageAlt: "White 13 Seater Luxury Tempo Traveller on pure white background",
    amenities: ["13 pushback seats", "Dual AC", "LED TV", "Panoramic tinted glass"],
    idealFor: "Medium groups needing 13+1 seating",
    summary:
      "Well-appointed 13-seater luxury coach with panoramic windows and reclining comfort.",
    faqs: [
      {
        question: "Is the driver seat counted in the 13 seats?",
        answer: "No, 13 seats are dedicated exclusively for passengers (13+1 configuration).",
      },
    ],
  },
  {
    id: "veh-16-luxury",
    slug: "16-seater-luxury-tempo-traveller",
    name: "16 Seater Luxury Tempo Traveller",
    category: "Luxury Tempo Traveller",
    seats: "16 Seater",
    ratePerKm: 35,
    driverAllowancePerDay: 600,
    image: "/images/fleet/white-tempo-traveller.jpg",
    imageAlt: "White 16 Seater Luxury Tempo Traveller on pure white background",
    amenities: ["16 reclining seats", "Powerful AC", "LED TV", "Large rear luggage space"],
    idealFor: "Extended families, wedding guests & college groups",
    summary:
      "High-capacity 16-seater Tempo Traveller with extra luggage room and smooth highway cruising.",
    faqs: [
      {
        question: "Can a 16-seater Tempo go to Coorg, Ooty, and Goa?",
        answer: "Yes, our 16-seaters regularly operate across all Karnataka, TN, Kerala, and Goa routes.",
      },
    ],
  },
  {
    id: "veh-urbania",
    slug: "force-urbania-luxury-van",
    name: "Force Urbania Luxury Van",
    category: "Ultra-Luxury Van",
    seats: "12–17 Seater",
    ratePerKm: 35,
    driverAllowancePerDay: 600,
    image: "/images/fleet/white-force-urbania.jpg",
    imageAlt: "White Force Urbania Luxury Van on pure white background — Karnataka Vehicle Rental",
    amenities: ["Standing-height cabin", "Air suspension", "Panoramic windows", "Individual AC & USB-C"],
    idealFor: "VIP corporate delegations, NRIs & luxury family holidays",
    summary:
      "Next-generation monocoque van with car-like NVH levels, standing headroom, and panoramic glass.",
    faqs: [
      {
        question: "Why choose Force Urbania over a regular Tempo Traveller?",
        answer:
          "Force Urbania offers independent front suspension, whisper-quiet cabin insulation, and standing-height headroom.",
      },
    ],
  },
  {
    id: "veh-minibus",
    slug: "mini-bus-21-seater",
    name: "Mini Bus (20–25 Seater)",
    category: "Mini Bus",
    seats: "21 Seater",
    ratePerKm: 28,
    driverAllowancePerDay: 800,
    image: "/images/fleet/white-mini-bus.jpg",
    imageAlt: "White 21 Seater AC Mini Bus on pure white background — Karnataka Vehicle Rental",
    amenities: ["2x2 pushback seats", "AC", "LED TV & PA mic", "Under-belly luggage"],
    idealFor: "Corporate outings, school trips & wedding shuttles",
    summary:
      "Reliable 21-seater AC Mini Bus with spacious 2x2 reclining seats and PA microphone for guided group tours.",
    faqs: [
      {
        question: "Does the Mini Bus have a mic for tour announcements?",
        answer: "Yes, a PA microphone and music system are built in.",
      },
    ],
  },
  {
    id: "veh-deluxe-bus",
    slug: "deluxe-bus-35-seater",
    name: "Deluxe AC Bus (35 Seater)",
    category: "Luxury Bus",
    seats: "35 Seater",
    ratePerKm: 38,
    driverAllowancePerDay: 900,
    image: "/images/fleet/white-deluxe-bus.jpg",
    imageAlt: "White 35 Seater Deluxe AC Bus on pure white background — Karnataka Vehicle Rental",
    amenities: ["Reclining seats", "Overhead & under-belly luggage", "Dual LED screens", "Air suspension"],
    idealFor: "Large corporate teams, college excursions & destination weddings",
    summary:
      "Executive 35-seater AC coach built for long-distance comfort with generous luggage bays.",
    faqs: [
      {
        question: "Are wedding guest shuttle packages available for 35-seater buses?",
        answer: "Yes, we offer full-day local wedding packages and multi-day outstation charters.",
      },
    ],
  },
  {
    id: "veh-luxury-coach",
    slug: "luxury-coach-50-seater",
    name: "Luxury AC Coach (50 Seater)",
    category: "Luxury Coach",
    seats: "50 Seater",
    ratePerKm: 50,
    driverAllowancePerDay: 1000,
    image: "/images/fleet/white-luxury-coach.jpg",
    imageAlt: "White 50 Seater Luxury AC Coach on pure white background — Karnataka Vehicle Rental",
    amenities: ["50 reclining seats", "Climate control AC", "PA & Entertainment system", "Massive luggage hold"],
    idealFor: "School/college tours, mega corporate events & pilgrimage groups",
    summary:
      "Full-size 50-seater luxury touring coach for large delegations, educational tours, and group pilgrimages.",
    faqs: [
      {
        question: "How far in advance should we book a 50-seater coach?",
        answer: "We recommend booking 1–2 weeks in advance, especially during peak holiday and wedding seasons.",
      },
    ],
  },
];

export const MASTER_DESTINATIONS: MasterDestination[] = [
  {
    id: "dest-karnataka",
    slug: "karnataka",
    name: "Karnataka",
    region: "South India",
    state: "Karnataka",
    image: "/images/weekend-packages/coorg.jpg",
    imageAlt: "Misty coffee hills of Coorg and Chikmagalur in Karnataka",
    tagline: "Coffee hills, UNESCO stone temples, wildlife & Konkan beaches",
    overview:
      "From Bangalore's doorstep, explore Coorg, Chikmagalur, Mysore, Hampi, Gokarna, Dandeli, Kabini, and Sakleshpur.",
    bestSeason: "September to March",
    topAttractions: ["Coorg", "Chikmagalur", "Hampi", "Mysore", "Gokarna", "Kabini"],
    relatedPackageSlugs: ["coorg-coffee-estates-tour", "chikmagalur-mullayanagiri-tour", "hampi-unesco-heritage-tour"],
    faqs: [
      {
        question: "What are the top Karnataka hill stations from Bangalore?",
        answer: "Coorg, Chikmagalur, Sakleshpur, and Kudremukh are the top hill escapes.",
      },
    ],
  },
  {
    id: "dest-tamil-nadu",
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    region: "South India",
    state: "Tamil Nadu",
    image: "/images/weekend-packages/ooty.jpg",
    imageAlt: "Nilgiri tea estates in Ooty, Tamil Nadu",
    tagline: "Nilgiri misty peaks, temple towns & coastal heritage",
    overview:
      "Discover Ooty, Kodaikanal, Yercaud, Rameswaram, Palani, Mahabalipuram, and Pondicherry's neighbouring coastal belt.",
    bestSeason: "October to May",
    topAttractions: ["Ooty", "Kodaikanal", "Yercaud", "Rameswaram", "Madurai"],
    relatedPackageSlugs: ["ooty-nilgiri-hills-tour", "kodaikanal-princess-of-hill-stations"],
    faqs: [
      {
        question: "Do you handle Tamil Nadu interstate permits?",
        answer: "Yes, our drivers handle TN interstate permits at the border seamlessly.",
      },
    ],
  },
  {
    id: "dest-kerala",
    slug: "kerala",
    name: "Kerala",
    region: "South India",
    state: "Kerala",
    image: "/images/dest-kerala.jpg",
    imageAlt: "Traditional houseboat in Kerala backwaters",
    tagline: "Emerald backwaters, Wayanad rainforests & Munnar tea valleys",
    overview:
      "Experience Wayanad, Munnar, Thekkady, Alleppey houseboats, and Kovalam beaches with seamless Bangalore departures.",
    bestSeason: "September to March",
    topAttractions: ["Wayanad", "Munnar", "Thekkady", "Alleppey", "Kochi"],
    relatedPackageSlugs: ["wayanad-waterfalls-caves-tour"],
    faqs: [
      {
        question: "Which Kerala destination is closest to Bangalore?",
        answer: "Wayanad is just 280 km (5.5–6.5 hours) from Bangalore.",
      },
    ],
  },
  {
    id: "dest-goa",
    slug: "goa",
    name: "Goa",
    region: "West Coast",
    state: "Goa",
    image: "/images/dest-goa.jpg",
    imageAlt: "Palm-lined beaches in Goa",
    tagline: "Sun-kissed beaches, Portuguese heritage & river cruises",
    overview:
      "Choose between our 25 December 2026 fixed-departure Goa Holiday Package or custom flexible road trips.",
    bestSeason: "November to February",
    topAttractions: ["Calangute & Baga", "Fort Aguada", "Fontainhas", "Palolem"],
    relatedPackageSlugs: ["goa-holiday-package-december-2026"],
    faqs: [
      {
        question: "Do you offer both group fixed departures and private Goa cabs?",
        answer: "Yes! Both options are available from Bangalore.",
      },
    ],
  },
  {
    id: "dest-andhra",
    slug: "andhra-pradesh",
    name: "Andhra Pradesh",
    region: "South India",
    state: "Andhra Pradesh",
    image: "/images/weekend-packages/tirupati-vellore/tirumala.jpg",
    imageAlt: "Tirumala temple hills in Andhra Pradesh",
    tagline: "Sacred Tirumala hills, Gandikota canyon & Belum Caves",
    overview:
      "Pilgrimage and adventure circuits covering Tirupati, Srisailam, Lepakshi, Gandikota, Belum Caves, and Horsley Hills.",
    bestSeason: "October to March",
    topAttractions: ["Tirupati", "Srisailam", "Gandikota", "Belum Caves", "Horsley Hills"],
    relatedPackageSlugs: ["tirupati-balaji-darshan"],
    faqs: [
      {
        question: "How far is Gandikota from Bangalore?",
        answer: "Gandikota and Belum Caves are around 280 km from Bangalore.",
      },
    ],
  },
  {
    id: "dest-maharashtra",
    slug: "maharashtra",
    name: "Maharashtra",
    region: "West India",
    state: "Maharashtra",
    image: "/images/tour-varanasi.jpg",
    imageAlt: "Sacred Shirdi and Jyotirlinga pilgrimage circuit",
    tagline: "Shirdi Sai Baba, Trimbakeshwar Jyotirlinga & Sahyadri",
    overview:
      "Dedicated family pilgrimage and group coach circuits to Shirdi, Shani Shingnapur, Nashik, and Trimbakeshwar.",
    bestSeason: "Year-round",
    topAttractions: ["Shirdi", "Shani Shingnapur", "Trimbakeshwar", "Nashik"],
    relatedPackageSlugs: ["shirdi-nashik-trimbakeshwar"],
    faqs: [
      {
        question: "How many days are needed for Shirdi from Bangalore by road?",
        answer: "4 Days / 3 Nights allows comfortable highway travel and unhurried darshan.",
      },
    ],
  },
  {
    id: "dest-north-india",
    slug: "north-india",
    name: "North India (Kashmir, Ladakh, Rajasthan & Kashi)",
    region: "North India",
    state: "Multi-State",
    image: "/images/hero-kashmir.jpg",
    imageAlt: "Himalayan peaks and Dal Lake in Kashmir",
    tagline: "Himalayan valleys, royal palaces & sacred Ganga circuits",
    overview:
      "Curated domestic air + land holiday packages to Kashmir, Ladakh, Himachal Pradesh, Rajasthan, and Kashi–Ayodhya.",
    bestSeason: "March to October (Himalayas), Oct–Mar (Rajasthan & Kashi)",
    topAttractions: ["Srinagar & Gulmarg", "Leh & Pangong", "Jaipur & Udaipur", "Varanasi & Ayodhya"],
    relatedPackageSlugs: ["kashi-triveni-ayodhya-pilgrimage"],
    faqs: [
      {
        question: "Can Bangalore families book complete Kashmir or Ladakh packages?",
        answer: "Yes, we arrange hotels, local sightseeing vehicles, and full itinerary coordination.",
      },
    ],
  },
];
