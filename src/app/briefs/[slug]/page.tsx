import type { Metadata } from "next";
import { getBriefs, getBriefBySlug, TOPIC_EMOJIS, SENTIMENT_COLORS } from "@/lib/data";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";

// Pre-render only the 60 most recent briefs at build time.
// Older briefs are generated on-demand via ISR and cached forever.
const STATIC_BRIEF_LIMIT = 60;

export async function generateStaticParams() {
  const briefs = await getBriefs();
  const sorted = briefs.sort((a, b) => b.date.localeCompare(a.date));
  return sorted.slice(0, STATIC_BRIEF_LIMIT).map((brief) => ({
    slug: `${brief.date}-${brief.category}`,
  }));
}

export const revalidate = 3600; // ISR: revalidate every hour

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { brief } = await getBriefBySlug(slug);

  if (!brief) return { title: "Brief Not Found", robots: { index: false, follow: false } };

  const canonical = `https://research.webarastudio.com/briefs/${slug}`;
  const description = (brief.key_takeaways[0] ?? brief.topic).slice(0, 155);
  return {
    title: `${brief.topic} — ${brief.date}`,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: brief.topic,
      description,
      publishedTime: new Date(`${brief.date}T00:00:00.000Z`).toISOString(),
      siteName: "West Africa Daily Briefs",
    },
    twitter: { card: "summary", title: brief.topic, description },
  };
}

