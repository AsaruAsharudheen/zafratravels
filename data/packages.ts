export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TourPackage {
  slug: string;
  title: string;
  destination: string;
  destinationSlug: string;
  countryRegion?: "International" | "UAE & GCC" | "India";
  category: "Luxury" | "Family" | "Honeymoon" | "Adventure" | "City Break" | "Cultural";
  duration: string;
  nights: number;
  days: number;
  /**
   * Editable starting price per person (twin-sharing) in AED, INR, and USD.
   * Update these frontend values directly to adjust displayed pricing.
   */
  priceAed: number;
  priceInr: number;
  priceUsd: number;
  featured: boolean;
  image: string;
  shortSummary: string;
  overview: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  seoTitle: string;
  seoDescription: string;
}

export const tourPackages: TourPackage[] = [
  {
    slug: "dubai-luxury-holiday",
    title: "Dubai Luxury Holiday",
    destination: "Dubai, UAE",
    destinationSlug: "dubai",
    category: "Luxury",
    duration: "5 Days / 4 Nights",
    nights: 4,
    days: 5,
    priceAed: 4850,
    priceInr: 109900,
    priceUsd: 1320,
    featured: true,
    image: "/images/dest-dubai.jpg",
    shortSummary:
      "5-star Downtown or Palm Jumeirah stay, private yacht cruise, Burj Khalifa VIP deck, and platinum desert safari.",
    overview:
      "Designed for travellers seeking the pinnacle of Dubai hospitality, this 5-day signature itinerary pairs ultra-luxury accommodation with private chauffeur transfers, twilight yachting past the Palm, and an exclusive conservation desert dining experience.",
    highlights: [
      "4 Nights in a 5-Star Downtown or Palm Jumeirah Luxury Resort",
      "Private 2-Hour Luxury Yacht Charter at Sunset",
      "Burj Khalifa At The Top (Level 148 VIP Lounge Access)",
      "Platinum Heritage Desert Safari in Vintage Defender",
    ],
    inclusions: [
      "4 nights 5-star hotel accommodation with daily gourmet breakfast",
      "Private VIP Dubai International Airport (DXB) meet & greet and return transfers",
      "Half-day private chauffeured Dubai iconic landmarks tour",
      "Burj Khalifa Level 148 & Dubai Fountain Boardwalk tickets",
      "Private 50ft yacht cruise with refreshments at Dubai Marina",
      "Platinum desert conservation safari with 4-course private setup dinner",
      "All UAE municipality fees and tourism taxes",
    ],
    exclusions: [
      "International airfare (can be added via ZAFRAH flight desk)",
      "UAE Tourist Visa fee (available as optional add-on)",
      "Personal expenses, gratuities, and optional spa treatments",
    ],
    itinerary: [
      {
        day: 1,
        title: "VIP Arrival & Downtown Dubai Evening",
        description:
          "Private limousine transfer from DXB to your 5-star Downtown hotel. Evening leisure stroll along Sheikh Mohammed bin Rashid Boulevard with Dubai Fountain views.",
      },
      {
        day: 2,
        title: "Architectural Icons & Burj Khalifa VIP",
        description:
          "Morning tour covering Museum of the Future exterior, Jumeirah coastline, and Old Dubai abra crossing. Afternoon VIP ascent to Burj Khalifa Level 148.",
      },
      {
        day: 3,
        title: "Private Marina Yacht & Platinum Desert Safari",
        description:
          "Morning relaxation followed by a private sunset yacht sail around Palm Jumeirah, or shift to an evening desert conservation safari with falconry and stargazing dinner.",
      },
      {
        day: 4,
        title: "Palm Jumeirah & Bespoke Leisure",
        description:
          "Optional helicopter flight over Dubai or private shopping concierge at The Dubai Mall Fashion Avenue, followed by fine dining by the water.",
      },
      {
        day: 5,
        title: "Departure Transfer",
        description:
          "Leisurely breakfast and private chauffeur transfer to Dubai International Airport.",
      },
    ],
    seoTitle: "Dubai Luxury Holiday Package (5 Days) | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Book our 5-day Dubai Luxury Holiday featuring 5-star stays, private Marina yacht charter, Burj Khalifa VIP access, and platinum desert safari.",
  },
  {
    slug: "dubai-city-escape",
    title: "Dubai City Escape",
    destination: "Dubai, UAE",
    destinationSlug: "dubai",
    category: "City Break",
    duration: "4 Days / 3 Nights",
    nights: 3,
    days: 4,
    priceAed: 2450,
    priceInr: 55500,
    priceUsd: 668,
    featured: true,
    image: "/images/hero-travel.jpg",
    shortSummary:
      "A vibrant 4-day urban getaway covering Old & New Dubai, Burj Khalifa, Marina dhow dinner, and desert dunes.",
    overview:
      "Ideal for weekend travellers from GCC countries or international stopovers, the Dubai City Escape captures Dubai's remarkable contrast between historic Creek souks and record-breaking skyline wonders.",
    highlights: [
      "3 Nights at a Sleek 4-Star Superior Business Bay or Marina Hotel",
      "Guided Old & Modern Dubai Highlights Tour",
      "Evening Red-Dune Desert Safari with BBQ Dinner",
      "Dubai Marina Glass-Enclosed Dhow Dinner Cruise",
    ],
    inclusions: [
      "3 nights hotel stay with daily buffet breakfast",
      "Return Dubai airport transfers in air-conditioned private vehicle",
      "Half-day Dubai city tour with photo stops at Burj Al Arab & Atlantis",
      "Burj Khalifa Level 124/125 entry ticket (non-prime hours)",
      "4x4 Desert Safari with dune bashing, camel ride & live entertainment",
      "2-hour Dubai Marina Dhow Cruise with international buffet dinner",
    ],
    exclusions: [
      "Flights and UAE entry visa (arranged separately on request)",
      "Lunches and personal shopping expenses",
      "Tourism Dirham fee payable directly at hotel check-in",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Dubai Marina Dinner Cruise",
        description:
          "Airport pickup and hotel check-in. In the evening, glide past illuminated Marina towers aboard a luxury glass dhow with dinner.",
      },
      {
        day: 2,
        title: "Dubai Landmarks & Burj Khalifa",
        description:
          "Explore Al Fahidi District, Gold & Spice Souks, Jumeirah Mosque photo stop, and ascent to Burj Khalifa Observation Deck.",
      },
      {
        day: 3,
        title: "Golden Desert Dune Adventure",
        description:
          "Morning shopping at Dubai Mall or Mall of the Emirates, followed by an exhilarating afternoon 4x4 desert safari and sunset camp dinner.",
      },
      {
        day: 4,
        title: "Checkout & Airport Drop-off",
        description:
          "Breakfast at hotel and smooth private transfer back to Dubai International Airport.",
      },
    ],
    seoTitle: "Dubai City Escape Package (4 Days) | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Enjoy a crisp 4-day Dubai City Escape with Burj Khalifa tickets, Marina dinner cruise, and desert safari curated by ZAFRAH TOUR & TRAVELS.",
  },
  {
    slug: "maldives-romantic-getaway",
    title: "Maldives Romantic Getaway",
    destination: "Maldives",
    destinationSlug: "maldives",
    category: "Honeymoon",
    duration: "5 Days / 4 Nights",
    nights: 4,
    days: 5,
    priceAed: 7950,
    priceInr: 179900,
    priceUsd: 2165,
    featured: true,
    image: "/images/dest-maldives.jpg",
    shortSummary:
      "Overwater pool villa stay, seaplane transfers, candlelit beach dinner, and couples spa indulgence.",
    overview:
      "Crafted for honeymooners and anniversary escapes from Dubai and the GCC, this 5-day Maldives sanctuary places you directly above crystal turquoise lagoons with private infinity pool access and bespoke island romance.",
    highlights: [
      "4 Nights in a Private Overwater Villa with Infinity Pool",
      "Scenic Return Seaplane or Domestic Speedboat Transfers",
      "Floating Breakfast & Candlelit Beachfront Dinner for Two",
      "Sunset Dolphin Cruise & Guided House-Reef Snorkelling",
    ],
    inclusions: [
      "4 nights 5-star overwater villa on Half Board or All-Inclusive basis",
      "Return Velana International Airport (MLE) to resort speedboat/seaplane transfers",
      "Complimentary honeymoon bed decoration & celebratory fruit basket",
      "1 floating breakfast experience in your private villa pool",
      "30-minute couple's aromatherapy massage & sunset cruise",
      "Maldives Green Tax and resort service charges",
    ],
    exclusions: [
      "Return international flights from DXB/AUH/GCC (bundle quotes available)",
      "Water sports equipment rentals not included in resort plan",
      "Travel insurance and personal incidentals",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Malé & Seaplane to Paradise",
        description:
          "Warm airport welcome in Malé followed by a scenic transfer across coral atolls to your private overwater villa.",
      },
      {
        day: 2,
        title: "Floating Breakfast & Lagoon Snorkelling",
        description:
          "Wake up to a floating breakfast overlooking the Indian Ocean, then explore vibrant coral gardens straight from your villa steps.",
      },
      {
        day: 3,
        title: "Couples Spa & Sunset Dolphin Sail",
        description:
          "Indulge in an overwater spa ritual before boarding a traditional dhoni at golden hour to spot spinner dolphins.",
      },
      {
        day: 4,
        title: "Private Sandbank Leisure & Starlit Dinner",
        description:
          "Day at leisure on powdery white sands culminating in a private candlelit seafood dinner by the shoreline.",
      },
      {
        day: 5,
        title: "Island Farewell",
        description:
          "Morning swim in the lagoon before your return transfer to Malé International Airport.",
      },
    ],
    seoTitle: "Maldives Romantic Overwater Villa Package | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Escape to a 5-star Maldives overwater pool villa with seaplane transfers, floating breakfast, and romantic dining via ZAFRAH TOUR & TRAVELS.",
  },
  {
    slug: "switzerland-scenic-experience",
    title: "Switzerland Scenic Experience",
    destination: "Switzerland",
    destinationSlug: "switzerland",
    category: "Family",
    duration: "7 Days / 6 Nights",
    nights: 6,
    days: 7,
    priceAed: 8650,
    priceInr: 195900,
    priceUsd: 2355,
    featured: true,
    image: "/images/dest-switzerland.jpg",
    shortSummary:
      "Zurich, Lucerne, Interlaken & Jungfraujoch combined with First-Class Swiss panoramic rail journeys.",
    overview:
      "Experience Switzerland's postcard-perfect alpine valleys, glacial peaks, and serene lakes in supreme comfort. With seamless Swiss Travel Pass rail connectivity and handpicked central 4-star and 5-star hotels, this package is tailored for UAE & GCC families and couples.",
    highlights: [
      "6 Nights across Zurich, Lucerne & Interlaken",
      "Jungfraujoch – Top of Europe & Mount Titlis Rotair Excursions",
      "Lucerne Express Panoramic Rail & Lake Brienz Cruise",
      "Complete Schengen Visa File Preparation by ZAFRAH",
    ],
    inclusions: [
      "6 nights centrally located 4-star superior accommodation with daily breakfast",
      "6-day Swiss Travel Pass (First or Second Class selectable)",
      "Return mountain excursion tickets to Mount Titlis & Jungfraujoch",
      "Lake Lucerne scenic boat cruise",
      "Schengen visa documentation checklist, flight/hotel reservations & appointment guidance",
    ],
    exclusions: [
      "International airfare from UAE/GCC to Zurich or Geneva",
      "Schengen embassy visa fees & mandatory travel insurance",
      "Lunches, dinners, and city visitor taxes",
    ],
    itinerary: [
      {
        day: 1,
        title: "Zurich Arrival & Lake Promenade",
        description:
          "Arrive in Zurich, transfer smoothly by Swiss rail to your city hotel, and stroll along Bahnhofstrasse and Lake Zurich.",
      },
      {
        day: 2,
        title: "Lucerne Chapel Bridge & Lake Cruise",
        description:
          "Travel to medieval Lucerne, visit the Lion Monument, and glide across crystal-clear Lake Lucerne surrounded by peaks.",
      },
      {
        day: 3,
        title: "Mount Titlis Eternal Snow Excursion",
        description:
          "Ascend via the rotating Titlis Rotair cable car to walk the Cliff Walk suspension bridge and explore the Glacier Cave.",
      },
      {
        day: 4,
        title: "Lucerne–Interlaken Panoramic Express",
        description:
          "Ride the panoramic train over Brünig Pass past waterfalls and turquoise lakes to alpine Interlaken.",
      },
      {
        day: 5,
        title: "Jungfraujoch – Top of Europe",
        description:
          "Board the Eiger Express and Jungfrau Railway up to 3,454m for sweeping views over the Aletsch Glacier.",
      },
      {
        day: 6,
        title: "Lauterbrunnen Waterfalls & Return to Zurich",
        description:
          "Morning visit to Lauterbrunnen Valley's dramatic cliffs before your scenic afternoon train back to Zurich.",
      },
      {
        day: 7,
        title: "Departure from Zurich",
        description:
          "Breakfast and effortless direct airport rail transfer for your flight home.",
      },
    ],
    seoTitle: "Switzerland Scenic Tour Package (7 Days) | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Explore Zurich, Lucerne, Mount Titlis, and Jungfraujoch on our 7-day Switzerland Scenic Experience with Swiss Travel Pass & Schengen support.",
  },
  {
    slug: "turkey-cultural-journey",
    title: "Turkey Cultural Journey",
    destination: "Turkey",
    destinationSlug: "turkey",
    category: "Cultural",
    duration: "7 Days / 6 Nights",
    nights: 6,
    days: 7,
    priceAed: 4490,
    priceInr: 101900,
    priceUsd: 1222,
    featured: true,
    image: "/images/dest-turkey.jpg",
    shortSummary:
      "Istanbul's Ottoman palaces, a luxury Bosphorus cruise, and Cappadocia's fairy-chimney cave hotels.",
    overview:
      "Journey across two continents in one unforgettable week. Spend three nights amidst Istanbul's imperial landmarks and vibrant bazaars before flying to Cappadocia for sunrise hot air balloons, underground cities, and boutique cave-suite hospitality.",
    highlights: [
      "3 Nights Istanbul Luxury Hotel + 3 Nights Cappadocia Cave Suite",
      "Private Bosphorus Cruise & Historic Sultanahmet Walking Tour",
      "Domestic Return Flights between Istanbul & Cappadocia",
      "Optional Sunrise Hot Air Balloon Flight over Göreme",
    ],
    inclusions: [
      "6 nights accommodation (4-star/5-star Istanbul + luxury Cave Hotel in Cappadocia)",
      "Daily Turkish gourmet breakfast & 2 regional lunches during guided tours",
      "Return domestic flights Istanbul – Kayseri/Nevşehir",
      "Private airport transfers in both Istanbul and Cappadocia",
      "Guided Old City Istanbul tour & Bosphorus boat cruise",
      "Full-day Cappadocia Red & Green Valley heritage tour",
    ],
    exclusions: [
      "International flights & Turkey visa fees",
      "Hot air balloon flight (pre-reserved at best seasonal rate upon request)",
      "Museum entrance tickets where not listed and personal tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Istanbul",
        description:
          "VIP greeting at Istanbul Airport and transfer to your hotel near Taksim or Sultanahmet.",
      },
      {
        day: 2,
        title: "Ottoman & Byzantine Wonders",
        description:
          "Guided exploration of Hagia Sophia exterior, Blue Mosque, Hippodrome, Topkapi Palace, and the Grand Bazaar.",
      },
      {
        day: 3,
        title: "Bosphorus Cruise & Spice Bazaar",
        description:
          "Stroll the aromatic Egyptian Spice Bazaar before cruising between Europe and Asia past waterfront palaces.",
      },
      {
        day: 4,
        title: "Fly to Cappadocia & Sunset Valley",
        description:
          "Short morning flight to Cappadocia, check in to your stone cave suite, and enjoy sunset views over Red Valley.",
      },
      {
        day: 5,
        title: "Sunrise Balloons & Göreme Open-Air Museum",
        description:
          "Optional dawn hot air balloon flight followed by rock-cut churches, Pasabag fairy chimneys, and Avanos pottery.",
      },
      {
        day: 6,
        title: "Underground City & Return to Istanbul",
        description:
          "Discover Kaymakli Underground City and Ihlara Valley before flying back to Istanbul for your final evening.",
      },
      {
        day: 7,
        title: "Departure",
        description:
          "Breakfast and private airport transfer for your flight home.",
      },
    ],
    seoTitle: "Turkey Cultural Journey: Istanbul & Cappadocia | ZAFRAH",
    seoDescription:
      "Book our 7-day Turkey Cultural Journey featuring Istanbul palaces, Bosphorus cruise, domestic flights, and Cappadocia cave hotels.",
  },
  {
    slug: "singapore-family-holiday",
    title: "Singapore Family Holiday",
    destination: "Singapore",
    destinationSlug: "singapore",
    category: "Family",
    duration: "5 Days / 4 Nights",
    nights: 4,
    days: 5,
    priceAed: 4690,
    priceInr: 106500,
    priceUsd: 1278,
    featured: true,
    image: "/images/dest-singapore.jpg",
    shortSummary:
      "Sentosa Island fun, Universal Studios, Gardens by the Bay, and Night Safari designed for families.",
    overview:
      "Effortless, exciting, and family-friendly from touchdown to takeoff. Enjoy centrally located accommodations near Orchard Road or Marina Bay paired with Singapore's top theme parks, botanical domes, and scenic waterfront evenings.",
    highlights: [
      "4 Nights Family-Friendly 4-Star or 5-Star Hotel Stay",
      "Universal Studios Singapore Full-Day Passes",
      "Gardens by the Bay Flower Dome & Cloud Forest",
      "Sentosa Cable Car, Wings of Time & Singapore Night Safari",
    ],
    inclusions: [
      "4 nights hotel accommodation with daily breakfast",
      "Return private Changi Airport transfers",
      "Half-day Singapore City Orientation Tour",
      "Full-day Universal Studios Singapore admission",
      "Sentosa Island Cable Car & Wings of Time show tickets",
      "Gardens by the Bay two-conservatory tickets & Night Safari tram",
    ],
    exclusions: [
      "International flights & Singapore tourist visa (if applicable)",
      "Meals not specified in itinerary & personal expenses",
    ],
    itinerary: [
      {
        day: 1,
        title: "Changi Welcome & Night Safari",
        description:
          "Private transfer from Changi Airport. In the evening, experience the world-famous Night Safari tram ride.",
      },
      {
        day: 2,
        title: "Singapore City & Gardens by the Bay",
        description:
          "Visit Merlion Park, Kampong Glam, and explore the cooled Cloud Forest and Supertrees at Gardens by the Bay.",
      },
      {
        day: 3,
        title: "Universal Studios Singapore",
        description:
          "Full day of movie-themed rides and family shows inside Resorts World Sentosa.",
      },
      {
        day: 4,
        title: "Sentosa Island & Orchard Shopping",
        description:
          "Ride the scenic Sentosa Cable Car, enjoy S.E.A. Aquarium, and cap the evening with Orchard Road dining.",
      },
      {
        day: 5,
        title: "Jewel Changi & Departure",
        description:
          "Private transfer to Changi Airport with time to explore the iconic Jewel Rain Vortex before departure.",
      },
    ],
    seoTitle: "Singapore Family Holiday Package (5 Days) | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Treat your family to Universal Studios, Sentosa Island, Night Safari, and Gardens by the Bay with ZAFRAH's 5-day Singapore package.",
  },
  {
    slug: "thailand-adventure-package",
    title: "Thailand Adventure Package",
    destination: "Thailand",
    destinationSlug: "thailand",
    category: "Adventure",
    duration: "6 Days / 5 Nights",
    nights: 5,
    days: 6,
    priceAed: 3890,
    priceInr: 88500,
    priceUsd: 1060,
    featured: false,
    image: "/images/dest-thailand.jpg",
    shortSummary:
      "Phuket beaches, Phi Phi island speedboat adventure, James Bond Island & vibrant Bangkok riverfront.",
    overview:
      "Blend tropical island exploration with cosmopolitan energy. Cruise turquoise Andaman bays in Phuket and Krabi before experiencing Bangkok's dazzling river cruises, rooftop skylines, and vibrant markets.",
    highlights: [
      "3 Nights Phuket Beach Resort + 2 Nights Bangkok Luxury Hotel",
      "Phi Phi Islands & Maya Bay Speedboat Excursion",
      "Phang Nga Bay & James Bond Island Sea Canoeing",
      "Bangkok Chao Phraya Luxury Dinner Cruise",
    ],
    inclusions: [
      "5 nights 4-star/5-star accommodation with daily breakfast",
      "Domestic flight Phuket – Bangkok with checked baggage",
      "Private airport transfers in Phuket and Bangkok",
      "Phi Phi Island speedboat tour with halal-friendly beachfront lunch",
      "Chao Phraya Princess evening river cruise with dinner",
    ],
    exclusions: [
      "International flights & Thai national park conservation fees",
      "Personal expenses and optional Muay Thai or spa bookings",
    ],
    itinerary: [
      {
        day: 1,
        title: "Phuket Arrival & Patong/Kata Sunset",
        description:
          "Private airport transfer to your Andaman beach resort and relaxing evening along the shoreline.",
      },
      {
        day: 2,
        title: "Phi Phi Islands & Maya Bay",
        description:
          "Full-day speedboat excursion swimming in Pileh Lagoon, snorkelling coral reefs, and relaxing on white-sand beaches.",
      },
      {
        day: 3,
        title: "Phang Nga Bay & Old Phuket Town",
        description:
          "Explore towering limestone karsts by sea kayak or visit colourful Sino-Portuguese lanes in Old Phuket Town.",
      },
      {
        day: 4,
        title: "Fly to Bangkok & Chao Phraya Cruise",
        description:
          "Fly north to Bangkok, check in to your city hotel, and dine aboard a glittering river cruise.",
      },
      {
        day: 5,
        title: "Bangkok Highlights & ICONSIAM",
        description:
          "Guided city landmarks tour paired with leisure shopping at Siam Paragon and ICONSIAM waterfront.",
      },
      {
        day: 6,
        title: "Departure from Bangkok",
        description:
          "Breakfast and private airport transfer to Suvarnabhumi Airport.",
      },
    ],
    seoTitle: "Thailand Adventure Package: Phuket & Bangkok | ZAFRAH",
    seoDescription:
      "Experience Phi Phi Islands, Phang Nga Bay, and Bangkok on our 6-day Thailand Adventure Package curated by ZAFRAH TOUR & TRAVELS.",
  },
  {
    slug: "malaysia-explorer-package",
    title: "Malaysia Explorer Package",
    destination: "Malaysia",
    destinationSlug: "malaysia",
    category: "Family",
    duration: "6 Days / 5 Nights",
    nights: 5,
    days: 6,
    priceAed: 3590,
    priceInr: 81500,
    priceUsd: 978,
    featured: false,
    image: "/images/dest-malaysia.jpg",
    shortSummary:
      "Kuala Lumpur's iconic skyline, cool Genting Highlands cable cars, and serene Langkawi island beaches.",
    overview:
      "Our Malaysia Explorer Package delivers the very best of city sophistication, cool mountain air, and tranquil Andaman island resorts—ideal for families and couples from the UAE and GCC.",
    highlights: [
      "3 Nights Kuala Lumpur + 2 Nights Langkawi Beach Resort",
      "Petronas Twin Towers Skybridge & KL City Tour",
      "Genting Highlands Awana SkyWay Cable Car Excursion",
      "Langkawi Island Hopping & SkyCab Panoramic Ride",
    ],
    inclusions: [
      "5 nights 4-star/5-star accommodation with daily halal breakfast",
      "Domestic return flight Kuala Lumpur – Langkawi",
      "All private airport and inter-hotel transfers",
      "Kuala Lumpur full-day city & Genting Highlands tour",
      "Langkawi SkyCab cable car & SkyBridge entrance tickets",
    ],
    exclusions: [
      "International airfare & Malaysian tourism tax (MYR 10/room/night)",
      "Lunches, dinners, and optional water sports",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kuala Lumpur Arrival",
        description:
          "Private greeting at KLIA and transfer to your Bukit Bintang or KLCC hotel.",
      },
      {
        day: 2,
        title: "KL Landmarks & Petronas Skybridge",
        description:
          "Tour Merdeka Square, King's Palace, Batu Caves, and enjoy sunset views from Petronas Twin Towers.",
      },
      {
        day: 3,
        title: "Genting Highlands Day Escape",
        description:
          "Ride the glass-floor Awana SkyWay gondola over 130-million-year-old rainforest to cool mountain heights.",
      },
      {
        day: 4,
        title: "Fly to Langkawi Island",
        description:
          "Short flight to Langkawi, check in to your seaside resort, and unwind along Pantai Cenang.",
      },
      {
        day: 5,
        title: "Langkawi SkyBridge & Mangrove Safari",
        description:
          "Ascend Mount Mat Cincang via SkyCab and cruise through Kilim Geoforest Park mangroves.",
      },
      {
        day: 6,
        title: "Return via Kuala Lumpur",
        description:
          "Fly back to KLIA for your onward international departure.",
      },
    ],
    seoTitle: "Malaysia Explorer Package: KL, Genting & Langkawi | ZAFRAH",
    seoDescription:
      "Discover Kuala Lumpur, Genting Highlands, and Langkawi Island with ZAFRAH TOUR & TRAVELS' 6-day Malaysia Explorer Package.",
  },
  {
    slug: "kashmir-paradise-escape",
    title: "Kashmir Paradise Escape",
    destination: "Kashmir, India",
    destinationSlug: "kashmir",
    countryRegion: "India",
    category: "Family",
    duration: "6 Days / 5 Nights",
    nights: 5,
    days: 6,
    priceAed: 2850,
    priceInr: 64900,
    priceUsd: 776,
    featured: true,
    image: "/images/dest-kashmir.jpg",
    shortSummary:
      "Dal Lake luxury houseboat, sunset shikara cruise, Gulmarg Gondola snow peaks, and Pahalgam pine valleys.",
    overview:
      "Designed for families and honeymooners from India, Dubai, and across the GCC, our 6-day Kashmir Paradise Escape showcases Srinagar's floating Dal Lake heritage alongside the alpine majesty of Gulmarg and Pahalgam with private chauffeured comfort.",
    highlights: [
      "1 Night Luxury Dal Lake Houseboat + 4 Nights Srinagar & Pahalgam Hotels",
      "Private Sunset Shikara Ride Across Dal Lake",
      "Gulmarg Gondola Cable Car Excursion",
      "Mughal Gardens, Pampore Saffron Fields & Private SUV Transfers",
    ],
    inclusions: [
      "5 nights premium accommodation (boutique hotels + deluxe Dal Lake houseboat)",
      "Daily breakfast and authentic Kashmiri dinner (MAP meal plan)",
      "Private air-conditioned SUV for all Srinagar airport pickups and sightseeing",
      "1-hour private shikara cruise on Dal Lake",
      "Gulmarg Gondola Phase 1 boarding assistance & Pahalgam valley transfers",
    ],
    exclusions: [
      "Flights to/from Srinagar (SXR) & Indian e-Visa fees if applicable",
      "Gulmarg Gondola Phase 2 tickets, pony rides & local union cabs in Aru/Betaab Valley",
      "Personal expenses and seasonal winter snow-chain 4x4 surcharges",
    ],
    itinerary: [
      {
        day: 1,
        title: "Srinagar Arrival & Dal Lake Shikara",
        description:
          "Airport welcome at Srinagar and check in to your deluxe Dal Lake houseboat. Evening sunset shikara glide across calm alpine waters.",
      },
      {
        day: 2,
        title: "Mughal Gardens & Srinagar Heritage",
        description:
          "Visit Nishat Bagh, Shalimar Bagh, Chashme Shahi, and Pari Mahal overlooking the city before checking into your Srinagar luxury hotel.",
      },
      {
        day: 3,
        title: "Gulmarg Gondola & Snow Meadows",
        description:
          "Full-day mountain excursion to Gulmarg—ride the scenic Gondola over pine forests toward Apharwat's snow-kissed slopes.",
      },
      {
        day: 4,
        title: "Scenic Drive to Pahalgam Valley",
        description:
          "Travel past Pampore saffron fields and Avantipura ruins to riverside Pahalgam amidst cedar and pine forests.",
      },
      {
        day: 5,
        title: "Betaab Valley & Return to Srinagar",
        description:
          "Explore crystal Lidder River views, Aru and Betaab valleys, and return to Srinagar for Pashmina and handicraft shopping.",
      },
      {
        day: 6,
        title: "Srinagar Departure",
        description:
          "Breakfast and private airport drop-off for your onward flight.",
      },
    ],
    seoTitle: "Kashmir Paradise Escape Package (6 Days) | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Book our 6-day Kashmir Paradise Escape featuring Dal Lake houseboats, sunset shikara, Gulmarg Gondola, and Pahalgam valleys in AED & INR.",
  },
  {
    slug: "kerala-backwaters-retreat",
    title: "Kerala Backwaters & Hills Retreat",
    destination: "Kerala, India",
    destinationSlug: "kerala",
    countryRegion: "India",
    category: "Honeymoon",
    duration: "6 Days / 5 Nights",
    nights: 5,
    days: 6,
    priceAed: 2490,
    priceInr: 56500,
    priceUsd: 678,
    featured: true,
    image: "/images/dest-kerala.jpg",
    shortSummary:
      "Munnar misty tea estates, Thekkady spice hills, private Alleppey luxury houseboat, and Fort Kochi charm.",
    overview:
      "Unwind in the lush emerald serenity of South India. Pairing cool hill-station mornings in Munnar with a private luxury houseboat cruise along Alleppey's palm-lined backwaters, this itinerary is a perennial favorite for UAE/GCC families and couples.",
    highlights: [
      "2 Nights Munnar Tea Resort + 1 Night Thekkady + 1 Night Private Houseboat + 1 Night Kochi",
      "Exclusive Private AC Luxury Houseboat with On-Board Chef",
      "Munnar Tea Plantations, Waterfalls & Echo Point",
      "Fort Kochi Chinese Fishing Nets & Private Airport Transfers",
    ],
    inclusions: [
      "5 nights 4-star/5-star hotels & private luxury houseboat stay",
      "Daily breakfast plus all freshly cooked meals during the Alleppey houseboat cruise",
      "Private chauffeur-driven executive sedan/Innova across the full circuit",
      "Guided Munnar, Mattupetty Dam & Thekkady spice plantation visits",
    ],
    exclusions: [
      "Flights to/from Cochin (COK) and Indian visa fees if applicable",
      "Monument entry tickets, Periyar boat fees & Ayurvedic spa treatments",
    ],
    itinerary: [
      {
        day: 1,
        title: "Cochin Arrival & Drive to Munnar Hills",
        description:
          "Warm pickup at Cochin Airport and scenic drive past Cheeyappara waterfalls up into Munnar's emerald tea hills.",
      },
      {
        day: 2,
        title: "Munnar Tea Gardens & Peaks",
        description:
          "Explore Eravikulam National Park views, Tea Museum, Mattupetty Dam, and misty mountain viewpoints.",
      },
      {
        day: 3,
        title: "Thekkady Spice Sanctuaries",
        description:
          "Drive through cardamom and pepper estates to Thekkady for a tranquil Periyar wildlife lake cruise.",
      },
      {
        day: 4,
        title: "Alleppey Private Houseboat Cruise",
        description:
          "Board your private luxury kettuvallam houseboat at noon and glide through tranquil canals and paddy fields.",
      },
      {
        day: 5,
        title: "Fort Kochi Colonial Heritage",
        description:
          "Disembark after breakfast and head to Fort Kochi to view iconic Chinese fishing nets, spice markets, and seaside cafes.",
      },
      {
        day: 6,
        title: "Cochin Departure",
        description:
          "Private transfer to Cochin International Airport for your flight home.",
      },
    ],
    seoTitle: "Kerala Backwaters & Hills Retreat (6 Days) | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Experience Munnar tea gardens, Thekkady spice hills, and a private Alleppey luxury houseboat with ZAFRAH TOUR & TRAVELS.",
  },
  {
    slug: "rajasthan-royal-heritage",
    title: "Rajasthan Royal Heritage Tour",
    destination: "Rajasthan, India",
    destinationSlug: "rajasthan",
    countryRegion: "India",
    category: "Luxury",
    duration: "7 Days / 6 Nights",
    nights: 6,
    days: 7,
    priceAed: 3390,
    priceInr: 76900,
    priceUsd: 923,
    featured: false,
    image: "/images/dest-rajasthan.jpg",
    shortSummary:
      "Jaipur's Amber Fort & City Palace, Jodhpur's Blue City citadel, and Udaipur's white marble Lake Pichola.",
    overview:
      "Travel like royalty across India's land of palaces. Explore Jaipur's rosy sandstone landmarks, Jodhpur's dramatic hilltop Mehrangarh Fort, and Udaipur's romantic lakeside palaces with boutique heritage stays and private chauffeurs.",
    highlights: [
      "2 Nights Jaipur + 2 Nights Jodhpur + 2 Nights Udaipur Heritage Hotels",
      "Lake Pichola Sunset Boat Cruise Past Taj Lake Palace",
      "Jaipur Amber Fort, Hawa Mahal & City Palace Guided Tours",
      "Jodhpur Mehrangarh Fort & Private Inter-City Chauffeur",
    ],
    inclusions: [
      "6 nights handpicked 4-star/5-star heritage & palace-style stays with breakfast",
      "Private air-conditioned chauffeur vehicle throughout Jaipur, Jodhpur & Udaipur",
      "Guided sightseeing in each royal city with licensed heritage guides",
      "Shared/private Lake Pichola sunset boat cruise in Udaipur",
    ],
    exclusions: [
      "Flights into Jaipur / out of Udaipur and personal tips",
      "Monument camera fees, optional palace dining & cultural shows",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Jaipur — The Pink City",
        description:
          "Airport pickup in Jaipur, hotel check-in, and evening visit to illuminated Albert Hall and local heritage bazaars.",
      },
      {
        day: 2,
        title: "Amber Fort & Royal Jaipur",
        description:
          "Morning tour of hilltop Amber Fort, photo stop at Jal Mahal and Hawa Mahal, plus City Palace and Jantar Mantar.",
      },
      {
        day: 3,
        title: "Drive to Jodhpur — The Blue City",
        description:
          "Scenic drive across Rajasthan to Jodhpur, checking in to your heritage courtyard hotel.",
      },
      {
        day: 4,
        title: "Mehrangarh Fort & Jaswant Thada",
        description:
          "Explore towering Mehrangarh Fort overlooking blue-washed houses, Jaswant Thada marble cenotaph, and Clock Tower spice lanes.",
      },
      {
        day: 5,
        title: "Ranakpur Temples to Udaipur",
        description:
          "Travel through Aravalli hills via Ranakpur's intricately carved marble halls to romantic Udaipur.",
      },
      {
        day: 6,
        title: "Udaipur City Palace & Lake Pichola",
        description:
          "Tour Udaipur's sprawling City Palace, Saheliyon Ki Bari gardens, and enjoy a golden-hour boat cruise on Lake Pichola.",
      },
      {
        day: 7,
        title: "Udaipur Departure",
        description:
          "Breakfast and private transfer to Maharana Pratap Airport, Udaipur.",
      },
    ],
    seoTitle: "Rajasthan Royal Heritage Tour: Jaipur, Jodhpur & Udaipur | ZAFRAH",
    seoDescription:
      "Discover Amber Fort, Mehrangarh Citadel, and Udaipur's Lake Pichola on our 7-day Rajasthan Royal Heritage Tour in AED & INR.",
  },
  {
    slug: "india-golden-triangle-luxury",
    title: "India Golden Triangle Luxury",
    destination: "Delhi & Agra, India",
    destinationSlug: "golden-triangle-india",
    countryRegion: "India",
    category: "Cultural",
    duration: "6 Days / 5 Nights",
    nights: 5,
    days: 6,
    priceAed: 2690,
    priceInr: 61000,
    priceUsd: 732,
    featured: false,
    image: "/images/dest-taj.jpg",
    shortSummary:
      "5-star stays across New Delhi, Agra's sunrise Taj Mahal, Fatehpur Sikri, and Jaipur's royal Amber Fort.",
    overview:
      "India's quintessential cultural journey elevated with 5-star hospitality, private expressway transfers, and expert local storytellers. Ideal for international guests, UAE families, and first-time heritage explorers.",
    highlights: [
      "2 Nights New Delhi + 1 Night Agra (Taj-View Option) + 2 Nights Jaipur",
      "Private Sunrise Guided Visit to the Taj Mahal & Agra Fort",
      "Old & New Delhi Architectural Highlights",
      "Fatehpur Sikri Stopover & Jaipur Pink City Palaces",
    ],
    inclusions: [
      "5 nights 5-star hotel accommodation with daily buffet breakfast",
      "Private executive vehicle and dedicated chauffeur from Delhi arrival to departure",
      "Licensed English/Arabic-speaking guide options (Arabic guide on advance request)",
      "All expressway tolls, parking, and airport pickups",
    ],
    exclusions: [
      "International airfare and Indian e-Tourist Visa fees",
      "Monument entrance tickets (optional bundled pass available)",
      "Lunches, dinners, and personal gratuities",
    ],
    itinerary: [
      {
        day: 1,
        title: "New Delhi VIP Arrival",
        description:
          "Warm airport welcome at Indira Gandhi International Airport and private transfer to your 5-star hotel.",
      },
      {
        day: 2,
        title: "Old & New Delhi Discovery",
        description:
          "Explore Jama Masjid, Raj Ghat, Humayun's Tomb, Qutub Minar, and drive past India Gate and Rashtrapati Bhavan.",
      },
      {
        day: 3,
        title: "Drive to Agra & Sunset Mehtab Bagh",
        description:
          "Smooth Yamuna Expressway journey to Agra, visiting Agra Fort and catching Taj Mahal sunset silhouettes across the river.",
      },
      {
        day: 4,
        title: "Taj Mahal Sunrise & Jaipur via Fatehpur Sikri",
        description:
          "Early sunrise entry to the Taj Mahal before continuing via historic Fatehpur Sikri to Jaipur.",
      },
      {
        day: 5,
        title: "Jaipur Royal Palaces",
        description:
          "Private guided visit to Amber Fort, Hawa Mahal, City Palace, and Jantar Mantar.",
      },
      {
        day: 6,
        title: "Return to Delhi & Departure",
        description:
          "Morning return drive to Delhi International Airport for your flight home.",
      },
    ],
    seoTitle: "India Golden Triangle Luxury Package (6 Days) | ZAFRAH",
    seoDescription:
      "Experience New Delhi, sunrise at the Taj Mahal in Agra, and Jaipur's royal palaces on ZAFRAH's 6-day India Golden Triangle Luxury tour.",
  },
];

export function getPackageBySlug(slug: string): TourPackage | undefined {
  return tourPackages.find((p) => p.slug === slug);
}
