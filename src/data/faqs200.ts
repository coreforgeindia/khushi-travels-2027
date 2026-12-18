import type { FaqItem } from "./masterCatalogue";

export interface MasterFaqItem extends FaqItem {
  id: number;
  category: string;
}

export const FAQ_CATEGORIES = [
  "Karnataka Vehicle Rental & Fleet",
  "Tempo Traveller, Urbania & Bus Hire",
  "Karnataka Tourism & 31 Districts",
  "Tour Packages & Tiers (Silver / Gold / Platinum)",
  "Pilgrimage & Temple Tours",
  "Bangalore Local Trips & Airport Transfers",
  "Billing, Tolls, Permits & Cancellations"
] as const;

export const ALL_200_FAQS: MasterFaqItem[] = [
  {
    "id": 1,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "What vehicles does Khushi Tours And Travels offer for rent in Bangalore?",
    "answer": "We offer pure-white sanitized Executive Sedans (Dzire/Etios), Toyota Innova Crysta (7-seater), 9/12/13/16-Seater Tempo Travellers, Force Urbania (12\u201317 seater), 21-Seater Mini Buses, 35-Seater Deluxe Buses, and 50-Seater Luxury Coaches."
  },
  {
    "id": 2,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "What is the per-km rate for an Executive Sedan in Bangalore?",
    "answer": "Executive Sedans (Dzire/Etios, 4-seater) are priced at \u20b913/km for outstation trips with \u20b9400/day driver allowance."
  },
  {
    "id": 3,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "What is the outstation rate for a Toyota Innova Crysta?",
    "answer": "Toyota Innova Crysta (7-seater with captain seats) is \u20b918/km with \u20b9500/day driver allowance."
  },
  {
    "id": 4,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Are all rental vehicles white-colored and well-maintained?",
    "answer": "Yes, our entire Karnataka Vehicle Rental showroom features clean, white-colored, GPS-tracked, regularly serviced AC vehicles."
  },
  {
    "id": 5,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Can I rent a vehicle with a driver for a multi-day Karnataka tour?",
    "answer": "Yes, all our vehicles come with experienced, uniformed highway chauffeurs who know Karnataka and South India routes thoroughly."
  },
  {
    "id": 6,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Do you offer self-drive cars or only chauffeur-driven rentals?",
    "answer": "We specialize exclusively in chauffeur-driven rentals for maximum family safety, ghat driving expertise, and stress-free travel."
  },
  {
    "id": 7,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "What is the minimum kilometre billing per day for outstation rentals?",
    "answer": "Outstation rentals are billed at a minimum of 300 km per calendar day (12:00 AM to 11:59 PM)."
  },
  {
    "id": 8,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "How is the total distance calculated for outstation vehicle rentals?",
    "answer": "Distance is calculated from garage-to-garage (our Kodigehalli dispatch hub in Bengaluru and back)."
  },
  {
    "id": 9,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Is fuel included in the per-km vehicle rental rate?",
    "answer": "Yes, fuel is included in the per-km rate. Highway FASTag tolls, parking, and interstate permits are billed at actuals."
  },
  {
    "id": 10,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "What happens if we exceed 300 km per day on average?",
    "answer": "Actual total kilometres traveled are billed at the agreed per-km rate."
  },
  {
    "id": 11,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Can we request a roof luggage carrier on an Innova Crysta?",
    "answer": "Yes, roof carriers can be arranged on request at the time of booking for 6\u20137 passengers with extra suitcases."
  },
  {
    "id": 12,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Are your vehicles equipped with first-aid kits and GPS tracking?",
    "answer": "Yes, every fleet vehicle carries a first-aid kit, fire extinguisher, and live GPS tracking."
  },
  {
    "id": 13,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Can we inspect the vehicle photos before confirming our booking?",
    "answer": "Yes, you can view our 1920x1080 white-fleet showroom on /fleet and request live vehicle details via WhatsApp."
  },
  {
    "id": 14,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Do you provide child-friendly and senior-citizen-friendly vehicles?",
    "answer": "Yes! Innova Crysta, 9-Seater Maharaja Tempo, and Force Urbania offer low step-in height and plush reclining seats ideal for elders and kids."
  },
  {
    "id": 15,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Is air conditioning guaranteed throughout the trip?",
    "answer": "Yes, all vehicles are full-AC. On very steep uphill ghat climbs (like Ooty or Mullayanagiri), AC may be briefly paused for engine safety."
  },
  {
    "id": 16,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Can we extend our trip by an extra day while on tour?",
    "answer": "Yes, subject to vehicle availability, you can extend your trip by informing our 24/7 dispatch team."
  },
  {
    "id": 17,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Are pets allowed inside rental vehicles?",
    "answer": "Small pets in carriers may be permitted on select private vehicles with prior written approval at booking."
  },
  {
    "id": 18,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Do your drivers speak English, Kannada, and Hindi?",
    "answer": "Most of our highway chauffeurs speak Kannada, English, and Hindi, and are familiar with Tamil Nadu, Kerala, and Goa routes."
  },
  {
    "id": 19,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "What if a vehicle experiences a mechanical issue during the trip?",
    "answer": "We provide 24/7 roadside assistance and arrange a prompt replacement vehicle so your itinerary stays on track."
  },
  {
    "id": 20,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "How do I book a Karnataka Vehicle Rental from Bangalore?",
    "answer": "Click Book on WhatsApp on any vehicle page or call +91 99013 33113 with your pickup locality, dates, and passenger count."
  },
  {
    "id": 21,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Can I book a 7-seater Innova Crysta for a 1-day Bangalore local trip?",
    "answer": "Yes, 7-seater Innova Crysta is available for both local 8hr/80km packages and outstation trips."
  },
  {
    "id": 22,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Do your Sedans have sufficient boot space for 4 airport passengers?",
    "answer": "Dzire and Etios comfortably hold 2\u20133 large suitcases; for 4 large bags, we recommend an Innova Crysta."
  },
  {
    "id": 23,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Is a night halt charge applicable if the vehicle stays overnight outstation?",
    "answer": "Standard daily driver allowance covers outstation overnight halts; early-morning/late-night driving (10 PM\u20136 AM) carries applicable night bata."
  },
  {
    "id": 24,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Can I change my pickup location in Bangalore after booking?",
    "answer": "Yes, simply inform our 24/7 dispatch desk at least 4 hours prior to pickup."
  },
  {
    "id": 25,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Are seatbelts working on all passenger seats?",
    "answer": "Yes, all vehicles undergo pre-trip safety checks including seatbelts, tires, brakes, and AC."
  },
  {
    "id": 26,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Do you provide sanitized vehicles for senior citizens and infants?",
    "answer": "Every vehicle is cleaned, vacuumed, and sanitized before each dispatch."
  },
  {
    "id": 27,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Can we play our own music via Bluetooth or AUX in Tempo Travellers?",
    "answer": "Yes, Bluetooth/USB audio connectivity is available across our Innova Crysta, Tempo Travellers, and Urbania fleet."
  },
  {
    "id": 28,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Are phone charging points available inside the vehicles?",
    "answer": "Yes, 12V/USB charging ports are available in all Sedans, Innovas, Tempo Travellers, and Urbania."
  },
  {
    "id": 29,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Do you offer monthly corporate employee transport rentals in Bangalore?",
    "answer": "Yes, we provide dedicated corporate fleet contracts and daily staff shuttles."
  },
  {
    "id": 30,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "What happens if our flight to Bangalore Airport (BLR) is delayed?",
    "answer": "Share your flight number while booking; our airport dispatch tracks live arrival times."
  },
  {
    "id": 31,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Can we stop for breakfast and lunch anywhere on the highway?",
    "answer": "Yes, our chauffeurs know clean, family-friendly highway restaurants and will stop whenever you wish."
  },
  {
    "id": 32,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Are wedding VIP car rentals available in Bangalore?",
    "answer": "Yes, we provide white Innova Crystas, Sedans, and luxury coaches for wedding guests."
  },
  {
    "id": 33,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Do you charge extra for AC usage on plains highways?",
    "answer": "No, AC is included in the standard per-km rate on all highway and city roads."
  },
  {
    "id": 34,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "How early do I receive the driver name and vehicle number?",
    "answer": "Driver contact and vehicle registration details are shared via WhatsApp 4\u20136 hours before pickup (or the night prior for 4 AM trips)."
  },
  {
    "id": 35,
    "category": "Karnataka Vehicle Rental & Fleet",
    "question": "Can we book a one-way drop from Bangalore to Mysore, Chennai, or Hyderabad?",
    "answer": "Yes, one-way drop quotations are available on select major corridors\u2014contact WhatsApp for exact pricing."
  },
  {
    "id": 36,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "What Tempo Traveller seating capacities do you offer?",
    "answer": "We offer 9-Seater Luxury Maharaja, 12-Seater Standard, 12-Seater Luxury Maharaja, 13-Seater Luxury, and 16-Seater Luxury Tempo Travellers."
  },
  {
    "id": 37,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "What is the per-km rate for a 12-Seater Standard Tempo Traveller?",
    "answer": "The 12-Seater Standard Tempo Traveller is \u20b919/km with \u20b9500/day driver allowance."
  },
  {
    "id": 38,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "What is the rate for a 12-Seater Luxury Maharaja Tempo Traveller?",
    "answer": "The 12-Seater Luxury Maharaja Tempo Traveller is \u20b928/km with \u20b9600/day driver allowance."
  },
  {
    "id": 39,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "What makes the 9-Seater Maharaja Tempo Traveller special?",
    "answer": "It features spacious 1x1 Maharaja pushback captain seats, individual AC vents, LED TV, and USB charging ports at \u20b932/km."
  },
  {
    "id": 40,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "What is the rate for Force Urbania in Bangalore?",
    "answer": "Force Urbania (12\u201317 seater luxury van) is priced at \u20b935/km with \u20b9600/day driver allowance."
  },
  {
    "id": 41,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Why choose Force Urbania over a standard Tempo Traveller?",
    "answer": "Force Urbania offers a standing-height monocoque cabin, car-like quietness, air suspension, panoramic windows, and individual USB-C ports."
  },
  {
    "id": 42,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Do your 13-Seater and 16-Seater Tempo Travellers have LED TVs and music systems?",
    "answer": "Yes, our Luxury Tempo Travellers feature LED TVs, quality audio systems, and ambient cabin lighting."
  },
  {
    "id": 43,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Is the driver seat included in the 12-seater or 16-seater passenger count?",
    "answer": "No, the seating count (9, 12, 13, or 16) is strictly for passengers\u2014the driver has a separate seat."
  },
  {
    "id": 44,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Can a 16-Seater Tempo Traveller travel to Coorg, Ooty, and Kodaikanal?",
    "answer": "Yes, our 16-Seater Tempo Travellers regularly operate across Coorg, Ooty (via Gudalur), Kodaikanal, Chikmagalur, and Goa."
  },
  {
    "id": 45,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "What is the rate for a 21-Seater AC Mini Bus?",
    "answer": "Our 21-Seater AC Mini Bus is \u20b928/km with \u20b9800/day driver allowance, equipped with 2x2 pushback seats and a PA microphone."
  },
  {
    "id": 46,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Do you offer 35-Seater and 50-Seater Luxury Coaches for weddings and corporate outings?",
    "answer": "Yes! Our 35-Seater Deluxe AC Bus is \u20b938/km (\u20b9900/day bata) and our 50-Seater Luxury AC Coach is \u20b950/km (\u20b91,000/day bata)."
  },
  {
    "id": 47,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Do Mini Buses and 50-Seater Coaches have under-belly luggage compartments?",
    "answer": "Yes, both Mini Buses and 35/50-Seater Coaches feature spacious under-belly luggage holds plus overhead racks."
  },
  {
    "id": 48,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Can we book multiple Tempo Travellers or buses for a wedding in Bangalore?",
    "answer": "Yes, we specialize in wedding guest shuttles and multi-vehicle convoys across Bengaluru and outstation venues."
  },
  {
    "id": 49,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Is there a PA microphone inside the 21-seater and 35-seater buses?",
    "answer": "Yes, our Mini Buses and Deluxe/Luxury Coaches include PA microphones for group announcements."
  },
  {
    "id": 50,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "How far in advance should we book a Force Urbania or 50-seater bus?",
    "answer": "We recommend booking 1\u20132 weeks ahead, especially for long weekends, school holidays, and wedding dates."
  },
  {
    "id": 51,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "How many suitcases fit in a 12-seater Tempo Traveller?",
    "answer": "A 12-seater Tempo Traveller accommodates roughly 10\u201312 medium suitcases in the rear luggage bay and overhead racks."
  },
  {
    "id": 52,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Does Force Urbania have pushback recliner seats?",
    "answer": "Yes, Force Urbania features ergonomic reclining seats with generous legroom and panoramic glass."
  },
  {
    "id": 53,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Can we hire a 21-seater Mini Bus for a 1-day school or college picnic?",
    "answer": "Yes, 21-seater, 35-seater, and 50-seater buses are available for educational tours and day picnics."
  },
  {
    "id": 54,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Are curtains or tinted windows provided in Luxury Tempo Travellers?",
    "answer": "Yes, tinted panoramic glass and curtains are provided for sun protection and privacy."
  },
  {
    "id": 55,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Can a 12-seater Tempo Traveller climb Nandi Hills and Mullayanagiri?",
    "answer": "Yes, up to the designated hill-base parking zones; local jeeps are used only where large vehicles are restricted by forest/traffic rules."
  },
  {
    "id": 56,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Is an ice-box available on request for group road trips?",
    "answer": "Yes, please request an ice-box at booking time for summer group outings."
  },
  {
    "id": 57,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "What is the difference between Standard and Luxury Maharaja Tempo Travellers?",
    "answer": "Luxury Maharaja models feature wider 1x1/2x1 recliner seats, mood lighting, LED TV, and enhanced suspension."
  },
  {
    "id": 58,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Do your 35-seater and 50-seater buses have air suspension?",
    "answer": "Yes, our Executive Deluxe and Luxury Coaches feature smooth suspension for comfortable highway travel."
  },
  {
    "id": 59,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Can we decorate a bus or Tempo Traveller for a wedding barat?",
    "answer": "Light non-damaging floral/ribbon decor is permitted with prior notice; no adhesives on paintwork."
  },
  {
    "id": 60,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Are there charging sockets near every row in Force Urbania?",
    "answer": "Yes, individual USB-C charging ports are built into passenger rows in Force Urbania."
  },
  {
    "id": 61,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "What is the minimum daily km for a 35-seater or 50-seater bus?",
    "answer": "Outstation bus charters also follow the 300 km per calendar day minimum rule."
  },
  {
    "id": 62,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Can we hire a 9-seater Maharaja Tempo for a 4-day Coorg + Wayanad trip?",
    "answer": "Yes, the 9-seater Maharaja is one of our top choices for multi-day Western Ghats family tours."
  },
  {
    "id": 63,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Do you provide dual drivers for long-distance 50-seater coach trips like Shirdi?",
    "answer": "Yes, dual drivers are assigned for long-haul overnight coach journeys for safety."
  },
  {
    "id": 64,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "Are overhead luggage racks available inside the 16-seater Tempo Traveller?",
    "answer": "Yes, overhead racks hold backpacks and cabin bags while suitcases go in the rear compartment."
  },
  {
    "id": 65,
    "category": "Tempo Traveller, Urbania & Bus Hire",
    "question": "How do I get an instant quote for a 13-seater or 16-seater Tempo Traveller?",
    "answer": "Select the vehicle on /fleet and click Book on WhatsApp with your travel dates and destination."
  },
  {
    "id": 66,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "How many Karnataka districts can I explore on your interactive map?",
    "answer": "All 31 districts of Karnataka\u2014from Bidar and Kalaburagi in the north to Mysuru, Kodagu, and Chamarajanagar in the south\u2014are mapped interactively."
  },
  {
    "id": 67,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What are the top 5 tourist places in Mysuru district?",
    "answer": "Mysore Palace (Amba Vilas), Chamundi Hills, Mysuru Zoo, Karanji Lake & Butterfly Park, and St. Philomena Cathedral."
  },
  {
    "id": 68,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What are the must-visit attractions in Kodagu (Coorg)?",
    "answer": "Abbey Falls, Namdroling Golden Temple (Bylakuppe), Dubare Elephant Camp, Raja Seat, and Talacauvery."
  },
  {
    "id": 69,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What are the top places in Chikkamagaluru?",
    "answer": "Mullayanagiri Peak (1,930m), Jhari Waterfalls, Baba Budangiri, Hirekolale Lake, and Kudremukh National Park."
  },
  {
    "id": 70,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What can we see in Vijayanagara (Hampi) district?",
    "answer": "Vijaya Vittala Temple (Stone Chariot), Virupaksha Temple, Hemakuta Hill, Lotus Mahal, and Elephant Stables."
  },
  {
    "id": 71,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "Which coastal attractions are in Uttara Kannada district?",
    "answer": "Om Beach & Kudle Beach in Gokarna, Murudeshwara Temple, Honnavar mangroves, Dandeli Kali River rafting, and Yana Caves."
  },
  {
    "id": 72,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What are the top attractions in Udupi district?",
    "answer": "St. Mary Island basalt columns, Udupi Sri Krishna Matha, Malpe & Kaup beaches, and Kollur Mookambika Temple."
  },
  {
    "id": 73,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is Shivamogga famous for in Karnataka Tourism?",
    "answer": "Jog Falls (India iconic 4-stream waterfall), Agumbe rainforest, Sakrebailu Elephant Camp, and Kodachadri Peak."
  },
  {
    "id": 74,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What heritage sites are in Bagalkot district?",
    "answer": "Badami Cave Temples, Agastya Lake & Bhutanatha temples, UNESCO Pattadakal, and Aihole."
  },
  {
    "id": 75,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is Vijayapura (Bijapur) famous for?",
    "answer": "Gol Gumbaz Whispering Gallery, Ibrahim Rauza, Bara Kaman, and Alamatti Dam."
  },
  {
    "id": 76,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What can tourists visit in Belagavi district?",
    "answer": "Gokak Falls, Belagavi Fort & Kamal Basti, Kittur Fort, and Jamboti/Chorla Ghat forests."
  },
  {
    "id": 77,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What are the top spots in Hassan district?",
    "answer": "UNESCO Hoysala temples at Belur and Halebidu, Shravanabelagola Bahubali monolith, and Sakleshpur Manjarabad Fort."
  },
  {
    "id": 78,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is Bidar famous for?",
    "answer": "Bidar Fort & Rangeen Mahal, Gurudwara Nanak Jhira Sahib, Bahmani Tombs, and Bidriware silver-inlaid craft."
  },
  {
    "id": 79,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What are the highlights of Chitradurga?",
    "answer": "The seven-tiered boulder Chitradurga Fort (Kallina Kote), Chandravalli Caves, and Vanivilas Sagar Dam."
  },
  {
    "id": 80,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What wildlife reserves are in Chamarajanagar & Kodagu?",
    "answer": "Bandipur Tiger Reserve, Kabini/Nagarhole backwaters, BR Hills, and Dubare."
  },
  {
    "id": 81,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What are the best monsoon destinations in Karnataka?",
    "answer": "Jog Falls, Sakleshpur, Coorg Abbey Falls, Chikmagalur Jhari Falls, Agumbe, and Kudremukh."
  },
  {
    "id": 82,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What are the best winter destinations in Karnataka?",
    "answer": "Hampi, Badami, Vijayapura, Gokarna, Mysuru, Coorg, and Kabini."
  },
  {
    "id": 83,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What are the best summer hill stations in Karnataka?",
    "answer": "Chikkamagaluru, Coorg, Sakleshpur, Nandi Hills, and BR Hills."
  },
  {
    "id": 84,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "Which Karnataka district is closest to Bangalore for a 1-day heritage trip?",
    "answer": "Mandya (Srirangapatna), Ramanagara (Savandurga), and Chikkaballapur (Nandi Hills & Adiyogi) are all within 60\u2013130 km."
  },
  {
    "id": 85,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "How many days do I need to cover Hampi and Badami together?",
    "answer": "4 Days / 3 Nights is ideal to cover Hampi, Pattadakal, Aihole, and Badami Cave Temples."
  },
  {
    "id": 86,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is the best time to visit Jog Falls in Shivamogga?",
    "answer": "July to October (monsoon & post-monsoon) showcases Jog Falls at full roaring capacity."
  },
  {
    "id": 87,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "Can we visit both Belur and Halebidu en route to Chikmagalur?",
    "answer": "Yes, Belur and Halebidu sit directly on the Hassan\u2013Chikmagalur corridor."
  },
  {
    "id": 88,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is special about St. Mary Island in Udupi?",
    "answer": "St. Mary Island is famous for its rare hexagonal volcanic basalt rock formations accessible by boat from Malpe Beach."
  },
  {
    "id": 89,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "Is Dandeli safe for family river rafting?",
    "answer": "Yes, licensed operators on the Kali River provide life jackets, helmets, and trained guides for Grade 2\u20133 rapids."
  },
  {
    "id": 90,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is Sakleshpur known for?",
    "answer": "Sakleshpur is famed for the star-shaped Manjarabad Fort, misty Bisle Ghat viewpoints, and coffee-spice estates."
  },
  {
    "id": 91,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "Where is the Golden Temple (Namdroling Monastery) located?",
    "answer": "In Bylakuppe near Kushalnagar in Kodagu (Coorg) district, about 220 km from Bangalore."
  },
  {
    "id": 92,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is the distance from Bangalore to Gokarna?",
    "answer": "Around 490 km (8.5\u20139.5 hours) via Hubli and Yellapur."
  },
  {
    "id": 93,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is special about Bidar Bidriware?",
    "answer": "Bidriware is a 14th-century GI-tagged handicraft of blackened zinc-copper alloy inlaid with pure silver."
  },
  {
    "id": 94,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "Which Karnataka beach is best for water sports and scuba diving?",
    "answer": "Netrani Island near Murudeshwara (Uttara Kannada) and Malpe Beach (Udupi) are top coastal spots."
  },
  {
    "id": 95,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is Koppal district famous for?",
    "answer": "Koppal is home to Anegundi and Anjanadri Hill, widely revered as the birthplace of Lord Hanuman."
  },
  {
    "id": 96,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is Davanagere famous for among food lovers?",
    "answer": "Davanagere is legendary for crispy Benne Dosa and the vast Shanti Sagara (Sulekere) lake."
  },
  {
    "id": 97,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What can families see in Tumakuru district?",
    "answer": "Devarayanadurga hills, Namada Chilume natural spring, and Madhugiri monolith fort."
  },
  {
    "id": 98,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is Kolar famous for?",
    "answer": "Kolar features the million-linga Kotilingeshwara Temple and volcanic boulder caves of Antharagange."
  },
  {
    "id": 99,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "What is Ramanagara famous for?",
    "answer": "Ramanagara features Ramadevara Betta (Sholay hills), Savandurga monolith, and Channapatna wooden toys."
  },
  {
    "id": 100,
    "category": "Karnataka Tourism & 31 Districts",
    "question": "Can we combine Mysuru and Coorg in a single 4-day trip?",
    "answer": "Yes! Bangalore -> Mysuru (1 night) -> Coorg (2 nights) -> Bangalore is one of our bestselling circuits."
  },
  {
    "id": 101,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is included in the Silver Package tier?",
    "answer": "Silver includes a sanitized AC vehicle, professional chauffeur, fuel, highway tolls, and GPS tracking (hotels and guide not included)."
  },
  {
    "id": 102,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is included in the Gold Package tier?",
    "answer": "Gold includes everything in Silver plus verified 3-star or 4-star hotel stays and accommodation coordination."
  },
  {
    "id": 103,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is included in the Platinum Package tier?",
    "answer": "Platinum is all-inclusive for groups of 15+, adding a dedicated tour coordinator/guide and complete sightseeing coordination."
  },
  {
    "id": 104,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is the special December 25, 2026 Goa Holiday Package?",
    "answer": "It is a 2 Nights / 3 Days fixed-departure package at \u20b913,999 per person including 3-star AC hotel, 2 breakfasts, 2 lunches, 2 dinners, 5 water sports, and a DJ river cruise dinner."
  },
  {
    "id": 105,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Can we customize any holiday package duration or itinerary?",
    "answer": "Yes! Every road-trip and domestic package can be tailored to your preferred dates, stops, and hotel category."
  },
  {
    "id": 106,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What are your most popular 3-day hill station packages from Bangalore?",
    "answer": "Coorg (\u20b914,500), Chikmagalur (\u20b913,500), Wayanad (\u20b915,500), and Ooty (\u20b916,500)."
  },
  {
    "id": 107,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is the starting price for a Mysore 2D/1N package?",
    "answer": "Mysore Royal Heritage 2D/1N packages start from \u20b98,500."
  },
  {
    "id": 108,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Do you offer 18 dedicated weekend trips from Bangalore?",
    "answer": "Yes! Visit /weekend-packages for all 18 weekend getaways including Coorg, Gokarna, Kodaikanal, Hampi, Dandeli, Sakleshpur, Munnar, Thekkady, Yercaud, Gandikota, and Horsley Hills."
  },
  {
    "id": 109,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Are meals and monument entry tickets included in package prices?",
    "answer": "Fixed departures specify included meals; for custom Silver/Gold packages, meals (beyond hotel breakfast) and monument/safari tickets are paid directly unless opted in Platinum."
  },
  {
    "id": 110,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Can corporate teams book customized offsite packages from Bangalore?",
    "answer": "Yes, we handle corporate team offsites to Coorg, Chikmagalur, Kabini, Dandeli, Sakleshpur, and Goa with Urbania and AC Coaches."
  },
  {
    "id": 111,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Do you arrange Kashmir, Ladakh, Himachal, and Rajasthan packages from Bangalore?",
    "answer": "Yes, we coordinate complete domestic land + hotel packages across North India (Kashmir, Ladakh, Manali, Spiti, Jaipur, Udaipur, Rishikesh)."
  },
  {
    "id": 112,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is the price of a Hampi 3D/2N UNESCO heritage package?",
    "answer": "Hampi 3D/2N packages start from \u20b914,500."
  },
  {
    "id": 113,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Can we upgrade from Silver to Gold after requesting a quote?",
    "answer": "Yes, you can upgrade to Gold (adding 3-star/4-star hotels) before final booking confirmation."
  },
  {
    "id": 114,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What hotel category is used in Gold packages?",
    "answer": "Verified, clean 3-star and 4-star family hotels or coffee estate resorts depending on the destination."
  },
  {
    "id": 115,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Is breakfast included in Gold and Platinum packages?",
    "answer": "Yes, daily hotel breakfast is included in Gold and Platinum packages."
  },
  {
    "id": 116,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is the minimum group size for Platinum all-inclusive packages?",
    "answer": "Platinum coordination with a dedicated tour guide is designed for groups of 15+ travellers."
  },
  {
    "id": 117,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Are honeymoon room decorations available on request?",
    "answer": "Yes, special room setups and candlelight dinners can be arranged on request in Gold/Platinum packages."
  },
  {
    "id": 118,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Do you offer 2D/1N quick weekend packages under \u20b910,000?",
    "answer": "Yes! Mysore (\u20b98,500), Tirupati (\u20b99,500), Sakleshpur (\u20b97,500), and Belur-Halebidu (\u20b97,500) start under \u20b910,000."
  },
  {
    "id": 119,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "How many water sports are included in the Dec 25 Goa Special Package?",
    "answer": "Five water sports activities (parasailing, jet ski, banana, bumper, speed boat) are included."
  },
  {
    "id": 120,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Can NRI families book custom multi-week South India packages?",
    "answer": "Yes, we regularly host NRI families with Force Urbania and Innova Crysta for 7\u201315 day South India tours."
  },
  {
    "id": 121,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Do you offer student and college educational tour packages?",
    "answer": "Yes, we provide 35-seater and 50-seater coaches with verified stays for college industrial and cultural tours."
  },
  {
    "id": 122,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Can we add Kabini or Bandipur safari to our Coorg or Ooty package?",
    "answer": "Yes, Kabini and Bandipur sit right along the Mysore\u2013Coorg\u2013Ooty\u2013Wayanad corridor."
  },
  {
    "id": 123,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Are custom itineraries available for photography and birdwatching groups?",
    "answer": "Yes, we tailor early-morning departure schedules for wildlife, landscape, and heritage photographers."
  },
  {
    "id": 124,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is the starting price for a Kodaikanal 4D/3N package?",
    "answer": "Kodaikanal 4D/3N packages start from \u20b919,500."
  },
  {
    "id": 125,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is the starting price for a Pondicherry 3D/2N package?",
    "answer": "Pondicherry 3D/2N packages start from \u20b912,500."
  },
  {
    "id": 126,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is the starting price for a Dandeli 3D/2N adventure package?",
    "answer": "Dandeli 3D/2N packages start from \u20b914,500."
  },
  {
    "id": 127,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "What is the starting price for a Kabini 3D/2N wildlife package?",
    "answer": "Kabini 3D/2N packages start from \u20b915,500."
  },
  {
    "id": 128,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Do you offer 110 seasonal 2027 travel blogs to help plan trips?",
    "answer": "Yes! Visit /blog to browse 110 guides covering all 4 Indian seasons, all 31 Karnataka districts, and all 29 Indian states."
  },
  {
    "id": 129,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Can I download a printable Karnataka Tourism or Tariff PDF?",
    "answer": "Yes, our brochures in public/brochures/ cover 21 Reasons to Visit Karnataka, Nature, Coastal, Wildlife, Heritage, and 2027 Rental Tariff."
  },
  {
    "id": 130,
    "category": "Tour Packages & Tiers (Silver / Gold / Platinum)",
    "question": "Do your packages include Bangalore doorstep pickup and drop?",
    "answer": "Yes, all road-trip packages from Bengaluru include pickup and drop at your preferred city locality."
  },
  {
    "id": 131,
    "category": "Pilgrimage & Temple Tours",
    "question": "Do you offer Tirupati Balaji Darshan packages from Bangalore?",
    "answer": "Yes! Our 2D/1N Tirupati Balaji package starts at \u20b99,500, covering Tirumala and Tiruchanur Padmavathi Temple."
  },
  {
    "id": 132,
    "category": "Pilgrimage & Temple Tours",
    "question": "Can we combine Vellore Golden Temple with Tirupati?",
    "answer": "Yes, we offer a dedicated 2-day Tirupati & Sripuram Golden Temple combo package."
  },
  {
    "id": 133,
    "category": "Pilgrimage & Temple Tours",
    "question": "Does Khushi Travels arrange Shirdi, Nashik & Trimbakeshwar yatras?",
    "answer": "Yes, our 4D/3N Shirdi\u2013Shani Shingnapur\u2013Trimbakeshwar package starts from \u20b922,000."
  },
  {
    "id": 134,
    "category": "Pilgrimage & Temple Tours",
    "question": "Do you offer Kashi, Prayagraj & Ayodhya pilgrimage packages?",
    "answer": "Yes! Our 5D/4N Kashi Vishwanath, Triveni Sangam & Ayodhya Ram Mandir circuit starts from \u20b938,000."
  },
  {
    "id": 135,
    "category": "Pilgrimage & Temple Tours",
    "question": "What Karnataka temple circuits do you operate?",
    "answer": "We operate Dharmasthala & Kukke Subramanya, Udupi Sri Krishna, Horanadu & Sringeri, Kollur Mookambika, and Murudeshwara circuits."
  },
  {
    "id": 136,
    "category": "Pilgrimage & Temple Tours",
    "question": "Are senior citizens comfortable on your pilgrimage Tempo Travellers?",
    "answer": "Yes, our 9-Seater and 12-Seater Maharaja Tempo Travellers and Force Urbania offer soft pushback seats and regular rest breaks for elders."
  },
  {
    "id": 137,
    "category": "Pilgrimage & Temple Tours",
    "question": "Do you arrange Srisailam Mallikarjuna Jyotirlinga trips from Bangalore?",
    "answer": "Yes, our 3D/2N Srisailam Jyotirlinga trip covers the Nallamala forest corridor and Srisailam Dam."
  },
  {
    "id": 138,
    "category": "Pilgrimage & Temple Tours",
    "question": "Do you offer Rameswaram & Madurai temple tours?",
    "answer": "Yes, we organize 4D/3N South India temple circuits covering Madurai Meenakshi, Rameswaram, and Dhanushkodi."
  },
  {
    "id": 139,
    "category": "Pilgrimage & Temple Tours",
    "question": "Are TTD Tirupati special darshan tickets included in transport packages?",
    "answer": "TTD darshan tickets are subject to official TTD portal availability; our team assists you with timing and guidance."
  },
  {
    "id": 140,
    "category": "Pilgrimage & Temple Tours",
    "question": "Can large temple groups book a 35-seater or 50-seater AC coach?",
    "answer": "Yes, our 35-Seater Deluxe Bus and 50-Seater Luxury Coach are frequently booked for group pilgrimages."
  },
  {
    "id": 141,
    "category": "Pilgrimage & Temple Tours",
    "question": "Can we book a 1-day express cab from Bangalore to Tirupati and back?",
    "answer": "Yes, 1-day express Sedan and Innova trips to Tirupati are available daily."
  },
  {
    "id": 142,
    "category": "Pilgrimage & Temple Tours",
    "question": "What temples are covered in the Karnataka Heritage Pilgrimage?",
    "answer": "Dharmasthala, Kukke Subramanya, Udupi Sri Krishna, Sringeri Sharadamba, Horanadu, and Kollur Mookambika."
  },
  {
    "id": 143,
    "category": "Pilgrimage & Temple Tours",
    "question": "Do you arrange Puri Jagannath & Konark 5D/4N packages?",
    "answer": "Yes, our 5D/4N Puri Jagannath & Konark package starts from \u20b935,000."
  },
  {
    "id": 144,
    "category": "Pilgrimage & Temple Tours",
    "question": "What is covered in the Palani Murugan 3D/2N tour?",
    "answer": "Bangalore to Palani Murugan Temple with optional Madurai or Coimbatore stops, starting from \u20b912,500."
  },
  {
    "id": 145,
    "category": "Pilgrimage & Temple Tours",
    "question": "Do you organize 12 Jyotirlinga Yatra group tours?",
    "answer": "Yes, customized multi-leg Jyotirlinga circuits are planned for families and spiritual groups."
  },
  {
    "id": 146,
    "category": "Pilgrimage & Temple Tours",
    "question": "Are vegetarian restaurant stops prioritized on pilgrimage trips?",
    "answer": "Yes, our chauffeurs know clean, pure-vegetarian family restaurants along every temple route."
  },
  {
    "id": 147,
    "category": "Pilgrimage & Temple Tours",
    "question": "Can we visit Adiyogi Chikkaballapur and Lepakshi Temple in one day?",
    "answer": "Yes! Both sit along the NH44 North Bangalore corridor and make an effortless 1-day trip."
  },
  {
    "id": 148,
    "category": "Pilgrimage & Temple Tours",
    "question": "What is the distance from Bangalore to Shirdi by road?",
    "answer": "Approximately 980 km (16\u201318 hours), typically covered in a comfortable 4D/3N itinerary."
  },
  {
    "id": 149,
    "category": "Pilgrimage & Temple Tours",
    "question": "Do you provide wheelchair-accessible assistance coordination for elders?",
    "answer": "We assign low-step vehicles (Innova Crysta / Force Urbania) and allow unhurried boarding stops."
  },
  {
    "id": 150,
    "category": "Pilgrimage & Temple Tours",
    "question": "Can we customize a Varanasi + Prayagraj + Ayodhya trip with flights?",
    "answer": "We coordinate complete AC ground transport, hotels, and Ganga Aarti boat arrangements in UP, and guide flight timings from BLR."
  },
  {
    "id": 151,
    "category": "Pilgrimage & Temple Tours",
    "question": "Are temple dress-code guidelines shared before Tirupati or Kerala temple visits?",
    "answer": "Yes, our team shares traditional dress-code advisories for Tirumala, Udupi, Dharmasthala, and Kerala temples."
  },
  {
    "id": 152,
    "category": "Pilgrimage & Temple Tours",
    "question": "Can we book a Tempo Traveller for a 10-member family Sabarimala or Palani yatra?",
    "answer": "Yes, our 12-seater and 16-seater Tempo Travellers are available for group temple yatras."
  },
  {
    "id": 153,
    "category": "Pilgrimage & Temple Tours",
    "question": "Do you cover Belur, Halebidu, and Shravanabelagola in a 2-day spiritual-heritage trip?",
    "answer": "Yes, our 2D/1N Belur & Halebidu package starts from \u20b97,500."
  },
  {
    "id": 154,
    "category": "Pilgrimage & Temple Tours",
    "question": "What is the starting price for a Dharmasthala 2D/1N trip?",
    "answer": "Dharmasthala 2D/1N trips start from \u20b98,500."
  },
  {
    "id": 155,
    "category": "Pilgrimage & Temple Tours",
    "question": "What is the starting price for a Rameswaram 4D/3N tour?",
    "answer": "Rameswaram 4D/3N tours start from \u20b918,500."
  },
  {
    "id": 156,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Which 15 Bangalore localities do you cover for doorstep pickup?",
    "answer": "Marathahalli, Whitefield, Koramangala, HSR Layout, BTM Layout, Electronic City, JP Nagar, Jayanagar, Banashankari, Indiranagar, MG Road, Hebbal, Yelahanka, Rajajinagar, and Yeshwanthpur & Peenya."
  },
  {
    "id": 157,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Where is your Bangalore office located?",
    "answer": "Ground Floor No: 2, Kodigehalli Main Road, Near Railway Station, Vidyaranyapura, Virupakshapura, Bengaluru - 560097."
  },
  {
    "id": 158,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "What are your operating hours?",
    "answer": "We are open 24 Hours, 7 Days a Week (Monday \u2013 Sunday, 00:00 \u2013 23:59)."
  },
  {
    "id": 159,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "What one-day local trips do you offer around Bangalore?",
    "answer": "Nandi Hills Sunrise (60 km), Skandagiri Night Trek (70 km), Bannerghatta National Park (25 km), Mysore 1-Day Tour (150 km), Savandurga (60 km), and Hogenakkal Falls (150 km)."
  },
  {
    "id": 160,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "What time should we start from Bangalore for Nandi Hills sunrise?",
    "answer": "We recommend a 4:15 AM \u2013 4:45 AM doorstep pickup so you reach Nandi Betta before 6:00 AM sunrise."
  },
  {
    "id": 161,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Which day is Bannerghatta Biological Park closed?",
    "answer": "Bannerghatta National Park & Zoo is closed every Tuesday."
  },
  {
    "id": 162,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Do you provide 24/7 Kempegowda International Airport (BLR) transfers?",
    "answer": "Yes, we offer punctual 24/7 airport pickups and drops across Bengaluru with Sedans, Innova Crysta, and Tempo Travellers."
  },
  {
    "id": 163,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Can we do a same-day round trip from Bangalore to Mysore?",
    "answer": "Yes! Via the Bengaluru\u2013Mysuru Expressway (2.5\u20133 hours each way), a 1-day Mysore sightseeing trip is very comfortable."
  },
  {
    "id": 164,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Are forest trekking permits required for Skandagiri?",
    "answer": "Yes, Karnataka Eco-Tourism online passes are mandatory for Skandagiri sunrise treks."
  },
  {
    "id": 165,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Are coracle rides at Hogenakkal Falls safe for families?",
    "answer": "Yes, licensed boatmen provide mandatory life jackets at Hogenakkal."
  },
  {
    "id": 166,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "How far is Nandi Hills from Kodigehalli / Hebbal?",
    "answer": "About 45\u201355 km (roughly 1 to 1.25 hours via Airport Road NH44)."
  },
  {
    "id": 167,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Can we visit Grover Zampa Vineyards after Nandi Hills sunrise?",
    "answer": "Yes! Grover Vineyards lies near Nandi foothills and can be added to your morning itinerary."
  },
  {
    "id": 168,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "What is included in a Savandurga & Manchanabele 1-day trip?",
    "answer": "Morning Savandurga monolith trek/temple visit, Manchanabele Dam backwaters, and optional Big Banyan Tree stop."
  },
  {
    "id": 169,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "How far is Hogenakkal Falls from Bangalore?",
    "answer": "Around 150 km (3 hours) via Hosur and Dharmapuri."
  },
  {
    "id": 170,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "What is the starting price for a Bannerghatta Safari 1-day cab?",
    "answer": "Bannerghatta half/full-day cab packages start from \u20b92,400."
  },
  {
    "id": 171,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "What is the starting price for a Nandi Hills sunrise cab?",
    "answer": "Nandi Hills sunrise cab packages start from \u20b92,800."
  },
  {
    "id": 172,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Do you offer 8 hours / 80 km local Bangalore city sightseeing rentals?",
    "answer": "Yes, we offer 8hr/80km and 12hr/120km local Bangalore packages for shopping, weddings, and corporate visits."
  },
  {
    "id": 173,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Are midnight airport pickups available from Kempegowda Airport (BLR)?",
    "answer": "Yes, our dispatch operates 24/7 with zero midnight blackout hours."
  },
  {
    "id": 174,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "Can a 12-seater Tempo Traveller pick up guests from Whitefield and Electronic City?",
    "answer": "Yes, multi-point Bangalore pickups can be arranged with advance routing."
  },
  {
    "id": 175,
    "category": "Bangalore Local Trips & Airport Transfers",
    "question": "How long does Bangalore to Skandagiri take?",
    "answer": "About 1.5 hours (70 km) via NH44 through Chikkaballapur."
  },
  {
    "id": 176,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "How is driver allowance (bata) calculated?",
    "answer": "Daily driver allowance covers duty from 6:00 AM to 10:00 PM (\u20b9400/day Sedan, \u20b9500/day Innova/12S Standard, \u20b9600/day Luxury Tempo/Urbania, \u20b9800\u2013\u20b91,000/day Buses)."
  },
  {
    "id": 177,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "How are highway tolls charged?",
    "answer": "Highway tolls are charged transparently as per actual FASTag deductions."
  },
  {
    "id": 178,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "Who pays for interstate border permits and parking?",
    "answer": "Interstate permits (Tamil Nadu, Kerala, Andhra Pradesh, Goa, Maharashtra) and monument/airport parking fees are billed at actuals."
  },
  {
    "id": 179,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "Are there night traffic restrictions on the Bangalore\u2013Ooty and Wayanad routes?",
    "answer": "Yes, the Bandipur\u2013Mudumalai\u2013Muthanga forest highway closes daily from 9:00 PM to 6:00 AM."
  },
  {
    "id": 180,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "What is your cancellation policy if we cancel 15+ days before departure?",
    "answer": "Cancellations 15 days or more before trip start carry a 10% admin/blocking fee."
  },
  {
    "id": 181,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "What are the cancellation charges for 7\u201314 days or 3\u20136 days notice?",
    "answer": "7\u201314 days notice carries a 25% fee; 3\u20136 days notice carries a 50% fee; less than 48 hours or no-show is non-refundable."
  },
  {
    "id": 182,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "How long do refunds take to process?",
    "answer": "Eligible refunds are credited within 7 to 10 business days via the original payment method."
  },
  {
    "id": 183,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "Can we reschedule our booking date instead of cancelling?",
    "answer": "Yes, one-time rescheduling requested 7+ days in advance is accommodated subject to availability."
  },
  {
    "id": 184,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "How do I receive an official written quotation and GST invoice?",
    "answer": "Every enquiry receives a transparent WhatsApp/email quotation with booking reference and itemized charges, and GST invoices are issued on request."
  },
  {
    "id": 185,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "What legal jurisdiction applies to Khushi Tours And Travels bookings?",
    "answer": "All bookings and policies are governed by Indian law under the exclusive jurisdiction of courts in Bengaluru, Karnataka."
  },
  {
    "id": 186,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "Do I have to pay the full amount before the trip starts?",
    "answer": "Only an advance deposit is required to lock your vehicle/hotel; the balance is settled as specified in your written quote."
  },
  {
    "id": 187,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "What payment modes does Khushi Tours And Travels accept?",
    "answer": "We accept UPI, NEFT/IMPS bank transfers, and authorized digital payments."
  },
  {
    "id": 188,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "What happens if a highway toll is paid via FASTag?",
    "answer": "Actual FASTag toll receipts/statements are shared and billed transparently at actuals."
  },
  {
    "id": 189,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "Are parking charges at airports, malls, or tourist spots included?",
    "answer": "Parking charges are paid at actuals as per official parking receipts."
  },
  {
    "id": 190,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "What if a trip ends at 11:30 PM instead of 10:00 PM?",
    "answer": "Duty after 10:00 PM or before 6:00 AM attracts standard night driver allowance as mentioned in your quote."
  },
  {
    "id": 191,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "Are there any hidden charges in your per-km rate card?",
    "answer": "Zero hidden charges\u2014every component (per-km rate, min 300 km/day, driver bata, actual tolls, permits) is listed upfront."
  },
  {
    "id": 192,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "How is a calendar day defined for outstation billing?",
    "answer": "A calendar day runs from 12:00 AM midnight to 11:59 PM."
  },
  {
    "id": 193,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "What if we travel 250 km on Day 1 and 350 km on Day 2 of a 2-day trip?",
    "answer": "Total 600 km matches the 2-day minimum (2 x 300 km = 600 km), so you only pay for 600 km!"
  },
  {
    "id": 194,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "Is GST applicable on tour packages and vehicle rentals?",
    "answer": "Applicable GST (if any) is clearly itemized on your quotation and tax invoice."
  },
  {
    "id": 195,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "Where can I read your full legally binding Privacy Policy, Terms, and Cancellation Policy?",
    "answer": "Dedicated pages are linked in our Footer: /privacy-policy, /terms-and-conditions, and /cancellation-policy."
  },
  {
    "id": 196,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "What happens if Bandipur forest gate closes at 9 PM?",
    "answer": "Vehicles wait until 6 AM reopening or take permitted alternate routes; planning early departures avoids delays."
  },
  {
    "id": 197,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "Do you issue an official Booking Reference number upon confirmation?",
    "answer": "Yes, every confirmed booking receives a unique Booking Reference with vehicle, driver, and itinerary summary."
  },
  {
    "id": 198,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "What if I need to reduce passenger count from 14 to 10 before departure?",
    "answer": "You can switch from a 16-seater to a 12-seater subject to availability and notice period."
  },
  {
    "id": 199,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "Are corporate GST invoices provided for business travel?",
    "answer": "Yes, GST-compliant invoices are provided for corporate and business bookings."
  },
  {
    "id": 200,
    "category": "Billing, Tolls, Permits & Cancellations",
    "question": "How do I contact your Grievance Officer or 24/7 support desk?",
    "answer": "Call +91 99013 33113 or email info@khushitravel.in anytime."
  }
];

/**
 * Ensures every page displays 10 tailored FAQs without duplicates.
 */
export function ensureTenFaqs(
  specificFaqs: FaqItem[],
  preferredCategory?: string
): FaqItem[] {
  const seen = new Set(specificFaqs.map((f) => f.question.toLowerCase()));
  const result: FaqItem[] = [...specificFaqs];

  const prioritized = preferredCategory
    ? [
        ...ALL_200_FAQS.filter((f) => f.category === preferredCategory),
        ...ALL_200_FAQS.filter((f) => f.category !== preferredCategory),
      ]
    : ALL_200_FAQS;

  for (const item of prioritized) {
    if (result.length >= 10) break;
    const key = item.question.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push({ question: item.question, answer: item.answer });
    }
  }

  return result.slice(0, 10);
}
