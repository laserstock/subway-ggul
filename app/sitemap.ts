import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { GUIDE_ARTICLES } from "./_lib/guideArticles";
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

/** Hreflang set limited to the four sitemap locales (ko/en/ja/zh). */
function sitemapLanguagePaths(path: string) {
  return {
    ...Object.fromEntries(
      SITEMAP_LOCALES.flatMap((code) => GUIDE_HREFLANGS[code].map((hreflang) => [hreflang, `/${code}${path}`])),
    ),
    "x-default": `/en${path}`,
  };
}

/** One sitemap row per listed locale; each row still carries the hreflang set for every sitemap locale. */
function guideEntries(
  path: string,
  priority: number,
  locales: readonly SitemapLocale[] = SITEMAP_LOCALES,
): MetadataRoute.Sitemap {
  const languages = absolute(sitemapLanguagePaths(path));
  return locales.map((locale) => ({
    url: `${SITE_URL}/${locale}${path}`,
    lastModified: GUIDE_UPDATED,
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages },
  }));
}

/**
 * Lean sitemap (~450+ URLs): app root, localized homes, the guide index, multilingual guide articles,
 * trust pages, and the 100 strongest station pages in four languages.
 *
 * Left out on purpose: the other ~550 station pages (still public, linked from line pages, the station
 * directory and neighbour/transfer links), legacy `/station/…`, `/api/…`, and the app screens `/urgent`,
 * `/luggage`, … which are noindex by design.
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
    ...guideEntries("/about", 0.7),
    ...guideEntries("/privacy", 0.7),
    ...guideEntries("/terms", 0.7),
    ...guideEntries("/contact", 0.7),
    ...guideEntries("/editorial-policy", 0.65),
    ...GUIDE_ARTICLES.flatMap((article) => guideEntries(`/guides/${article.slug}`, 0.9, SITEMAP_ARTICLE_LOCALES)),
    ...sitemapCoreStations().flatMap((station) =>
      guideEntries(`/stations/${station.slug}`, stationSitemapPriority(station.slug)),
    ),
  ];
}
