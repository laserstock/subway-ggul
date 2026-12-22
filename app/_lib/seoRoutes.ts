import {
  distanceMeters,
  guideByKo,
  guideDetail,
  guideStation,
  type GuideDetail,
  type GuideStation,
} from "./guide";
import { exitName, lineLabel, stationTitle } from "./guideCopy";
import { contentLocale, type GuideLocale } from "./guideLocale";
import { t } from "./i18n";
import { findRoute, networkStationId, networkStationPoint, type Route } from "./routeFinder";
import { SEO_TOP15_KOS } from "./seoHubs";

/**
 * Sitemap throttle for programmatic route pages.
 * ~375 pairs × 4 locales ≈ 1,500 URLs to start; raise toward ~2,500 for ~10,000 URLs later.
 */
export const MAX_ROUTE_COMBINATIONS = 375;

/** Full hub pool size for directed pairs (50 × 49 ≈ 2,450). */
export const ROUTE_HUB_CAP = 50;

/**
 * Tourist + commute hubs used for route SEO pairs and station-page “popular routes”.
 * Order = priority (earlier = more important for ranking / internal links).
 */
export const ROUTE_HUB_KOS = [
  "서울역",
  "명동역",
  "홍대입구역",
  "성수역",
  "강남역",
  "잠실역",
  "인천공항1터미널역",
  "인천공항2터미널역",
  "김포공항역",
  "경복궁역",
  "안국역",
  "이태원역",
  "신논현역",
  "압구정로데오역",
  "여의도역",
  "을지로3가역",
  "신촌역",
  "시청역",
  "광화문역",
  "동대문역사문화공원역",
  "동대문역",
  "고속터미널역",
  "삼성역",
  "선릉역",
  "역삼역",
  "교대역",
  "사당역",
  "신도림역",
  "합정역",
  "공덕역",
  "왕십리역",
  "건대입구역",
  "혜화역",
  "종로3가역",
  "종각역",
  "을지로입구역",
  "충무로역",
  "신사역",
  "압구정역",
  "디지털미디어시티역",
  "영등포역",
  "당산역",
  "노원역",
  "수서역",
  "양재역",
  "잠실새내역",
  "종합운동장역",
  "성신여대입구역",
  "이촌역",
  "삼각지역",
] as const;

export type RoutePair = {
  from: GuideStation;
  to: GuideStation;
  slug: string;
};

export type RouteFacilitySummary = {
  toiletInside: number;
  toiletOutside: number;
  toiletExits: string[];
  elevatorExits: string[];
  lockerBanks: number;
  lockerSlots: number;
};

export type RouteGuide = {
  from: GuideStation;
  to: GuideStation;
  slug: string;
  minutes: number;
  stops: number;
  transfers: number;
  transferNames: string[];
  lineNames: string[];
  lineKeys: string[];
  fareWon: number;
  distanceKm: number;
  direct: boolean;
  fromFacilities: RouteFacilitySummary;
  toFacilities: RouteFacilitySummary;
};

function resolveHubs(names: readonly string[], cap: number): GuideStation[] {
  const seen = new Set<string>();
  const out: GuideStation[] = [];
  for (const ko of names) {
    const station = guideByKo(ko);
    if (!station || seen.has(station.slug)) continue;
    seen.add(station.slug);
    out.push(station);
    if (out.length >= cap) break;
  }
  return out;
}

let hubsCache: GuideStation[] | null = null;

export function routeHubStations(): GuideStation[] {
  if (!hubsCache) hubsCache = resolveHubs(ROUTE_HUB_KOS, ROUTE_HUB_CAP);
  return hubsCache;
}

export function routeSlug(fromSlug: string, toSlug: string) {
  return `${fromSlug}-to-${toSlug}`;
}

/** Parse `{from}-to-{to}`; station slugs may themselves contain hyphens. */
export function parseRouteSlug(slug: string): { fromSlug: string; toSlug: string } | null {
  const marker = "-to-";
  const index = slug.indexOf(marker);
  if (index <= 0) return null;
  const fromSlug = slug.slice(0, index);
  const toSlug = slug.slice(index + marker.length);
  if (!fromSlug || !toSlug || fromSlug === toSlug) return null;
  return { fromSlug, toSlug };
}

