import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { CtaBanner, Eyebrow, formatDate } from "@/components/site/content";
import { publishedCaseStudies } from "@/content/case-studies/_registry";
import { ArrowUpRight, Briefcase } from "lucide-react";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — Claralign Solutions" },
      { name: "description", content: "Case studies of behavioral health technology, EHR, workflow, and operations engagements from Claralign Solutions." },
      { property: "og:title", content: "Case Studies — Claralign Solutions" },
      { property: "og:description", content: "Case studies from Claralign Solutions." },
    ],
  }),
  component: CaseStudies,
});

function CaseStudies() {
  const items = publishedCaseStudies;

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6 pt-20 md:pt-28 pb-12">
        <Eyebrow>Case Studies</Eyebrow>
        <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] text-primary max-w-3xl">
          Engagements in behavioral health technology and operations.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Detailed write-ups of representative engagements — overview, challenge,
          solution, results, and takeaways. New case studies are added as
          engagements are completed and appropriately anonymized.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center">
            <p className="font-serif text-2xl text-primary">Case studies coming soon.</p>
            <p className="mt-3 text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
              In the meantime, see the <Link to="/experience" className="text-primary underline underline-offset-4">Experience</Link> page
              for representative examples of the kinds of engagements Claralign supports.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {items.map((c) => (
              <Link
                key={c.slug}
                to="/case-studies/$slug"
                params={{ slug: c.slug }}
                className="group rounded-2xl border border-border bg-card p-8 flex flex-col hover:border-primary/40 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-primary/30 text-primary mb-5">
                  <Briefcase size={18} />
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-secondary mb-2 font-medium">{c.industry}</p>
                <h2 className="font-serif text-2xl text-primary leading-snug">{c.title}</h2>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{c.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-primary/80">
                  Read case study <ArrowUpRight size={14} />
                  <span className="ml-2 normal-case tracking-normal text-muted-foreground">{formatDate(c.date)}</span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <CtaBanner />
    </SiteLayout>
  );
}
