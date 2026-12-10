export interface SeoLandingData {
  slug: string;
  badge: string;
  h1: string;
  subtitle: string;
  heroImage: string;
  introHeading: string;
  introParagraphs: string[];
  keyOfferings: Array<{
    title: string;
    description: string;
  }>;
  highlights: string[];
  relatedPackagesSlugs: string[];
  relatedDestinationsSlugs: string[];
  faqs: Array<{ question: string; answer: string }>;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export const seoLandingPages: Record<string, SeoLandingData> = {
  "dubai-holiday-packages": {
    slug: "dubai-holiday-packages",
    badge: "Dubai Holiday Specialists",
    h1: "Dubai Holiday Packages Tailored for Luxury & Discovery",
    subtitle:
      "Handcrafted 4-star and 5-star Dubai staycations and inbound holiday packages featuring private transfers, Marina yacht charters, Burj Khalifa VIP access, and Arabian desert safaris.",
    heroImage: "/images/dest-dubai.jpg",
    introHeading: "Experience Dubai with a Dedicated Local Concierge",
    introParagraphs: [
      "Whether you are flying into Dubai International Airport for a long-awaited family vacation or escaping for a long weekend from across the GCC, ZAFRAH TOUR & TRAVELS designs bespoke Dubai holiday packages around your preferred neighbourhood and pace.",
      "From Downtown Dubai icons and Palm Jumeirah beachfront resorts to curated Abu Dhabi day excursions, every itinerary includes trusted chauffeur pickups and clear, upfront pricing.",
    ],
    keyOfferings: [
      {
        title: "5-Star Beachfront & Downtown Stays",
        description: "Preferred contracting at Palm Jumeirah, JBR, Downtown Boulevard, and Dubai Creek Harbour resorts.",
      },
      {
        title: "Private Yachts & Desert Conservation",
        description: "Sunset yacht charters and heritage desert camps curated away from crowded tourist routes.",
      },
      {
        title: "Seamless UAE Visa & Airport Meet",
        description: "30-day & 60-day UAE tourist visa guidance paired with DXB/DWC executive airport pickups.",
      },
    ],
    highlights: [
      "Customizable 3 to 10-night Dubai & UAE itineraries",
      "Family-friendly Yas Island & Dubai Parks add-ons",
      "Private chauffeur sedans & Mercedes V-Class vans",
      "24/7 WhatsApp concierge throughout your stay",
    ],
    relatedPackagesSlugs: ["dubai-luxury-holiday", "dubai-city-escape"],
    relatedDestinationsSlugs: ["dubai", "abu-dhabi"],
    faqs: [
      {
        question: "What is included in ZAFRAH's Dubai holiday packages?",
        answer:
          "Our standard Dubai packages include handpicked hotel accommodation with breakfast, private airport transfers, guided city tours, Burj Khalifa access, desert safari, and Marina dhow or yacht experiences.",
      },
      {
        question: "Can you add UAE tourist visas to a Dubai package?",
        answer:
          "Yes, we provide 30-day and 60-day UAE tourist visa assistance alongside hotel and tour arrangements for international visitors.",
      },
    ],
    seoTitle: "Dubai Holiday Packages 2026 | Luxury UAE Tours | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Discover bespoke Dubai holiday packages with 5-star hotels, private Marina yachting, Burj Khalifa VIP tickets, and desert safaris from ZAFRAH TOUR & TRAVELS.",
    keywords: ["Dubai Holiday Packages", "Dubai Travel Agency", "Dubai Luxury Tours", "UAE Holiday Packages"],
  },
  "uae-tour-packages": {
    slug: "uae-tour-packages",
    badge: "UAE Tour & Travel Services",
    h1: "UAE Tour Packages & Comprehensive UAE Travel Services",
    subtitle:
      "Explore all seven emirates—from Dubai's futuristic skyline and Abu Dhabi's cultural islands to Ras Al Khaimah's Jebel Jais peaks and Fujairah's Indian Ocean coast.",
    heroImage: "/images/dest-abudhabi.jpg",
    introHeading: "Curated Journeys Across Dubai, Abu Dhabi & Beyond",
    introParagraphs: [
      "The United Arab Emirates offers extraordinary diversity within easy chauffeured reach. Combine the glamour of Downtown Dubai with Abu Dhabi's Sheikh Zayed Grand Mosque and Louvre, then unwind in Ras Al Khaimah mountain resorts or Al Ain oasis gardens.",
      "ZAFRAH TOUR & TRAVELS delivers complete UAE travel services for inbound guests, corporate delegations, and resident families seeking stress-free staycations.",
    ],
    keyOfferings: [
      {
        title: "Multi-Emirate Itineraries",
        description: "Seamless Dubai + Abu Dhabi + Ras Al Khaimah combinations with private inter-emirate transfers.",
      },
      {
        title: "Inbound Group & MICE Support",
        description: "Hotel blocks, luxury coaches, gala desert dinners, and bilingual licensed guides.",
      },
      {
        title: "Outbound Ticketing from DXB & AUH",
        description: "Complete international flight booking, travel insurance, and global visa support for UAE residents.",
      },
    ],
    highlights: [
      "Private Abu Dhabi full-day architectural & museum tours",
      "Hatta Mountain, Khorfakkan & Jebel Jais nature escapes",
      "Executive fleet transfers across DXB, AUH, and SHJ airports",
      "Dedicated corporate and family account specialists",
    ],
    relatedPackagesSlugs: ["dubai-luxury-holiday", "dubai-city-escape"],
    relatedDestinationsSlugs: ["dubai", "abu-dhabi"],
    faqs: [
      {
        question: "Can I combine Dubai and Abu Dhabi in one UAE tour package?",
        answer:
          "Yes. Most of our UAE itineraries pair 3–4 nights in Dubai with 1–2 nights in Abu Dhabi or a private full-day chauffeur excursion covering Sheikh Zayed Grand Mosque, Qasr Al Watan, and Yas Island.",
      },
    ],
    seoTitle: "UAE Tour Packages & UAE Travel Services | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Plan multi-emirate UAE tour packages across Dubai, Abu Dhabi, and Ras Al Khaimah with ZAFRAH TOUR & TRAVELS' full-service UAE travel desk.",
    keywords: ["UAE Tour Packages", "UAE Travel Services", "Abu Dhabi Tours", "Dubai Travel Agency"],
  },
  "international-tours-from-uae": {
    slug: "international-tours-from-uae",
    badge: "Outbound Holidays from UAE",
    h1: "International Tours from UAE & GCC Hubs",
    subtitle:
      "Fly direct from Dubai, Abu Dhabi, or Sharjah to the Maldives, Switzerland, Turkey, Singapore, Malaysia, Thailand, Bali, and Azerbaijan with full flight and visa coordination.",
    heroImage: "/images/hero-travel.jpg",
    introHeading: "Seamless Outbound Holidays Engineered for UAE Travellers",
    introParagraphs: [
      "Planning an international vacation from the UAE should be inspiring, not exhausting. ZAFRAH pairs optimal Emirates, Etihad, flydubai, and partner airline routings with vetted hotels, private drivers, and visa readiness.",
      "Whether departing during UAE National Day, Eid breaks, winter holidays, or summer school vacations, our advisors design smooth itineraries with zero guesswork.",
    ],
    keyOfferings: [
      {
        title: "Short-Haul Weekend Gems",
        description: "Quick 3 to 5-day escapes to Baku, Doha, AlUla, and the Maldives.",
      },
      {
        title: "European & Alpine Journeys",
        description: "Switzerland panoramic rail tours and Schengen visa preparation from Dubai.",
      },
      {
        title: "Southeast Asia Family Circuits",
        description: "Halal-friendly, kid-focused itineraries in Singapore, Malaysia, Thailand, and Bali.",
      },
    ],
    highlights: [
      "Departures tailored to DXB, AUH, and SHJ flight schedules",
      "Schengen, UK, Turkey, and Singapore visa file support",
      "Private airport transfers & curated daily excursions",
      "Transparent AED/USD package pricing",
    ],
    relatedPackagesSlugs: [
      "maldives-romantic-getaway",
      "switzerland-scenic-experience",
      "turkey-cultural-journey",
      "singapore-family-holiday",
    ],
    relatedDestinationsSlugs: ["maldives", "switzerland", "turkey", "singapore", "azerbaijan"],
    faqs: [
      {
        question: "Do international tour packages from UAE include flights?",
        answer:
          "Our base package rates cover hotels, transfers, and sightseeing so you retain flexibility over cabin class and airline loyalty programs. We bundle live Emirates, Etihad, or partner airfares into one clear quote upon enquiry.",
      },
    ],
    seoTitle: "International Tours from UAE & Dubai | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Explore curated international tour packages from Dubai & UAE to Switzerland, Maldives, Turkey, Singapore, Bali, and Baku with ZAFRAH.",
    keywords: ["International Tours from UAE", "Holiday Packages from Dubai", "GCC Travel Agency"],
  },
  "family-holiday-packages": {
    slug: "family-holiday-packages",
    badge: "Family Travel Specialists",
    h1: "Family Holiday Packages Crafted for Comfort & Togetherness",
    subtitle:
      "Thoughtfully paced international and UAE family vacations featuring connecting suites, halal-friendly resorts, theme park access, and private family vehicles.",
    heroImage: "/images/dest-singapore.jpg",
    introHeading: "Stress-Free Journeys for Parents, Kids & Grandparents",
    introParagraphs: [
      "Great family holidays leave room to breathe. Rather than rushing from hotel to hotel, ZAFRAH designs balanced itineraries with spacious family suites, private MPV transfers, and attractions every generation enjoys.",
      "From Sentosa Island and Universal Studios in Singapore to Switzerland's snow peaks and Langkawi's tranquil beaches, every detail is vetted for family comfort.",
    ],
    keyOfferings: [
      {
        title: "Connecting Rooms & Private Villas",
        description: "Verified family room configurations and multi-bedroom villas in Bali, Maldives, and Dubai.",
      },
      {
        title: "Private Chauffeur Minivans",
        description: "Door-to-door Mercedes V-Class and luxury MPV transfers accommodating strollers and luggage.",
      },
      {
        title: "Halal-Friendly & Kid-Approved",
        description: "Curated resorts with kids clubs, accessible halal dining, and relaxed sightseeing hours.",
      },
    ],
    highlights: [
      "Singapore, Malaysia, Switzerland & Turkey family favorites",
      "Skip-the-line theme park & cable car passes",
      "Flexible pacing around school holidays & Eid breaks",
      "24/7 travel support for peace of mind",
    ],
    relatedPackagesSlugs: [
      "singapore-family-holiday",
      "switzerland-scenic-experience",
      "malaysia-explorer-package",
    ],
    relatedDestinationsSlugs: ["singapore", "switzerland", "malaysia", "dubai"],
    faqs: [
      {
        question: "Can ZAFRAH arrange connecting rooms or private multi-bedroom villas?",
        answer:
          "Yes. When you share your family size and children's ages, we prioritize hotels and resorts offering guaranteed connecting rooms, two-bedroom suites, or private pool villas.",
      },
    ],
    seoTitle: "Family Holiday Packages from Dubai & GCC | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Book stress-free family holiday packages to Singapore, Switzerland, Malaysia, Turkey, and Dubai with connecting suites and private transfers.",
    keywords: ["Family Holiday Packages", "Dubai Family Travel Agency", "GCC Family Holidays"],
  },
  "international-flight-booking": {
    slug: "international-flight-booking",
    badge: "Global Air Ticketing Desk",
    h1: "International Flight Booking & Executive Fare Concierge",
    subtitle:
      "Personalized Economy, Premium Economy, Business, and First-Class airfare solutions connecting Dubai, UAE, and GCC hubs to the world.",
    heroImage: "/images/about-luxury.jpg",
    introHeading: "Smarter Routings, Seamless Connections & Human Support",
    introParagraphs: [
      "Complex multi-city itineraries, group seat blocks, and last-minute schedule changes demand more than automated search engines. ZAFRAH's flight specialists evaluate airline alliances, layover comfort, baggage allowances, and flexible fare rules on your behalf.",
      "Whether booking a family vacation to Kuala Lumpur, a corporate route between Dubai and Riyadh, or First-Class travel to Zurich and London, you enjoy direct human support from reservation through return.",
    ],
    keyOfferings: [
      {
        title: "Business & First-Class Curation",
        description: "Optimal cabin layouts, lounge access guidance, and multi-carrier fare combinations.",
      },
      {
        title: "Multi-City & Stopover Planning",
        description: "Effortless Dubai stopovers, European open-jaw flights, and island-hopping connections.",
      },
      {
        title: "Corporate & Group Ticketing",
        description: "Coordinated seat assignments and flexible date-change options for teams and families.",
      },
    ],
    highlights: [
      "Access to leading GCC & international flagship carriers",
      "Pre-reserved family & preferred cabin seating",
      "Proactive flight schedule monitoring & rebooking help",
      "Direct WhatsApp & phone ticketing assistance",
    ],
    relatedPackagesSlugs: ["switzerland-scenic-experience", "maldives-romantic-getaway"],
    relatedDestinationsSlugs: ["dubai", "switzerland", "maldives", "qatar"],
    faqs: [
      {
        question: "How do I request flight options through ZAFRAH?",
        answer:
          "Send your departure city, destination, travel dates, and preferred cabin class via our enquiry form or WhatsApp. Our ticketing specialists respond with curated flight options and transparent fare conditions.",
      },
    ],
    seoTitle: "International Flight Booking Dubai & UAE | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Consult ZAFRAH TOUR & TRAVELS for international flight booking, Business & First-Class fares, multi-city routes, and corporate air ticketing from UAE & GCC.",
    keywords: ["International Flight Booking", "Dubai Flight Ticketing", "Business Class Flights UAE"],
  },
  "india-tour-packages": {
    slug: "india-tour-packages",
    badge: "India Holiday Specialists",
    h1: "India Tour Packages: Kashmir, Kerala, Rajasthan & Taj Mahal",
    subtitle:
      "Curated Indian luxury holidays in both INR and AED—covering Dal Lake houseboats in Kashmir, Kerala backwater retreats, royal Rajasthan palaces, and Golden Triangle heritage.",
    heroImage: "/images/dest-taj.jpg",
    introHeading: "Seamless Indian Journeys for Families, Couples & UAE Visitors",
    introParagraphs: [
      "Whether travelling domestically across India or flying direct from Dubai, Abu Dhabi, Doha, or Riyadh, ZAFRAH TOUR & TRAVELS crafts deeply comfortable Indian itineraries with vetted 4-star and 5-star properties, private chauffeurs, and transparent INR/AED pricing.",
      "From Kashmir's snow-draped valleys and Kerala's serene coconut-fringed backwaters to Udaipur's lakeside palaces and sunrise at the Taj Mahal, every route is paced for effortless discovery.",
    ],
    keyOfferings: [
      {
        title: "Kashmir & Kerala Nature",
        description: "Deluxe Dal Lake houseboats, Gulmarg Gondola rides, Munnar tea estates, and private Alleppey cruises.",
      },
      {
        title: "Royal Heritage & Taj Mahal",
        description: "Sunrise Taj Mahal tours paired with Jaipur, Jodhpur, and Udaipur heritage palace hospitality.",
      },
      {
        title: "UAE–India Flights & e-Visa",
        description: "Direct DXB/AUH flights to Delhi, Mumbai, Cochin, Jaipur & Srinagar plus Indian e-Visa support.",
      },
    ],
    highlights: [
      "Dual INR (₹) and AED pricing tailored for India & UAE travellers",
      "Private executive sedans, SUVs & family Innova Crysta vehicles",
      "Halal-friendly & regional gourmet dining options",
      "24/7 WhatsApp concierge before and throughout your trip",
    ],
    relatedPackagesSlugs: [
      "kashmir-paradise-escape",
      "kerala-backwaters-retreat",
      "rajasthan-royal-heritage",
      "india-golden-triangle-luxury",
    ],
    relatedDestinationsSlugs: ["kashmir", "kerala", "rajasthan", "golden-triangle-india"],
    faqs: [
      {
        question: "Can I view and request Indian tour package quotes in both INR and AED?",
        answer:
          "Yes. Use our sitewide currency switcher in the header or on any package page to toggle seamlessly between Indian Rupees (₹ INR), UAE Dirhams (AED), and US Dollars ($ USD).",
      },
      {
        question: "Do you arrange Indian e-Tourist Visas for UAE residents and GCC nationals?",
        answer:
          "Yes. Our visa assistance team prepares Indian e-Tourist Visa documentation, flight alignments, and hotel confirmations for international travellers arriving from Dubai and GCC countries.",
      },
    ],
    seoTitle: "India Tour Packages: Kashmir, Kerala & Rajasthan | ZAFRAH TOUR & TRAVELS",
    seoDescription:
      "Book bespoke India holiday packages including Kashmir, Kerala backwaters, Rajasthan palaces, and the Golden Triangle in INR or AED with ZAFRAH TOUR & TRAVELS.",
    keywords: ["India Tour Packages", "Kashmir Packages", "Kerala Backwaters", "Rajasthan Heritage Tours"],
  },
};
