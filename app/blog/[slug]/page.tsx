import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { CONTACT_INFO, SITE_URL } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return createPageMetadata({
      title: "Article Not Found | ZAFRAH Blog",
      description: "Requested blog article could not be found.",
      path: "/blog",
    });
  }

  return createPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    image: post.image,
    type: "article",
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: CONTACT_INFO.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo/zafrah-logo.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}/`,
  };

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          articleSchema,
        ]}
      />

      <PageHero
        badge={post.category}
        title={post.title}
        subtitle={post.excerpt}
        image={post.image}
        breadcrumbs={[
          { name: "Travel Blog", href: "/blog" },
          { name: post.category },
        ]}
      />

      <article className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Link
                href="/blog"
                className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0876D9] hover:text-[#06458A]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Articles</span>
              </Link>

              <div className="mb-8 flex flex-wrap items-center gap-5 border-b border-[#0876D9]/15 pb-5 text-xs font-medium text-[#102B4E]/75">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4 text-[#0876D9]" aria-hidden="true" />
                  <strong className="text-[#06458A]">{post.author}</strong> ({post.authorRole})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#0876D9]" aria-hidden="true" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#0876D9]" aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>

              <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-3xl shadow-lg">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-8">
                {post.content.map((block, idx) => (
                  <section key={idx} className="space-y-3">
                    {block.heading && (
                      <h2 className="text-2xl font-bold text-[#06458A]">{block.heading}</h2>
                    )}
                    {block.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-base leading-relaxed text-[#102B4E]/85">
                        {p}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-2 border-t border-[#0876D9]/15 pt-6">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#F5F9FD] px-3.5 py-1.5 text-xs font-semibold text-[#06458A]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5 lg:sticky lg:top-28">
              <EnquiryForm compact />
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
