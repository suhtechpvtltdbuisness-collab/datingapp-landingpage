import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Eye,
  Tag,
  BookOpen,
} from "lucide-react";
import { brand } from "../../safety/theme";
import SafetyNav from "../../safety/components/SafetyNav";
import SafetyFooter from "../../safety/components/SafetyFooter";
import { getSiteContent } from "@/lib/siteContent";
import { formatBlogDateLong, getPublicBlogBySlug, renderBlogContent, blogImageSrc } from "@/lib/blogs";
import CommentSection from "./CommentSection";
import JsonLd from "../../JsonLd";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata, siteUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPublicBlogBySlug(slug);
  if (!data?.post) {
    return { title: `Blog Post | ${brand.name}`, robots: { index: false, follow: false } };
  }
  const { post } = data;
  const cover = post.coverImage ? blogImageSrc(post.coverImage) : "";
  const meta = pageMetadata({
    // Authors often end the post title with the brand already ("... | Vellora"); drop it so the suffix isn't doubled.
    title: `${post.title.replace(new RegExp(`\\s*[|\\-–—]\\s*${brand.name}\\s*$`, "i"), "").trim() || post.title} | ${brand.name} Blog`,
    description: post.summary || `Read ${post.title} on the ${brand.name} blog.`,
    path: `/blogs/${encodeURIComponent(post.slug || slug)}`,
    image: cover ? { url: cover, alt: post.title } : undefined,
    type: "article",
    publishedTime: post.createdAt,
    modifiedTime: post.updatedAt || post.createdAt,
  });
  return post.isPublished === false ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export const dynamic = "force-dynamic";

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const data = await getPublicBlogBySlug(slug);

  if (!data || !data.post) {
    notFound();
  }

  const { post, comments } = data;
  const content = await getSiteContent({ revalidate: 60 });
  const postPath = `/blogs/${encodeURIComponent(post.slug || slug)}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    ...(post.summary ? { description: post.summary } : {}),
    ...(post.coverImage ? { image: [blogImageSrc(post.coverImage)] } : {}),
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    author: post.author ? { "@type": "Person", name: post.author } : { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(postPath) },
    inLanguage: "en",
  };

  return (
    <div className="blog-theme flex min-h-screen flex-col justify-between bg-v-bg text-v-ink">
      <JsonLd
        data={[
          articleJsonLd,
          breadcrumbJsonLd([
            { name: brand.name, path: "/" },
            { name: "Blog", path: "/blogs" },
            { name: post.title, path: postPath },
          ]),
        ]}
      />
      <SafetyNav />

      {/* Main Article Container */}
      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10 w-full flex-1">
        <Link
          href="/blogs"
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-v-line bg-v-card px-4 py-2 text-xs font-semibold text-v-pink hover:border-v-pink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          All Articles
        </Link>

        <article className="rounded-card bg-v-card p-5 sm:p-10 shadow-card">
          {/* Category & Read Time */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-v-soft px-3 py-1 text-xs font-bold text-v-pink">
              {post.category}
            </span>
            <span className="text-xs text-v-muted">•</span>
            <span className="flex items-center gap-1 text-xs font-medium text-v-muted">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime || "3 min read"}
            </span>
          </div>

          {/* Title */}
          <h1 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight text-v-ink">
            {post.title}
          </h1>

          {/* Author and Date Meta */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-v-line py-4 text-xs text-v-muted">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-v-pink font-bold text-v-on-pink shadow-sm">
                {post.author ? post.author.charAt(0).toUpperCase() : "V"}
              </div>
              <div>
                <p className="font-bold text-v-ink">{post.author || "Vellora Team"}</p>
                <p className="flex items-center gap-1" suppressHydrationWarning>
                  <Calendar className="h-3 w-3" />
                  {formatBlogDateLong(post.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-v-muted">
                <Eye className="h-3.5 w-3.5" />
                {post.views || 0} views
              </span>
            </div>
          </div>

          {/* Cover Image */}
          {post.coverImage && (
            <div className="my-8 overflow-hidden rounded-2xl shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={blogImageSrc(post.coverImage)}
                alt={post.title}
                className="w-full max-h-[480px] object-cover"
              />
            </div>
          )}

          {/* Summary / Lead Paragraph */}
          {post.summary && (
            <div className="my-6 rounded-2xl bg-v-soft p-5 border-l-4 border-v-line text-base sm:text-lg font-medium italic text-v-ink leading-relaxed">
              &ldquo;{post.summary}&rdquo;
            </div>
          )}

          {/* Article Content */}
          <div
            className="blog-content mt-8 text-base sm:text-lg leading-relaxed text-v-ink"
            dangerouslySetInnerHTML={{
              __html: renderBlogContent(post.content),
            }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-v-line pt-6">
              <span className="flex items-center gap-1 text-xs font-semibold text-v-muted">
                <Tag className="h-3.5 w-3.5" />
                Tags:
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-v-soft px-3 py-1 text-xs font-medium text-v-muted"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Comments Section */}
          <CommentSection slug={post.slug} comments={comments || []} />
        </article>
      </main>

      <SafetyFooter company={content.company} storeLinks={content.hero} />
    </div>
  );
}