export default async function BriefPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { brief, content } = await getBriefBySlug(slug);

  if (!brief || !content) {
    notFound();
  }

  const markdownContent = content.replace(/^---\n[\s\S]*?\n---\n/, "");

  const emoji = TOPIC_EMOJIS[brief.category] ?? "📋";
  const sentimentColor =
    SENTIMENT_COLORS[brief.sentiment] ?? SENTIMENT_COLORS.neutral;

  // Prev/next navigation
  const allBriefs = await getBriefs();
  const sorted = allBriefs.sort((a, b) => b.date.localeCompare(a.date));
  const currentIndex = sorted.findIndex(
    (b) => b.date === brief.date && b.category === brief.category
  );
  const prevBrief = currentIndex > 0 ? sorted[currentIndex - 1] : null;
  const nextBrief =
    currentIndex < sorted.length - 1 ? sorted[currentIndex + 1] : null;
  const articleJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: brief.topic,
    description: brief.key_takeaways[0] ?? brief.topic,
    datePublished: `${brief.date}T00:00:00.000Z`,
    dateModified: `${brief.date}T00:00:00.000Z`,
    articleSection: brief.category,
    mainEntityOfPage: `https://research.webarastudio.com/briefs/${slug}`,
    author: { "@type": "Organization", name: "West Africa Daily Briefs" },
    publisher: { "@type": "Organization", name: "West Africa Daily Briefs" },
  }).replace(/</g, "\\u003c");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJsonLd }} />
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-text-muted flex-wrap">
          <li>
            <Link href="/" className="hover:text-accent-gold transition-colors">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/archive" className="hover:text-accent-gold transition-colors">
              Archive
            </Link>
          </li>
          <li>/</li>
          <li className="text-accent-cream/60 truncate max-w-[200px]">
            {brief.topic}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-8 pb-6 border-b border-border-subtle">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="text-3xl">{emoji}</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-bg-card px-2.5 py-1 rounded text-text-muted border border-border-subtle">
            {brief.category}
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded border"
            style={{
              borderColor: sentimentColor + "40",
              color: sentimentColor,
              backgroundColor: sentimentColor + "15",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: sentimentColor }}
            />
            {brief.sentiment}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-accent-gold mb-3 leading-tight">
          {brief.topic}
        </h1>

        <div className="flex items-center gap-4 text-sm text-text-muted">
          <time dateTime={brief.date}>
            {new Date(brief.date).toLocaleDateString("en-GB", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
          <span>•</span>
          <span>Week {brief.week_number}</span>
        </div>

        {brief.key_takeaways.length > 0 && (
          <div className="mt-6 p-4 rounded-card bg-bg-card border border-border-subtle">
            <p className="text-xs font-semibold text-accent-gold uppercase tracking-wider mb-2">
              Key Takeaways
            </p>
            <ul className="space-y-1.5">
              {brief.key_takeaways.map((t, i) => (
                <li
                  key={i}
                  className="text-sm text-accent-cream/80 flex items-start gap-2"
                >
                  <span className="text-accent-gold shrink-0">→</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Content */}
      <article className="prose-brief">
        <ReactMarkdown>{markdownContent}</ReactMarkdown>
      </article>

      {/* Ghana app hub — only on the four briefs named in issue #16. */}
      {brief.category === "tech" &&
        ["2026-06-04", "2026-06-29", "2026-07-13", "2026-08-17"].includes(brief.date) && (
          <section className="mt-8 p-5 rounded-card bg-bg-card border border-accent-gold/20">
            <p className="text-xs font-semibold text-accent-gold uppercase tracking-wider mb-2">
              Digital Ghana · Build-stage context
            </p>
            <p className="text-sm text-accent-cream/80 leading-relaxed">
              These dated briefs explore digital-product ideas, not validated customer demand. If you are assessing a real workflow, compare the research with a scoped application build and verify provider access before promising integrations.
            </p>
            <a
              href="https://websites.webarastudio.com/app-development-ghana.html"
              className="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-accent-gold hover:text-accent-gold-dark transition-colors"
            >
              App development in Ghana <span aria-hidden="true">→</span>
            </a>
          </section>
        )}

      {/* Opportunities */}
      {brief.opportunities.length > 0 && (
        <section className="mt-8 p-5 rounded-card bg-bg-card border border-border-subtle">
          <p className="text-xs font-semibold text-accent-gold uppercase tracking-wider mb-3">
            Opportunities
          </p>
          <ul className="space-y-2">
            {brief.opportunities.map((item, i) => (
              <li
                key={i}
                className="text-sm text-accent-cream/80 flex items-start gap-2"
              >
                <span className="text-accent-gold shrink-0">💡</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Watch List */}
      {brief.watch_list.length > 0 && (
        <section className="mt-6 p-5 rounded-card bg-bg-card border border-border-subtle">
          <p className="text-xs font-semibold text-accent-gold uppercase tracking-wider mb-3">
            Watch List
          </p>
          <ul className="space-y-2">
            {brief.watch_list.map((item, i) => (
              <li
                key={i}
                className="text-sm text-accent-cream/80 flex items-start gap-2"
              >
                <span className="text-accent-gold shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Sources */}
      {brief.sources.length > 0 && (
        <section className="mt-6 p-5 rounded-card bg-bg-card border border-border-subtle">
          <p className="text-xs font-semibold text-accent-gold uppercase tracking-wider mb-3">
            Sources
          </p>
          <ul className="space-y-1.5">
            {brief.sources.map((source, i) => (
              <li key={i}>
                <a
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-accent-gold transition-colors break-all"
                >
                  {source} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Prev / Next navigation */}
      <div className="mt-10 pt-6 border-t border-border-subtle flex items-center justify-between gap-4">
        {prevBrief ? (
          <Link
            href={`/briefs/${prevBrief.date}-${prevBrief.category}`}
            className="group flex items-center gap-2 text-sm text-text-muted hover:text-accent-gold transition-colors"
          >
            <span>←</span>
            <span className="truncate max-w-[150px] sm:max-w-[250px]">
              {prevBrief.topic}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextBrief ? (
          <Link
            href={`/briefs/${nextBrief.date}-${nextBrief.category}`}
            className="group flex items-center gap-2 text-sm text-text-muted hover:text-accent-gold transition-colors text-right"
          >
            <span className="truncate max-w-[150px] sm:max-w-[250px]">
              {nextBrief.topic}
            </span>
            <span>→</span>
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
