import { SeoLandingTemplate } from "@/components/ui/SeoLandingTemplate";
import { seoLandingPages } from "@/data/seoLandingPages";
import { createPageMetadata } from "@/lib/seo";

const data = seoLandingPages["international-flight-booking"];

export const metadata = createPageMetadata({
  title: data.seoTitle,
  description: data.seoDescription,
  path: `/${data.slug}`,
  keywords: data.keywords,
  image: data.heroImage,
});

export default function InternationalFlightBookingPage() {
  return <SeoLandingTemplate data={data} />;
}
