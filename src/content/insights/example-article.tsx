// TEMPLATE / EXAMPLE — this file is a draft (draft: true) so it does NOT
// appear on the live site. Copy this file, rename it (the filename must
// match the `slug` field), set `draft: false`, and edit the content.

import type { InsightEntry } from "../types";

const entry: InsightEntry = {
  slug: "example-article",
  title: "Example Article: How to Structure This File",
  summary:
    "A short 1–2 sentence summary shown on the /insights listing card and used as the page's meta description.",
  date: "2026-01-01",
  category: "EHR Implementation",
  author: "Claralign Solutions",
  readingTime: "4 min read",
  draft: true, // ← set to false to publish
  // featuredImage: heroImg,        // optional — import at top: import heroImg from "@/assets/insights/foo.jpg"
  // featuredImageAlt: "Description of the image for accessibility",
  related: [], // optional list of other article slugs
  body: (
    <>
      <p>
        Write the article body here as JSX. You can use any of the standard
        elements: paragraphs, headings, lists, blockquotes, images, and links.
        The <code>prose</code> class on the container styles them automatically.
      </p>
      <h2>A section heading</h2>
      <p>
        Paragraphs go inside <code>&lt;p&gt;</code> tags. Line breaks in the
        source do not create new paragraphs — start a new <code>&lt;p&gt;</code>
        for each one.
      </p>
      <ul>
        <li>Bulleted list item one</li>
        <li>Bulleted list item two</li>
      </ul>
      <h2>Another section</h2>
      <p>
        Add a link like this:{" "}
        <a href="https://example.com" target="_blank" rel="noreferrer">
          external link
        </a>
        .
      </p>
    </>
  ),
};

export default entry;