export function routePath(fromSlug: string, toSlug: string) {
  return `/routes/${routeSlug(fromSlug, toSlug)}`;
}

function networkId(station: GuideStation) {
  return networkStationId(station.ko, station);
}

function pairScore(from: GuideStation, to: GuideStation, fromRank: number, toRank: number) {
  let score = 1_200 - fromRank * 7 - toRank * 9;
  if (from.ko.includes("공항")) score += 90;
  if (to.ko.includes("공항")) score += 35;
  const touristTo = new Set([
    "명동역",
    "홍대입구역",
    "강남역",
    "성수역",
    "경복궁역",
    "이태원역",
    "잠실역",
    "안국역",
    "동대문역",
  ]);
  if (touristTo.has(to.ko)) score += 55;
  if (touristTo.has(from.ko)) score += 20;
  // Prefer city-scale hops over tiny adjacent hops for SEO value.
  const km = distanceMeters(from.lat, from.lng, to.lat, to.lng) / 1000;
  if (km >= 3 && km <= 35) score += 25;
  if (km < 1.2) score -= 40;
  return score;
}

function haversineMeters(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  return distanceMeters(a.lat, a.lng, b.lat, b.lng);
}

function routeDistanceKm(route: Route) {
  let meters = 0;
  for (const leg of route.legs) {
    for (let i = 1; i < leg.stationIds.length; i++) {
      const a = networkStationPoint(leg.stationIds[i - 1]!);
      const b = networkStationPoint(leg.stationIds[i]!);
      if (a && b) meters += haversineMeters(a, b);
    }
  }
  for (const transfer of route.transfers) {
    meters += (transfer.walkSeconds / 60) * 80;
  }
  return meters / 1000;
}

/** Adult transit-card estimate for 수도권 통합요금 (₩1,550 / 10km, +₩100 per 5km to 50km, then +₩100 per 8km). */
export function estimateFareWon(distanceKm: number) {
  const base = 1_550;
  if (distanceKm <= 10) return base;
  if (distanceKm <= 50) return base + Math.ceil((distanceKm - 10) / 5) * 100;
  return base + 800 + Math.ceil((distanceKm - 50) / 8) * 100;
}

function stopCount(route: Route) {
  return route.legs.reduce((sum, leg) => sum + Math.max(0, leg.stationIds.length - 1), 0);
}

function facilitySummary(detail: GuideDetail, locale: GuideLocale): RouteFacilitySummary {
  const base = contentLocale(locale);
  const toiletExits = [
    ...new Set(detail.toilets.map((row) => row.exit).filter((exit): exit is string => Boolean(exit))),
  ];
  const elevatorExits = [
    ...new Set(detail.elevators.map((row) => exitName(t(row.exit, base), base))),
  ];
  return {
    toiletInside: detail.toilets.filter((row) => row.gate === "inside").length,
    toiletOutside: detail.toilets.filter((row) => row.gate === "outside").length,
    toiletExits,
    elevatorExits,
    lockerBanks: detail.lockers.length,
    lockerSlots: detail.lockers.reduce((sum, row) => sum + (row.slots ?? 0), 0),
  };
}

function transferStationNames(route: Route, locale: GuideLocale): string[] {
  return route.transfers.map((transfer, index) => {
    const leg = route.legs[index];
    const lastId = leg?.stationIds.at(-1);
    if (lastId != null) {
      const point = networkStationPoint(lastId);
      const guide = point ? guideByKo(transfer.station, point) : guideByKo(transfer.station);
      if (guide) return stationTitle(guide, locale);
    }
    return transfer.station;
  });
}

/** Full route guide payload for a from→to pair, or null if stations/route cannot be resolved. */
export function buildRouteGuide(fromSlug: string, toSlug: string, locale: GuideLocale): RouteGuide | null {
  const from = guideStation(fromSlug);
  const to = guideStation(toSlug);
  if (!from || !to || from.slug === to.slug) return null;
  const fromId = networkId(from);
  const toId = networkId(to);
  if (fromId === null || toId === null) return null;
  const route = findRoute(fromId, toId, "fastest");
  if (!route) return null;
  const distanceKm = routeDistanceKm(route);
  const base = contentLocale(locale);
  return {
    from,
    to,
    slug: routeSlug(from.slug, to.slug),
    minutes: Math.max(1, Math.ceil(route.seconds / 60)),
    stops: stopCount(route),
    transfers: route.transfers.length,
    transferNames: transferStationNames(route, locale),
    lineNames: [...new Set(route.legs.map((leg) => lineLabel(leg.line, locale)))],
    lineKeys: [...new Set(route.legs.map((leg) => leg.line))],
    fareWon: estimateFareWon(distanceKm),
    distanceKm: Math.round(distanceKm * 10) / 10,
    direct: route.transfers.length === 0,
    fromFacilities: facilitySummary(guideDetail(from), locale),
    toFacilities: facilitySummary(guideDetail(to), locale),
  };
}

