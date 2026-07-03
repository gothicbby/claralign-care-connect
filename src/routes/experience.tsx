import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { CtaBanner, Eyebrow } from "@/components/site/content";
import { experienceExamples, expertiseAreas } from "@/content/experience";
import { Briefcase, Info } from "lucide-react";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Claralign Solutions" },
      { name: "description", content: "Professional experience bridging clinical operations and technology in behavioral health: intake modernization, EHR optimization, documentation improvement, and staff training." },
      { property: "og:title", content: "Experience — Claralign Solutions" },
      { property: "og:description", content: "Professional experience in behavioral health technology, operations, and clinical workflows from Claralign Solutions." },
    ],
  }),
  component: Experience,
});

function Experience() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6 pt-20 md:pt-28 pb-12">
        <Eyebrow>Experience</Eyebrow>
        <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] text-primary max-w-3xl">
          Experience That Bridges Clinical Operations and Technology
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          My consulting approach is built on years of experience working at the intersection of
          behavioral health, technology, compliance, clinical operations, and workflow improvement.
        </p>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          The examples below represent the types of challenges I have experience solving throughout
          my professional career. They are illustrative examples designed to demonstrate my approach,
          problem-solving methodology, and areas of expertise. They do not describe work performed for
          any specific client, employer, or organization, and all details have been intentionally
          generalized to protect confidentiality.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-2xl border border-border bg-card p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-4 font-medium">Professional foundation</p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-foreground/85">
            {expertiseAreas.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-6">
          {experienceExamples.map((c) => (
            <article key={c.title} className="rounded-2xl border border-border bg-card p-8 flex flex-col hover:border-primary/40 transition-colors">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-primary/30 text-primary mb-5">
                <Briefcase size={18} />
              </div>
              <h2 className="font-serif text-2xl text-primary leading-snug">{c.title}</h2>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-secondary font-medium">{c.expertise}</p>

              <dl className="mt-6 space-y-5 text-sm leading-relaxed">
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-1">Common Industry Challenge</dt>
                  <dd className="text-foreground/85">{c.challenge}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-1">Approach</dt>
                  <dd className="text-foreground/85">{c.approach}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-1">Specialized Solutions</dt>
                  <dd className="text-foreground/85">{c.solution}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-1">Expected Outcomes</dt>
                  <dd className="text-foreground/85">{c.outcome}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="rounded-2xl border border-border bg-muted/30 p-8 md:p-10">
          <div className="flex items-start gap-4">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-primary/30 text-primary shrink-0 mt-0.5">
              <Info size={18} />
            </div>
            <div>
              <h2 className="font-serif text-xl text-primary">Professional Experience Notice</h2>
              <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
                Claralign is an independent consulting practice founded on years of professional experience
                supporting behavioral health organizations through technology, workflow optimization,
                documentation improvement, and operational excellence.
              </p>
              <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
                The examples presented on this page are representative illustrations of the types of work
                performed throughout my professional career. They have been intentionally generalized and
                anonymized to protect confidentiality and are not intended to describe services performed
                under the Claralign name for any specific client or employer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </SiteLayout>
  );
}
