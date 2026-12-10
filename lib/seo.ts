import type { Metadata } from "next";
import { CONTACT_INFO, SITE_URL } from "./utils";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/hero-travel.png",
  type = "website",
}: SeoOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}`;
  const fullImageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    keywords: [
      "ZAFRAH TOUR & TRAVELS",
      "Dubai Travel Agency",
      "UAE Tour Packages",
      "GCC Travel Agency",
      "Luxury Holiday Packages",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: CONTACT_INFO.brandName,
      locale: "en_AE",
      type,
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: CONTACT_INFO.brandName,
    url: SITE_URL,
    logo: `${SITE_URL}/logo/zafrah-logo.png`,
    image: `${SITE_URL}/images/hero-travel.png`,
    description:
      "Premier international travel agency based in Dubai, UAE, specializing in luxury holiday packages, GCC travel services, global visa assistance, and bespoke tours.",
    telephone: CONTACT_INFO.phoneDisplay,
    email: CONTACT_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pattambi, Choorakode, Athani",
      addressLocality: "Pattambi",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    areaServed: [
      "India",
      "Dubai",
      "United Arab Emirates",
      "Saudi Arabia",
      "Qatar",
      "Kuwait",
      "Bahrain",
      "Oman",
      "Worldwide",
    ],
    sameAs: [CONTACT_INFO.instagramUrl],
  };
}

export function getBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function getFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
