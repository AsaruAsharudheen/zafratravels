export interface Testimonial {
  id: string;
  name: string;
  location: string;
  trip: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Rashid Al Suwaidi",
    location: "Dubai, UAE",
    trip: "Switzerland Scenic Experience",
    quote:
      "ZAFRAH handled everything for our family of six—from Schengen documentation prep to First-Class Swiss panoramic rail passes and lakeside hotels in Lucerne and Interlaken. Completely effortless from start to finish.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Sara & Omar Al Qahtani",
    location: "Riyadh, Saudi Arabia",
    trip: "Maldives Romantic Getaway",
    quote:
      "Our honeymoon overwater villa in the Maldives exceeded every expectation. The seaplane timing, private sunset dinner, and WhatsApp concierge responsiveness made us feel genuinely cared for.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Elena & Marcus Vance",
    location: "London, UK (Dubai Stopover)",
    trip: "Dubai Luxury Holiday",
    quote:
      "Visiting Dubai for the first time, ZAFRAH arranged our VIP airport pickup, Downtown hotel, private Marina yacht, and heritage desert safari. Every chauffeur arrived early and every detail ran like clockwork.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Fatima Al Thani",
    location: "Doha, Qatar",
    trip: "Turkey Cultural Journey",
    quote:
      "From our Bosphorus private boat charter in Istanbul to watching sunrise balloons from our Cappadocia cave suite, ZAFRAH curated an authentic and deeply comfortable family trip.",
    rating: 5,
  },
];
