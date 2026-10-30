import type { APIRoute } from "astro";

const paths = ["/", "/about", "/portfolio", "/pricing", "/care-plans", "/contact", "/privacy", "/terms"];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://www.perennialwebstudio.com");
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, base).href}</loc></url>`)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
