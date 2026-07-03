// Auto-discovers every *.tsx file in this folder (except files starting with "_").
//
// To add a new case study: create a file `my-slug.tsx` here, export a
// default object typed as CaseStudyEntry, and it appears automatically
// on /case-studies and gets its own page at /case-studies/my-slug.

import type { CaseStudyEntry } from "../types";

const modules = import.meta.glob<{ default: CaseStudyEntry }>("./*.tsx", {
  eager: true,
});

export const allCaseStudies: CaseStudyEntry[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export const publishedCaseStudies: CaseStudyEntry[] = allCaseStudies.filter(
  (e) => !e.draft,
);

export function getCaseStudyBySlug(slug: string): CaseStudyEntry | undefined {
  return allCaseStudies.find((e) => e.slug === slug);
}

export function getCaseStudySiblings(slug: string): {
  prev: CaseStudyEntry | undefined;
  next: CaseStudyEntry | undefined;
} {
  const idx = publishedCaseStudies.findIndex((e) => e.slug === slug);
  if (idx === -1) return { prev: undefined, next: undefined };
  return {
    next: publishedCaseStudies[idx - 1],
    prev: publishedCaseStudies[idx + 1],
  };
}
