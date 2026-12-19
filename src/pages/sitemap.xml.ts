import type { APIRoute } from "astro";

// Every top-level page except the 404 is listed. New pages in src/pages are picked up automatically.
const pages = import.meta.glob("./*.astro");

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL("https://ralph-yu-portfolio.vercel.app");
  const paths = Object.keys(pages)
    .map((file) => file.replace("./", "").replace(".astro", ""))
    .filter((name) => name !== "404")
    .map((name) => (name === "index" ? "/" : `/${name}/`))
    .sort();

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${new URL(path, origin).href}</loc></url>`).join("\n")}
</urlset>
`;

  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
