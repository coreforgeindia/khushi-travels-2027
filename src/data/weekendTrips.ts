import type { WeekendTripDetail } from "@/types/weekendTrip";

export const GENERAL_WEEKEND_PACKING_ITEMS: string[] = [
  "Comfortable backpack for day walks and short treks",
  "Reusable water bottles (at least 1–2 litres)",
  "Light jacket or fleece layer for cool evenings and early mornings",
  "Comfortable walking or trekking shoes with good grip",
  "Extra pair of clothes and socks",
  "Sunscreen, sunglasses, and a cap or hat",
  "Personal toiletries (towel, toothbrush, soap, tissues)",
  "Valid government photo ID, phone charger, and power bank",
];

/**
 * Structured destination details backed by BANGALORE ITINERARIES.pdf.
 * Includes all 18 weekend trip destinations matching existing canonical slugs.
 */
export const WEEKEND_TRIPS_DATA: Record<string, WeekendTripDetail> = {
  kodaikanal: {
    slug: "kodaikanal",
    name: "Kodaikanal",
    title: "Kodaikanal Weekend Group Trip from Bangalore",
    destination: "Kodaikanal, Tamil Nadu",
    pickupOrigin: "Ex-Bangalore",
    durationLabel: "Day 0 – Day 3 (1 Night Stay)",
    staySummary: "1-Night Nature Retreat (Triple/Quad Sharing)",
    routeSummary:
      "Bangalore → Pine Forest → Guna Caves → Pillar Rocks → Kodai Lake → Vattakanal → Dolphin's Nose",
    images: [
      {
        src: "/images/weekend-packages/kodaikanal.jpg",
        alt: "Kodai Lake framed by forested hills in Kodaikanal",
      },
      {
        src: "/images/weekend-packages/kodaikanal/pine-forest.jpg",
        alt: "Tall pine trees and walking trails at Pine Forest, Kodaikanal",
      },
      {
        src: "/images/weekend-packages/kodaikanal/pillar-rocks.jpg",
        alt: "Giant granite cliff formations at Pillar Rocks, Kodaikanal",
      },
      {
        src: "/images/weekend-packages/kodaikanal/dolphins-nose.jpg",
        alt: "Panoramic valley view from Dolphin's Nose near Vattakanal, Kodaikanal",
      },
    ],
    overviewSummary:
      "Travel overnight from Bangalore with a Trip Captain and fellow travellers to explore Kodaikanal's misty pine forests, viewpoints, lakefront, and the quiet hill village of Vattakanal.",
    overviewExtended:
      "Your weekend begins with an evening pickup in Bangalore aboard an AC Tempo Traveller or Mini Bus. Day 1 covers a relaxed nature retreat check-in followed by Pine Forest trails, Guna Caves / Devil's Kitchen (subject to time and traffic conditions), panoramic Pillar Rocks, and an evening stroll around Kodai Lake. Day 2 ventures into Vattakanal for a short trek to Dolphin's Nose, lunch at Altaf's Café, and Vattakanal Waterfalls (subject to seasonal water flow) before heading back to Bangalore.",
    highlights: [
      "Overnight group journey from Bangalore with a Trip Captain",
      "Walk along the scenic forest trails of Kodaikanal Pine Forest",
      "Visit Guna Caves / Devil's Kitchen (subject to time and traffic conditions)",
      "Take in sweeping valley views at Pillar Rocks",
      "Evening lakeside walk around Kodai Lake",
      "Explore Vattakanal village and enjoy a short trek to Dolphin's Nose",
      "Lunch stop at Altaf's Café in Vattakanal",
      "Visit Vattakanal Waterfalls (subject to seasonal water flow)",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Kodaikanal",
        route: "Bangalore → Kodaikanal (Overnight Journey)",
        activities: [
          "Report at the designated pickup point in Bangalore.",
          "Meet the fellow travellers and Trip Captain.",
          "Depart Bangalore for an overnight journey to Kodaikanal.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Kodaikanal Sightseeing",
        route:
          "Arrival in Kodaikanal → Pine Forest → Guna Caves → Pillar Rocks → Kodai Lake",
        stay: "Kodaikanal",
        meals: "Breakfast + Dinner",
        activities: [
          "Arrive in Kodaikanal in the morning.",
          "Check in to the nature retreat and freshen up.",
          "Have breakfast.",
          "Visit Pine Forest and explore its scenic walking trails.",
          "Visit Guna Caves / Devil's Kitchen if time and traffic conditions permit.",
          "Continue to Pillar Rocks for panoramic valley views.",
          "Visit Kodai Lake and enjoy a walk around the lake.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Vattakanal Exploration → Bangalore",
        route:
          "Vattakanal → Dolphin's Nose → Altaf's Café → Vattakanal Waterfalls → Bangalore",
        activities: [
          "Breakfast at the stay.",
          "Head to Vattakanal.",
          "Explore the village and its scenic valley views.",
          "Short trek to Dolphin's Nose.",
          "Enjoy panoramic views of the surrounding mountains and forests.",
          "Return to Vattakanal.",
          "Lunch at Altaf's Café.",
          "Visit Vattakanal Waterfalls, subject to seasonal water flow.",
          "Depart for Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Arrival in Bangalore",
        route: "Arrival in Bangalore",
        activities: ["Reach Bangalore and conclude the trip."],
      },
    ],
    inclusions: [
      "1-night accommodation on triple/quad sharing",
      "Breakfast on Day 1 & Day 2",
      "Dinner on Day 1",
      "AC Tempo Traveller/Mini Bus throughout the itinerary",
      "Trip Captain",
      "Entry fees for mentioned attractions",
      "Toll and driver night charges",
    ],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Kodaikanal itinerary PDF.",
    },
    enquiryIntro:
      "Explore misty pine forests, Pillar Rocks, Kodai Lake, and Vattakanal trails. Share your details to enquire about upcoming weekend departures.",
    enquiryTripLabel: "Kodaikanal Weekend Trip",
    seo: {
      title:
        "Kodaikanal Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Join our Kodaikanal weekend trip from Bangalore covering Pine Forest, Guna Caves, Pillar Rocks, Kodai Lake, Vattakanal, and Dolphin's Nose.",
      keywords: [
        "Kodaikanal weekend trip from Bangalore",
        "Kodaikanal group tour",
        "Vattakanal Dolphin's Nose trip",
        "Khushi Tours And Travels Kodaikanal",
      ],
    },
  },
  gokarna: {
    slug: "gokarna",
    name: "Gokarna",
    title: "Gokarna Weekend Trip from Bangalore",
    destination: "Gokarna, Karnataka",
    pickupOrigin: "Ex-Bangalore (9:30 PM)",
    durationLabel: "Day 0 – Day 3 (1 Night Stay)",
    staySummary: "1-Night Resort Stay (4-Sharing AC Rooms)",
    routeSummary:
      "Belekan Beach → Paradise Beach → Half Moon Beach → Om Beach → Murudeshwara → Honnavar",
    images: [
      {
        src: "/images/weekend-packages/gokarna.jpg",
        alt: "Scenic coastal curve of Om Beach in Gokarna, Karnataka",
      },
      {
        src: "/images/weekend-packages/gokarna/paradise-beach.jpg",
        alt: "Coastal trail leading to Paradise Beach in Gokarna",
      },
      {
        src: "/images/weekend-packages/gokarna/murudeshwara.jpg",
        alt: "Murudeshwara Temple and Shiva statue beside the Arabian Sea",
      },
      {
        src: "/images/weekend-packages/gokarna/honnavar.jpg",
        alt: "Mangrove-lined Honnavar backwaters along the Karnataka coast",
      },
    ],
    overviewSummary:
      "Depart Bangalore at 9:30 PM on Friday night for an overnight coastal escape covering Gokarna's beach-to-beach trekking trail, resort pool party, Murudeshwara Temple, and Honnavar backwaters.",
    overviewExtended:
      "On Day 1, arrive at dawn, check into your resort, and begin the afternoon coastal trek from Belekan Beach through Paradise Beach and Half Moon Beach to Om Beach for café-hopping before returning for a group pool party. Day 2 heads south to Murudeshwara Temple, surrounded by the Arabian Sea on three sides, followed by the Honnavar backwaters and mangrove surroundings (boat ride optional/excluded) before the overnight return journey to Bangalore.",
    highlights: [
      "9:30 PM Friday overnight departure from Bangalore with a Trip Captain",
      "Coastal beach trek: Belekan Beach → Paradise Beach → Half Moon Beach → Om Beach",
      "Afternoon café-hopping, shell collecting, and coastline exploration at Om Beach",
      "Group pool party at the Gokarna resort",
      "Visit Murudeshwara Temple with its massive Shiva statue by the Arabian Sea",
      "Scenic Honnavar backwaters and mangrove surroundings (boat ride optional/excluded)",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Gokarna",
        route: "Bangalore → Gokarna (Overnight Journey)",
        activities: [
          "Report at the designated pickup point in Bangalore at 9:30 PM.",
          "Meet the fellow travellers and Trip Captain.",
          "Begin the overnight journey to Gokarna.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Beach Trekking, Sunset & Pool Party",
        route:
          "Belekan Beach → Paradise Beach → Half Moon Beach → Om Beach → Resort",
        stay: "Gokarna resort",
        meals: "Breakfast",
        activities: [
          "Arrive in Gokarna at dawn.",
          "Check in to the resort and freshen up.",
          "Have breakfast and relax/explore the resort surroundings.",
          "Around 1–2 PM, begin the trek from Belekan Beach.",
          "Trek along the coastal trail to Paradise Beach.",
          "Continue towards Half Moon Beach.",
          "Finally reach Om Beach.",
          "Spend the afternoon café-hopping, collecting shells and enjoying the coastline.",
          "Return to the resort and relax.",
          "Pool party with the group.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Murudeshwara & Honnavar → Bangalore",
        route: "Murudeshwara Temple → Honnavar Backwaters → Bangalore",
        activities: [
          "Breakfast at the resort.",
          "Check out.",
          "Drive to Murudeshwara Temple.",
          "See the massive Shiva statue surrounded by the Arabian Sea on three sides.",
          "Continue to Honnavar.",
          "Enjoy the scenic Honnavar backwaters and mangrove surroundings.",
          "The boat ride is optional/excluded from the package cost.",
          "Later, depart for Bangalore.",
          "Overnight journey back to Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Arrival in Bangalore",
        route: "Arrival in Bangalore",
        activities: ["Arrive in Bangalore and conclude the trip."],
      },
    ],
    inclusions: [
      "1-night resort stay in 4-sharing AC rooms",
      "Breakfast on Day 1 & Day 2",
      "AC Tempo Traveller/Mini Bus throughout the trip",
      "Murudeshwara Temple visit",
      "1 pool party",
      "Trip Captain throughout the trip",
      "Toll charges and driver bata",
    ],
    exclusions: [
      "GST @ 5%",
      "Honnavar backwater boat ride",
      "Travel, accidental and medical insurance",
      "Costs arising from uncontrollable circumstances such as bad weather, landslides or public protests",
      "Anything not mentioned under inclusions",
    ],
    bookingNote:
      "₹3,000 per person to reserve the seat, with the remaining amount payable 7 days before the trip.",
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Gokarna itinerary PDF.",
    },
    enquiryIntro:
      "Trek across Gokarna's beaches, enjoy the resort pool party, and visit Murudeshwara & Honnavar. Share your details to enquire.",
    enquiryTripLabel: "Gokarna Weekend Trip",
    seo: {
      title:
        "Gokarna Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Explore Gokarna beach trek (Belekan, Paradise, Half Moon, Om Beach), Murudeshwara Temple, and Honnavar backwaters on a weekend trip from Bangalore.",
      keywords: [
        "Gokarna weekend trip from Bangalore",
        "Gokarna beach trek Murudeshwara",
        "Om Beach Honnavar tour",
        "Khushi Tours And Travels Gokarna",
      ],
    },
  },
  coorg: {
    slug: "coorg",
    name: "Coorg",
    title: "Coorg Weekend Trip from Bangalore",
    destination: "Coorg (Kodagu), Karnataka",
    pickupOrigin: "Ex-Bangalore (8:00–9:00 PM)",
    durationLabel: "Day 0 – Day 3",
    staySummary: "Hotel / Homestay in Coorg",
    routeSummary:
      "Abbey Falls → Coffee Plantation → Raja's Seat → Mandalpatti → Namdroling Monastery",
    images: [
      {
        src: "/images/weekend-packages/coorg.jpg",
        alt: "Misty green Western Ghats ridges in Coorg, Karnataka",
      },
      {
        src: "/images/weekend-packages/coorg/abbey-falls.jpg",
        alt: "Cascading water amidst forest greenery at Abbey Falls, Coorg",
      },
      {
        src: "/images/weekend-packages/coorg/coffee-estate.jpg",
        alt: "Coffee and spice plantation estate in Coorg",
      },
      {
        src: "/images/weekend-packages/coorg/namdroling.jpg",
        alt: "Golden statues inside Namdroling Monastery at Bylakuppe",
      },
    ],
    overviewSummary:
      "Escape to Coorg on an overnight Tempo Traveller journey from Bangalore covering cascading waterfalls, aromatic coffee plantations, hilltop viewpoints, and Bylakuppe's Tibetan monastery.",
    overviewExtended:
      "Day 1 explores Abbey Falls, a coffee plantation/estate, Raja's Seat, and Madikeri town before checking into your hotel or homestay for evening leisure and dinner. Day 2 takes in misty mountain panoramas at Mandalpatti viewpoint and visits Namdroling Monastery in Bylakuppe before departing in the evening for an early morning return to Bangalore.",
    highlights: [
      "Visit Abbey Falls surrounded by Kodagu greenery",
      "Walk through a traditional Coorg coffee plantation/estate",
      "Take in sunset views at Raja's Seat and explore Madikeri town",
      "Drive up to Mandalpatti viewpoint and explore surrounding hills",
      "Visit Namdroling Monastery in Bylakuppe before the return journey",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Coorg",
        route: "Bangalore → Coorg (Overnight Journey)",
        activities: [
          "Assemble in Bangalore around 8:00–9:00 PM.",
          "Meet the Trip Captain and fellow travellers.",
          "Depart Bangalore by Tempo Traveller.",
          "Overnight journey towards Coorg.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Coorg: Coffee, Waterfalls & Mountains",
        route:
          "Abbey Falls → Coffee Plantation → Raja's Seat → Madikeri Town",
        stay: "Coorg",
        meals: "Breakfast + Lunch + Dinner",
        activities: [
          "Arrive in Coorg in the morning.",
          "Breakfast.",
          "Visit Abbey Falls.",
          "Explore a coffee plantation/estate.",
          "Lunch.",
          "Visit Raja's Seat.",
          "Explore Madikeri town.",
          "Check in to the hotel/homestay.",
          "Evening at leisure.",
          "Dinner and overnight stay.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Coorg: Nature & Local Experiences",
        route: "Mandalpatti Viewpoint → Namdroling Monastery, Bylakuppe → Bangalore",
        stay: "Coorg (Evening Departure)",
        meals: "Breakfast + Lunch + Dinner",
        activities: [
          "Breakfast.",
          "Visit Mandalpatti viewpoint.",
          "Explore the surrounding hills and viewpoints.",
          "Lunch.",
          "Visit Namdroling Monastery, Bylakuppe.",
          "Return to the stay.",
          "Dinner.",
          "Depart Coorg in the evening for Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Coorg → Bangalore",
        route: "Arrival in Bangalore",
        activities: [
          "Overnight journey.",
          "Arrive in Bangalore in the early morning.",
        ],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Coorg itinerary PDF.",
    },
    enquiryIntro:
      "Discover Abbey Falls, coffee estates, Mandalpatti viewpoints, and Bylakuppe Monastery in Coorg. Enquire for weekend dates.",
    enquiryTripLabel: "Coorg Weekend Trip",
    seo: {
      title: "Coorg Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Plan a Coorg weekend trip from Bangalore visiting Abbey Falls, coffee plantations, Raja's Seat, Mandalpatti viewpoint, and Namdroling Monastery.",
      keywords: [
        "Coorg weekend trip from Bangalore",
        "Madikeri Mandalpatti tour",
        "Abbey Falls Bylakuppe package",
        "Khushi Tours And Travels Coorg",
      ],
    },
  },
  hampi: {
    slug: "hampi",
    name: "Hampi",
    title: "Hampi Weekend Heritage Trip from Bangalore",
    destination: "Hampi, Karnataka",
    pickupOrigin: "Ex-Bangalore (8:00 PM)",
    durationLabel: "Day 0 – Day 3",
    staySummary: "Overnight Stay in Hampi",
    routeSummary:
      "Virupaksha Temple → Vijaya Vittala Temple → Hemakuta Hill → Elephant Stables → Lotus Mahal",
    images: [
      {
        src: "/images/weekend-packages/hampi.jpg",
        alt: "Virupaksha Temple gopuram tower in Hampi, Karnataka",
      },
      {
        src: "/images/weekend-packages/hampi/vijaya-vittala.jpg",
        alt: "Iconic stone chariot at Vijaya Vittala Temple in Hampi",
      },
      {
        src: "/images/weekend-packages/hampi/lotus-mahal.jpg",
        alt: "Indo-Islamic pavilion architecture of Lotus Mahal in Hampi",
      },
      {
        src: "/images/weekend-packages/hampi/hemakuta.jpg",
        alt: "Stone pavilions and boulders at Hemakuta Hill sunset viewpoint",
      },
    ],
    overviewSummary:
      "Step into the historic ruins and boulder-strewn landscapes of the Vijayanagara Empire on an overnight weekend trip from Bangalore to Hampi.",
    overviewExtended:
      "Day 1 explores Virupaksha Temple, Hampi Bazaar, Vijaya Vittala Temple, ancient ruins, and sunset from Hemakuta Hill. Day 2 covers the Royal Enclosure highlights including Elephant Stables, Lotus Mahal, and Queen's Bath along with boulder landscapes and a sunset viewpoint before departing in the evening for Bangalore.",
    highlights: [
      "Visit Virupaksha Temple and walk through historic Hampi Bazaar",
      "Explore Vijaya Vittala Temple and ancient Vijayanagara ruins",
      "Watch sunset from Hemakuta Hill",
      "Tour Elephant Stables, Lotus Mahal, and Queen's Bath",
      "Experience Hampi's signature boulder landscapes and sunset viewpoints",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Hampi",
        route: "Bangalore → Hampi (Overnight Journey)",
        activities: [
          "Assemble around 8:00 PM.",
          "Depart Bangalore.",
          "Overnight journey.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Hampi: The Lost Empire",
        route:
          "Virupaksha Temple → Hampi Bazaar → Vijaya Vittala Temple → Hemakuta Hill",
        stay: "Hampi",
        meals: "Breakfast + Lunch + Dinner",
        activities: [
          "Arrive in Hampi.",
          "Breakfast.",
          "Visit Virupaksha Temple.",
          "Explore the Hampi Bazaar.",
          "Visit Vijaya Vittala Temple.",
          "Lunch.",
          "Explore the ancient ruins.",
          "Sunset at Hemakuta Hill.",
          "Check in.",
          "Dinner and overnight stay.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Hampi: Ruins, Boulders & Sunsets",
        route:
          "Elephant Stables → Lotus Mahal → Queen's Bath → Sunset Viewpoint → Bangalore",
        stay: "Hampi (Evening Departure)",
        meals: "Breakfast + Lunch",
        activities: [
          "Breakfast.",
          "Visit Elephant Stables.",
          "Explore Lotus Mahal.",
          "Visit Queen's Bath.",
          "Lunch.",
          "Explore the boulder landscapes.",
          "Sunset viewpoint.",
          "Depart for Bangalore in the evening.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Hampi → Bangalore",
        route: "Arrival in Bangalore",
        activities: ["Overnight journey.", "Arrive in Bangalore."],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Hampi itinerary PDF.",
    },
    enquiryIntro:
      "Explore Virupaksha Temple, Vijaya Vittala Temple, Lotus Mahal, and Hemakuta sunsets on a weekend trip to Hampi.",
    enquiryTripLabel: "Hampi Weekend Trip",
    seo: {
      title: "Hampi Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Visit Virupaksha Temple, Vijaya Vittala Temple, Hemakuta Hill, Elephant Stables, and Lotus Mahal on a Hampi weekend trip from Bangalore.",
      keywords: [
        "Hampi weekend trip from Bangalore",
        "Hampi heritage tour",
        "Vijaya Vittala Lotus Mahal Hampi",
        "Khushi Tours And Travels Hampi",
      ],
    },
  },
  chikmagalur: {
    slug: "chikmagalur",
    name: "Chikmagalur",
    title: "Chikmagalur Weekend Trip from Bangalore",
    destination: "Chikmagalur, Karnataka",
    pickupOrigin: "Ex-Bangalore (8:00 PM)",
    durationLabel: "Day 0 – Day 3",
    staySummary: "Overnight Stay in Chikmagalur",
    routeSummary:
      "Mullayanagiri → Baba Budangiri → Coffee Estate → Jhari Falls & Viewpoints",
    images: [
      {
        src: "/images/weekend-packages/chikmagalur.jpg",
        alt: "Rolling mountain roads and green hills in Chikmagalur",
      },
      {
        src: "/images/weekend-packages/chikmagalur/mullayanagiri.jpg",
        alt: "Panoramic ridge views from Mullayanagiri peak, Chikmagalur",
      },
      {
        src: "/images/weekend-packages/chikmagalur/baba-budangiri.jpg",
        alt: "Misty mountain slopes at Baba Budangiri range, Chikmagalur",
      },
      {
        src: "/images/weekend-packages/chikmagalur/jhari-falls.jpg",
        alt: "Shade-grown coffee plantation estate in Chikmagalur",
      },
    ],
    overviewSummary:
      "Journey overnight from Bangalore into Karnataka's coffee heartland to experience Mullayanagiri peak, Baba Budangiri hills, shade-grown coffee estates, and waterfalls.",
    overviewExtended:
      "Day 1 ascends Mullayanagiri and explores Baba Budangiri followed by a coffee estate and plantation experience before evening leisure and overnight stay. Day 2 visits Jhari Falls or another accessible waterfall along with surrounding viewpoints and free estate time before departing in the evening for an early morning arrival in Bangalore.",
    highlights: [
      "Visit Mullayanagiri and explore the Baba Budangiri range",
      "Guided visit and experience at a Chikmagalur coffee estate",
      "Visit Jhari Falls or another accessible waterfall",
      "Enjoy scenic mountain viewpoints and relaxed estate leisure time",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Chikmagalur",
        route: "Bangalore → Chikmagalur (Overnight Journey)",
        activities: [
          "Assemble around 8:00 PM.",
          "Depart Bangalore by Tempo Traveller.",
          "Overnight journey.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Chikmagalur: Coffee & Peaks",
        route: "Mullayanagiri → Baba Budangiri → Coffee Estate",
        stay: "Chikmagalur",
        meals: "Breakfast + Lunch + Dinner",
        activities: [
          "Arrive in Chikmagalur.",
          "Breakfast.",
          "Visit Mullayanagiri.",
          "Explore Baba Budangiri.",
          "Lunch.",
          "Visit a coffee estate.",
          "Coffee plantation experience.",
          "Check in to the stay.",
          "Evening at leisure.",
          "Dinner and overnight stay.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Chikmagalur: Waterfalls & Exploration",
        route: "Jhari Falls → Surrounding Viewpoints → Estate → Bangalore",
        stay: "Chikmagalur (Evening Departure)",
        meals: "Breakfast + Lunch + Dinner",
        activities: [
          "Breakfast.",
          "Visit Jhari Falls or another accessible waterfall.",
          "Explore surrounding viewpoints.",
          "Lunch.",
          "Free time / estate experience.",
          "Dinner.",
          "Depart for Bangalore in the evening.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Chikmagalur → Bangalore",
        route: "Arrival in Bangalore",
        activities: [
          "Overnight journey.",
          "Arrive in Bangalore early morning.",
        ],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Chikmagalur itinerary PDF.",
    },
    enquiryIntro:
      "Visit Mullayanagiri, Baba Budangiri, coffee plantations, and Jhari Falls on a weekend getaway from Bangalore.",
    enquiryTripLabel: "Chikmagalur Weekend Trip",
    seo: {
      title:
        "Chikmagalur Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Book a Chikmagalur weekend trip from Bangalore covering Mullayanagiri, Baba Budangiri, coffee estate trails, and Jhari Falls.",
      keywords: [
        "Chikmagalur weekend trip from Bangalore",
        "Mullayanagiri Baba Budangiri tour",
        "Chikmagalur coffee plantation trip",
        "Khushi Tours And Travels Chikmagalur",
      ],
    },
  },
  dandeli: {
    slug: "dandeli",
    name: "Dandeli",
    title: "Dandeli Wildlife & River Adventure Trip from Bangalore",
    destination: "Dandeli, Karnataka",
    pickupOrigin: "Ex-Bangalore (8:00 PM)",
    durationLabel: "Day 0 – Day 3 (1 Night Resort + Overnight Travel)",
    staySummary: "Resort Stay in Dandeli",
    routeSummary:
      "Bangalore → Tumakuru → Chitradurga → Hubballi → Haliyal → Dandeli",
    images: [
      {
        src: "/images/weekend-packages/dandeli.jpg",
        alt: "Kali River flowing past forested banks in Dandeli, Karnataka",
      },
      {
        src: "/images/weekend-packages/dandeli/kali-rafting.jpg",
        alt: "White water rafting along the Kali River in Dandeli",
      },
      {
        src: "/images/weekend-packages/dandeli/syntheri-rocks.jpg",
        alt: "Limestone rock formations and water channel at Syntheri Rocks",
      },
      {
        src: "/images/weekend-packages/dandeli/kali-tiger-reserve.jpg",
        alt: "Malabar Pied Hornbill wildlife in Kali Tiger Reserve, Dandeli",
      },
    ],
    overviewSummary:
      "Head north-west from Bangalore via Hubballi and Haliyal for a weekend of Kali River adventures, Syntheri Rocks forest drives, campfire evenings, and Kali Tiger Reserve safari slots.",
    overviewExtended:
      "After an overnight ~9–10 hour Tempo Traveller journey, Day 1 features Kali River white water rafting or kayaking (depending on river flow, permissions, and availability) followed by a forest drive to Syntheri Rocks and a resort campfire. Day 2 includes an early morning jungle safari at Kali Tiger Reserve (6:00–8:00 AM slot), Moulangi Eco Park viewpoints, and optional adventure activities such as kayaking, zipline, or coracle rides before departing around 5:00–6:00 PM.",
    highlights: [
      "Overnight Tempo Traveller journey via Tumakuru → Chitradurga → Hubballi → Haliyal",
      "Kali River white water rafting / kayaking (subject to river flow, permissions & availability)",
      "Evening forest drive and sunset nature experience at Syntheri Rocks",
      "Resort campfire and group time overnight in Dandeli",
      "Early morning Jungle Safari at Kali Tiger Reserve / Dandeli (6:00–8:00 AM slot)",
      "Moulangi Eco Park & optional kayaking, zipline, or coracle ride",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Dandeli",
        route:
          "Bangalore → Tumakuru → Chitradurga → Hubballi → Haliyal → Dandeli",
        activities: [
          "Assemble in Bangalore around 8:00 PM.",
          "Depart by Tempo Traveller.",
          "Route: Bangalore → Tumakuru → Chitradurga → Hubballi → Haliyal → Dandeli.",
          "Overnight journey.",
          "Travel time: approximately 9–10 hours depending on traffic and breaks.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Dandeli: Jungle & Kali River",
        route: "Resort → Kali River → Syntheri Rocks → Resort",
        stay: "Dandeli",
        meals: "Breakfast + Lunch + Dinner",
        notes:
          "Rafting is one of Dandeli's main attractions, with regulated stretches of the Kali River and Class II–III rapids. Availability depends on river flow and permissions.",
        activities: [
          "Morning: Arrive in Dandeli around 6:00–7:00 AM, freshen up, breakfast at the resort, and check-in / luggage drop.",
          "Late Morning: Kali River White Water Rafting; river adventure / kayaking depending on availability.",
          "Afternoon: Lunch and rest.",
          "Evening: Syntheri Rocks, forest drive, and sunset / nature experience.",
          "Night: Return to resort, dinner, campfire / group time, and overnight in Dandeli.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Wildlife & Dandeli Adventure",
        route:
          "Kali Tiger Reserve → Resort → Moulangi Eco Park → Bangalore",
        stay: "Tempo Traveller (Overnight Return)",
        meals: "Breakfast / Brunch",
        notes:
          "The safari is organized in morning and evening slots, with the morning slot around 6:00–8:00 AM.",
        activities: [
          "Early Morning: Breakfast and Jungle Safari at Kali Tiger Reserve / Dandeli.",
          "Late Morning: Return to resort, freshen up, and breakfast/brunch.",
          "Afternoon: Moulangi Eco Park, Kali River viewpoints, and optional adventure activities such as kayaking, zipline or coracle ride.",
          "Evening: Depart Dandeli around 5:00–6:00 PM and begin overnight journey to Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Bangalore",
        route: "Arrival in Bangalore",
        activities: ["Arrive in Bangalore early morning.", "Trip ends."],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Dandeli itinerary PDF.",
    },
    enquiryIntro:
      "Experience Kali River rafting (subject to flow & permissions), Syntheri Rocks, and Kali Tiger Reserve safari slots from Bangalore.",
    enquiryTripLabel: "Dandeli Weekend Trip",
    seo: {
      title: "Dandeli Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Join a Dandeli weekend trip from Bangalore with Kali River rafting (subject to availability), Syntheri Rocks, Moulangi Eco Park, and jungle safari.",
      keywords: [
        "Dandeli weekend trip from Bangalore",
        "Kali River rafting Dandeli",
        "Syntheri Rocks Kali Tiger Reserve tour",
        "Khushi Tours And Travels Dandeli",
      ],
    },
  },
  wayanad: {
    slug: "wayanad",
    name: "Wayanad",
    title: "Wayanad Weekend Trip from Bangalore",
    destination: "Wayanad, Kerala",
    pickupOrigin: "Ex-Bangalore (9:00–9:30 PM)",
    durationLabel: "Day 0 – Day 2 (Overnight Return)",
    staySummary: "1-Night Resort / Homestay in Wayanad",
    routeSummary:
      "Edakkal Caves → Soochipara Waterfalls → Plantations → Pookode Lake → Lakkidi View Point",
    images: [
      {
        src: "/images/weekend-packages/wayanad.jpg",
        alt: "Banasura Sagar waters and lush Wayanad hills, Kerala",
      },
      {
        src: "/images/weekend-packages/wayanad/edakkal-caves.jpg",
        alt: "Prehistoric rock shelter interior at Edakkal Caves, Wayanad",
      },
      {
        src: "/images/weekend-packages/wayanad/soochipara.jpg",
        alt: "Soochipara Waterfalls cascading through forest cliffs in Wayanad",
      },
      {
        src: "/images/weekend-packages/wayanad/pookode-lake.jpg",
        alt: "Misty mountain landscape seen from Lakkidi View Point, Wayanad",
      },
    ],
    overviewSummary:
      "A compact weekend trip from Bangalore departing around 9:00–9:30 PM to explore Wayanad's prehistoric Edakkal Caves, Soochipara Waterfalls, plantations, Pookode Lake, and Lakkidi View Point.",
    overviewExtended:
      "Day 1 covers Edakkal Caves, Soochipara Waterfalls, and Wayanad's tea and coffee plantation areas before returning to the resort or homestay for an evening campfire/music session (subject to property facilities). Day 2 visits Pookode Lake, Lakkidi View Point, and local markets before departing on the overnight return journey to Bangalore.",
    highlights: [
      "Visit historic Edakkal Caves with prehistoric rock engravings",
      "Experience Soochipara Waterfalls amidst Wayanad's forest landscape",
      "Explore scenic tea and coffee plantation areas",
      "Evening campfire/music session at the stay (subject to property facilities)",
      "Visit Pookode Lake, Lakkidi View Point, and local markets before overnight return",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Wayanad",
        route: "Bangalore → Wayanad (Overnight Journey)",
        activities: [
          "Meet the Trip Captain and fellow travellers at the designated pickup point in Bangalore at around 9:00–9:30 PM.",
          "Begin the overnight journey to Wayanad.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Wayanad Sightseeing",
        route:
          "Edakkal Caves → Soochipara Waterfalls → Tea/Coffee Plantation → Resort Stay",
        stay: "Resort/Homestay in Wayanad",
        meals: "Breakfast + Dinner",
        activities: [
          "Arrive in Wayanad in the morning.",
          "Check into the stay and freshen up.",
          "Have breakfast and get ready for a day of exploration.",
          "Head towards the historic Edakkal Caves, known for their prehistoric rock engravings and ancient human settlements.",
          "Continue towards Soochipara Waterfalls and enjoy the surrounding forest landscape.",
          "Stop for lunch at a local restaurant.",
          "Later, explore the scenic tea and coffee plantation areas of Wayanad.",
          "Return to the stay and spend the evening relaxing amidst the hills.",
          "Enjoy a campfire/music session with the group, subject to property facilities.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Wayanad Exploration → Bangalore",
        route: "Pookode Lake → Lakkidi View Point → Local Café → Bangalore",
        notes:
          "Edakkal Caves, Pookode Lake, waterfalls, plantations and wildlife form the key highlights of this compact weekend itinerary, concluding with an overnight return journey to Bangalore.",
        activities: [
          "Wake up to the misty surroundings of Wayanad.",
          "Have breakfast at the property.",
          "Check out and head towards Pookode Lake, surrounded by forests and hills.",
          "Continue to Lakkidi View Point for panoramic views of the Wayanad landscape.",
          "Stop for lunch at a local café/restaurant.",
          "Explore the local market before beginning the return journey.",
          "Depart for Bangalore and continue the overnight journey.",
        ],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Wayanad itinerary PDF.",
    },
    enquiryIntro:
      "Explore Edakkal Caves, Soochipara Waterfalls, Pookode Lake, and Lakkidi View Point on a weekend trip from Bangalore.",
    enquiryTripLabel: "Wayanad Weekend Trip",
    seo: {
      title: "Wayanad Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Travel from Bangalore to Wayanad covering Edakkal Caves, Soochipara Waterfalls, tea plantations, Pookode Lake, and Lakkidi View Point.",
      keywords: [
        "Wayanad weekend trip from Bangalore",
        "Edakkal Caves Soochipara tour",
        "Pookode Lake Lakkidi package",
        "Khushi Tours And Travels Wayanad",
      ],
    },
  },
  ooty: {
    slug: "ooty",
    name: "Ooty",
    title: "Ooty & Coonoor Weekend Trip from Bangalore",
    destination: "Ooty & Coonoor, Tamil Nadu",
    pickupOrigin: "Ex-Bangalore (6:30–7:30 PM)",
    durationLabel: "Day 0 – Day 3",
    staySummary: "Hotel Stay in Ooty",
    routeSummary:
      "Mysuru → Bandipur → Mudumalai → Doddabetta → Botanical Gardens → Pykara → Coonoor",
    images: [
      {
        src: "/images/weekend-packages/ooty.jpg",
        alt: "Misty Nilgiri hills and tea estates around Ooty",
      },
      {
        src: "/images/weekend-packages/ooty/doddabetta.jpg",
        alt: "Panoramic Nilgiri mountain views from Doddabetta Peak, Ooty",
      },
      {
        src: "/images/weekend-packages/ooty/botanical-garden.jpg",
        alt: "Terraced lawns and trees at Ooty Botanical Gardens",
      },
      {
        src: "/images/weekend-packages/ooty/pykara.jpg",
        alt: "Pykara Lake and surrounding pine hills near Ooty",
      },
    ],
    overviewSummary:
      "Depart Bangalore around 6:30–7:30 PM via Mysuru, Bandipur, and Mudumalai to experience the Nilgiris—combining Ooty's peaks and gardens with Pykara, Wenlock Downs, and Coonoor.",
    overviewExtended:
      "Day 1 covers Doddabetta Peak, a Nilgiri tea estate/factory, Ooty Botanical Gardens, and Ooty Lake before checking into the hotel. Day 2 heads to Pykara Lake and Pykara Falls (subject to access and operating conditions), Wenlock Downs / 9th Mile, and Coonoor's Dolphin's Nose or viewpoint and tea estates before departing in the evening for Bangalore.",
    highlights: [
      "Scenic overnight drive via Mysuru → Gundlupet → Bandipur → Mudumalai → Gudalur",
      "Visit Doddabetta Peak, the highest peak in Tamil Nadu",
      "Tour a Nilgiri tea estate / tea factory, Botanical Gardens, and Ooty Lake",
      "Visit Pykara Lake & Pykara Falls (subject to access and operating conditions) and Wenlock Downs / 9th Mile",
      "Coonoor excursion covering Dolphin's Nose or viewpoint and tea estates",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Ooty",
        route:
          "Bangalore → Mysuru → Gundlupet → Bandipur → Mudumalai → Gudalur → Ooty",
        activities: [
          "Assemble in Bangalore around 6:30–7:30 PM.",
          "Meet the Trip Captain and fellow travellers.",
          "Depart Bangalore by Tempo Traveller.",
          "Travel through Mysuru → Gundlupet → Bandipur → Mudumalai → Gudalur → Ooty.",
          "Overnight journey towards Ooty.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Ooty: Hills, Tea & Local Exploration",
        route:
          "Doddabetta Peak → Nilgiri Tea Estate/Factory → Botanical Gardens → Ooty Lake",
        stay: "Ooty",
        meals: "Breakfast + Lunch + Dinner",
        activities: [
          "Arrive in Ooty in the morning.",
          "Breakfast.",
          "Visit Doddabetta Peak, the highest peak in Tamil Nadu, offering panoramic views of the Nilgiris.",
          "Visit a Nilgiri tea estate / tea factory and learn about the region's tea production.",
          "Lunch.",
          "Visit Ooty Botanical Gardens.",
          "Explore Ooty Lake and the surrounding area.",
          "Check in to the hotel.",
          "Evening at leisure.",
          "Dinner and overnight stay in Ooty.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Ooty: Pykara, Forests & Coonoor",
        route:
          "Pykara Lake & Falls → Wenlock Downs / 9th Mile → Coonoor → Ooty → Bangalore",
        stay: "Ooty (Evening Departure)",
        meals: "Breakfast + Lunch + Dinner",
        notes:
          "Pykara and Wenlock Downs add a broader scenic Nilgiris experience beyond an Ooty-town sightseeing tour.",
        activities: [
          "Breakfast.",
          "Depart for Pykara.",
          "Visit Pykara Lake and Pykara Falls, subject to access and operating conditions.",
          "Explore Wenlock Downs / 9th Mile.",
          "Lunch.",
          "Proceed towards Coonoor.",
          "Visit Dolphin's Nose or another suitable Coonoor viewpoint.",
          "Explore the surrounding tea estates.",
          "Return to Ooty.",
          "Dinner.",
          "Depart Ooty in the evening for Bangalore.",
          "Overnight journey.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Ooty → Bangalore",
        route: "Arrival in Bangalore",
        activities: [
          "Continue the overnight journey towards Bangalore.",
          "Arrive in Bangalore in the morning.",
          "Trip concludes.",
        ],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Ooty itinerary PDF.",
    },
    enquiryIntro:
      "Explore Doddabetta Peak, Botanical Gardens, Pykara, Wenlock Downs, and Coonoor on a weekend trip from Bangalore.",
    enquiryTripLabel: "Ooty Weekend Trip",
    seo: {
      title:
        "Ooty & Coonoor Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Weekend tour from Bangalore to Ooty and Coonoor covering Doddabetta Peak, tea estates, Botanical Gardens, Pykara Falls, and Wenlock Downs.",
      keywords: [
        "Ooty weekend trip from Bangalore",
        "Ooty Coonoor Pykara tour",
        "Doddabetta Wenlock Downs package",
        "Khushi Tours And Travels Ooty",
      ],
    },
  },
  sakleshpur: {
    slug: "sakleshpur",
    name: "Sakleshpur",
    title: "Sakleshpur Western Ghats Weekend Trip from Bangalore",
    destination: "Sakleshpur, Karnataka",
    pickupOrigin: "Ex-Bangalore (8:00 PM)",
    durationLabel: "Day 0 – Day 3",
    staySummary: "Resort / Homestay in Sakleshpur",
    routeSummary:
      "Bangalore → Manjarabad Fort → Coffee Plantations → Western Ghats Trek",
    images: [
      {
        src: "/images/weekend-packages/sakleshpur.jpg",
        alt: "Star-shaped stone walls of Manjarabad Fort in Sakleshpur",
      },
      {
        src: "/images/weekend-packages/sakleshpur/coffee-hills.jpg",
        alt: "Misty Western Ghats hill slopes in Sakleshpur",
      },
      {
        src: "/images/weekend-packages/sakleshpur/bisle-ghat.jpg",
        alt: "Forested valley view along Bisle Ghat near Sakleshpur",
      },
      {
        src: "/images/weekend-packages/sakleshpur/western-ghats-trek.jpg",
        alt: "Lush green mountain trails in the Western Ghats, Karnataka",
      },
    ],
    overviewSummary:
      "Unwind in the Western Ghats with a weekend escape from Bangalore to Sakleshpur, featuring star-shaped Manjarabad Fort, coffee plantations, bonfire evenings, and scenic mountain treks.",
    overviewExtended:
      "Day 1 visits Manjarabad Fort and coffee plantations before checking into the resort/homestay for free time and an evening bonfire/music session (subject to property facilities). Day 2 includes a morning trek/hike (depending on group capability and local conditions) and Western Ghats exploration with plantation leisure before returning overnight to Bangalore.",
    highlights: [
      "Explore historic star-shaped Manjarabad Fort",
      "Walk through lush Sakleshpur coffee plantations",
      "Evening bonfire/music at the resort/homestay (subject to property facilities)",
      "Morning Western Ghats trek/hike (depending on group capability and local conditions)",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Sakleshpur",
        route: "Bangalore → Sakleshpur (Overnight Journey)",
        activities: [
          "Assemble around 8:00 PM.",
          "Depart Bangalore.",
          "Overnight journey.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Sakleshpur: Western Ghats Escape",
        route: "Manjarabad Fort → Coffee Plantations → Resort/Homestay",
        stay: "Sakleshpur",
        meals: "Breakfast + Lunch + Dinner",
        activities: [
          "Arrive in Sakleshpur.",
          "Breakfast.",
          "Visit Manjarabad Fort.",
          "Explore coffee plantations.",
          "Lunch.",
          "Check in to the resort/homestay.",
          "Free time.",
          "Evening bonfire/music, subject to property facilities.",
          "Dinner and overnight stay.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Sakleshpur: Trek & Nature",
        route: "Morning Trek → Western Ghats → Plantation → Bangalore",
        stay: "Sakleshpur (Evening Departure)",
        meals: "Breakfast + Lunch",
        activities: [
          "Breakfast.",
          "Morning trek/hike depending on group capability and local conditions.",
          "Explore the Western Ghats.",
          "Lunch.",
          "Plantation experience / leisure.",
          "Depart for Bangalore in the evening.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Sakleshpur → Bangalore",
        route: "Arrival in Bangalore",
        activities: [
          "Overnight journey.",
          "Arrive in Bangalore early morning.",
        ],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Sakleshpur itinerary PDF.",
    },
    enquiryIntro:
      "Explore Manjarabad Fort, coffee plantations, and Western Ghats trails in Sakleshpur. Enquire for weekend dates.",
    enquiryTripLabel: "Sakleshpur Weekend Trip",
    seo: {
      title:
        "Sakleshpur Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Escape from Bangalore to Sakleshpur with visits to Manjarabad Fort, coffee plantations, Western Ghats trekking, and homestay leisure.",
      keywords: [
        "Sakleshpur weekend trip from Bangalore",
        "Manjarabad Fort Sakleshpur tour",
        "Western Ghats homestay trek",
        "Khushi Tours And Travels Sakleshpur",
      ],
    },
  },
  yercaud: {
    slug: "yercaud",
    name: "Yercaud",
    title: "Yercaud Weekend Hill Trip from Bangalore",
    destination: "Yercaud, Tamil Nadu",
    pickupOrigin: "Ex-Bangalore (8:00 PM)",
    durationLabel: "Day 0 – Day 3",
    staySummary: "Overnight Stay in Yercaud",
    routeSummary:
      "Yercaud Lake → Pagoda Point → Lady's Seat → Kiliyur Falls & Viewpoints",
    images: [
      {
        src: "/images/weekend-packages/yercaud.jpg",
        alt: "Emerald Lake framed by trees in Yercaud, Tamil Nadu",
      },
      {
        src: "/images/weekend-packages/yercaud/pagoda-point.jpg",
        alt: "Hilltop valley views from Pagoda Point in Yercaud",
      },
      {
        src: "/images/weekend-packages/yercaud/ladys-seat.jpg",
        alt: "Scenic cliff overlook at Lady's Seat viewpoint, Yercaud",
      },
      {
        src: "/images/weekend-packages/yercaud/kiliyur-falls.jpg",
        alt: "Water cascading down the rocks at Kiliyur Falls, Yercaud",
      },
    ],
    overviewSummary:
      "Take a serene weekend break from Bangalore to the Shevaroy Hills in Yercaud—combining lakefront walks, Pagoda Point, Lady's Seat, forest viewpoints, and Kiliyur Falls.",
    overviewExtended:
      "Day 1 explores Yercaud Lake, the hill town, Pagoda Point, and Lady's Seat before checking in for an evening at leisure and overnight stay. Day 2 covers selected viewpoints and Kiliyur Falls (subject to accessibility) with local exploration prior to the evening departure back to Bangalore.",
    highlights: [
      "Visit Yercaud Lake and stroll through the peaceful hill town",
      "Take in sweeping eastern ghats views at Pagoda Point and Lady's Seat",
      "Explore forest viewpoints across the Shevaroy hills",
      "Visit Kiliyur Falls (subject to accessibility)",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Yercaud",
        route: "Bangalore → Yercaud (Overnight Journey)",
        activities: [
          "Assemble around 8:00 PM.",
          "Depart Bangalore.",
          "Overnight journey.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Yercaud: The Hidden Hills",
        route: "Yercaud Lake → Hill Town → Pagoda Point → Lady's Seat",
        stay: "Yercaud",
        meals: "Breakfast + Lunch + Dinner",
        activities: [
          "Arrive in Yercaud.",
          "Breakfast.",
          "Visit Yercaud Lake.",
          "Explore the hill town.",
          "Lunch.",
          "Visit Pagoda Point.",
          "Visit Lady's Seat.",
          "Check in.",
          "Evening at leisure.",
          "Dinner and overnight stay.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Yercaud: Forests & Viewpoints",
        route: "Viewpoints → Kiliyur Falls → Local Exploration → Bangalore",
        stay: "Yercaud (Evening Departure)",
        meals: "Breakfast + Lunch",
        activities: [
          "Breakfast.",
          "Explore selected viewpoints.",
          "Visit Kiliyur Falls, subject to accessibility.",
          "Lunch.",
          "Leisure / local exploration.",
          "Evening departure for Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Yercaud → Bangalore",
        route: "Arrival in Bangalore",
        activities: ["Overnight journey.", "Arrive in Bangalore."],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Yercaud itinerary PDF.",
    },
    enquiryIntro:
      "Relax by Yercaud Lake, Pagoda Point, Lady's Seat, and Kiliyur Falls on a weekend trip from Bangalore.",
    enquiryTripLabel: "Yercaud Weekend Trip",
    seo: {
      title: "Yercaud Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Book a Yercaud weekend getaway from Bangalore visiting Yercaud Lake, Pagoda Point, Lady's Seat, and Kiliyur Falls.",
      keywords: [
        "Yercaud weekend trip from Bangalore",
        "Pagoda Point Lady's Seat Yercaud",
        "Kiliyur Falls weekend tour",
        "Khushi Tours And Travels Yercaud",
      ],
    },
  },
  pondicherry: {
    slug: "pondicherry",
    name: "Pondicherry",
    title: "Pondicherry & Mahabalipuram Weekend Trip from Bangalore",
    destination: "Pondicherry & Mahabalipuram",
    pickupOrigin: "Ex-Bangalore (8:00 PM Friday)",
    durationLabel: "Day 0 – Day 3 (Friday Night – Monday Morning)",
    staySummary: "Overnight Stay in Pondicherry",
    routeSummary:
      "White Town → Promenade Beach → Auroville → ECR → Mahabalipuram → Bangalore",
    images: [
      {
        src: "/images/weekend-packages/pondicherry.jpg",
        alt: "Colonial architecture street in White Town, Pondicherry",
      },
      {
        src: "/images/weekend-packages/pondicherry/promenade.jpg",
        alt: "Coastal stone walkway at Promenade Beach in Pondicherry",
      },
      {
        src: "/images/weekend-packages/pondicherry/auroville.jpg",
        alt: "Matrimandir golden dome amidst gardens in Auroville",
      },
      {
        src: "/images/weekend-packages/pondicherry/mahabalipuram.jpg",
        alt: "Ancient stone Shore Temple overlooking the Bay of Bengal in Mahabalipuram",
      },
    ],
    overviewSummary:
      "Pair Pondicherry's pastel French Quarter and Auroville with a Sunday coastal heritage drive along East Coast Road to Mahabalipuram's Shore Temple, Pancha Rathas, and Arjuna's Penance.",
    overviewExtended:
      "Saturday explores White Town's French Quarter heritage walk, Promenade Beach, French War Memorial, Aurobindo Ashram, Manakula Vinayagar Temple, and Auroville before sunset by the promenade. Sunday checks out after breakfast and follows East Coast Road to Mahabalipuram to visit Shore Temple, Pancha Rathas, Arjuna's Penance, heritage streets, and Mahabalipuram Beach before departing at 3:30–4:00 PM for a Monday 5:00–7:00 AM return in Bangalore.",
    highlights: [
      "White Town & French Quarter heritage walk, cafés, and Promenade sunset",
      "Visit French War Memorial, Aurobindo Ashram, and Manakula Vinayagar Temple",
      "Explore Auroville and surrounding calm areas",
      "Sunday East Coast Road drive to Mahabalipuram",
      "Visit Shore Temple, Pancha Rathas, Arjuna's Penance, and Mahabalipuram Beach",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Friday Night — Bangalore → Pondicherry",
        route: "Bangalore → Pondicherry (Overnight Journey)",
        activities: [
          "8:00 PM: Assemble at the designated pickup point in Bangalore.",
          "Meet the Trip Captain and fellow travellers.",
          "Depart Bangalore by Tempo Traveller.",
          "Overnight journey to Pondicherry.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Saturday — Pondicherry Exploration",
        route:
          "White Town → Promenade Beach → Ashram → Auroville → Promenade Sunset",
        stay: "Pondicherry",
        meals: "Breakfast + Lunch + Dinner",
        notes:
          "Pondicherry's French Quarter, colonial architecture, beaches, promenade and spiritual attractions make it suited to a relaxed first day.",
        activities: [
          "Early morning arrival in Pondicherry.",
          "Breakfast.",
          "Freshen up.",
          "White Town & French Quarter Heritage Walk.",
          "Promenade Beach.",
          "French War Memorial.",
          "Aurobindo Ashram.",
          "Manakula Vinayagar Temple.",
          "Lunch.",
          "Visit Auroville.",
          "Explore the Auroville area.",
          "Return to Pondicherry.",
          "Leisure time at cafés / White Town.",
          "Sunset by the promenade.",
          "Dinner.",
          "Overnight stay in Pondicherry.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Sunday — Pondicherry → Mahabalipuram → Bangalore",
        route: "Pondicherry → Mahabalipuram (via ECR) → Bangalore",
        meals: "Breakfast + Lunch",
        notes:
          "The Pondicherry → Mahabalipuram section follows the East Coast Road (ECR), with Mahabalipuram's Shore Temple, Pancha Rathas and rock-cut monuments forming the main heritage circuit.",
        activities: [
          "Breakfast.",
          "Check-out.",
          "Depart for Mahabalipuram via the East Coast Road.",
          "Visit Shore Temple.",
          "Explore Pancha Rathas.",
          "Visit Arjuna's Penance.",
          "Explore the heritage streets / local market.",
          "Lunch.",
          "Free time at Mahabalipuram Beach.",
          "3:30–4:00 PM: Begin journey towards Bangalore.",
          "Evening/night journey to Bangalore.",
          "Overnight journey.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Monday Morning — Back in Bangalore",
        route: "Arrival in Bangalore",
        activities: ["Around 5:00–7:00 AM: Arrive in Bangalore.", "Trip ends."],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Pondicherry itinerary PDF.",
    },
    enquiryIntro:
      "Walk through Pondicherry's French Quarter, visit Auroville, and tour Mahabalipuram's coastal monuments via ECR.",
    enquiryTripLabel: "Pondicherry Weekend Trip",
    seo: {
      title:
        "Pondicherry & Mahabalipuram Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Explore White Town Pondicherry, Promenade Beach, Auroville, and Mahabalipuram's Shore Temple via East Coast Road on a weekend trip from Bangalore.",
      keywords: [
        "Pondicherry weekend trip from Bangalore",
        "White Town Auroville Mahabalipuram tour",
        "ECR Shore Temple weekend package",
        "Khushi Tours And Travels Pondicherry",
      ],
    },
  },
  "horsley-hills": {
    slug: "horsley-hills",
    name: "Horsley Hills",
    title: "Horsley Hills Weekend Trip from Bangalore",
    destination: "Horsley Hills, Andhra Pradesh",
    pickupOrigin: "Ex-Bangalore (8:00 PM Friday)",
    durationLabel: "Day 0 – Day 3",
    staySummary: "Overnight Stay in Horsley Hills",
    routeSummary:
      "Bangalore → Chikkaballapur → Madanapalle → Horsley Hills → Mallamma Temple",
    images: [
      {
        src: "/images/weekend-packages/horsley-hills.jpg",
        alt: "Forested hill ridge and cool canopy at Horsley Hills, Andhra Pradesh",
      },
      {
        src: "/images/weekend-packages/horsley-hills/viewpoint.jpg",
        alt: "Distant mountain horizon viewed from Horsley Hills viewpoint",
      },
      {
        src: "/images/weekend-packages/horsley-hills/eucalyptus-park.jpg",
        alt: "Shaded forest pathways and tall eucalyptus groves in the hills",
      },
      {
        src: "/images/weekend-packages/horsley-hills/kaigal-falls.jpg",
        alt: "Seasonal forest waterfall trek near Chittoor hills",
      },
    ],
    overviewSummary:
      "Located at around 1,265 m elevation via Chikkaballapur and Madanapalle, Horsley Hills offers cool hill air, Whisper Wind and Gali Bandalu viewpoints, nature parks, and optional adventure activities.",
    overviewExtended:
      "Day 1 explores Horsley Hills Viewpoints, Whisper Wind Viewpoint, Gali Bandalu / Wind Rocks, Environmental Park, and the Kalyani oldest eucalyptus tree, followed by optional adventure activities (trekking, rappelling, zorbing—subject to availability), sunset viewpoint, and campfire. Day 2 visits Mallamma Temple and forest trails with an optional seasonal excursion to Kaigal Falls / Dumukurallu Waterfalls (~92 km away) before departing at 6:00–7:00 PM.",
    highlights: [
      "Cool hill retreat at ~1,265 m elevation via Chikkaballapur & Madanapalle",
      "Explore Whisper Wind Viewpoint and Gali Bandalu / Wind Rocks",
      "Visit Environmental Park and Kalyani (oldest eucalyptus tree)",
      "Trekking / rappelling / zorbing (subject to availability) & evening campfire",
      "Visit Mallamma Temple, forest trails & optional Kaigal Falls (subject to seasonal conditions)",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Bangalore → Horsley Hills (Friday Night)",
        route: "Bangalore → Chikkaballapur → Madanapalle → Horsley Hills",
        activities: [
          "Assemble in Bangalore around 8:00 PM.",
          "Depart by Tempo Traveller.",
          "Route: Bangalore → Chikkaballapur → Madanapalle → Horsley Hills.",
          "Overnight journey.",
          "Reach Horsley Hills late night / early morning.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Horsley Hills: Hills, Viewpoints & Adventure",
        route:
          "Viewpoints → Whisper Wind → Gali Bandalu → Environmental Park → Resort",
        stay: "Horsley Hills",
        meals: "Breakfast + Lunch + Dinner",
        notes:
          "Horsley Hills sits at around 1,265 m elevation and is known for its cooler hill climate, viewpoints and surrounding vegetation.",
        activities: [
          "Morning: Arrive at Horsley Hills, freshen up, breakfast, check-in / luggage drop, and relax at the resort.",
          "Late Morning: Horsley Hills Viewpoints, Whisper Wind Viewpoint, Gali Bandalu / Wind Rocks, and nature walk.",
          "Afternoon: Lunch, Environmental Park, visit Kalyani / oldest eucalyptus tree, and explore the hilltop.",
          "Evening: Adventure activities — trekking / rappelling / zorbing, subject to availability, and sunset viewpoint.",
          "Night: Return to resort, dinner, campfire / group activities, and overnight stay in Horsley Hills.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Horsley Hills + Nearby Exploration",
        route: "Mallamma Temple → Optional Kaigal Falls → Bangalore",
        meals: "Breakfast + Lunch + Dinner stop en route",
        notes:
          "Kaigal Falls is around 92 km from Horsley Hills and is suited only as an optional addition for a more packed itinerary, subject to seasonal conditions.",
        activities: [
          "Morning: Breakfast, visit Mallamma Temple, explore the surrounding forest trails, and leisure time at the resort.",
          "Late Morning: Depart for Kaigal Falls / Dumukurallu Waterfalls, subject to seasonal conditions (optional).",
          "Afternoon: Lunch, free time, and check-out.",
          "Evening: Depart Horsley Hills around 6:00–7:00 PM, dinner stop en route, and begin overnight journey to Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Bangalore (Early Morning)",
        route: "Arrival in Bangalore",
        activities: [
          "Arrive in Bangalore around 4:00–6:00 AM.",
          "Trip ends.",
        ],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Horsley Hills itinerary PDF.",
    },
    enquiryIntro:
      "Enjoy cool 1,265 m hill viewpoints, Whisper Wind, Mallamma Temple, and optional adventure activities near Bangalore.",
    enquiryTripLabel: "Horsley Hills Weekend Trip",
    seo: {
      title:
        "Horsley Hills Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Plan a Horsley Hills weekend trip from Bangalore covering Whisper Wind Viewpoint, Gali Bandalu, Environmental Park, Mallamma Temple, and optional Kaigal Falls.",
      keywords: [
        "Horsley Hills weekend trip from Bangalore",
        "Gali Bandalu Whisper Wind tour",
        "Kaigal Falls Horsley Hills package",
        "Khushi Tours And Travels Horsley Hills",
      ],
    },
  },
  "lepakshi-adiyogi": {
    slug: "lepakshi-adiyogi",
    name: "Lepakshi & Adiyogi",
    title: "Penukonda, Lepakshi, Jatayu & Adiyogi Weekend Trip from Bangalore",
    destination: "Penukonda, Lepakshi & Chikkaballapur",
    pickupOrigin: "Ex-Bangalore (8:00 PM Friday)",
    durationLabel: "Day 0 – Day 3 (Friday Night – Monday Morning)",
    staySummary: "Overnight Hotel Stay in Penukonda",
    routeSummary:
      "Bangalore → Penukonda Fort → Lepakshi → Jatayu Theme Park → Adiyogi Chikkaballapur",
    images: [
      {
        src: "/images/weekend-packages/lepakshi-adiyogi.jpg",
        alt: "Veerabhadra Temple architecture at Lepakshi and Adiyogi Shiva bust",
      },
      {
        src: "/images/weekend-packages/lepakshi-adiyogi/penukonda-fort.jpg",
        alt: "Historic Gagan Mahal palace at Penukonda Fort, Andhra Pradesh",
      },
      {
        src: "/images/weekend-packages/lepakshi-adiyogi/lepakshee-nandi.jpg",
        alt: "Carved stone pillars and temple corridors at Lepakshi Veerabhadra Temple",
      },
      {
        src: "/images/weekend-packages/lepakshi-adiyogi/adiyogi-statue.jpg",
        alt: "Adiyogi Shiva bust at Sadhguru Sannidhi in Chikkaballapur",
      },
    ],
    overviewSummary:
      "Combine Penukonda's historic fort and Gagan Mahal with a timed Sunday heritage and spiritual circuit through Lepakshi Veerabhadra Temple, Jatayu Theme Park, and Adiyogi Divya Darshanam in Chikkaballapur.",
    overviewExtended:
      "Saturday explores Penukonda Fort, Gagan Mahal, and the Penukonda Hill sunset viewpoint with overnight stay in Penukonda. Sunday departs at 8:00 AM for Lepakshi Veerabhadra Temple (Hanging Pillar, Kalyana Mantapa, temple murals, Nagalinga, and Monolithic Nandi), visits Jatayu Theme Park at 11:15 AM, continues after lunch toward Chikkaballapur for Sadhguru Sannidhi, and stays for the 7:00 PM Adiyogi Divya Darshanam before the 8:00 PM return journey to Bangalore.",
    highlights: [
      "Explore historic Penukonda Fort, Gagan Mahal, and Penukonda Hill sunset viewpoint",
      "Visit Lepakshi Veerabhadra Temple: Hanging Pillar, Kalyana Mantapa, murals, Nagalinga & Monolithic Nandi",
      "Stop at Jatayu Theme Park (11:15 AM) on the Lepakshi circuit",
      "Evening visit to Adiyogi & Sadhguru Sannidhi in Chikkaballapur",
      "Experience the 7:00 PM Adiyogi Divya Darshanam before returning to Bangalore",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Friday Night — Bangalore → Penukonda",
        route: "Bangalore → Penukonda (Overnight Journey)",
        activities: [
          "8:00 PM: Assemble at the designated pickup point in Bangalore.",
          "Meet the Trip Captain and fellow travellers.",
          "Depart Bangalore by Tempo Traveller.",
          "Overnight journey towards Penukonda.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Saturday — Penukonda: Forts, History & Sunset",
        route: "Penukonda Fort → Gagan Mahal → Penukonda Hill Sunset Viewpoint",
        stay: "Penukonda",
        meals: "Breakfast + Lunch + Dinner",
        activities: [
          "Early morning arrival in Penukonda.",
          "Breakfast.",
          "Check-in / freshen up.",
          "Visit Penukonda Fort.",
          "Explore the historic fort area and viewpoints.",
          "Visit Gagan Mahal.",
          "Lunch.",
          "Free time / rest at the hotel.",
          "Late afternoon visit to Penukonda Hill / sunset viewpoint.",
          "Return to hotel.",
          "Dinner.",
          "Overnight stay in Penukonda.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Sunday — Penukonda → Lepakshi → Jatayu → Adiyogi → Bangalore",
        route: "Penukonda → Lepakshi → Jatayu → Adiyogi → Bangalore",
        meals: "Breakfast + Lunch + Dinner/Refreshments",
        activities: [
          "7:00 AM: Breakfast and check-out.",
          "8:00 AM: Depart for Lepakshi.",
          "9:00 AM: Visit Lepakshi Veerabhadra Temple.",
          "Explore Hanging Pillar, Kalyana Mantapa, temple murals, Nagalinga and Monolithic Nandi.",
          "11:15 AM: Visit Jatayu Theme Park.",
          "12:15 PM: Depart Lepakshi.",
          "1:00 PM: Lunch.",
          "2:00 PM: Depart towards Chikkaballapur.",
          "4:30–5:00 PM: Arrive at Adiyogi.",
          "Explore Sadhguru Sannidhi.",
          "Free time and photography.",
          "7:00 PM: Adiyogi Divya Darshanam.",
          "7:30–8:00 PM: Dinner / refreshments.",
          "8:00 PM: Depart Adiyogi for Bangalore.",
          "Overnight journey to Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Monday Morning — Back in Bangalore",
        route: "Arrival in Bangalore",
        activities: [
          "4:30–6:00 AM: Arrive in Bangalore.",
          "Trip ends.",
        ],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Penukonda / Lepakshi / Adiyogi itinerary PDF.",
    },
    enquiryIntro:
      "Tour Penukonda Fort, Lepakshi's Hanging Pillar & Nandi, Jatayu Theme Park, and Adiyogi Divya Darshanam from Bangalore.",
    enquiryTripLabel: "Lepakshi & Adiyogi (with Penukonda) Weekend Trip",
    seo: {
      title:
        "Penukonda, Lepakshi & Adiyogi Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Weekend itinerary from Bangalore covering Penukonda Fort, Gagan Mahal, Lepakshi Veerabhadra Temple, Jatayu Theme Park, and Adiyogi Chikkaballapur.",
      keywords: [
        "Lepakshi Adiyogi weekend trip from Bangalore",
        "Penukonda Fort Gagan Mahal tour",
        "Jatayu Theme Park Lepakshi",
        "Khushi Tours And Travels Lepakshi Adiyogi",
      ],
    },
  },
  gandikota: {
    slug: "gandikota",
    name: "Gandikota",
    title: "Gandikota Canyon & Belum Caves Weekend Trip from Bangalore",
    destination: "Gandikota & Belum Caves, Andhra Pradesh",
    pickupOrigin: "Ex-Bangalore (8:00 PM Friday)",
    durationLabel: "Day 0 – Day 3 (Friday Night – Monday Morning)",
    staySummary: "Overnight Stay in Gandikota",
    routeSummary:
      "Bangalore → Gandikota Fort → Pennar River Gorge → Belum Caves → Bangalore",
    images: [
      {
        src: "/images/weekend-packages/gandikota.jpg",
        alt: "Dramatic Pennar River gorge and red canyon cliffs at Gandikota",
      },
      {
        src: "/images/weekend-packages/gandikota/gandikota-fort.jpg",
        alt: "Stone gateway and ramparts of historic Gandikota Fort",
      },
      {
        src: "/images/weekend-packages/gandikota/jama-masjid.jpg",
        alt: "Jama Masjid heritage structure inside Gandikota Fort complex",
      },
      {
        src: "/images/weekend-packages/gandikota/belum-caves.jpg",
        alt: "Illuminated subterranean limestone chambers inside Belum Caves",
      },
    ],
    overviewSummary:
      "Journey overnight from Bangalore to explore Gandikota Fort's historic temples and the dramatic Pennar River Gorge ('Grand Canyon of India'), paired with Sunday exploration of Belum Caves.",
    overviewExtended:
      "Saturday tours the Gandikota Fort complex—Madhavaraya Temple, Raghunatha Swamy Temple, Jama Masjid, and the granary—followed by the Pennar River Gorge viewpoint and canyon sunset before returning to the stay. Sunday checks out after breakfast to explore Belum Caves before departing around 5:00–6:00 PM for an early Monday return in Bangalore.",
    highlights: [
      "Explore Gandikota Fort: Madhavaraya Temple, Raghunatha Swamy Temple, Jama Masjid & granary",
      "Take in dramatic Pennar River Gorge and Gandikota Canyon sunset views",
      "Explore the underground limestone formations at Belum Caves on Day 2",
      "Overnight Tempo Traveller group trip from Bangalore with a Trip Captain",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Friday Night — Bangalore → Gandikota",
        route: "Bangalore → Gandikota (Overnight Journey)",
        activities: [
          "8:00 PM: Assemble at the designated pickup point in Bangalore.",
          "Meet the Trip Captain and fellow travellers.",
          "Depart Bangalore by Tempo Traveller.",
          "Overnight journey towards Gandikota.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Saturday — Gandikota Fort & Grand Canyon",
        route:
          "Gandikota Fort → Temples & Jama Masjid → Pennar River Gorge → Canyon Sunset",
        stay: "Gandikota",
        meals: "Breakfast + Lunch + Dinner",
        notes:
          "The fort complex features several historic structures including the Madhavaraya Temple, Jama Masjid, Raghunatha Swamy Temple and granary, while the Pennar River viewpoint is the main scenic highlight.",
        activities: [
          "Early morning arrival at Gandikota.",
          "Breakfast.",
          "Check-in / freshen up.",
          "Explore Gandikota Fort.",
          "Madhavaraya Temple.",
          "Raghunatha Swamy Temple.",
          "Jama Masjid.",
          "Granary & historic fort structures.",
          "Lunch.",
          "Explore the Pennar River Gorge viewpoint.",
          "Sunset at Gandikota Canyon.",
          "Return to the stay.",
          "Dinner.",
          "Overnight stay in Gandikota.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Sunday — Belum Caves → Bangalore",
        route: "Gandikota → Belum Caves → Bangalore",
        meals: "Breakfast + Lunch",
        activities: [
          "Breakfast.",
          "Check-out.",
          "Depart for Belum Caves.",
          "Explore Belum Caves.",
          "Lunch.",
          "Short break / refreshments.",
          "Begin journey towards Bangalore.",
          "5:00–6:00 PM: Start the return journey.",
          "Overnight journey to Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Monday Morning — Back in Bangalore",
        route: "Arrival in Bangalore",
        activities: [
          "Around 5:00–7:00 AM: Arrive in Bangalore.",
          "Trip ends.",
        ],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Gandikota itinerary PDF.",
    },
    enquiryIntro:
      "Witness Gandikota's Pennar River Gorge, historic fort temples, and Belum Caves on a weekend trip from Bangalore.",
    enquiryTripLabel: "Gandikota Weekend Trip",
    seo: {
      title:
        "Gandikota & Belum Caves Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Explore Gandikota Fort, Pennar River Gorge canyon sunset, and Belum Caves on an overnight weekend trip from Bangalore.",
      keywords: [
        "Gandikota weekend trip from Bangalore",
        "Gandikota Belum Caves tour",
        "Pennar River Gorge canyon trip",
        "Khushi Tours And Travels Gandikota",
      ],
    },
  },
  thekkady: {
    slug: "thekkady",
    name: "Thekkady",
    title: "Thekkady & Periyar Weekend Trip from Bangalore",
    destination: "Thekkady, Kerala",
    pickupOrigin: "Ex-Bangalore (8:00 PM Friday)",
    durationLabel: "Day 0 – Day 3 (Friday Night – Monday Morning)",
    staySummary: "Overnight Stay in Thekkady",
    routeSummary:
      "Bangalore → Periyar Tiger Reserve → Periyar Lake Boat Safari → Spice Plantations → Chellarkovil",
    images: [
      {
        src: "/images/weekend-packages/thekkady.jpg",
        alt: "Forested hills around Periyar Lake in Thekkady, Kerala",
      },
      {
        src: "/images/weekend-packages/thekkady/periyar-lake.jpg",
        alt: "Safari boat cruising across Periyar Lake wildlife reserve",
      },
      {
        src: "/images/weekend-packages/thekkady/spice-plantation.jpg",
        alt: "Fresh black pepper vines growing in a Kerala spice plantation",
      },
      {
        src: "/images/weekend-packages/thekkady/kathakali.jpg",
        alt: "Traditional Kathakali classical dance performance in Kerala",
      },
    ],
    overviewSummary:
      "Discover Periyar Tiger Reserve, Periyar Lake boat safaris, aromatic spice plantations, Kathakali or Kalaripayattu cultural performances, and Chellarkovil Viewpoint on a weekend journey from Bangalore.",
    overviewExtended:
      "Saturday explores Periyar Tiger Reserve and its signature Periyar Lake boat safari, followed by a spice plantation tour, Kumily local market, and an evening Kathakali / Kalaripayattu performance. Sunday begins with a morning nature walk or optional guided activity and Chellarkovil Viewpoint before departing around 3:00–4:00 PM for an overnight return to Bangalore.",
    highlights: [
      "Visit Periyar Tiger Reserve and experience the Periyar Lake boat safari",
      "Guided spice plantation experience and Kumily local market visit",
      "Evening Kathakali / Kalaripayattu cultural performance",
      "Morning nature walk / optional guided activity & Chellarkovil Viewpoint",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Friday Night — Bangalore → Thekkady",
        route: "Bangalore → Thekkady (Overnight Journey)",
        activities: [
          "8:00 PM: Assemble at pickup point in Bangalore.",
          "Meet Trip Captain and fellow travellers.",
          "Depart Bangalore by Tempo Traveller.",
          "Overnight journey towards Thekkady.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Saturday — Thekkady & Periyar",
        route:
          "Periyar Tiger Reserve → Periyar Lake Boat Safari → Spice Plantation → Kumily",
        stay: "Thekkady",
        meals: "Breakfast + Lunch + Dinner",
        notes:
          "The Periyar boat safari is a major highlight, where elephants, sambar, gaur, wild boar and various birds may be spotted around the lake.",
        activities: [
          "Morning arrival in Thekkady.",
          "Breakfast.",
          "Check-in / freshen up.",
          "Visit Periyar Tiger Reserve.",
          "Periyar Lake boat safari.",
          "Lunch.",
          "Spice plantation experience.",
          "Kumily local market.",
          "Evening Kathakali / Kalaripayattu performance.",
          "Dinner.",
          "Overnight stay in Thekkady.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Sunday — Thekkady → Bangalore",
        route: "Chellarkovil Viewpoint → Kumily → Bangalore",
        meals: "Breakfast + Lunch",
        activities: [
          "Breakfast.",
          "Check-out.",
          "Morning nature walk / optional guided activity.",
          "Chellarkovil Viewpoint.",
          "Lunch.",
          "Free time in Kumily.",
          "3:00–4:00 PM: Start return journey to Bangalore.",
          "Overnight journey.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Monday Morning — Back in Bangalore",
        route: "Arrival in Bangalore",
        activities: ["Around 5:00–7:00 AM: Arrive Bangalore.", "Trip ends."],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Thekkady itinerary PDF.",
    },
    enquiryIntro:
      "Experience Periyar Lake boat safaris, spice plantations, cultural shows, and Chellarkovil views on a weekend trip to Thekkady.",
    enquiryTripLabel: "Thekkady Weekend Trip",
    seo: {
      title: "Thekkady Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Join our Thekkady weekend trip from Bangalore with Periyar Lake boat safari, spice plantations, Kathakali show, and Chellarkovil Viewpoint.",
      keywords: [
        "Thekkady weekend trip from Bangalore",
        "Periyar Lake boat safari tour",
        "Thekkady spice plantation Kathakali",
        "Khushi Tours And Travels Thekkady",
      ],
    },
  },
  munnar: {
    slug: "munnar",
    name: "Munnar",
    title: "Munnar Tea Hills Weekend Trip from Bangalore",
    destination: "Munnar, Kerala",
    pickupOrigin: "Ex-Bangalore (8:00 PM Friday)",
    durationLabel: "Day 0 – Day 3 (Friday Night – Monday Morning)",
    staySummary: "Overnight Hotel Stay in Munnar",
    routeSummary:
      "Mattupetty Dam → Kundala Lake → Echo Point → Tea Museum → Top Station",
    images: [
      {
        src: "/images/weekend-packages/munnar.jpg",
        alt: "Lush terraced tea gardens covering the hillsides of Munnar",
      },
      {
        src: "/images/weekend-packages/munnar/mattupetty.jpg",
        alt: "Scenic reservoir waters and misty peaks at Mattupetty Dam, Munnar",
      },
      {
        src: "/images/weekend-packages/munnar/kundala-lake.jpg",
        alt: "Rolling green highlands and shola valleys near Munnar",
      },
      {
        src: "/images/weekend-packages/munnar/top-station.jpg",
        alt: "Cascading mountain waterfall along the Munnar hill route",
      },
    ],
    overviewSummary:
      "Escape to the rolling green tea gardens of Munnar on a Friday-night departure from Bangalore covering Mattupetty Dam, Kundala Lake, Echo Point, the Tea Museum, and Top Station.",
    overviewExtended:
      "Saturday explores Mattupetty Dam, Kundala Lake, tea gardens, Echo Point, Munnar town, the Tea Museum, and a scenic sunset viewpoint before dinner and overnight stay. Sunday heads up to Top Station along a scenic tea plantation drive with an optional short nature walk and local shopping before departing Munnar around 3:00–4:00 PM for Bangalore.",
    highlights: [
      "Visit Mattupetty Dam, Kundala Lake, and Echo Point",
      "Drive through terraced tea gardens and visit the Munnar Tea Museum",
      "Enjoy sunset from a scenic Munnar viewpoint",
      "Sunday excursion to Top Station and optional short nature walk",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Friday Night — Bangalore → Munnar",
        route: "Bangalore → Munnar (Overnight Journey)",
        activities: [
          "8:00 PM: Assemble at the designated pickup point in Bangalore.",
          "Meet the Trip Captain and fellow travellers.",
          "Depart Bangalore by Tempo Traveller.",
          "Overnight journey towards Munnar.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Saturday — Munnar Exploration",
        route:
          "Mattupetty Dam → Kundala Lake → Echo Point → Munnar Town → Tea Museum",
        stay: "Munnar",
        meals: "Breakfast + Lunch + Dinner",
        activities: [
          "Morning arrival in Munnar.",
          "Breakfast.",
          "Check-in / freshen up.",
          "Visit Mattupetty Dam.",
          "Kundala Lake.",
          "Tea gardens.",
          "Echo Point.",
          "Lunch.",
          "Explore Munnar town.",
          "Visit Tea Museum.",
          "Sunset at a scenic viewpoint.",
          "Return to hotel.",
          "Dinner.",
          "Overnight stay in Munnar.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Sunday — Munnar → Bangalore",
        route: "Top Station → Tea Plantation Drive → Bangalore",
        meals: "Breakfast + Lunch",
        activities: [
          "Breakfast.",
          "Check-out.",
          "Visit Top Station.",
          "Tea plantation drive.",
          "Optional short nature walk.",
          "Lunch.",
          "Free time / local shopping.",
          "3:00–4:00 PM: Depart Munnar for Bangalore.",
          "Overnight journey to Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Monday Morning — Back in Bangalore",
        route: "Arrival in Bangalore",
        activities: ["5:00–7:00 AM: Arrive in Bangalore.", "Trip ends."],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Munnar itinerary PDF.",
    },
    enquiryIntro:
      "Explore Mattupetty Dam, Kundala Lake, Tea Museum, and Top Station in Munnar on a weekend escape from Bangalore.",
    enquiryTripLabel: "Munnar Weekend Trip",
    seo: {
      title: "Munnar Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Weekend tour from Bangalore to Munnar covering Mattupetty Dam, Kundala Lake, Echo Point, Tea Museum, and Top Station.",
      keywords: [
        "Munnar weekend trip from Bangalore",
        "Mattupetty Dam Top Station Munnar",
        "Munnar tea gardens tour",
        "Khushi Tours And Travels Munnar",
      ],
    },
  },
  goa: {
    slug: "goa",
    name: "Goa",
    title: "Goa Heritage & Yacht Weekend Trip from Bangalore",
    destination: "Goa",
    pickupOrigin: "Ex-Bangalore (8:00 PM Friday)",
    durationLabel: "Day 0 – Day 3 (Friday Night – Monday Morning)",
    staySummary: "Overnight Hotel Stay in Goa",
    routeSummary:
      "Fontainhas Heritage Walk → Sunset Yacht Ride → Museum of Goa → Leisure",
    images: [
      {
        src: "/images/weekend-packages/goa.jpg",
        alt: "Curved palm-lined sandy bay and coastal boats in Goa",
      },
      {
        src: "/images/weekend-packages/goa/fontainhas.jpg",
        alt: "Colourful Portuguese-era heritage house in Fontainhas, Panaji",
      },
      {
        src: "/images/weekend-packages/goa/yacht-sunset.jpg",
        alt: "Boat gliding along the Mandovi River in Panaji, Goa",
      },
      {
        src: "/images/weekend-packages/goa/panaji-heritage.jpg",
        alt: "Historic street and heritage architecture in Panaji's Latin Quarter",
      },
    ],
    overviewSummary:
      "Experience Goa's cultural side on an overnight weekend trip from Bangalore—featuring a guided Fontainhas Latin Quarter heritage walk, sunset yacht ride, and Museum of Goa.",
    overviewExtended:
      "Saturday starts with a morning heritage walk through the colourful Portuguese-era streets and heritage homes of Fontainhas in Panaji, followed by lunch and a sunset yacht ride before dinner at the hotel. Sunday visits the Museum of Goa (MOG, open Tuesday to Sunday, 10 AM to 6 PM) and allows afternoon leisure for cafés and shopping prior to an 8:00 PM departure for Bangalore.",
    highlights: [
      "Morning Heritage Walk through Fontainhas (Latin Quarter of Panaji)",
      "Sunset Yacht Ride experience in Goa",
      "Visit Museum of Goa (MOG — open Tuesday to Sunday, 10 AM to 6 PM)",
      "Afternoon leisure time for local cafés and shopping before Sunday 8:00 PM return",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Friday Night — Bangalore → Goa",
        route: "Bangalore → Goa (Overnight Journey)",
        activities: [
          "8:00 PM: Assemble at the designated pickup point in Bangalore.",
          "Meet the Trip Captain and fellow travellers.",
          "Depart Bangalore by Tempo Traveller.",
          "Overnight journey to Goa.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Saturday — Fontainhas Heritage Walk → Yacht Experience",
        route: "Fontainhas Heritage Walk → Yacht Departure → Sunset Yacht Ride",
        stay: "Goa",
        meals: "Breakfast + Lunch + Dinner at the hotel",
        activities: [
          "Early morning arrival in Goa.",
          "Breakfast.",
          "Freshen up.",
          "Morning Heritage Walk through Fontainhas.",
          "Explore the colourful Portuguese-era streets, heritage homes and Latin Quarter of Panaji.",
          "Lunch.",
          "Proceed towards the yacht departure point.",
          "Yacht Ride.",
          "Enjoy the sunset from the yacht.",
          "Return to the hotel.",
          "Dinner at the hotel.",
          "Overnight stay in Goa.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Sunday — Museum of Goa → Leisure → Bangalore",
        route: "Museum of Goa (MOG) → Local Leisure → Bangalore",
        meals: "Breakfast at the hotel + Lunch at the hotel",
        notes: "Museum of Goa is currently open Tuesday to Sunday, 10 AM to 6 PM.",
        activities: [
          "Breakfast at the hotel.",
          "Visit Museum of Goa (MOG).",
          "Explore Goa's contemporary art, culture and history.",
          "Lunch at the hotel.",
          "Check-out.",
          "Leisure time.",
          "Explore the local area / cafés / shopping.",
          "Return to the designated pickup point.",
          "8:00 PM: Depart Goa for Bangalore.",
          "Overnight journey to Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Monday Morning — Back in Bangalore",
        route: "Arrival in Bangalore",
        activities: ["Early morning arrival in Bangalore.", "Trip ends."],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Goa itinerary PDF.",
    },
    enquiryIntro:
      "Walk through Panaji's Fontainhas Latin Quarter, enjoy a sunset yacht ride, and visit Museum of Goa on a weekend from Bangalore.",
    enquiryTripLabel: "Goa Weekend Trip",
    seo: {
      title: "Goa Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Weekend tour from Bangalore to Goa featuring Fontainhas Heritage Walk, sunset yacht ride, Museum of Goa (MOG), and leisure exploration.",
      keywords: [
        "Goa weekend trip from Bangalore",
        "Fontainhas heritage walk Goa yacht",
        "Museum of Goa weekend tour",
        "Khushi Tours And Travels Goa",
      ],
    },
  },
  "tirupati-vellore": {
    slug: "tirupati-vellore",
    name: "Tirupati & Vellore",
    title: "Vellore & Tirupati Spiritual Weekend Trip from Bangalore",
    destination: "Vellore, Tirupati & Tirumala",
    pickupOrigin: "Ex-Bangalore (8:00 PM Friday)",
    durationLabel: "Day 0 – Day 3 (Friday Night – Monday Morning)",
    staySummary: "Overnight Hotel Stay in Tirupati",
    routeSummary:
      "Bangalore → Sripuram Golden Temple (Vellore) → Tirupati → Tirumala → Tiruchanur",
    images: [
      {
        src: "/images/weekend-packages/tirupati-vellore.jpg",
        alt: "Tirumala Venkateswara Temple and Sripuram Golden Temple in Vellore",
      },
      {
        src: "/images/weekend-packages/tirupati-vellore/golden-temple.jpg",
        alt: "Entrance pathway to Sri Lakshmi Narayani Golden Temple at Sripuram, Vellore",
      },
      {
        src: "/images/weekend-packages/tirupati-vellore/tirumala.jpg",
        alt: "Tirumala Venkateswara Temple gopuram framed by green hills",
      },
      {
        src: "/images/weekend-packages/tirupati-vellore/tiruchanur.jpg",
        alt: "Fresh lotus offerings outside Sri Padmavathi Ammavari Temple in Tiruchanur",
      },
    ],
    overviewSummary:
      "A spiritual weekend pilgrimage from Bangalore visiting the 100-acre Sri Lakshmi Narayani Golden Temple at Sripuram near Vellore, followed by Tirupati, Tirumala Venkateswara Temple Darshan, and Tiruchanur.",
    overviewExtended:
      "Saturday arrives in Vellore early morning to visit the Sri Lakshmi Narayani Golden Temple at Sripuram before travelling onwards to Tirupati for hotel check-in, evening local market time, and overnight stay. Sunday heads up to Tirumala for Sri Venkateswara Temple Darshan, returns to Tirupati to visit Sri Padmavathi Ammavari Temple in Tiruchanur, and departs at 8:00 PM for an early Monday arrival in Bangalore.",
    highlights: [
      "Visit Sri Lakshmi Narayani Golden Temple at Sripuram (~10 km from Vellore, ~100 acres)",
      "Overnight stay and evening market leisure in Tirupati",
      "Tirumala Venkateswara Temple Darshan and temple area exploration",
      "Visit Sri Padmavathi Ammavari Temple at Tiruchanur before Sunday 8:00 PM departure",
    ],
    itinerary: [
      {
        dayNumber: 0,
        dayBadge: "Day 0",
        title: "Friday Night — Bangalore → Vellore",
        route: "Bangalore → Vellore (Overnight Journey)",
        activities: [
          "8:00 PM: Assemble at the designated pickup point in Bangalore.",
          "Meet the Trip Captain and fellow travellers.",
          "Depart Bangalore by Tempo Traveller.",
          "Overnight journey towards Vellore.",
        ],
      },
      {
        dayNumber: 1,
        dayBadge: "Day 1",
        title: "Saturday — Vellore → Tirupati",
        route: "Vellore (Sripuram Golden Temple) → Tirupati",
        stay: "Tirupati",
        meals: "Breakfast + Lunch + Dinner",
        notes:
          "The Golden Temple is located at Sripuram, around 10 km from Vellore, and its complex covers about 100 acres.",
        activities: [
          "Early morning arrival in Vellore.",
          "Breakfast.",
          "Visit Sri Lakshmi Narayani Golden Temple, Sripuram.",
          "Explore the temple complex.",
          "Lunch.",
          "Depart Vellore for Tirupati.",
          "Arrive in Tirupati.",
          "Check-in at hotel.",
          "Evening leisure / local market.",
          "Dinner.",
          "Overnight stay in Tirupati.",
        ],
      },
      {
        dayNumber: 2,
        dayBadge: "Day 2",
        title: "Sunday — Tirumala → Bangalore",
        route: "Tirupati → Tirumala → Tiruchanur → Bangalore",
        meals: "Breakfast + Lunch",
        activities: [
          "Early morning breakfast.",
          "Depart for Tirumala.",
          "Tirumala Venkateswara Temple Darshan.",
          "Explore the Tirumala temple area.",
          "Lunch.",
          "Return to Tirupati.",
          "Visit Sri Padmavathi Ammavari Temple, Tiruchanur.",
          "Free time / refreshments.",
          "8:00 PM: Depart Tirupati for Bangalore.",
          "Overnight journey to Bangalore.",
        ],
      },
      {
        dayNumber: 3,
        dayBadge: "Day 3",
        title: "Monday Morning — Back in Bangalore",
        route: "Arrival in Bangalore",
        activities: ["Early morning arrival in Bangalore.", "Trip ends."],
      },
    ],
    inclusions: [],
    exclusions: [],
    thingsToCarry: {
      items: GENERAL_WEEKEND_PACKING_ITEMS,
      isGenericRecommendation: true,
      disclaimer:
        "General Weekend Travel Packing Recommendations — not listed in the Vellore – Tirupati itinerary PDF.",
    },
    enquiryIntro:
      "Visit Sripuram Golden Temple in Vellore, Tirumala Venkateswara Temple, and Padmavathi Temple in Tiruchanur from Bangalore.",
    enquiryTripLabel: "Vellore & Tirupati Weekend Trip",
    seo: {
      title:
        "Vellore & Tirupati Weekend Trip from Bangalore | Khushi Tours And Travels",
      description:
        "Weekend pilgrimage trip from Bangalore visiting Sri Lakshmi Narayani Golden Temple (Vellore), Tirumala Venkateswara Temple Darshan, and Tiruchanur.",
      keywords: [
        "Tirupati Vellore weekend trip from Bangalore",
        "Sripuram Golden Temple Tirumala Darshan",
        "Tiruchanur Padmavathi Temple tour",
        "Khushi Tours And Travels Tirupati",
      ],
    },
  },
};

export function getWeekendTripBySlug(
  slug: string
): WeekendTripDetail | undefined {
  return WEEKEND_TRIPS_DATA[slug];
}

export function getAllWeekendTripSlugs(): string[] {
  return Object.keys(WEEKEND_TRIPS_DATA);
}
