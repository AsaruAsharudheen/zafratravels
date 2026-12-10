export interface Destination {
  slug: string;
  name: string;
  country: string;
  region: "UAE & GCC" | "India" | "Asia & Islands" | "Europe & Eurasia";
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  bestTime: string;
  flightFromDubai: string;
  currency: string;
  language: string;
  startingPriceAed: number;
  startingPriceInr: number;
  startingPriceUsd: number;
  visaInfo: string;
  highlights: string[];
  experiences: Array<{
    title: string;
    description: string;
  }>;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export const destinations: Destination[] = [
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "UAE & GCC",
    tagline: "Futuristic Skylines, Golden Dunes & Bespoke Luxury",
    shortDescription:
      "Iconic skyscrapers, private yacht charters, golden desert safaris, and world-class hospitality tailored for discerning global travellers.",
    fullDescription:
      "Dubai stands as the jewel of international luxury travel—a city where architectural marvels rise above golden Arabian sands. From private dining overlooking the Dubai Fountain and Burj Khalifa to secluded desert conservation reserves, designer shopping avenues, and shimmering marina cruises, ZAFRAH TOUR & TRAVELS curates seamless inbound and staycation experiences across the emirate.",
    image: "/images/dest-dubai.jpg",
    gallery: ["/images/dest-dubai.jpg", "/images/hero-travel.jpg", "/images/about-luxury.jpg"],
    bestTime: "October – April",
    flightFromDubai: "Hub City (DXB / DWC)",
    currency: "AED (UAE Dirham)",
    language: "Arabic, English",
    startingPriceAed: 2450,
    startingPriceInr: 55500,
    startingPriceUsd: 668,
    visaInfo: "30 & 60-day UAE tourist visa assistance available for international visitors.",
    highlights: [
      "Private VIP Burj Khalifa At The Top & Downtown Promenade",
      "Luxury Evening Desert Safari with Gourmet Majlis Dining",
      "Private Yacht Charter through Dubai Marina & Palm Jumeirah",
      "Museum of the Future & Historic Al Fahidi Heritage District",
    ],
    experiences: [
      {
        title: "Downtown & Architectural Icons",
        description:
          "Priority access to Burj Khalifa, Dubai Mall's luxury wings, and private chauffeur transfers in executive sedans.",
      },
      {
        title: "Arabian Desert Conservation",
        description:
          "Vintage Land Rover heritage safaris, falconry demonstrations, and private stargazing camps.",
      },
      {
        title: "Palm Jumeirah & Marina Yachting",
        description:
          "Sunset superyacht cruises past Atlantis The Royal, Bluewaters Island, and Burj Al Arab.",
      },
    ],
    seoTitle: "Dubai Luxury Travel & Holiday Packages | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Explore curated Dubai holiday packages, VIP desert safaris, yacht charters, and 5-star hotel stays with ZAFRAH TOUR & TRAVELS—your premier Dubai travel agency.",
    keywords: ["Dubai Travel Agency", "Dubai Holiday Packages", "Dubai Luxury Tours", "UAE Tour Packages"],
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    country: "United Arab Emirates",
    region: "UAE & GCC",
    tagline: "Cultural Grandeur, Island Sanctuaries & Arabian Heritage",
    shortDescription:
      "Home to the Sheikh Zayed Grand Mosque, Louvre Abu Dhabi, Yas Island resorts, and pristine natural mangroves.",
    fullDescription:
      "The UAE capital blends serene coastal islands with monumental cultural landmarks. Explore the luminous marble domes of Sheikh Zayed Grand Mosque, experience global art at Louvre Abu Dhabi on Saadiyat Island, thrill at Ferrari World on Yas Island, or retreat to private desert palaces in the Liwa Oasis.",
    image: "/images/dest-abudhabi.jpg",
    gallery: ["/images/dest-abudhabi.jpg", "/images/dest-dubai.jpg", "/images/about-luxury.jpg"],
    bestTime: "October – April",
    flightFromDubai: "75-min chauffeur drive or AUH hub",
    currency: "AED (UAE Dirham)",
    language: "Arabic, English",
    startingPriceAed: 2150,
    startingPriceInr: 48900,
    startingPriceUsd: 585,
    visaInfo: "UAE entry permits and GCC resident travel support arranged seamlessly.",
    highlights: [
      "Guided Private Visit to Sheikh Zayed Grand Mosque",
      "Louvre Abu Dhabi & Saadiyat Cultural District",
      "Qasr Al Watan Presidential Palace Tour",
      "Yas Island Theme Parks & Luxury Waterfront Resorts",
    ],
    experiences: [
      {
        title: "Sacred & Royal Architecture",
        description:
          "Golden-hour tours of Sheikh Zayed Grand Mosque and Qasr Al Watan with expert cultural guides.",
      },
      {
        title: "Saadiyat Beach & Mangroves",
        description:
          "Kayaking through tranquil Eastern Mangroves and relaxing on white-sand Saadiyat Island beaches.",
      },
      {
        title: "Yas Island Leisure",
        description:
          "Family-friendly VIP access to Ferrari World, Warner Bros. World, and Yas Marina Circuit.",
      },
    ],
    seoTitle: "Abu Dhabi Tours & Luxury UAE Holidays | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Discover bespoke Abu Dhabi tour packages featuring Sheikh Zayed Grand Mosque, Louvre Abu Dhabi, and Yas Island luxury stays with ZAFRAH TOUR & TRAVELS.",
    keywords: ["Abu Dhabi Tour Packages", "UAE Travel Services", "Dubai to Abu Dhabi Tours"],
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Republic of Maldives",
    region: "Asia & Islands",
    tagline: "Overwater Villas, Turquoise Atolls & Private Seaplane Escapes",
    shortDescription:
      "Secluded coral islands, glass-clear lagoons, private infinity pools, and effortless luxury just 4 hours from Dubai.",
    fullDescription:
      "A perennial favorite for honeymooners and luxury family retreats from Dubai and across the GCC, the Maldives offers unmatched privacy and natural beauty. ZAFRAH partners with premier 5-star overwater resorts featuring halal-friendly dining, private butler service, seaplane transfers, and bespoke underwater dining.",
    image: "/images/dest-maldives.jpg",
    gallery: ["/images/dest-maldives.jpg", "/images/about-luxury.jpg", "/images/dest-bali.jpg"],
    bestTime: "November – April",
    flightFromDubai: "4h 15m Direct",
    currency: "MVR / USD",
    language: "Dhivehi, English",
    startingPriceAed: 5890,
    startingPriceInr: 133900,
    startingPriceUsd: 1605,
    visaInfo: "Complimentary 30-day visa on arrival for all nationalities.",
    highlights: [
      "Private Overwater Pool Villas & Sunset Beach Suites",
      "Scenic Seaplane & Luxury Speedboat Resort Transfers",
      "Private Sandbank Dinners & Coral Reef Snorkelling",
      "Family-Friendly Kids Clubs & Halal-Certified Dining",
    ],
    experiences: [
      {
        title: "Seaplane Arrival Over Atolls",
        description:
          "Fly low over emerald reefs and sandbars directly to your private island jetty.",
      },
      {
        title: "Overwater Wellness & Spa",
        description:
          "Rejuvenating Ayurvedic and marine spa rituals suspended above gentle Indian Ocean tides.",
      },
      {
        title: "Private Marine Expeditions",
        description:
          "Guided manta ray encounters, dolphin sunset cruises, and glass-bottom kayak tours.",
      },
    ],
    seoTitle: "Maldives Luxury Resorts & Honeymoon Packages from Dubai | ZAFRAH",
    seoDescription:
      "Book tailor-made Maldives overwater villa holidays, seaplane transfers, and romantic getaways from Dubai & UAE with ZAFRAH TOUR & TRAVELS.",
    keywords: ["Maldives Packages from Dubai", "Maldives Honeymoon UAE", "Luxury Maldives Resorts"],
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    country: "Switzerland",
    region: "Europe & Eurasia",
    tagline: "Alpine Peaks, Scenic Panoramic Trains & Lakeside Elegance",
    shortDescription:
      "Snow-crowned summits, emerald valleys, luxury chalet retreats, and world-renowned rail journeys through the Swiss Alps.",
    fullDescription:
      "From the lakeside promenades of Geneva and Zurich to the mountain majesty of Interlaken, Zermatt, and St. Moritz, Switzerland delivers timeless European serenity. ZAFRAH crafts seamless Schengen-ready itineraries combining first-class Swiss Travel Pass rail routes, private Mercedes transfers, and 5-star alpine hospitality.",
    image: "/images/dest-switzerland.jpg",
    gallery: ["/images/dest-switzerland.jpg", "/images/about-luxury.jpg", "/images/hero-travel.jpg"],
    bestTime: "May – October (Summer) & Dec – March (Snow)",
    flightFromDubai: "6h 45m Direct",
    currency: "CHF (Swiss Franc)",
    language: "German, French, Italian, English",
    startingPriceAed: 7450,
    startingPriceInr: 169500,
    startingPriceUsd: 2030,
    visaInfo: "Full Schengen tourist visa documentation & appointment assistance by ZAFRAH.",
    highlights: [
      "Glacier Express & GoldenPass Panoramic First-Class Rail",
      "Jungfraujoch Top of Europe & Mount Titlis Excursions",
      "Lake Lucerne, Interlaken & Zermatt Boutique Resorts",
      "Private Chauffeur Options for GCC Families",
    ],
    experiences: [
      {
        title: "Panoramic Alpine Rail",
        description:
          "Glide past dramatic gorges, glacier rivers, and stone viaducts in panoramic observation coaches.",
      },
      {
        title: "Interlaken & Jungfrau Peaks",
        description:
          "Cableway ascents to eternal snow peaks paired with serene lake cruises on Lake Brienz.",
      },
      {
        title: "Zurich, Lucerne & Geneva",
        description:
          "Fine watchmaking districts, lakeside promenades, and halal-friendly luxury dining recommendations.",
      },
    ],
    seoTitle: "Switzerland Tour Packages from Dubai & UAE | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Experience scenic Swiss Alps train journeys, Interlaken & Lucerne holidays, and Schengen visa support from Dubai with ZAFRAH TOUR & TRAVELS.",
    keywords: ["Switzerland Packages from Dubai", "Swiss Alps Family Holidays", "Schengen Visa Dubai"],
  },
  {
    slug: "turkey",
    name: "Turkey",
    country: "Republic of Türkiye",
    region: "Europe & Eurasia",
    tagline: "Imperial Istanbul, Cappadocia Skies & Aegean Coastlines",
    shortDescription:
      "Where East meets West—Bosphorus palaces, sunrise hot air balloons in Cappadocia, and Mediterranean boutique retreats.",
    fullDescription:
      "Turkey captivates travellers with extraordinary history, warm hospitality, and breathtaking landscapes. Cruise the Bosphorus between Europe and Asia in Istanbul, drift above Cappadocia's fairy chimneys at dawn, and unwind along Antalya or Bodrum's turquoise coasts—all curated with private guides and seamless domestic flights.",
    image: "/images/dest-turkey.jpg",
    gallery: ["/images/dest-turkey.jpg", "/images/about-luxury.jpg", "/images/hero-travel.jpg"],
    bestTime: "April – June & September – November",
    flightFromDubai: "4h 45m Direct",
    currency: "TRY (Turkish Lira)",
    language: "Turkish, English",
    startingPriceAed: 3650,
    startingPriceInr: 82900,
    startingPriceUsd: 995,
    visaInfo: "Turkey e-Visa and sticker visa guidance for UAE & GCC residents.",
    highlights: [
      "Cappadocia Sunrise Hot Air Balloon & Cave Hotel Stays",
      "Private Bosphorus Yacht Cruise & Ottoman Palaces",
      "Historic Sultanahmet, Grand Bazaar & Galata Gourmet Walks",
      "Antalya, Bodrum & Trabzon Highland Extensions",
    ],
    experiences: [
      {
        title: "Cappadocia Sunrise Flight",
        description:
          "Float gently over Goreme's sculpted valleys before returning to a luxury stone cave suite.",
      },
      {
        title: "Imperial Istanbul",
        description:
          "Private historian tours of Topkapi Palace, Hagia Sophia, and sunset cruising along the Bosphorus.",
      },
      {
        title: "Mediterranean & Black Sea Retreats",
        description:
          "Family-friendly villas in Bodrum, Antalya resorts, or lush green mountains in Trabzon.",
      },
    ],
    seoTitle: "Turkey Holiday Packages from Dubai | Istanbul & Cappadocia Tours",
    seoDescription:
      "Book curated Turkey tour packages from UAE featuring Istanbul Bosphorus cruises, Cappadocia balloon rides, and luxury cave hotels with ZAFRAH.",
    keywords: ["Turkey Tour Packages from Dubai", "Cappadocia Packages UAE", "Istanbul Family Holidays"],
  },
  {
    slug: "singapore",
    name: "Singapore",
    country: "Singapore",
    region: "Asia & Islands",
    tagline: "Garden Metropolis, Marina Bay Luxury & Sentosa Fun",
    shortDescription:
      "Futuristic architecture, lush botanical domes, Michelin-starred dining, and world-class family entertainment.",
    fullDescription:
      "Singapore combines effortless cleanliness, architectural innovation, and vibrant multicultural heritage. Ideal for UAE and GCC families seeking short-to-medium haul sophistication, our Singapore holidays feature Marina Bay Sands sky views, Sentosa Island resorts, Universal Studios VIP passes, and serene botanical experiences.",
    image: "/images/dest-singapore.jpg",
    gallery: ["/images/dest-singapore.jpg", "/images/about-luxury.jpg", "/images/dest-malaysia.jpg"],
    bestTime: "Year-Round (Feb – Aug ideal)",
    flightFromDubai: "7h 15m Direct",
    currency: "SGD (Singapore Dollar)",
    language: "English, Malay, Mandarin, Tamil",
    startingPriceAed: 4290,
    startingPriceInr: 97500,
    startingPriceUsd: 1168,
    visaInfo: "Singapore tourist visa support for nationalities requiring pre-entry clearance.",
    highlights: [
      "Gardens by the Bay Cloud Forest & Supertree Observatory",
      "Marina Bay Sands SkyPark & Orchard Road Luxury Shopping",
      "Sentosa Island, Universal Studios & S.E.A. Aquarium",
      "Night Safari & Halal-Friendly Culinary Trails",
    ],
    experiences: [
      {
        title: "Marina Bay & Futuristic Gardens",
        description:
          "Private evening illumination tours across the Supertree Grove and Helix waterfront.",
      },
      {
        title: "Sentosa Family Playground",
        description:
          "Express-pass access to Universal Studios, cable car rides, and tranquil beachfront resorts.",
      },
      {
        title: "Heritage & Culinary Quarters",
        description:
          "Explore Kampong Glam's Arab Street, Chinatown, and diverse halal fine dining spots.",
      },
    ],
    seoTitle: "Singapore Family Tour Packages from Dubai | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Plan an unforgettable Singapore holiday with Marina Bay stays, Sentosa attractions, and seamless visa support through ZAFRAH TOUR & TRAVELS.",
    keywords: ["Singapore Packages from Dubai", "Singapore Family Holidays UAE", "Sentosa Tours"],
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    country: "Malaysia",
    region: "Asia & Islands",
    tagline: "Twin Tower Skylines, Emerald Highlands & Langkawi Shores",
    shortDescription:
      "Vibrant Kuala Lumpur, cool misty Cameron Highlands, and idyllic island sanctuaries—tailored for GCC family comfort.",
    fullDescription:
      "Long cherished by UAE and GCC travellers for its warm hospitality, abundant halal cuisine, lush rainforests, and exceptional value luxury, Malaysia offers incredible diversity. Combine Kuala Lumpur's cosmopolitan skyline with Genting Highlands, Penang heritage, or Langkawi's tranquil Andaman beaches.",
    image: "/images/dest-malaysia.jpg",
    gallery: ["/images/dest-malaysia.jpg", "/images/dest-singapore.jpg", "/images/dest-bali.jpg"],
    bestTime: "Year-Round (West Coast Dec–Apr; East Coast May–Sep)",
    flightFromDubai: "7h 00m Direct",
    currency: "MYR (Malaysian Ringgit)",
    language: "Malay, English",
    startingPriceAed: 3390,
    startingPriceInr: 76900,
    startingPriceUsd: 923,
    visaInfo: "Visa-free entry for most GCC citizens & simple e-arrival guidance.",
    highlights: [
      "Kuala Lumpur Petronas Twin Towers & Bukit Bintang Luxury",
      "Langkawi Private Beach Resorts & Mangrove Island Hopping",
      "Genting & Cameron Highlands Tea Plantations",
      "100% Halal-Friendly Resorts & Private Chauffeur Vans",
    ],
    experiences: [
      {
        title: "Kuala Lumpur City & Highlands",
        description:
          "Skybridge views from the Petronas Towers paired with cool mountain escapes to Genting.",
      },
      {
        title: "Langkawi Archipelago Retreat",
        description:
          "Cable car rides over rainforest canopies and private sunset yacht sails around limestone islets.",
      },
      {
        title: "Cultural & Shopping Heritage",
        description:
          "Boutique malls, Batu Caves, and serene Islamic Arts Museum visits.",
      },
    ],
    seoTitle: "Malaysia Holiday Packages from UAE & GCC | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Explore Kuala Lumpur, Langkawi, and Genting Highlands with ZAFRAH TOUR & TRAVELS' family-friendly Malaysia holiday packages from Dubai.",
    keywords: ["Malaysia Tour Packages Dubai", "Langkawi Family Holidays", "Halal Friendly Malaysia Tours"],
  },
  {
    slug: "thailand",
    name: "Thailand",
    country: "Kingdom of Thailand",
    region: "Asia & Islands",
    tagline: "Emerald Limestone Bays, Golden Temples & Island Villas",
    shortDescription:
      "From Bangkok's riverside luxury and Chiang Mai's misty hills to Phuket and Krabi's dramatic Andaman coves.",
    fullDescription:
      "Thailand effortlessly pairs vibrant city sophistication with breathtaking tropical islands. Stay in private pool villas overlooking Phang Nga Bay, charter a luxury speedboat through the Phi Phi Islands, enjoy world-renowned Thai wellness spas, and explore Bangkok's sleek Chao Phraya waterfront.",
    image: "/images/dest-thailand.jpg",
    gallery: ["/images/dest-thailand.jpg", "/images/dest-bali.jpg", "/images/dest-maldives.jpg"],
    bestTime: "November – April",
    flightFromDubai: "6h 15m Direct",
    currency: "THB (Thai Baht)",
    language: "Thai, English",
    startingPriceAed: 3490,
    startingPriceInr: 79500,
    startingPriceUsd: 950,
    visaInfo: "Visa exemption or e-Visa assistance depending on passport nationality.",
    highlights: [
      "Phuket & Krabi Private Speedboat Island Hopping",
      "Bangkok Luxury Riverside Cruises & Rooftop Dining",
      "5-Star Cliffside Wellness Resorts in Koh Samui",
      "Ethical Elephant Sanctuaries & Chiang Mai Highlands",
    ],
    experiences: [
      {
        title: "Andaman Private Yachting",
        description:
          "Navigate emerald lagoons around Phi Phi, Maya Bay, and James Bond Island away from crowds.",
      },
      {
        title: "Bangkok Modern & Heritage",
        description:
          "Chao Phraya dinner cruises, Grand Palace tours, and luxury shopping at ICONSIAM.",
      },
      {
        title: "Tropical Wellness Sanctuaries",
        description:
          "World-class spa retreats and private pool villas designed for couples and families.",
      },
    ],
    seoTitle: "Thailand Tour Packages from Dubai | Phuket, Krabi & Bangkok",
    seoDescription:
      "Discover luxury Phuket, Krabi, Koh Samui, and Bangkok holiday packages from Dubai with ZAFRAH TOUR & TRAVELS.",
    keywords: ["Thailand Packages from Dubai", "Phuket Holiday Packages UAE", "Bangkok Krabi Tours"],
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Asia & Islands",
    tagline: "Lush Jungle Villas, Cliffside Sunsets & Spiritual Serenity",
    shortDescription:
      "Emerald rice terraces in Ubud, dramatic Uluwatu ocean cliffs, and tranquil private pool sanctuaries.",
    fullDescription:
      "Bali is a sanctuary of natural artistry and serene luxury. Wake up above misty Ubud valleys in a private infinity-pool villa, sail to Nusa Penida's turquoise coves, experience Balinese holistic wellness, and enjoy golden Indian Ocean sunsets from Seminyak or Uluwatu's clifftop lounges.",
    image: "/images/dest-bali.jpg",
    gallery: ["/images/dest-bali.jpg", "/images/dest-maldives.jpg", "/images/dest-thailand.jpg"],
    bestTime: "April – October",
    flightFromDubai: "9h 10m Direct",
    currency: "IDR (Indonesian Rupiah)",
    language: "Indonesian, Balinese, English",
    startingPriceAed: 4190,
    startingPriceInr: 95000,
    startingPriceUsd: 1140,
    visaInfo: "Visa on arrival / e-VOA guidance for UAE residents and GCC travellers.",
    highlights: [
      "Ubud Private Jungle Infinity Pool Villas",
      "Nusa Penida & Nusa Lembongan Private Boat Charters",
      "Uluwatu Cliffside Sunset & Cultural Performances",
      "Floating Breakfasts & Bespoke Honeymoon Setups",
    ],
    experiences: [
      {
        title: "Ubud Rainforest Retreat",
        description:
          "Private river-valley villas, Tegallalang rice terrace walks, and serene waterfall excursions.",
      },
      {
        title: "Nusa Penida & Southern Cliffs",
        description:
          "Discover Kelingking's dramatic coastline and relax at beach clubs along Nusa Dua.",
      },
      {
        title: "Holistic Wellness & Dining",
        description:
          "Bespoke flower baths, spa rituals, and scenic cliffside sunset dinners.",
      },
    ],
    seoTitle: "Bali Luxury Holidays & Honeymoon Packages from Dubai | ZAFRAH",
    seoDescription:
      "Book private Ubud pool villas, Nusa Penida island tours, and romantic Bali holidays from Dubai & UAE with ZAFRAH TOUR & TRAVELS.",
    keywords: ["Bali Packages from Dubai", "Bali Honeymoon UAE", "Ubud Luxury Villa Holidays"],
  },
  {
    slug: "qatar",
    name: "Qatar",
    country: "State of Qatar",
    region: "UAE & GCC",
    tagline: "Doha Architectural Icons, Desert Seas & Arabian Elegance",
    shortDescription:
      "Museums by I.M. Pei and Jean Nouvel, Souq Waqif's vibrant alleys, Pearl-Qatar luxury, and Inland Sea dunes.",
    fullDescription:
      "Just a 65-minute flight from Dubai, Doha shines as one of the Middle East's premier luxury city breaks. Marvel at the Museum of Islamic Art and National Museum of Qatar, stroll Lusail Marina and Katara Cultural Village, dine beside Souq Waqif, and venture south where golden dunes meet the Inland Sea.",
    image: "/images/dest-qatar.jpg",
    gallery: ["/images/dest-qatar.jpg", "/images/dest-dubai.jpg", "/images/dest-saudi.jpg"],
    bestTime: "October – April",
    flightFromDubai: "1h 05m Direct",
    currency: "QAR (Qatari Riyal)",
    language: "Arabic, English",
    startingPriceAed: 1980,
    startingPriceInr: 44900,
    startingPriceUsd: 539,
    visaInfo: "Hayya / GCC visa-free & e-visa facilitation for international travellers.",
    highlights: [
      "Museum of Islamic Art & National Museum of Qatar",
      "Traditional Dhow Cruise along Doha Corniche",
      "Souq Waqif Heritage Walks & The Pearl-Qatar",
      "Khor Al Adaid Inland Sea Luxury Desert Safari",
    ],
    experiences: [
      {
        title: "Doha Cultural Waterfront",
        description:
          "Guided architectural tours of world-renowned museums and serene twilight dhow cruises.",
      },
      {
        title: "Inland Sea Dune Adventure",
        description:
          "Traverse towering desert dunes to Khor Al Adaid, where the Arabian Gulf meets the desert.",
      },
      {
        title: "Lusail & Msheireb Downtown",
        description:
          "Stay in 5-star design hotels steps away from luxury boutiques and fine Arabian dining.",
      },
    ],
    seoTitle: "Qatar & Doha Weekend Luxury Packages from Dubai | ZAFRAH",
    seoDescription:
      "Plan seamless Doha weekend getaways, GCC luxury stays, and desert sea excursions with ZAFRAH TOUR & TRAVELS.",
    keywords: ["Qatar Packages from Dubai", "Doha Luxury Tours", "GCC Travel Agency"],
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    country: "Kingdom of Saudi Arabia",
    region: "UAE & GCC",
    tagline: "Ancient AlUla Canyons, Red Sea Sanctuaries & Riyadh Horizons",
    shortDescription:
      "Discover UNESCO-listed Hegra in AlUla, ultra-luxury Red Sea resorts, Diriyah heritage, and cosmopolitan Riyadh.",
    fullDescription:
      "Saudi Arabia is unveiling some of the world's most extraordinary new luxury destinations. From the Nabataean sandstone tombs of AlUla and mirror-clad Maraya hall to pristine Red Sea island sanctuaries, historic Diriyah, and Jeddah's coastal charm, ZAFRAH curates bespoke KSA journeys and seamless GCC multi-stop trips.",
    image: "/images/dest-saudi.jpg",
    gallery: ["/images/dest-saudi.jpg", "/images/dest-qatar.jpg", "/images/about-luxury.jpg"],
    bestTime: "October – April",
    flightFromDubai: "1h 50m – 3h 00m Direct",
    currency: "SAR (Saudi Riyal)",
    language: "Arabic, English",
    startingPriceAed: 3850,
    startingPriceInr: 87500,
    startingPriceUsd: 1048,
    visaInfo: "Saudi tourist e-Visa & GCC resident visa assistance arranged by our specialists.",
    highlights: [
      "AlUla Hegra UNESCO Archaeological Wonders & Desert Resorts",
      "Riyadh Boulevard, Kingdom Centre & Historic Diriyah",
      "Red Sea Ultra-Luxury Coastal & Island Retreats",
      "Jeddah Al-Balad Heritage & Corniche Escapes",
    ],
    experiences: [
      {
        title: "AlUla Canyon & Stargazing",
        description:
          "Stay in canyon-carved luxury resorts with private heritage guides through Hegra and Elephant Rock.",
      },
      {
        title: "Diriyah & Riyadh Heritage",
        description:
          "Explore At-Turaif's mud-brick palaces paired with contemporary Riyadh fine dining.",
      },
      {
        title: "Red Sea Coral Sanctuaries",
        description:
          "Pristine turquoise lagoons and sustainable luxury resorts along Saudi Arabia's western coast.",
      },
    ],
    seoTitle: "Saudi Arabia Luxury Tours | AlUla & Riyadh Packages from UAE",
    seoDescription:
      "Explore AlUla, Diriyah, Riyadh, and Red Sea resorts with bespoke Saudi Arabia holiday packages from ZAFRAH TOUR & TRAVELS.",
    keywords: ["AlUla Tour Packages", "Saudi Arabia Holidays from Dubai", "GCC Travel Services"],
  },
  {
    slug: "azerbaijan",
    name: "Azerbaijan",
    country: "Republic of Azerbaijan",
    region: "Europe & Eurasia",
    tagline: "Caspian Skylines, Caucasian Peaks & Silk Road Heritage",
    shortDescription:
      "Baku's illuminated Flame Towers, UNESCO Old City alleys, and green Caucasus mountain resorts just 3 hours from Dubai.",
    fullDescription:
      "A quick 3-hour direct flight from Dubai and major GCC hubs, Azerbaijan offers European-style boulevards, dramatic Caucasus mountain landscapes in Gabala and Shahdag, and rich Silk Road culture. ZAFRAH crafts effortless family and couple packages with private drivers, boutique city hotels, and alpine spa resorts.",
    image: "/images/dest-azerbaijan.jpg",
    gallery: ["/images/dest-azerbaijan.jpg", "/images/dest-turkey.jpg", "/images/dest-switzerland.jpg"],
    bestTime: "April – October (Mild & Lush) & Dec – Feb (Ski)",
    flightFromDubai: "2h 55m Direct",
    currency: "AZN (Azerbaijani Manat)",
    language: "Azerbaijani, Russian, English",
    startingPriceAed: 2350,
    startingPriceInr: 53500,
    startingPriceUsd: 640,
    visaInfo: "Fast ASAN e-Visa processing for UAE residents and GCC nationals.",
    highlights: [
      "Baku Flame Towers, Heydar Aliyev Center & Caspian Boulevard",
      "Icherisheher UNESCO Walled Old City & Shirvanshahs' Palace",
      "Gabala & Shahdag Caucasus Mountain Cable Cars",
      "Gobustan Petroglyphs & Mud Volcanoes Day Tours",
    ],
    experiences: [
      {
        title: "Modern & Historic Baku",
        description:
          "Contrast Zaha Hadid's sweeping Heydar Aliyev Center with centuries-old Silk Road caravanserais.",
      },
      {
        title: "Gabala & Shahdag Alps",
        description:
          "Breathe crisp Caucasus mountain air, ride alpine coasters, and unwind at luxury highland resorts.",
      },
      {
        title: "Caspian Culinary Delights",
        description:
          "Enjoy saffron pilaf, fresh sturgeon, and tea service overlooking Baku Bay.",
      },
    ],
    seoTitle: "Azerbaijan & Baku Tour Packages from Dubai | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Book quick 4 to 6-day Baku, Gabala, and Shahdag Azerbaijan tour packages from Dubai & UAE with e-visa assistance from ZAFRAH.",
    keywords: ["Baku Tour Packages from Dubai", "Azerbaijan Family Holidays UAE", "Shahdag Tours"],
  },
  {
    slug: "kashmir",
    name: "Kashmir",
    country: "India",
    region: "India",
    tagline: "Dal Lake Shikaras, Himalayan Snow Peaks & Mughal Gardens",
    shortDescription:
      "Serene houseboats on Dal Lake, Gulmarg alpine cable cars, saffron meadows in Pampore, and lush Pahalgam pine valleys.",
    fullDescription:
      "Celebrated as Paradise on Earth, Kashmir blends alpine grandeur with timeless Kashmiri warmth. Glide across mirror-still Dal Lake in a carved walnut-wood shikara, ride the high-altitude Gulmarg Gondola above snow-draped peaks, stroll historic Mughal gardens, and unwind in heritage boutique hotels—ideal for UAE & GCC families and Indian holidaymakers alike.",
    image: "/images/dest-kashmir.jpg",
    gallery: ["/images/dest-kashmir.jpg", "/images/dest-rajasthan.jpg", "/images/dest-kerala.jpg"],
    bestTime: "March – October (Lush & Blossoms) & Dec – Feb (Snow)",
    flightFromDubai: "4h 30m via Delhi / Mumbai",
    currency: "INR (Indian Rupee)",
    language: "Kashmiri, Urdu, Hindi, English",
    startingPriceAed: 2850,
    startingPriceInr: 64900,
    startingPriceUsd: 776,
    visaInfo: "30-day & 1-year Indian e-Tourist Visa assistance available for UAE & GCC residents.",
    highlights: [
      "Luxury Deluxe Houseboat Stay & Sunset Shikara on Dal Lake",
      "Gulmarg Gondola Phase I & II Himalayan Cable Car",
      "Pahalgam Betaab Valley & Lidder River Riverside Walks",
      "Shalimar Bagh, Nishat Bagh & Srinagar Heritage Crafts",
    ],
    experiences: [
      {
        title: "Dal Lake Shikara & Houseboats",
        description:
          "Wake up amidst floating lotus gardens with private shikara cruises and traditional Kashmiri kahwa hospitality.",
      },
      {
        title: "Gulmarg Alpine Heights",
        description:
          "Ascend above pine forests to Apharwat Peak for panoramic Himalayan vistas and winter snow sports.",
      },
      {
        title: "Pahalgam & Sonmarg Valleys",
        description:
          "Private chauffeured drives through glacier rivers, saffron fields, and peaceful alpine meadows.",
      },
    ],
    seoTitle: "Kashmir Tour Packages from Dubai & India | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Explore curated Kashmir luxury tour packages covering Srinagar Dal Lake houseboats, Gulmarg Gondola, and Pahalgam valleys with ZAFRAH TOUR & TRAVELS.",
    keywords: ["Kashmir Tour Packages", "India Holiday Packages", "Srinagar Gulmarg Tours"],
  },
  {
    slug: "kerala",
    name: "Kerala",
    country: "India",
    region: "India",
    tagline: "Emerald Backwaters, Misty Munnar Tea Hills & Ayurvedic Serenity",
    shortDescription:
      "Private luxury houseboats in Alleppey, rolling tea estates in Munnar, spice sanctuaries, and peaceful Arabian Sea resorts.",
    fullDescription:
      "Just a direct 3 hour 45 minute flight from Dubai, Kerala—God's Own Country—offers lush tropical calm without long-haul fatigue. Drift through palm-lined Alleppey lagoons aboard a private luxury kettuvallam houseboat, breathe crisp mountain air amidst Munnar's emerald tea gardens, and rejuvenate at heritage Ayurvedic coastal resorts in Kovalam or Kumarakom.",
    image: "/images/dest-kerala.jpg",
    gallery: ["/images/dest-kerala.jpg", "/images/dest-kashmir.jpg", "/images/dest-taj.jpg"],
    bestTime: "September – March",
    flightFromDubai: "3h 45m Direct (COK / TRV)",
    currency: "INR (Indian Rupee)",
    language: "Malayalam, English, Hindi",
    startingPriceAed: 2490,
    startingPriceInr: 56500,
    startingPriceUsd: 678,
    visaInfo: "Indian e-Visa guidance for international/GCC visitors; visa-free for Indian citizens.",
    highlights: [
      "Private Luxury AC Houseboat Cruise in Alleppey Backwaters",
      "Munnar Cloud-Capped Tea Estates & Eravikulam Hills",
      "Thekkady Spice Plantations & Periyar Wildlife Lake",
      "Fort Kochi Heritage & Kumarakom Luxury Lakeside Resorts",
    ],
    experiences: [
      {
        title: "Private Backwater Houseboat",
        description:
          "Overnight cruise along serene coconut-fringed canals with freshly prepared regional coastal cuisine on board.",
      },
      {
        title: "Munnar Tea Highlands",
        description:
          "Boutique hillside resorts overlooking misty tea plantations, cascading waterfalls, and spice valleys.",
      },
      {
        title: "Ayurveda & Coastal Wellness",
        description:
          "Authentic Kerala Ayurvedic therapies and tranquil beachfront retreats tailored for families and couples.",
      },
    ],
    seoTitle: "Kerala Backwaters & Munnar Tour Packages | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Book bespoke Kerala tour packages featuring private Alleppey houseboats, Munnar hill resorts, and direct flights from Dubai & GCC with ZAFRAH.",
    keywords: ["Kerala Tour Packages", "Kerala Packages from Dubai", "Alleppey Houseboat Holidays"],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    country: "India",
    region: "India",
    tagline: "Royal Palaces, Lake Pichola Majesty & Golden Desert Forts",
    shortDescription:
      "Jaipur's Pink City palaces, Udaipur's floating white marble lakeside retreats, and Jodhpur's historic desert citadels.",
    fullDescription:
      "Step into living royal history across Rajasthan. Stay in heritage palace hotels overlooking Udaipur's shimmering Lake Pichola, ascend Jaipur's Amber Fort with private historians, explore Jodhpur's imposing Mehrangarh Citadel, and enjoy sunset dunes in Jaisalmer—curated with private chauffeurs and luxury hospitality.",
    image: "/images/dest-rajasthan.jpg",
    gallery: ["/images/dest-rajasthan.jpg", "/images/dest-taj.jpg", "/images/dest-kerala.jpg"],
    bestTime: "October – March",
    flightFromDubai: "3h 25m Direct to Jaipur (JAI)",
    currency: "INR (Indian Rupee)",
    language: "Hindi, Rajasthani, English",
    startingPriceAed: 3390,
    startingPriceInr: 76900,
    startingPriceUsd: 923,
    visaInfo: "Indian e-Tourist Visa guidance for international & UAE residents.",
    highlights: [
      "Udaipur Lake Pichola Boat Cruises & City Palace",
      "Jaipur Amber Fort, Hawa Mahal & Royal Jewellery Bazaars",
      "Jodhpur Mehrangarh Fort & Blue City Heritage Walks",
      "Luxury Heritage Haveli & Palace Hotel Stays",
    ],
    experiences: [
      {
        title: "Lake Pichola Royal Evenings",
        description:
          "Private sunset cruises past Udaipur's marble Lake Palace and illuminated lakeside ghats.",
      },
      {
        title: "Pink City Heritage Architecture",
        description:
          "Guided private explorations of Amber Fort, Jantar Mantar, and artisan block-printing ateliers.",
      },
      {
        title: "Heritage Palace Hospitality",
        description:
          "Handpicked royal palaces and boutique courtyards delivering regal Indian service.",
      },
    ],
    seoTitle: "Rajasthan Royal Heritage & Udaipur Tours | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Experience Udaipur, Jaipur, and Jodhpur royal palaces with ZAFRAH TOUR & TRAVELS' bespoke Rajasthan luxury tour packages.",
    keywords: ["Rajasthan Tour Packages", "Udaipur Jaipur Luxury Tours", "India Heritage Holidays"],
  },
  {
    slug: "golden-triangle-india",
    name: "Delhi & Agra",
    country: "India",
    region: "India",
    tagline: "Taj Mahal Sunrise Wonder, Imperial Capitals & Cultural Grandeur",
    shortDescription:
      "Witness the marble Taj Mahal at dawn, explore Old & New Delhi monuments, and pair effortlessly with Jaipur's royal forts.",
    fullDescription:
      "India's iconic Golden Triangle links New Delhi's grand avenues and Mughal heritage with Agra's timeless Taj Mahal and Jaipur's royal palaces. Ideal for first-time international guests and short luxury cultural breaks from Dubai and the GCC, every leg runs smoothly via private executive vehicles and 5-star hospitality.",
    image: "/images/dest-taj.jpg",
    gallery: ["/images/dest-taj.jpg", "/images/dest-rajasthan.jpg", "/images/dest-kashmir.jpg"],
    bestTime: "October – March",
    flightFromDubai: "3h 20m Direct to Delhi (DEL)",
    currency: "INR (Indian Rupee)",
    language: "Hindi, English, Urdu",
    startingPriceAed: 2690,
    startingPriceInr: 61000,
    startingPriceUsd: 732,
    visaInfo: "Indian e-Tourist Visa guidance for UAE & GCC passport holders.",
    highlights: [
      "Private Sunrise Guided Tour of the Taj Mahal & Agra Fort",
      "Old Delhi Heritage, Humayun's Tomb & Qutub Minar",
      "Seamless Yamuna Expressway Drive to Agra & Jaipur",
      "5-Star Luxury Hotels with Private Chauffeur Service",
    ],
    experiences: [
      {
        title: "Taj Mahal at First Light",
        description:
          "Priority early morning entry to witness white marble glowing pink and gold beside reflecting pools.",
      },
      {
        title: "Imperial Delhi Contrasts",
        description:
          "Discover Mughal sandstone mosques, Lutyens' tree-lined boulevards, and curated culinary walks.",
      },
      {
        title: "Fatehpur Sikri & Jaipur Link",
        description:
          "Explore Akbar's sandstone capital en route to Jaipur's royal pink palaces.",
      },
    ],
    seoTitle: "India Golden Triangle & Taj Mahal Packages | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Explore Delhi, Agra's Taj Mahal, and Jaipur on our luxury India Golden Triangle tour packages from Dubai, UAE & India.",
    keywords: ["Golden Triangle India Package", "Taj Mahal Tour from Dubai", "India Luxury Tours"],
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
