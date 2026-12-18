import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SITE_URL } from "./_lib/site";

/**
 * Answer engines and AI assistants; most of K-SUB's non-Google arrivals come from these
 * (GA4 shows ChatGPT and Bing referral traffic outpacing organic Google search).
 */
const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
];

/**
 * Public HTML (including `/[lang]/stations/*` and `/[lang]/lines/*`) is crawlable.
 * `/api/` is blocked on purpose — GSC “Blocked by robots.txt” rows for `/api/og/station/…`
 * are OG image endpoints, not station guides. `/admin/` stays private.
 * The AI answer engines are listed explicitly so a future wildcard change cannot quietly shut
 * them out.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  "use cache";
  cacheLife("max");
  const allow = [
    "/",
    "/ko/",
    "/en/",
    "/ja/",
    "/zh/",
    "/zh-tw/",
    "/*/stations/",
    "/*/stations/*",
    "/*/lines/",
    "/*/lines/*",
  ];
  const disallow = ["/api/", "/admin/"];
  return {
    rules: [
      { userAgent: "*", allow, disallow },
      ...AI_AGENTS.map((userAgent) => ({ userAgent, allow, disallow })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
