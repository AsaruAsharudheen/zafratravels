export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const SITE_URL = "https://zafrahtravels.com";

export const CONTACT_INFO = {
  brandName: "ZAFRAH TOUR & TRAVELS",
  shortName: "ZAFRAH",
  tagline: "Luxury International, Dubai, GCC & India Travel Specialists",
  phoneDisplay: "999 5332 824",
  phoneHref: "tel:+919995332824",
  whatsappDisplay: "999 5332 823",
  whatsappNumber: "919995332823",
  email: "zafrahtravels@gmail.com",
  emailHref: "mailto:zafrahtravels@gmail.com",
  instagramHandle: "zafrah_travels",
  instagramUrl: "https://www.instagram.com/zafrah_travels",
  address: "Pattambi, Choorakode, Athani",
  workingHours: "Mon – Sun: 9:00 AM – 10:00 PM IST (24/7 WhatsApp Concierge)",
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
