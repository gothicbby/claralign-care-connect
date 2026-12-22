import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { publishedInsights } from "@/content/insights/_registry";
import { publishedCaseStudies } from "@/content/case-studies/_registry";
import { MAINTENANCE_MODE } from "@/config/maintenance";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        if (MAINTENANCE_MODE) {
          const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://claralign.com/</loc></url>\n</urlset>';
          return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
        }
        const entries = [
          { path: "/", priority: "1.0" },
          { path: "/services", priority: "0.9" },
          { path: "/experience", priority: "0.8" },
          { path: "/case-studies", priority: "0.8" },
          { path: "/insights", priority: "0.7" },
          { path: "/about", priority: "0.8" },
          { path: "/contact", priority: "0.8" },
          ...publishedInsights.map((e) => ({ path: `/insights/${e.slug}`, priority: "0.6" })),
          ...publishedCaseStudies.map((e) => ({ path: `/case-studies/${e.slug}`, priority: "0.7" })),
        ];

        const urls = entries.map((e) =>
          `  <url><loc>${BASE_URL}${e.path}</loc><changefreq>weekly</changefreq><priority>${e.priority}</priority></url>`
        ).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
