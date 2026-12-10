export interface TravelService {
  slug: string;
  title: string;
  shortTitle: string;
  iconName:
    | "Plane"
    | "Luggage"
    | "FileCheck2"
    | "Building2"
    | "Briefcase"
    | "Users"
    | "Heart"
    | "Compass"
    | "CarFront"
    | "ShieldCheck";
  summary: string;
  description: string;
  features: string[];
  idealFor: string;
}

export const travelServices: TravelService[] = [
  {
    slug: "international-flight-booking",
    title: "International Flight Booking",
    shortTitle: "Flight Booking",
    iconName: "Plane",
    summary:
      "Seamless Economy, Business, and First-Class air ticketing across leading global and Middle Eastern carriers.",
    description:
      "From Emirates, Etihad, and Qatar Airways to European and Asian flagship airlines, our ticketing specialists source optimal routings, flexible fare classes, multi-city itineraries, and preferred seat assignments.",
    features: [
      "Multi-city & round-the-world route optimization",
      "Business & First-Class fare consultation",
      "Flexible change-ready & family seating support",
      "24/7 schedule monitoring & rebooking assistance",
    ],
    idealFor: "Individual flyers, families & corporate executives",
  },
  {
    slug: "holiday-packages",
    title: "Holiday Packages",
    shortTitle: "Holiday Packages",
    iconName: "Luggage",
    summary:
      "Tailor-made international and UAE tour packages combining luxury hotels, curated sightseeing, and private transfers.",
    description:
      "Every ZAFRAH holiday is crafted around your pace, preferences, and travel dates—whether you desire an overwater Maldives sanctuary, an alpine Swiss rail tour, or a sun-soaked Mediterranean escape.",
    features: [
      "Customizable day-by-day itineraries",
      "Handpicked 4-star & 5-star hotels and villas",
      "Private guided tours & skip-the-line attraction passes",
      "Transparent pricing with zero hidden fees",
    ],
    idealFor: "Leisure travellers, couples & seasonal holidaymakers",
  },
  {
    slug: "visa-assistance",
    title: "Visa Assistance",
    shortTitle: "Visa Assistance",
    iconName: "FileCheck2",
    summary:
      "End-to-end documentation review, itinerary preparation, and appointment guidance for UAE and global visas.",
    description:
      "Navigating embassy requirements doesn't need to be stressful. Our visa desk assists UAE residents, GCC nationals, and international tourists with Schengen, UK, USA, Turkey, Azerbaijan, Singapore, and UAE tourist visa applications.",
    features: [
      "Document checklist & application form verification",
      "Confirmed flight & hotel itinerary support for embassies",
      "UAE 30-day & 60-day tourist visa guidance",
      "Schengen, UK, Turkey & Asian e-Visa coordination",
    ],
    idealFor: "UAE residents, GCC expats & inbound visitors",
  },
  {
    slug: "hotel-reservations",
    title: "Hotel Reservations",
    shortTitle: "Hotel Stays",
    iconName: "Building2",
    summary:
      "Preferred rates and VIP perks at 5-star city landmarks, beachfront resorts, and boutique private villas worldwide.",
    description:
      "Through trusted global hospitality partnerships, we secure verified rooms, connecting family suites, halal-friendly resorts, and complimentary value-adds such as early check-in or breakfast inclusions.",
    features: [
      "Guaranteed room categories & connecting family suites",
      "5-star luxury brands & boutique design stays",
      "Halal-friendly & private pool villa curation",
      "Corporate and long-stay preferred contracting",
    ],
    idealFor: "Luxury seekers, families & business travellers",
  },
  {
    slug: "corporate-travel",
    title: "Corporate Travel",
    shortTitle: "Corporate Travel",
    iconName: "Briefcase",
    summary:
      "Dedicated executive travel management, MICE coordination, and streamlined flight-hotel logistics for businesses.",
    description:
      "Keep your leadership and teams moving effortlessly across Dubai, Riyadh, Doha, London, and Singapore. We provide rapid itinerary turnarounds, conference group blocks, and consolidated billing-ready reporting.",
    features: [
      "Rapid executive flight & last-minute itinerary changes",
      "MICE, exhibitions & corporate retreat planning",
      "Chauffeur airport meet-and-assist services",
      "Dedicated WhatsApp account desk",
    ],
    idealFor: "UAE & GCC enterprises, executives & event teams",
  },
  {
    slug: "family-holidays",
    title: "Family Holidays",
    shortTitle: "Family Holidays",
    iconName: "Users",
    summary:
      "Thoughtfully paced multi-generational vacations with kid-friendly resorts, private vans, and memorable experiences.",
    description:
      "Travelling with children or extended family requires comfort and zero friction. We organize spacious suites, private air-conditioned MPVs, theme park express passes, and halal dining recommendations worldwide.",
    features: [
      "Connecting rooms, family villas & private drivers",
      "Theme park & interactive attraction access",
      "Relaxed pacing with minimal hotel-hopping",
      "Child-friendly airlines and seating coordination",
    ],
    idealFor: "Parents, children & multi-generational GCC families",
  },
  {
    slug: "honeymoon-packages",
    title: "Honeymoon Packages",
    shortTitle: "Honeymoons",
    iconName: "Heart",
    summary:
      "Romantic overwater retreats, private candlelit dining, and discreet luxury crafted for newlyweds.",
    description:
      "Celebrate your new chapter in total privacy. From Maldives infinity-pool villas and Bali rainforest sanctuaries to Swiss chalet retreats, we add thoughtful romantic touches at every step.",
    features: [
      "Private pool & overwater honeymoon suites",
      "Complimentary welcome amenities & floral setups",
      "Sunset yacht sails & private beachfront dining",
      "Secluded transfers & late checkout requests",
    ],
    idealFor: "Newlyweds & anniversary couples",
  },
  {
    slug: "group-tours",
    title: "Group Tours",
    shortTitle: "Group Tours",
    iconName: "Compass",
    summary:
      "Coordinated escorted departures, alumni trips, and bespoke private group journeys across 50+ destinations.",
    description:
      "Whether organizing a 15-person family reunion to Baku or a 40-guest curated cultural journey across Turkey or Europe, ZAFRAH manages group airfares, coaches, guides, and dining seamlessly.",
    features: [
      "Group airfare blocking & coordinated check-in",
      "Luxury private coaches & multilingual tour leaders",
      "Curated cultural dining & group excursions",
      "Tailored itineraries for clubs, schools & families",
    ],
    idealFor: "Extended families, friends & institutional groups",
  },
  {
    slug: "airport-transfers",
    title: "Airport Transfers",
    shortTitle: "Airport Transfers",
    iconName: "CarFront",
    summary:
      "Punctual private chauffeur pickups, luxury sedans, and VIP Marhaba-style airport meet-and-greet worldwide.",
    description:
      "Start and end every flight effortlessly. Our vetted chauffeur network tracks your flight arrival in real time and greets you at arrivals with executive sedans, Mercedes V-Class vans, or family coaches.",
    features: [
      "Real-time flight tracking & complimentary waiting time",
      "Executive sedans, SUVs & spacious family MPVs",
      "DXB, AUH, DOH, RUH & international coverage",
      "Fast-track VIP terminal meet & greet coordination",
    ],
    idealFor: "VIP arrivals, families with luggage & business flyers",
  },
  {
    slug: "travel-insurance-assistance",
    title: "Travel Insurance Assistance",
    shortTitle: "Travel Insurance",
    iconName: "ShieldCheck",
    summary:
      "Guidance on Schengen-compliant medical, flight delay, baggage, and comprehensive international travel protection.",
    description:
      "Travel with complete peace of mind. We help match your trip with Schengen-approved and worldwide travel coverage options covering emergency medical care, trip interruption, and winter or adventure add-ons.",
    features: [
      "Embassy & Schengen-compliant coverage documentation",
      "Medical, trip cancellation & baggage protection guidance",
      "Single-trip & annual multi-trip plan options",
      "Family & senior-friendly plan selection",
    ],
    idealFor: "Schengen visa applicants & international travellers",
  },
];
