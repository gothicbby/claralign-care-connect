import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Eyebrow, formatDate } from "@/components/site/content";
import {
  getInsightBySlug,
  getInsightSiblings,
  getRelatedInsights,
} from "@/content/insights/_registry";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const entry = getInsightBySlug(params.slug);
    if (!entry || entry.draft) throw notFound();
    return entry;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const title = loaderData.seo?.title ?? `${loaderData.title} — Claralign Insights`;
    const description = loaderData.seo?.description ?? loaderData.summary;
    const ogImage = loaderData.seo?.ogImage ?? loaderData.featuredImage;
    const meta: Array<Record<string, string>> = [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "article:published_time", content: loaderData.date },
      { property: "article:section", content: loaderData.category },
      { name: "twitter:card", content: ogImage ? "summary_large_image" : "summary" },
    ];
    if (ogImage) meta.push({ property: "og:image", content: ogImage });
    if (loaderData.author) meta.push({ name: "author", content: loaderData.author });
    return { meta };
  },
  component: InsightArticle,
});

function InsightArticle() {
  const entry = Route.useLoaderData();
  const related = getRelatedInsights(entry);
  const { prev, next } = getInsightSiblings(entry.slug);

  // Article JSON-LD for search engines.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: entry.title,
    description: entry.summary,
    datePublished: entry.date,
    author: { "@type": "Organization", name: entry.author ?? "Claralign Solutions" },
    publisher: { "@type": "Organization", name: "Claralign Solutions" },
    articleSection: entry.category,
    ...(entry.featuredImage ? { image: entry.featuredImage } : {}),
  };

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-3xl px-6 pt-20 md:pt-28 pb-12">
        <Link
          to="/insights"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft size={14} /> All insights
        </Link>

        <div className="mt-8">
          <Eyebrow>{entry.category}</Eyebrow>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.1] text-primary">
            {entry.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            {entry.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {entry.author && <span>{entry.author}</span>}
            <span>{formatDate(entry.date)}</span>
            {entry.readingTime && <span>{entry.readingTime}</span>}
          </div>
        </div>

        {entry.featuredImage && (
          <img
            src={entry.featuredImage}
            alt={entry.featuredImageAlt ?? ""}
            className="mt-10 w-full rounded-2xl border border-border"
          />
        )}

        <div className="prose prose-neutral max-w-none mt-12
          prose-headings:font-serif prose-headings:text-primary
          prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
          prose-h3:text-xl
          prose-p:text-foreground/85 prose-p:leading-relaxed
          prose-a:text-primary prose-a:underline-offset-4
          prose-strong:text-foreground
          prose-li:text-foreground/85">
          {entry.body}
        </div>
      </article>

      {/* Prev / Next */}
      {(prev || next) && (
        <section className="mx-auto max-w-3xl px-6 pb-16">
          <div className="border-t border-border pt-8 grid sm:grid-cols-2 gap-4">
            {prev ? (
              <Link
                to="/insights/$slug"
                params={{ slug: prev.slug }}
                className="rounded-2xl border border-border bg-card p-6 hover:border-primary/40 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-secondary">
                  <ArrowLeft size={14} /> Previous
                </span>
                <p className="mt-2 font-serif text-lg text-primary leading-snug">{prev.title}</p>
              </Link>
            ) : <div />}
            {next ? (
              <Link
                to="/insights/$slug"
                params={{ slug: next.slug }}
                className="rounded-2xl border border-border bg-card p-6 hover:border-primary/40 transition-colors sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-secondary sm:justify-end sm:w-full">
                  Next <ArrowRight size={14} />
                </span>
                <p className="mt-2 font-serif text-lg text-primary leading-snug">{next.title}</p>
              </Link>
            ) : <div />}
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <Eyebrow>Related articles</Eyebrow>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                to="/insights/$slug"
                params={{ slug: r.slug }}
                className="group rounded-2xl border border-border bg-card p-8 flex flex-col hover:border-primary/40 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-primary/30 text-primary mb-5">
                  <BookOpen size={18} />
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-secondary mb-2 font-medium">{r.category}</p>
                <h3 className="font-serif text-xl text-primary leading-snug">{r.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{r.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-primary/80">
                  Read more <ArrowUpRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
