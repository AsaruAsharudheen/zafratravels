import type { MetadataRoute } from "next";
import { destinations } from "@/data/destinations";
import { tourPackages } from "@/data/packages";
import { blogPosts } from "@/data/blog";
import { seoLandingPages } from "@/data/seoLandingPages";
import { SITE_URL } from "@/lib/utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-01");

  const staticRoutes = [
    "",
    "/about",
    "/destinations",
    "/packages",
    "/services",
    "/visa-assistance",
    "/dubai-travel",
    "/gcc-travel",
    "/india-travel",
    "/blog",
    "/contact",
    "/privacy-policy",
    "/terms",
    ...Object.keys(seoLandingPages).map((slug) => `/${slug}`),
  ].map((route) => ({
    url: `${SITE_URL}${route}/`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const destinationRoutes = destinations.map((dest) => ({
    url: `${SITE_URL}/destinations/${dest.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const packageRoutes = tourPackages.map((pkg) => ({
    url: `${SITE_URL}/packages/${pkg.slug}/`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...destinationRoutes, ...packageRoutes, ...blogRoutes];
}
