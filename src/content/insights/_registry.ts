// Auto-discovers every *.tsx file in this folder (except files starting with "_")
// and exposes them as a sorted, published-only list.
//
// To add a new article: create a new file `my-slug.tsx` in this folder,
// export a default object typed as InsightEntry, and it will appear
// automatically on /insights and get its own page at /insights/my-slug.

import type { InsightEntry } from "../types";

// Vite feature: statically imports every matching module at build time.
// eager: true → modules are loaded immediately (small counts, worth it for SEO).
const modules = import.meta.glob<{ default: InsightEntry }>("./*.tsx", {
  eager: true,
});

/** Every insight entry defined in this folder, including drafts. */
export const allInsights: InsightEntry[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

/** Published insights only (draft !== true), newest first. */
export const publishedInsights: InsightEntry[] = allInsights.filter(
  (e) => !e.draft,
);

/** Find one entry by slug (published or draft). Returns undefined if not found. */
export function getInsightBySlug(slug: string): InsightEntry | undefined {
  return allInsights.find((e) => e.slug === slug);
}

/** Resolve related articles for an entry (published only). */
export function getRelatedInsights(entry: InsightEntry): InsightEntry[] {
  if (!entry.related?.length) return [];
  return entry.related
    .map((slug) => publishedInsights.find((e) => e.slug === slug))
    .filter((e): e is InsightEntry => Boolean(e));
}

/** Previous / next in the published list (by date). */
export function getInsightSiblings(slug: string): {
  prev: InsightEntry | undefined;
  next: InsightEntry | undefined;
} {
  const idx = publishedInsights.findIndex((e) => e.slug === slug);
  if (idx === -1) return { prev: undefined, next: undefined };
  return {
    // published list is newest-first, so "prev" (older) is the next index
    next: publishedInsights[idx - 1],
    prev: publishedInsights[idx + 1],
  };
}
