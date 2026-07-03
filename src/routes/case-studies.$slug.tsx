import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { CtaBanner, Eyebrow, formatDate } from "@/components/site/content";
import {
  getCaseStudyBySlug,
  getCaseStudySiblings,
} from "@/content/case-studies/_registry";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    const entry = getCaseStudyBySlug(params.slug);
    if (!entry || entry.draft) throw notFound();
    return entry;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const title = loaderData.seo?.title ?? `${loaderData.title} — Claralign Case Study`;
    const description = loaderData.seo?.description ?? loaderData.summary;
    const ogImage = loaderData.seo?.ogImage ?? loaderData.featuredImage;
    const meta: Array<Record<string, string>> = [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ];
    if (ogImage) meta.push({ property: "og:image", content: ogImage });
    return { meta };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const entry = Route.useLoaderData();
  const { prev, next } = getCaseStudySiblings(entry.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: entry.title,
    description: entry.summary,
    datePublished: entry.date,
    author: { "@type": "Organization", name: entry.author ?? "Claralign Solutions" },
    publisher: { "@type": "Organization", name: "Claralign Solutions" },
    about: entry.industry,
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
          to="/case-studies"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft size={14} /> All case studies
        </Link>

        <div className="mt-8">
          <Eyebrow>{entry.industry}</Eyebrow>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.1] text-primary">
            {entry.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            {entry.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span>{formatDate(entry.date)}</span>
            {entry.author && <span>{entry.author}</span>}
          </div>
        </div>

        {entry.featuredImage && (
          <img
            src={entry.featuredImage}
            alt={entry.featuredImageAlt ?? ""}
            className="mt-10 w-full rounded-2xl border border-border"
          />
        )}

        <div className="mt-10 rounded-2xl border border-border bg-card p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-secondary mb-2 font-medium">Services provided</p>
          <div className="flex flex-wrap gap-2">
            {entry.servicesProvided.map((s: string) => (
              <span key={s} className="rounded-full border border-border px-3 py-1 text-xs text-foreground/80">
                {s}
              </span>
            ))}
          </div>
        </div>

        <Section title="Overview">{entry.overview}</Section>
        <Section title="Challenge">{entry.challenge}</Section>
        <Section title="Solution">{entry.solution}</Section>
        <Section title="Results">{entry.results}</Section>

        <section className="mt-12">
          <h2 className="font-serif text-2xl text-primary">Key Takeaways</h2>
          <ul className="mt-4 space-y-2 text-foreground/85">
            {entry.keyTakeaways.map((t: string) => (
              <li key={t} className="flex items-start gap-2">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>

      {(prev || next) && (
        <section className="mx-auto max-w-3xl px-6 pb-16">
          <div className="border-t border-border pt-8 grid sm:grid-cols-2 gap-4">
            {prev ? (
              <Link
                to="/case-studies/$slug"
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
                to="/case-studies/$slug"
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

      <CtaBanner />
    </SiteLayout>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-serif text-2xl text-primary">{title}</h2>
      <div className="mt-4 space-y-4 text-foreground/85 leading-relaxed prose prose-neutral max-w-none prose-p:text-foreground/85 prose-li:text-foreground/85 prose-strong:text-foreground prose-a:text-primary">
        {children}
      </div>
    </section>
  );
}
