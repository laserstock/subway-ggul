import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { GUIDE_ARTICLES, guideIsIndexable } from "./_lib/guideArticles";
import { GUIDE_HREFLANGS } from "./_lib/guideLocale";
import { stationSitemapPriority } from "./_lib/seoHubs";
import { GUIDE_UPDATED, SITE_URL } from "./_lib/site";
import {
  SITEMAP_ARTICLE_LOCALES,
  SITEMAP_LOCALES,
  sitemapCoreStations,
  type SitemapLocale,
} from "./_lib/sitemapStations";

function absolute(languages: Record<string, string>) {
  return Object.fromEntries(Object.entries(languages).map(([lang, path]) => [lang, `${SITE_URL}${path}`]));
}

/** Hreflang set limited to the listed sitemap locales (ko/en/ja/zh). */
function sitemapLanguagePaths(path: string, locales: readonly SitemapLocale[] = SITEMAP_LOCALES) {
  return {
    ...Object.fromEntries(
      locales.flatMap((code) => GUIDE_HREFLANGS[code].map((hreflang) => [hreflang, `/${code}${path}`])),
    ),
    "x-default": `/en${path}`,
  };
}

/** One sitemap row per listed locale; each row still carries the hreflang set for those locales. */
function guideEntries(
  path: string,
  priority: number,
  locales: readonly SitemapLocale[] = SITEMAP_LOCALES,
): MetadataRoute.Sitemap {
  const languages = absolute(sitemapLanguagePaths(path, locales));
  return locales.map((locale) => ({
    url: `${SITE_URL}/${locale}${path}`,
    lastModified: GUIDE_UPDATED,
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages },
  }));
}

/**
 * Lean sitemap: app root, localized homes, the guide index, multilingual guide articles (only the
 * locales that actually have a translation), trust pages, and the strongest station guides that pass
 * the indexability gate in four languages.
 *
 * Left out on purpose: the other station pages (still live and linked from line pages, the station
 * directory and neighbour/transfer links), programmatic route pages, legacy `/station/…`, `/api/…`,
 * and the app screens `/urgent`, `/luggage`, … which are noindex by design.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");
  return [
    {
      url: SITE_URL,
      lastModified: GUIDE_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...guideEntries("", 0.95),
    ...guideEntries("/guides", 0.95),
    ...guideEntries("/stations", 0.85),
    ...guideEntries("/map", 0.8),
    ...guideEntries("/planner", 0.75),
    ...guideEntries("/about", 0.7),
    ...guideEntries("/privacy", 0.7),
    ...guideEntries("/terms", 0.7),
    ...guideEntries("/contact", 0.7),
    ...guideEntries("/editorial-policy", 0.65),
    ...GUIDE_ARTICLES.flatMap((article) =>
      guideEntries(
        `/guides/${article.slug}`,
        0.9,
        SITEMAP_ARTICLE_LOCALES.filter((locale) => guideIsIndexable(article, locale)),
      ),
    ),
    ...sitemapCoreStations().flatMap((station) =>
      guideEntries(`/stations/${station.slug}`, stationSitemapPriority(station.slug)),
    ),
  ];
}
