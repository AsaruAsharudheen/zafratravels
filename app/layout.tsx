import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/header/Navbar";
import { Footer } from "@/components/footer/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { LuxuryLoader } from "@/components/ui/LuxuryLoader";
import { CurrencyProvider } from "@/components/currency/CurrencyProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { getOrganizationSchema } from "@/lib/seo";
import { CONTACT_INFO, SITE_URL } from "@/lib/utils";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ZAFRAH TOUR & TRAVELS | Luxury International, Dubai & GCC Travel Agency",
    template: "%s",
  },
  description:
    "Discover extraordinary destinations, unforgettable holidays, and seamless travel experiences with ZAFRAH TOUR & TRAVELS in Dubai, UAE, GCC, and worldwide.",
  icons: {
    icon: "/logo/zafrah-logo.png",
    apple: "/logo/zafrah-logo.png",
  },
  openGraph: {
    siteName: CONTACT_INFO.brandName,
    type: "website",
    locale: "en_AE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${outfit.className}`}>
      <body className="min-h-screen bg-white font-sans text-[#102B4E] antialiased">
        <CurrencyProvider>
          <LuxuryLoader />
          <JsonLd data={getOrganizationSchema()} />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </CurrencyProvider>
      </body>
    </html>
  );
}
