import type { APIRoute } from "astro";
import { site } from "@/lib/site";

export const GET: APIRoute = ({ site: configured }) => {
  const origin = (configured ?? new URL(site.url)).origin;

  return new Response(
    `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap-index.xml
Host: ${origin}
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
};
