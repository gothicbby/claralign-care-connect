// TEMPLATE / EXAMPLE — draft: true keeps this off the live site.
// Copy this file, rename it to match the `slug`, set draft: false, and
// fill in the sections. It will appear automatically on /case-studies.

import type { CaseStudyEntry } from "../types";

const entry: CaseStudyEntry = {
  slug: "example-case-study",
  title: "Example Case Study: How to Structure This File",
  summary:
    "One or two sentences that describe the engagement — shown on the /case-studies listing card and used for SEO.",
  date: "2026-01-01",
  industry: "Behavioral Health",
  servicesProvided: [
    "EHR Optimization",
    "Workflow Design",
    "Staff Training",
  ],
  author: "Claralign Solutions",
  draft: true, // ← set to false to publish
  // featuredImage: coverImg,
  // featuredImageAlt: "Description",

  overview: (
    <p>
      A 2–4 sentence overview of the engagement — the organization type, the
      scope of work, and the general timeframe. Keep it high-level.
    </p>
  ),
  challenge: (
    <>
      <p>
        Describe the situation before the engagement. What was breaking down?
        What did stakeholders report? What business or clinical impact was the
        organization feeling?
      </p>
      <ul>
        <li>Specific pain point one</li>
        <li>Specific pain point two</li>
      </ul>
    </>
  ),
  solution: (
    <>
      <p>
        Describe the approach and what was delivered. Include workflow changes,
        configuration work, training, documentation — whatever applied.
      </p>
      <ol>
        <li>Phase one: discovery and mapping</li>
        <li>Phase two: build and configuration</li>
        <li>Phase three: rollout and training</li>
      </ol>
    </>
  ),
  results: (
    <>
      <p>
        Quantify outcomes where possible (percent reduction, hours saved,
        completion rates). If numbers aren't available, describe qualitative
        change (staff feedback, audit outcomes, leadership confidence).
      </p>
    </>
  ),
  keyTakeaways: [
    "A concise lesson or principle other organizations can apply",
    "Another portable takeaway",
    "A third takeaway if applicable",
  ],
};

export default entry;
