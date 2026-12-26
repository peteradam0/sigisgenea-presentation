import type { APIRoute } from "astro";
import { siteUrl } from "../site.ts";

export const GET: APIRoute = () =>
  new Response(
    `User-agent: *\nAllow: /\nSitemap: ${new URL("sitemap-index.xml", siteUrl).href}\n`,
  );
