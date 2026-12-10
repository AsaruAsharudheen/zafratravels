import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { PageHero } from "@/components/ui/PageHero";
import { NewsletterSection } from "@/components/forms/NewsletterSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Travel Blog & Destination Guides | ZAFRAH TOUR & TRAVELS",
  description:
    "Read expert travel insights, Dubai luxury guides, Schengen visa checklists for UAE residents, and GCC family holiday inspiration on the ZAFRAH Travel Blog.",
  path: "/blog",
  keywords: ["Dubai Travel Blog", "UAE Visa Guide", "GCC Holiday Inspiration"],
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Travel Blog", path: "/blog" },
        ])}
      />

      <PageHero
        badge="ZAFRAH Journal"
        title="Travel Insights, Destination Guides & Visa Wisdom"
        subtitle="Practical expertise from our Dubai and GCC travel advisors to help you plan smarter, richer journeys."
        image="/images/dest-turkey.jpg"
        breadcrumbs={[{ name: "Travel Blog" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#0876D9]/15 bg-white shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#06458A]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#06458A]">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#102B4E]/65">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#0876D9]" aria-hidden="true" />
                        {post.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#0876D9]" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-[#06458A] group-hover:text-[#0876D9] sm:text-2xl">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#102B4E]/80">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#0876D9]/10 pt-4">
                    <span className="text-xs font-semibold text-[#06458A]">
                      By {post.author}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0876D9] hover:text-[#06458A]"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