let allPairsCache: RoutePair[] | null = null;

/**
 * Directed hub×hub pairs with a resolvable network route, ranked for SEO value.
 * Caps at ROUTE_HUB_CAP × (ROUTE_HUB_CAP − 1) before filtering.
 */
export function allRoutePairs(): RoutePair[] {
  if (allPairsCache) return allPairsCache;
  const hubs = routeHubStations();
  const ranked: { pair: RoutePair; score: number }[] = [];
  for (let i = 0; i < hubs.length; i++) {
    for (let j = 0; j < hubs.length; j++) {
      if (i === j) continue;
      const from = hubs[i]!;
      const to = hubs[j]!;
      const fromId = networkId(from);
      const toId = networkId(to);
      if (fromId === null || toId === null) continue;
      if (!findRoute(fromId, toId, "fastest")) continue;
      ranked.push({
        pair: { from, to, slug: routeSlug(from.slug, to.slug) },
        score: pairScore(from, to, i, j),
      });
    }
  }
  ranked.sort((a, b) => b.score - a.score || a.pair.slug.localeCompare(b.pair.slug));
  allPairsCache = ranked.map((row) => row.pair);
  return allPairsCache;
}

/** Pairs exposed in sitemap.xml — gated by MAX_ROUTE_COMBINATIONS. */
export function sitemapRoutePairs(): RoutePair[] {
  return allRoutePairs().slice(0, MAX_ROUTE_COMBINATIONS);
}

/**
 * Programmatic route pages are still generated for every hub pair, but only this many best-scoring
 * pairs are search-indexable. The rest duplicate the same route-fact sentences with a different
 * station name — Google crawls them and leaves them out of the index ("Crawled – currently not
 * indexed"), so they carry `noindex, follow` and stay available for visitors clicking through.
 */
export const INDEXABLE_ROUTE_PAIRS = 60;

let indexableRouteSlugs: Set<string> | null = null;

export function isIndexableRoute(slug: string): boolean {
  if (!indexableRouteSlugs) {
    indexableRouteSlugs = new Set(allRoutePairs().slice(0, INDEXABLE_ROUTE_PAIRS).map((pair) => pair.slug));
  }
  return indexableRouteSlugs.has(slug);
}

const POPULAR_FROM_STATION = 6;

/**
 * Destinations shown on a station guide as “popular routes from here”.
 * Prefers TOP15 / route hubs and only keeps pairs that resolve on the network.
 */
export function popularRoutesFrom(station: GuideStation): GuideStation[] {
  const hubs = resolveHubs([...SEO_TOP15_KOS, ...ROUTE_HUB_KOS], 24);
  const fromId = networkId(station);
  if (fromId === null) return [];
  const out: GuideStation[] = [];
  for (const hub of hubs) {
    if (hub.slug === station.slug) continue;
    const toId = networkId(hub);
    if (toId === null) continue;
    if (!findRoute(fromId, toId, "fastest")) continue;
    out.push(hub);
    if (out.length >= POPULAR_FROM_STATION) break;
  }
  return out;
}

/** Params for static generation: sitemap pairs (expand later by raising MAX_ROUTE_COMBINATIONS). */
export function routeStaticSlugs(): string[] {
  return sitemapRoutePairs().map((pair) => pair.slug);
}

export function formatFare(locale: GuideLocale, won: number) {
  const base = contentLocale(locale);
  if (base === "en") return `₩${won.toLocaleString("en-US")}`;
  if (base === "zh") return `约₩${won.toLocaleString("zh-CN")}`;
  if (base === "ja") return `約₩${won.toLocaleString("ja-JP")}`;
  return `약 ${won.toLocaleString("ko-KR")}원`;
}
