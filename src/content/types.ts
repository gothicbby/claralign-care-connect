// Shared content types for Insights (articles) and Case Studies.
// Every entry file exports one object typed against these interfaces.
// The registries under ./insights and ./case-studies auto-discover
// entries with Vite's import.meta.glob — no manual registration needed.

import type { ReactNode } from "react";

/** Base fields shared by every piece of long-form content. */
export interface ContentEntryBase {
  /** URL-safe identifier. Must match the filename (without extension). */
  slug: string;
  /** Human-readable title shown on cards and detail pages. */
  title: string;
  /** 1–2 sentence summary shown on listing cards and used for SEO description. */
  summary: string;
  /** ISO date (YYYY-MM-DD). Used for sorting and displayed on the page. */
  date: string;
  /** Set to true to hide the entry from the site while keeping it in the repo. */
  draft?: boolean;
  /** Optional path to a featured image imported via `import img from "@/assets/..."`. */
  featuredImage?: string;
  /** Optional alt text for the featured image. */
  featuredImageAlt?: string;
  /** Author name. Defaults to the site owner if omitted. */
  author?: string;
}

/** An Insights article. */
export interface InsightEntry extends ContentEntryBase {
  category: string;
  /** Estimated reading time, e.g. "6 min read". Optional — computed if omitted. */
  readingTime?: string;
  /** Full article body. Any JSX (headings, paragraphs, lists, images). */
  body: ReactNode;
  /** Slugs of related articles to show at the bottom. Optional. */
  related?: string[];
  /** Optional SEO overrides. */
  seo?: {
    title?: string;
    description?: string;
    ogImage?: string;
  };
}

/** A Case Study. */
export interface CaseStudyEntry extends ContentEntryBase {
  industry: string;
  servicesProvided: string[];
  /** Structured sections shown in order on the detail page. */
  overview: ReactNode;
  challenge: ReactNode;
  solution: ReactNode;
  results: ReactNode;
  keyTakeaways: string[];
  seo?: {
    title?: string;
    description?: string;
    ogImage?: string;
  };
}
