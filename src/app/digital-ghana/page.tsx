import type { Metadata } from "next";
import Link from "next/link";

const CANONICAL_URL = "https://research.webarastudio.com/digital-ghana";
const PUBLISHED_ON = "2026-12-21";

const sourceBriefs = [
  {
    date: "4 June 2026",
    slug: "2026-06-04-tech",
    title: "Local App & Digital Product Ideas — 4 June 2026",
    note: "Voice-first products, informal-market workflows and healthcare operations.",
  },
  {
    date: "29 June 2026",
    slug: "2026-06-29-tech",
    title: "Local App & Digital Product Ideas — 29 June 2026",
    note: "MoMo distribution, informal-sector services and capital discipline.",
  },
  {
    date: "13 July 2026",
    slug: "2026-07-13-tech",
    title: "Local App & Digital Product Ideas — 13 July 2026",
    note: "Trust, fraud controls and mobile-money operating workflows.",
  },
  {
    date: "17 August 2026",
    slug: "2026-08-17-tech",
    title: "Local App & Digital Product Ideas — 17 August 2026",
    note: "Agent operations, low-connectivity workflows and merchant delivery tools.",
  },
];

export const metadata: Metadata = {
  title: "Digital Ghana: Product and App-Building Themes | West Africa Daily Briefs",
  description:
    "An editorial synthesis of four 2026 West Africa Daily Briefs on Ghanaian digital products, mobile-money workflows, trust and local operating constraints.",
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    type: "article",
    url: CANONICAL_URL,
    title: "Digital Ghana: Product and App-Building Themes",
    description:
      "A dated editorial synthesis of four 2026 technology briefs, with links to the underlying research.",
    publishedTime: `${PUBLISHED_ON}T00:00:00.000Z`,
    siteName: "West Africa Daily Briefs",
  },
  twitter: {
    card: "summary",
    title: "Digital Ghana: Product and App-Building Themes",
    description:
      "A dated synthesis of four 2026 technology briefs, with links to the underlying research.",
  },
};

export default function DigitalGhanaPage() {
  const articleJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Digital Ghana: Product and App-Building Themes",
    description:
      "An editorial synthesis of four dated West Africa Daily Briefs on Ghanaian digital product opportunities and operating constraints.",
    datePublished: `${PUBLISHED_ON}T00:00:00.000Z`,
    dateModified: `${PUBLISHED_ON}T00:00:00.000Z`,
    articleSection: "Technology",
    mainEntityOfPage: CANONICAL_URL,
    author: { "@type": "Organization", name: "West Africa Daily Briefs" },
    publisher: { "@type": "Organization", name: "West Africa Daily Briefs" },
    citation: sourceBriefs.map(
      (brief) => `https://research.webarastudio.com/briefs/${brief.slug}`
    ),
  }).replace(/</g, "\\u003c");

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: articleJsonLd }}
      />

      <nav className="mb-6 text-sm" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-text-muted flex-wrap">
          <li><Link href="/" className="hover:text-accent-gold transition-colors">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/category/tech" className="hover:text-accent-gold transition-colors">Technology</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-accent-cream/70">Digital Ghana</li>
        </ol>
      </nav>

      <header className="mb-8 pb-6 border-b border-border-subtle">
        <p className="text-sm font-semibold text-accent-gold uppercase tracking-wider mb-3">
          Digital Ghana · Editorial synthesis
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-accent-gold mb-4 leading-tight">
          Building useful digital products for Ghana
        </h1>
        <p className="text-lg text-accent-cream/80 leading-relaxed">
          Four technology briefs published between June and August 2026 point to
          recurring product-design questions: how a service fits existing payment
          rails, solves a specific operating problem, earns trust and works under
          real connectivity and provider constraints.
        </p>
        <p className="text-sm text-text-muted mt-4">
          Published 21 December 2026 · Synthesises reporting dated 4 June–17 August 2026
        </p>
      </header>

      <aside className="mb-8 p-4 sm:p-5 rounded-card bg-bg-card border border-border-subtle">
        <p className="text-sm text-accent-cream/80 leading-relaxed">
          <strong className="text-accent-gold">Evidence boundary:</strong> this
          is an editorial synthesis of four dated briefs, not a current market
          survey, a measure of customer demand, or an investment forecast. The
          briefs contain the original reporting and source links; follow those
          sources before relying on a time-sensitive claim.
        </p>
      </aside>

      <section className="space-y-8 text-accent-cream/80 leading-relaxed">
        <div>
          <h2 className="text-2xl font-bold text-accent-gold mb-3">Build around the workflow, not the feature list</h2>
          <p>
            The briefs repeatedly return to operational jobs: recording trader
            activity, coordinating appointments, reconciling payments, managing
            agent liquidity or handling delivery exceptions. That points to a
            disciplined product question: what must a particular user complete
            reliably, and what is the smallest useful first release?
          </p>
          <p className="mt-3">
            A broad “super-app” ambition is not a launch scope. Start with one
            user group, one workflow and clear ownership of records, permissions
            and exceptions. Expand only after the first path has been tested with
            the people who will use and operate it.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-accent-gold mb-3">Treat payments and distribution as dependencies</h2>
          <p>
            Mobile-money and platform references in the source briefs are useful
            prompts for discovery, not proof that a particular provider API is
            available to every project. Confirm account eligibility, technical
            access, fees, settlement behaviour and support obligations before
            promising an integration. Keep a manual or lower-dependency fallback
            in the first-release plan where appropriate.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-accent-gold mb-3">Make trust, safety and reconciliation part of the product</h2>
          <p>
            The July and August briefs identify trust, fraud controls, records
            and reconciliation as product concerns. These should be translated
            into concrete requirements: who can act, what is logged, how errors
            are corrected, how users confirm a transaction and what happens when
            connectivity or an external provider is unavailable.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-accent-gold mb-3">Design for the operating environment</h2>
          <p>
            Low-data use, intermittent connectivity, device capability, language,
            support and staff training can materially change the build. Validate
            those conditions with the intended users rather than treating an
            offline mode, USSD path or local-language interface as a decorative
            feature in a proposal.
          </p>
        </div>
      </section>

      <section className="mt-10 p-5 sm:p-6 rounded-card bg-bg-card border border-border-subtle">
        <p className="text-xs font-semibold text-accent-gold uppercase tracking-wider mb-2">For founders and operators</p>
        <h2 className="text-xl sm:text-2xl font-bold text-accent-cream mb-3">Turn an idea into a scoped first release</h2>
        <p className="text-sm text-text-muted leading-relaxed mb-4">
          Webara Digital plans and builds web applications from GHS 8,000,
          subject to discovery and a written scope. Provider integrations,
          hosting, security requirements and ongoing operating costs are
          confirmed separately.
        </p>
        <a
          href="https://websites.webarastudio.com/app-development-ghana.html"
          className="inline-flex items-center gap-2 text-accent-gold hover:text-accent-gold-dark font-semibold"
        >
          App development in Ghana <span aria-hidden="true">→</span>
        </a>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-accent-gold mb-4">Source briefs</h2>
        <ol className="space-y-3">
          {sourceBriefs.map((brief) => (
            <li key={brief.slug} className="p-4 rounded-card bg-bg-card border border-border-subtle">
              <p className="text-xs text-text-muted mb-1">{brief.date}</p>
              <Link
                href={`/briefs/${brief.slug}`}
                className="text-accent-cream font-semibold hover:text-accent-gold transition-colors"
              >
                {brief.title}
              </Link>
              <p className="text-sm text-text-muted mt-1">{brief.note}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
