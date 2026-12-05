// https://docs.astro.build/en/guides/integrations-guide/sitemap/#usage
import type { APIRoute } from "astro";

// All crawlers allowed, including Bingbot and OAI-SearchBot (ChatGPT search).
// GPTBot (OpenAI model training) is blocked at D's request (5 Dec 2026).
const robotsTxt = `
User-agent: *
Allow: /

User-agent: GPTBot
Disallow: /

Sitemap: ${new URL("sitemap-index.xml", import.meta.env.SITE).href}
`.trim();

export const GET: APIRoute = () => {
  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
