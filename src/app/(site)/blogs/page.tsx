import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Clock,
  MessageSquare,
  Search,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { brand } from "../safety/theme";
import SafetyNav from "../safety/components/SafetyNav";
import SafetyFooter from "../safety/components/SafetyFooter";
import { getSiteContent } from "@/lib/siteContent";
import { formatBlogDate, getPublicBlogs, blogImageSrc } from "@/lib/blogs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `Blog & Dating Guides | ${brand.name}`,
  description: `Discover safety advice, relationship stories, and modern dating insights from the ${brand.name} team.`,
  path: "/blogs",
});

export const revalidate = 30; // ISR cache 30s

interface Props {
  searchParams: Promise<{ category?: string; search?: string }>;
}

const CATEGORIES = [
  "All",
  "Dating Tips",
  "Safety & Privacy",
  "Relationships",
  "Real Talk",
  "Success Stories",
  "Product Updates",
];

export default async function BlogsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const currentCategory = sp?.category || "All";
  const searchQuery = sp?.search || "";

  const content = await getSiteContent({ revalidate: 60 });
  const { items: blogs } = await getPublicBlogs({
    category: currentCategory,
    search: searchQuery,
    limit: 50,
  });

  return (
    <div className="blog-theme flex min-h-screen flex-col justify-between bg-v-bg text-v-ink">
      <SafetyNav />

      <header className="px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mt-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-v-soft px-3.5 py-1 text-xs font-semibold text-v-pink mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Vellora Editorial &amp; Stories</span>
            </div>
            <h1 className="font-serif text-[32px] leading-tight text-v-ink font-medium sm:text-5xl">
              Stories, Safety &amp; Modern Dating
            </h1>
            <p className="mt-4 text-base sm:text-lg text-v-muted leading-relaxed">
              Actionable advice on meeting new people, protecting your privacy, and building meaningful connections.
            </p>
          </div>

          {/* Search bar & Filter Pills */}
          <div className="mt-10 max-w-2xl mx-auto space-y-4">
            <form action="/blogs" method="GET" className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-v-muted" />
              <input
                type="text"
                name="search"
                defaultValue={searchQuery}
                placeholder="Search articles, safety tips, or guides..."
                className="w-full rounded-full border border-v-line bg-v-card py-3.5 pl-12 pr-28 text-sm text-v-ink shadow-sm placeholder:text-v-muted focus:border-v-pink focus:outline-none focus:ring-2 focus:ring-v-pink"
              />
              {currentCategory !== "All" && (
                <input type="hidden" name="category" value={currentCategory} />
              )}
              <button
                type="submit"
                className="cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-v-pink px-5 py-2 text-xs font-bold text-v-on-pink shadow-sm hover:scale-105 active:scale-95 transition-all"
              >
                Search
              </button>
            </form>

            {/* Category Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {CATEGORIES.map((cat) => {
                const isActive = currentCategory.toLowerCase() === cat.toLowerCase();
                const href =
                  cat === "All"
                    ? searchQuery
                      ? `/blogs?search=${encodeURIComponent(searchQuery)}`
                      : "/blogs"
                    : searchQuery
                    ? `/blogs?category=${encodeURIComponent(cat)}&search=${encodeURIComponent(searchQuery)}`
                    : `/blogs?category=${encodeURIComponent(cat)}`;

                return (
                  <Link
                    key={cat}
                    href={href}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-v-pink text-v-on-pink shadow-sm"
                        : "bg-v-card text-v-muted hover:text-v-pink shadow-sm"
                    }`}
                  >
                    {cat}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Blog List */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 pb-20 w-full flex-1">
        {blogs.length === 0 ? (
          <div className="rounded-card bg-v-card p-12 text-center shadow-card max-w-lg mx-auto mt-6">
            <BookOpen className="mx-auto h-12 w-12 text-v-muted" />
            <h3 className="mt-4 font-serif text-xl font-bold text-v-ink">
              No articles found
            </h3>
            <p className="mt-2 text-sm text-v-muted">
              {searchQuery
                ? `No articles matched your search "${searchQuery}". Try a different keyword.`
                : "New articles and dating guides are coming soon. Check back shortly!"}
            </p>
            {(searchQuery || currentCategory !== "All") && (
              <div className="mt-6">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-1.5 rounded-full bg-v-soft px-4 py-2 text-xs font-bold text-v-pink hover:bg-v-soft"
                >
                  Clear all filters
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col justify-between overflow-hidden rounded-card bg-v-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover"
              >
                <div>
                  {/* Article cover image */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-v-soft">
                    {post.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={blogImageSrc(post.coverImage)}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-v-soft to-v-card">
                        <BookOpen className="h-10 w-10 text-v-pink/40" />
                      </div>
                    )}
                    <span className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-0.5 text-xs font-semibold text-white backdrop-blur-md">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    {/* Meta info */}
                    <div className="flex items-center gap-3 text-xs text-v-muted">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime || "3 min read"}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1" suppressHydrationWarning>
                        <Calendar className="h-3.5 w-3.5" />
                        {formatBlogDate(post.createdAt)}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="mt-3 font-serif text-xl font-bold tracking-tight text-v-ink group-hover:text-v-pink transition-colors line-clamp-2">
                      <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                    </h2>

                    {/* Excerpt */}
                    {post.summary && (
                      <p className="mt-2 text-sm text-v-muted line-clamp-3 leading-relaxed">
                        {post.summary}
                      </p>
                    )}
                  </div>
                </div>

                {/* Footer of card */}
                <div className="flex items-center justify-between border-t border-v-line px-5 sm:px-6 py-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-v-muted">
                    <MessageSquare className="h-3.5 w-3.5 text-v-pink" />
                    <span>
                      {post.commentsCount}{" "}
                      {post.commentsCount === 1 ? "comment" : "comments"}
                    </span>
                  </div>

                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-v-pink hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <SafetyFooter company={content.company} storeLinks={content.hero} />
    </div>
  );
}
