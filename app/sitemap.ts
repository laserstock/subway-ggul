import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { GUIDE_ARTICLES } from "./_lib/guideArticles";
import { GUIDE_HREFLANGS } from "./_lib/guideLocale";
import { LEGAL_UPDATED } from "./_lib/legal";
import { stationSitemapPriority } from "./_lib/seoHubs";
import { GUIDE_UPDATED, SITE_URL } from "./_lib/site";
import { SITEMAP_LOCALES, sitemapCoreStations } from "./_lib/sitemapStations";
import { TRUST_UPDATED } from "./_lib/trustPages";

function absolute(languages: Record<string, string>) {
  return Object.fromEntries(Object.entries(languages).map(([lang, path]) => [lang, `${SITE_URL}${path}`]));
}

/** Hreflang set limited to the four sitemap locales (ko/en/ja/zh). */
function sitemapLanguagePaths(path: string) {
  return {
    ...Object.fromEntries(
      SITEMAP_LOCALES.flatMap((code) => GUIDE_HREFLANGS[code].map((hreflang) => [hreflang, `/${code}${path}`])),
    ),
    "x-default": `/en${path}`,
  };
}

/** One sitemap row per sitemap locale for a guide path — no legacy `/station/…` URLs. */
function guideEntries(path: string, priority: number, lastModified = GUIDE_UPDATED): MetadataRoute.Sitemap {
  const languages = absolute(sitemapLanguagePaths(path));
  return SITEMAP_LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages },
  }));
}

/**
 * AdSense recovery sitemap: long-form guides + ~100 facility-rich hubs only.
 * OD route pages, full line indexes and feature landings stay off the sitemap until approval.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");
  const coreStations = sitemapCoreStations();
  return [
    {
      url: SITE_URL,
      lastModified: GUIDE_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...guideEntries("", 0.95),
    ...guideEntries("/guides", 0.95),
    ...GUIDE_ARTICLES.flatMap((article) => guideEntries(`/guides/${article.slug}`, 0.9)),
    ...["/about", "/privacy", "/terms", "/contact"].flatMap((path) =>
      guideEntries(path, 0.7, path === "/about" ? TRUST_UPDATED : LEGAL_UPDATED).map((entry) => ({
        ...entry,
        changeFrequency: "yearly" as const,
      })),
    ),
    ...guideEntries("/editorial-policy", 0.5, TRUST_UPDATED).map((entry) => ({
      ...entry,
      changeFrequency: "yearly" as const,
    })),
    ...coreStations.flatMap((station) =>
      guideEntries(`/stations/${station.slug}`, stationSitemapPriority(station.slug)),
    ),
  ];
}
