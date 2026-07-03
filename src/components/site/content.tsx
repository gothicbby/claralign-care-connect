// Small shared building blocks used across content pages.
// Non-visual change: these encapsulate patterns already used inline
// (section eyebrow labels, CTA banner) so future pages get them for free.

import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

/** Small eyebrow label rendered above section headings. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-3 font-medium">
      {children}
    </p>
  );
}

/** The dark navy CTA banner used at the bottom of most content pages. */
export function CtaBanner({
  heading = "Facing a similar challenge?",
  body = "Let's talk through your workflows, technology, and goals — and explore practical, experience-driven solutions.",
  buttonLabel = "Schedule a Free 30-Minute Consultation",
}: {
  heading?: string;
  body?: string;
  buttonLabel?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <div className="rounded-3xl bg-primary text-primary-foreground p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl md:text-4xl">{heading}</h2>
          <p className="mt-3 opacity-85 leading-relaxed">{body}</p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 py-3 text-sm hover:opacity-90 transition shrink-0"
        >
          {buttonLabel} <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}

/** Formats an ISO date (YYYY-MM-DD) as e.g. "January 3, 2026". */
export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Rough reading-time estimate from the character count of rendered text. */
export function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 220));
  return `${mins} min read`;
}
