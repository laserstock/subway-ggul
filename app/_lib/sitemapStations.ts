import { GUIDE_STATIONS, guideByKo, guideDetail, type GuideStation } from "./guide";
import { SEO_PRIORITY_SLUGS } from "./seoHubs";
import { STATION_LOCAL_GUIDES } from "./stationLocalGuides";
import { isIndexableStation } from "./stationQuality";

/**
 * Locales listed in the sitemap for guide and station URLs.
 * `/zh-tw` pages still exist and stay in on-page hreflang.
 */
export const SITEMAP_LOCALES = ["ko", "en", "ja", "zh"] as const;
export type SitemapLocale = (typeof SITEMAP_LOCALES)[number];

/** Guide articles are listed in every sitemap locale so AdSense crawlers see dense multilingual URLs. */
export const SITEMAP_ARTICLE_LOCALES: readonly SitemapLocale[] = SITEMAP_LOCALES;

/**
 * Only the strongest hubs enter the sitemap. Every other station page stays live and is reached through
 * line pages, the station directory, neighbour links and transfer-hub links.
 *
 * Stations that fail the indexability gate (`isIndexableStation`) are never listed: a station with only
 * templated copy and no verified facility data would otherwise spend Google's crawl budget on a page it
 * reports as "Crawled – currently not indexed".
 */
export const SITEMAP_STATION_CAP = 100;

/**
 * Hand-picked first: where foreign-visitor and commuter search demand concentrates. 연남 is a neighbourhood,
 * not a station, so 가좌 (the Gyeongui–Jungang stop beside it) stands in. 송도 is covered by 송도역 and 센트럴파크역.
 */
export const SITEMAP_CURATED_STATION_KOS = [
  "명동역",
  "홍대입구역",
  "성수역",
  "강남역",
  "잠실역",
  "서울역",
  "인천공항1터미널역",
  "인천공항2터미널역",
  "을지로입구역",
  "을지로3가역",
  "종로3가역",
  "안국역",
  "경복궁역",
  "광화문역",
  "신촌역",
  "이태원역",
  "한강진역",
  "여의도역",
  "여의나루역",
  "고속터미널역",
  "건대입구역",
  "왕십리역",
  "동대문역사문화공원역",
  "동대문역",
  "혜화역",
  "압구정역",
  "압구정로데오역",
  "신사역",
  "삼성역",
  "선릉역",
  "역삼역",
  "교대역",
  "사당역",
  "신도림역",
  "영등포역",
  "용산역",
  "공덕역",
  "합정역",
  "망원역",
  "가좌역",
  "연신내역",
  "노원역",
  "수유역",
  "청량리역",
  "회기역",
  "천호역",
  "잠실새내역",
  "문정역",
  "판교역",
  "수원역",
  "부평역",
  "인천역",
  "송도역",
  "센트럴파크역",
] as const;

function stationScore(station: GuideStation) {
  const detail = guideDetail(station);
  let score = 0;
  if (SEO_PRIORITY_SLUGS.has(station.slug)) score += 100;
  if (STATION_LOCAL_GUIDES[station.ko]) score += 40;
  if (station.lines.length > 1) score += 30;
  score += Math.min(detail.toilets.length, 3) * 8;
  score += Math.min(detail.lockers.length, 3) * 8;
  score += Math.min(detail.elevators.length, 3) * 8;
  score += Math.min(detail.exits.length, 8) * 2;
  score += Math.min(detail.transfers.length, 4) * 5;
  // Prefer Seoul-core geography over far outer terminals.
  const dist = Math.hypot(station.lat - 37.55, station.lng - 126.99);
  score += Math.max(0, 20 - dist * 40);
  return score;
}

let cached: GuideStation[] | null = null;

/**
 * The sitemap's station set: the curated list above, topped up to the cap with the next-best stations by
 * facility richness, transfers and closeness to central Seoul.
 */
export function sitemapCoreStations(): GuideStation[] {
  if (cached) return cached;
  const picked = new Map<string, GuideStation>();
  for (const ko of SITEMAP_CURATED_STATION_KOS) {
    const station = guideByKo(ko);
    if (station && isIndexableStation(station)) picked.set(station.slug, station);
  }
  const ranked = [...GUIDE_STATIONS]
    .filter(isIndexableStation)
    .sort((a, b) => {
      const diff = stationScore(b) - stationScore(a);
      return diff !== 0 ? diff : a.slug.localeCompare(b.slug);
    });
  for (const station of ranked) {
    if (picked.size >= SITEMAP_STATION_CAP) break;
    picked.set(station.slug, station);
  }
  cached = [...picked.values()].slice(0, SITEMAP_STATION_CAP);
  return cached;
}

export function isSitemapCoreStation(slug: string) {
  return sitemapCoreStations().some((station) => station.slug === slug);
}
