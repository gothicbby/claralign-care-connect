# Claralign Website

The Claralign Solutions website — a behavioral health technology and
operations consulting site built with **React**, **TanStack Router/Start**,
**Tailwind CSS**, and **Vite**, deployed to **Cloudflare Pages** from GitHub.

This README is written for the site owner. It assumes you are technically
comfortable but not a professional software developer. It explains how the
project is organized, how to add articles and case studies, and how to
deploy changes.

---

## Table of contents

1. [Temporary closure and restoration](#temporary-closure-and-restoration)
2. [Project structure](#project-structure)
3. [Editing existing pages](#editing-existing-pages)
4. [Adding an Insights article](#adding-an-insights-article)
5. [Adding a Case Study](#adding-a-case-study)
6. [Adding images](#adding-images)
7. [Files you generally should not edit](#files-you-generally-should-not-edit)
8. [Deploying changes (GitHub + Cloudflare Pages)](#deploying-changes-github--cloudflare-pages)
9. [Local development](#local-development)
10. [Tips for non-developers](#tips-for-non-developers)

---

## Temporary closure and restoration

The site has a single maintenance mode switch in
`src/config/maintenance.ts`. While `MAINTENANCE_MODE` is `true`, every
public page URL displays the temporary closure page instead of the original
page. The original pages, content, components, assets, and deployment
configuration remain in place.

### Restore the complete original website

1. On the `main` branch, open `src/config/maintenance.ts`.
2. Change this line:

   ```ts
   export const MAINTENANCE_MODE = true;
   ```

   to:

   ```ts
   export const MAINTENANCE_MODE = false;
   ```

3. Commit and push only that setting change:

   ```bash
   git add src/config/maintenance.ts
   git commit -m "Restore Claralign website"
   git push origin main
   ```

4. Cloudflare Pages will rebuild and deploy `main` automatically. Once the
   deployment finishes, all original pages and direct links will work again.

No other edits are required. Do not delete the closure page or its
configuration file; leaving them in place allows the same switch to be used
again later. To close the site again, change the setting back to `true` and
push `main`. The `backup-before-closure` branch is independent and does not
need to be changed for either action.

---

## Project structure

```
src/
├── assets/                  Logos, banners, images imported into the site.
├── components/
│   └── site/                Reusable UI: Header, Footer, Layout, shared bits.
│       ├── Header.tsx       Top navigation.
│       ├── Footer.tsx       Site footer.
│       ├── Layout.tsx       Wrapper that gives every page the header + footer.
│       └── content.tsx      Small shared pieces (Eyebrow, CtaBanner, date helpers).
├── content/                 ← All editable long-form content lives here.
│   ├── types.ts             TypeScript shapes for articles and case studies.
│   ├── experience.ts        Copy for the /experience page.
│   ├── insights/            One .tsx file per article. Auto-listed.
│   │   ├── _registry.ts     Do not edit — discovers all articles.
│   │   └── example-article.tsx   Template. Keep as reference.
│   └── case-studies/        One .tsx file per case study. Auto-listed.
│       ├── _registry.ts     Do not edit — discovers all case studies.
│       └── example-case-study.tsx  Template. Keep as reference.
├── routes/                  One file per URL. TanStack Router file-based routing.
│   ├── __root.tsx           HTML shell, global metadata.
│   ├── index.tsx            Home page.
│   ├── services.tsx         Services page.
│   ├── about.tsx            About page.
│   ├── contact.tsx          Contact page.
│   ├── experience.tsx       Experience page (reads src/content/experience.ts).
│   ├── insights.tsx         Insights listing page.
│   ├── insights.$slug.tsx   Individual article page (template).
│   ├── case-studies.tsx     Case Studies listing page.
│   ├── case-studies.$slug.tsx  Individual case study page (template).
│   ├── our-work.tsx         Legacy redirect → /experience.
│   ├── sitemap[.]xml.ts     Auto-generated XML sitemap.
│   └── robots[.]txt.ts      robots.txt.
├── styles.css               Colors, typography, Tailwind theme.
└── main.tsx                 App entry point.
```

**The big idea**: everything on the site is composed from small reusable
pieces (`components/site/*`) plus content (`content/*`). Pages under
`routes/` mostly just arrange those pieces — they are short and easy to
skim. Long-form copy (articles, case studies, experience examples) lives
in `content/`, not inside page files.

---

## Editing existing pages

Each visible page lives in `src/routes/`:

| Page URL | File |
|---|---|
| `/` (Home) | `src/routes/index.tsx` |
| `/services` | `src/routes/services.tsx` |
| `/about` | `src/routes/about.tsx` |
| `/contact` | `src/routes/contact.tsx` |
| `/experience` | `src/routes/experience.tsx` (copy is in `src/content/experience.ts`) |
| `/insights` | `src/routes/insights.tsx` |
| `/case-studies` | `src/routes/case-studies.tsx` |

To edit copy on a page, open the corresponding file and change the text
between the tags. Save. Commit. Push.

The **Experience** page pulls its four examples and the "Professional
foundation" list from `src/content/experience.ts` — edit there.

---

## Adding an Insights article

1. Open `src/content/insights/`.
2. Copy `example-article.tsx` to a new file. **Name the file with a
   URL-safe slug**, e.g. `reducing-documentation-burden.tsx`. That
   filename (minus `.tsx`) becomes the URL: `/insights/reducing-documentation-burden`.
3. Open the new file and fill in the fields:
   - `slug` — must match the filename.
   - `title` — shown as the page headline and browser tab title.
   - `summary` — 1–2 sentences. Shown on the listing card and used as the
     SEO meta description and Open Graph description.
   - `date` — ISO format (`YYYY-MM-DD`). Newest sorts first.
   - `category` — free text (e.g. "EHR Implementation").
   - `author` — optional. Defaults to "Claralign Solutions".
   - `readingTime` — optional string like `"6 min read"`.
   - `featuredImage` — optional. Import an image at the top of the file
     (see [Adding images](#adding-images)) and set this field to it.
   - `related` — optional array of other article slugs to promote at the
     bottom of the article.
   - `body` — the article itself, written as JSX (see the template).
   - `draft` — set to `false` to publish. While `true`, the article is
     hidden from the site but still lives in the repo.
4. Save the file. That is all that is required — the article appears
   automatically on `/insights` and gets its own page at
   `/insights/your-slug` with SEO metadata, Open Graph tags, JSON-LD
   article schema, and previous/next navigation.

**JSX body cheatsheet** (inside the `body` field):

```jsx
<p>A paragraph of text.</p>
<h2>A section heading</h2>
<p>Another paragraph.</p>
<ul>
  <li>Bullet</li>
  <li>Another bullet</li>
</ul>
<a href="https://example.com">A link</a>
<img src={someImportedImage} alt="Describe the image" />
```

You do not need to style anything — the article template applies the
correct fonts, colors, and spacing.

---

## Adding a Case Study

1. Open `src/content/case-studies/`.
2. Copy `example-case-study.tsx` to a new file, named with the desired
   URL slug (e.g. `regional-provider-ehr-optimization.tsx`).
3. Fill in the fields:
   - `slug` — matches the filename.
   - `title`, `summary`, `date`, `industry`, `author`
   - `servicesProvided` — array of short labels shown as pill tags.
   - `overview`, `challenge`, `solution`, `results` — JSX bodies.
   - `keyTakeaways` — array of short strings, rendered as a bulleted list.
   - `draft` — set to `false` to publish.
4. Save. The case study appears automatically on `/case-studies` and gets
   its own detail page at `/case-studies/your-slug`.

> **Note**: `/case-studies` is not currently linked from the top navigation.
> Once you publish your first case study, ask an editor to add "Case
> Studies" to `src/components/site/Header.tsx` and `src/components/site/Footer.tsx`.

---

## Adding images

1. Drop the image file into `src/assets/` (create sub-folders like
   `src/assets/insights/` if you want to keep things tidy).
2. In the article, case study, or page file, import it at the top:

   ```ts
   import myImage from "@/assets/insights/my-image.jpg";
   ```

3. Use the imported name where the file expects an image path
   (`featuredImage: myImage`) or inside JSX: `<img src={myImage} alt="…" />`.

**Always add descriptive `alt` text** — it is required for accessibility
and improves SEO.

Image tips:
- Prefer `.jpg` for photos, `.png` for logos and screenshots.
- Aim for under 400 KB per image; use https://squoosh.app to compress.
- For featured images, roughly 1600×900 works well.

---

## Files you generally should not edit

- `src/content/insights/_registry.ts` and
  `src/content/case-studies/_registry.ts` — these auto-discover your
  content files. Leave them alone.
- `src/routes/insights.$slug.tsx` and `src/routes/case-studies.$slug.tsx` —
  the templates that render every article and case study. Editing these
  changes the layout of *every* article/case study.
- `src/routes/__root.tsx` — global HTML shell and metadata.
- `src/main.tsx`, `vite.config.ts`, `tsconfig*.json`, `package.json`,
  `bun.lock` — build and dependency configuration.
- `src/routeTree.gen.ts` — auto-generated. Never edit by hand.

If you do need to change one of these, make a copy first or use a branch.

---

## Deploying changes (GitHub + Cloudflare Pages)

The site is connected to a GitHub repository. Cloudflare Pages watches
your `main` branch and automatically rebuilds and deploys every time a
commit lands there.

Two workflows:

**A) Editing on GitHub directly (simplest for small text changes)**

1. Open the file on github.com.
2. Click the pencil (✏️) icon.
3. Make your edit.
4. Scroll down and commit with a short message like
   `Update Services headline`.
5. Cloudflare Pages will detect the commit, build the site, and deploy
   it — usually within 1–3 minutes.

**B) Editing locally (for adding articles, case studies, or images)**

See [Local development](#local-development). Once your changes look right
locally, commit and push:

```bash
git add .
git commit -m "Add insights article: reducing documentation burden"
git push
```

Cloudflare Pages will build and deploy automatically. You can watch the
build progress in the Cloudflare dashboard under
**Workers & Pages → your project → Deployments**.

If a build fails, the dashboard shows the error and the live site keeps
serving the previous version — so a bad commit will not break the site.

---

## Local development

Requirements: [Bun](https://bun.sh) (or Node 20+ with npm).

```bash
bun install          # install dependencies (first time)
bun run dev          # start the local dev server
```

Open http://localhost:5173 (or the URL printed in the terminal) to see
the site. Edits are reflected instantly.

Before pushing, it is worth running:

```bash
bun run build        # verify the production build succeeds
```

If the build fails, the error message will point to the file and line.

---

## Tips for non-developers

- **Work one change at a time.** Add one article, verify the site still
  builds, commit. Then start the next change.
- **Never edit `src/routeTree.gen.ts`.** It is regenerated automatically.
- **Slugs are permanent.** Once an article is live and shared, changing
  its slug breaks any existing links to it. Pick carefully.
- **Drafts are safe.** Anything with `draft: true` is invisible to
  visitors, even after you push. Use drafts to work in progress.
- **Ask for a review** before publishing anything with numbers, client
  identifiers, or legal statements. When in doubt, keep it in draft.
- **Cloudflare shows every build.** If something looks off after a push,
  check the deployment log in Cloudflare before assuming the code is
  broken.
- **Reverting is easy.** In GitHub, open the offending commit and click
  "Revert" — this creates a new commit that undoes the change, and
  Cloudflare redeploys the previous state.

---

## Design system quick reference

- **Colors** — defined in `src/styles.css`. Primary Navy `#002B66`,
  Secondary Navy `#0A3A7A`, Slate Gray `#6B7280`, Light Gray `#E5E7EB`,
  White `#FFFFFF`.
- **Fonts** — Instrument Serif for headings, Inter for body text.
- **Tagline** — "Aligning Technology with Better Care."
- **Brand promise (footer)** — "Trusted Partner. Better Outcomes."

If you need to update brand elements globally, edit `src/styles.css` and
the relevant component under `src/components/site/`.


## Storefront Desk release gates (draft only)

`MAINTENANCE_MODE = true` and `STOREFRONT_MODE = true` keep the storefront
active. Set only `STOREFRONT_MODE = false` to restore the preserved holding
page; set `MAINTENANCE_MODE = false` to restore the consulting website.
No deployment configuration was changed for this work.

The storefront FAQ and its FAQPage search data share
`src/components/site/storefrontFaq.ts`. Search metadata is scoped to the
storefront maintenance head. There is no price, Offer, or claim of an
available Desk product. Search engines decide whether to display FAQ results.

### Dodo staging status: blocked, not connected

No checkout, payment endpoint, account system, entitlement store or private
Desk workspace has been added. There are no Dodo credentials configured.
Do not treat a success URL, email alone, local storage or a test fixture as
proof of purchase. Do not place paid Desk files in the public repository.

Official references:
- https://docs.dodopayments.com/miscellaneous/test-mode-vs-live-mode
- https://docs.dodopayments.com/developer-resources/webhooks
- https://docs.dodopayments.com/developer-resources/webhooks/intents/webhook-events-guide

Dodo documents separate test/live keys, products and webhooks; test payments
and refunds are simulated. Webhooks follow Standard Webhooks signature
verification. No transaction, simulated or real, was attempted here.

### Exact remaining setup before a test-access implementation

1. Confirm permission for persistent account/entitlement storage (the current
   project restriction disallows database changes), an authentication method,
   whether profiles are needed, and approved hosting without added charges.
   Do not enable a paid service, Cloud or an upgrade without this approval.
2. Supply a Dodo test account and test Desk product ID. Store its test API key
   and webhook signing secret in Project Settings → Secrets, never in chat
   or the repository. These credentials are not configured or used yet.
3. Implement a server-only, test-environment checkout tied to the authenticated
   account and expected product. Deploy an HTTPS signed-event receiver to an
   approved test origin before registering it in Dodo. Verify raw-body
   signatures, timestamp tolerance and durable event deduplication. Validate
   the product, environment and account binding; use the verified API to
   reconcile the current purchase state, including delayed/out-of-order events.
4. Store entitlements durably by account and payment ID. Every private page
   and operation must check sign-in and current entitlement server-side.
   No private content in public bundles, public assets or cached responses.
5. Handle successful refunds, revocations and disputes according to an
   owner-approved policy. Existing sessions must lose access immediately;
   stale success/replayed events must not restore a revoked payment. Re-access
   requires a valid new purchase or verified reinstatement, not re-login alone.
6. Supply the actual private browser Desk experience; the storefront image
   is only illustrative. Publish neither paid files nor unfinished access UI.

### Required release evidence — all gates currently unmet

- A real Dodo **test-mode** purchase grants only the intended signed-in account.
- Unsigned/tampered/replayed events and wrong products/environments cannot grant access.
- Cancelled, failed or pending payments cannot grant access.
- Cross-account access and direct private URLs/operations are denied.
- A simulated refund/revocation removes access from an already open session.
- Delayed success events cannot undo revocation; reconciliation agrees with Dodo.
- Logout/login and another browser restore only a still-valid entitlement.
- Approved reinstatement/new purchase restores access without cross-account leakage.
- Private content is absent from public output and responses are not publicly cached.
- Actual Desk functionality, privacy/support/refund terms and owner release approval.

Paid sales remain unavailable. Passing storefront tests is not evidence of
purchase-to-account access. No publication, DNS change or deployment was performed.
