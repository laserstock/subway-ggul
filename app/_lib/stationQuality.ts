import { guideDetail, sameGuideLine, type GuideDetail, type GuideStation } from "./guide";
import { STATION_LOCAL_GUIDES, type StationLocalGuide } from "./stationLocalGuides";

/**
 * Search-index quality gate for station guides.
 *
 * Every one of the 656 station-master entries has a public page in five languages, but most of the
 * outer-line stations (Incheon Line 1/2, Everline, Uijeongbu LRT, Gyeonggang, Gyeongchun, most of
 * Line 1 and the Gyeongui–Jungang / Suin–Bundang lines) have no verified restroom, locker, elevator
 * or transfer data and no hand-written notes. Those pages only carry the same templated sentences
 * with the station name swapped — Google crawls them and reports "Crawled – currently not indexed",
 * and they drag the site's overall quality down for AdSense review.
 *
 * A station guide is indexable only when it has something a template cannot produce:
 *  - hand-written local notes (STATION_LOCAL_GUIDES), or
 *  - all three facility datasets (restrooms, lockers, elevators), or
 *  - at least two facility datasets plus verified transfer data.
 * Everything else stays live and crawlable (`index: false, follow: true`) for visitors arriving
 * through the directory, line pages and neighbouring-station links, and rejoins the index
 * automatically once its data is filled in.
 */

/** Hand-written local guide for this station, respecting the line qualifier on shared names (e.g. 신촌역). */
export function stationLocalGuide(station: GuideStation): StationLocalGuide | null {
  const guide = STATION_LOCAL_GUIDES[station.ko];
  if (!guide) return null;
  return !guide.line || station.lines.some((line) => sameGuideLine(line, guide.line!)) ? guide : null;
}

export type StationDataDepth = {
  hasLocalGuide: boolean;
  /** How many of the three facility datasets (restrooms, lockers, elevators) have a row for this station. */
  facilityDatasets: number;
  hasTransfers: boolean;
  /** 0–4; a quick read of how much verified data the station page actually has. */
  depthScore: number;
};

export function stationDataDepth(station: GuideStation, detail: GuideDetail = guideDetail(station)): StationDataDepth {
  const hasLocalGuide = stationLocalGuide(station) !== null;
  const facilityDatasets =
    (detail.toilets.length ? 1 : 0) + (detail.lockers.length ? 1 : 0) + (detail.elevators.length ? 1 : 0);
  const hasTransfers = detail.transfers.length > 0;
  return {
    hasLocalGuide,
    facilityDatasets,
    hasTransfers,
    depthScore: facilityDatasets + (hasTransfers ? 1 : 0) + (hasLocalGuide ? 1 : 0),
  };
}

/** Whether `/[lang]/stations/[slug]` should be indexed (all languages share this answer). */
export function isIndexableStation(station: GuideStation): boolean {
  const depth = stationDataDepth(station);
  if (depth.hasLocalGuide) return true;
  if (depth.facilityDatasets >= 3) return true;
  return depth.facilityDatasets >= 2 && depth.hasTransfers;
}
