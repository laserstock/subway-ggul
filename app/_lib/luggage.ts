import { STATION_LOCKERS, type StationLocker } from "./stationLockers";
import { stationKeys, type Locale, type Localized, type StationOption } from "./stations";

const PLAY_SEARCH = "https://play.google.com/store/search?q=%EB%98%90%ED%83%80%EB%9D%BC%EC%BB%A4&c=apps&hl=";
const APP_STORE_SEARCH = "https://apps.apple.com/kr/search?term=%EB%98%90%ED%83%80%EB%9D%BC%EC%BB%A4";

/**
 * Each service in the reader's language: T-Locker's web app takes `?lang=` (zh-Hans for Simplified),
 * T-Luggage has /kor, /eng, /chi and /jap sites. Fees and hours are as published there, with a "may change" note.
 */
export const LUGGAGE_LINKS = {
  tLockerWeb: {
    ko: "https://tlocker.otpin.co/?lang=ko",
    en: "https://tlocker.otpin.co/?lang=en",
    zh: "https://tlocker.otpin.co/?lang=zh-Hans",
    ja: "https://tlocker.otpin.co/?lang=ja",
  },
  tLuggage: {
    ko: "https://www.tluggage.co.kr/kor",
    en: "https://www.tluggage.co.kr/eng",
    zh: "https://www.tluggage.co.kr/chi",
    ja: "https://www.tluggage.co.kr/jap",
  },
  appGooglePlay: { ko: `${PLAY_SEARCH}ko`, en: `${PLAY_SEARCH}en`, zh: `${PLAY_SEARCH}zh-CN`, ja: `${PLAY_SEARCH}ja` },
  appAppStore: { ko: APP_STORE_SEARCH, en: `${APP_STORE_SEARCH}&l=en-GB`, zh: `${APP_STORE_SEARCH}&l=zh-Hans-CN`, ja: `${APP_STORE_SEARCH}&l=ja` },
  callCenter: "tel:1877-1265",
} as const satisfies Record<string, Localized | string>;

export const LOCKER_HOURS = { open: 5, close: 24 } as const;
export const LUGGAGE_HOURS = { open: 9, close: 22 } as const;
export const LOCKER_MAX_DAYS = 5;
/**
 * T-Locker and T-Luggage pricing since the 2026-12-01 change: a 3-hour base period, overtime billed per
 * 10 minutes, and for T-Locker a 24-hour maximum. Verified on the operators' pages (tlocker.otpin.co,
 * tluggage.co.kr/eng) on 2026-12-18.
 */
export const BASE_HOURS = 3;
export const EXTRA_STEP_MINUTES = 10;
const STEPS_PER_HOUR = 60 / EXTRA_STEP_MINUTES;

export type LockerSize = "S" | "M" | "L";
export type LuggageSize = "S" | "M" | "L" | "XL";
/** Weekday / weekend-and-holiday price pair. */
type Fee = readonly [weekday: number, weekend: number];

/** `extra` is the charge per 10 minutes after the 3-hour base; `cap` is the 24-hour maximum. */
export const LOCKER_SIZES: Record<LockerSize, { label: Localized; dims: string; base: Fee; extra: number; cap: Fee }> = {
  S: { label: { ko: "소형", en: "Small", zh: "小号", ja: "小型" }, dims: "50×30×60cm", base: [2000, 2800], extra: 150, cap: [10100, 10900] },
  M: { label: { ko: "중형", en: "Medium", zh: "中号", ja: "中型" }, dims: "50×45×60cm", base: [3000, 4100], extra: 250, cap: [16500, 17600] },
  L: { label: { ko: "대형", en: "Large", zh: "大号", ja: "大型" }, dims: "50×90×60cm", base: [4000, 5500], extra: 350, cap: [22900, 24400] },
};

export const LUGGAGE_SIZES: Record<
  LuggageSize,
  { label: Localized; fits: Localized; base: Fee; extra: number; city: Fee; airport: Fee }
> = {
  S: {
    label: { ko: "S", en: "S" },
    fits: { ko: "20인치 이하", en: "up to 20\"", zh: "20英寸以下", ja: "20インチ以下" },
    base: [2700, 3600],
    extra: 300,
    city: [18000, 27000],
    airport: [22000, 31000],
  },
  M: {
    label: { ko: "M", en: "M" },
    fits: { ko: "20~23인치", en: "20–23\"", zh: "20~23英寸", ja: "20~23インチ" },
    base: [3600, 5400],
    extra: 400,
    city: [18000, 27000],
    airport: [22000, 31000],
  },
  L: {
    label: { ko: "L", en: "L" },
    fits: { ko: "23~27인치", en: "23–27\"", zh: "23~27英寸", ja: "23~27インチ" },
    base: [5400, 8100],
    extra: 600,
    city: [24000, 36000],
    airport: [28000, 40000],
  },
  XL: {
    label: { ko: "XL", en: "XL" },
    fits: { ko: "27인치 이상", en: "27\"+", zh: "27英寸以上", ja: "27インチ以上" },
    base: [8100, 11700],
    extra: 900,
    city: [29000, 43000],
    airport: [33000, 47000],
  },
};

export function lockerFee(size: LockerSize, hours: number, weekend: boolean) {
  const { base, extra, cap } = LOCKER_SIZES[size];
  const baseFee = base[weekend ? 1 : 0];
  if (hours <= BASE_HOURS) return baseFee;
  const steps = Math.ceil((hours - BASE_HOURS) * STEPS_PER_HOUR);
  return Math.min(baseFee + steps * extra, cap[weekend ? 1 : 0]);
}

export function luggageFee(size: LuggageSize, hours: number, weekend: boolean) {
  const { base, extra } = LUGGAGE_SIZES[size];
  const baseFee = base[weekend ? 1 : 0];
  if (hours <= BASE_HOURS) return baseFee;
  return baseFee + Math.ceil((hours - BASE_HOURS) * STEPS_PER_HOUR) * extra;
}

/** "3,300원" in Korean, "₩3,300" elsewhere. */
export function formatWon(amount: number, locale: Locale = "ko") {
  const number = amount.toLocaleString("ko-KR");
  return locale === "ko" ? `${number}원` : `₩${number}`;
}

/** "B2 2번 출구" / "B1 3·4번 출구" in the reader's language. */
export function exitText(where: string, locale: Locale) {
  if (locale === "ko") return where;
  return where.replace(/([\d·]+)번 출구/, (_, numbers: string) =>
    locale === "en" ? `Exit ${numbers}` : locale === "zh" ? `${numbers}号出口` : `${numbers}番出口`,
  );
}

export type LuggageDesk = { station: string; line: string; where: Localized };

/** 또타러기지 staffed desks (storage + same-day delivery). */
export const LUGGAGE_DESKS: LuggageDesk[] = [
  {
    station: "서울역",
    line: "1호선",
    where: { ko: "B1 1번 출구 방면", en: "B1, toward Exit 1", zh: "B1 1号出口方向", ja: "B1 1番出口方面" },
  },
  {
    station: "홍대입구역",
    line: "2호선",
    where: { ko: "B1 3·4번 출구 방면", en: "B1, toward Exits 3–4", zh: "B1 3·4号出口方向", ja: "B1 3·4番出口方面" },
  },
  {
    station: "잠실역",
    line: "2호선",
    where: { ko: "B1 3·4번 출구 방면", en: "B1, toward Exits 3–4", zh: "B1 3·4号出口方向", ja: "B1 3·4番出口方面" },
  },
  {
    station: "명동역",
    line: "4호선",
    where: { ko: "B1 9·10번 출구 방면", en: "B1, toward Exits 9–10", zh: "B1 9·10号出口方向", ja: "B1 9·10番出口方面" },
  },
  {
    station: "김포공항역",
    line: "5호선",
    where: { ko: "B1 i-센터 방면", en: "B1, by the i-Center", zh: "B1 i-中心方向", ja: "B1 iセンター方面" },
  },
  {
    station: "종로3가역",
    line: "5호선",
    where: { ko: "B1 6번 출구 방면", en: "B1, toward Exit 6", zh: "B1 6号出口方向", ja: "B1 6番出口方面" },
  },
  {
    station: "강남역",
    line: "2호선",
    where: {
      ko: "9·10번 출구 방향 (10:00~22:00)",
      en: "Toward Exits 9–10 (10:00–22:00)",
      zh: "9·10号出口方向（10:00~22:00）",
      ja: "9・10番出口方面（10:00~22:00）",
    },
  },
  {
    station: "수서역",
    line: "3호선",
    where: { ko: "B1 1·5번 출구 방향", en: "B1, toward Exits 1 and 5", zh: "B1 1·5号出口方向", ja: "B1 1・5番出口方面" },
  },
];

export type StorageRoom = "small" | "medium" | "large";

export const STORAGE_ROOMS: Record<StorageRoom, { label: Localized; size: Localized; monthly: number }> = {
  small: {
    label: { ko: "0.15평", en: "0.15 pyeong", zh: "0.5㎡", ja: "0.5㎡" },
    size: { ko: "1×1×1.05m", en: "1×1×1.05 m" },
    monthly: 49000,
  },
  medium: {
    label: { ko: "0.3평", en: "0.3 pyeong", zh: "1㎡", ja: "1㎡" },
    size: { ko: "1×1×2.1m", en: "1×1×2.1 m" },
    monthly: 79000,
  },
  large: {
    label: { ko: "0.5평", en: "0.5 pyeong", zh: "1.65㎡", ja: "1.65㎡" },
    size: { ko: "1×1.5×2.1m", en: "1×1.5×2.1 m" },
    monthly: 131000,
  },
};

/** Discount for paying 3, 6 or 12 months up front. */
export const STORAGE_DISCOUNTS = [
  { months: 3, rate: 0.1 },
  { months: 6, rate: 0.15 },
  { months: 12, rate: 0.2 },
] as const;

export type StorageSite = { station: string; line: string; where: string; rooms: StorageRoom[] };

/** 또타스토리지 long-term storage rooms; booked in the 또타라커 app. */
export const STORAGE_SITES: StorageSite[] = [
  { station: "신정역", line: "5호선", where: "B2 2번 출구", rooms: ["medium"] },
  { station: "답십리역", line: "5호선", where: "B2 2번 출구", rooms: ["medium"] },
  { station: "군자역", line: "5호선", where: "B1 5번 출구", rooms: ["small", "medium"] },
  { station: "월드컵경기장역", line: "6호선", where: "B2 2번 출구", rooms: ["medium"] },
  { station: "광흥창역", line: "6호선", where: "B2 2번 출구", rooms: ["medium"] },
  { station: "창신역", line: "6호선", where: "B1 4번 출구", rooms: ["medium", "large"] },
  { station: "안암역", line: "6호선", where: "B2 1번 출구", rooms: ["small", "medium"] },
  { station: "봉화산역", line: "6호선", where: "B1 2번 출구", rooms: ["medium"] },
  { station: "중계역", line: "7호선", where: "B2 1번 출구", rooms: ["medium", "large"] },
  { station: "태릉입구역", line: "7호선", where: "B1 3·4번 출구", rooms: ["medium", "large"] },
  { station: "상봉역", line: "7호선", where: "B1 3번 출구", rooms: ["medium", "large"] },
  { station: "반포역", line: "7호선", where: "B1 4번 출구", rooms: ["medium", "large"] },
  { station: "이수역", line: "7호선", where: "B3 10번 출구", rooms: ["medium", "large"] },
  { station: "신풍역", line: "7호선", where: "B1 1번 출구", rooms: ["medium", "large"] },
  { station: "마들역", line: "7호선", where: "B1 3번 출구", rooms: ["small", "medium"] },
  { station: "하계역", line: "7호선", where: "B1 6번 출구", rooms: ["medium"] },
  { station: "어린이대공원역", line: "7호선", where: "B1 5번 출구", rooms: ["small", "medium", "large"] },
  { station: "논현역", line: "7호선", where: "B2 3번 출구", rooms: ["medium", "large"] },
  { station: "남성역", line: "7호선", where: "B2 1번 출구", rooms: ["medium", "large"] },
  { station: "가락시장역", line: "8호선", where: "B1 2·3번 출구", rooms: ["medium", "large"] },
];

export function stationLockers(station: StationOption): readonly StationLocker[] {
  for (const key of stationKeys(station)) {
    const found = STATION_LOCKERS[key];
    if (found) return found;
  }
  return [];
}

export function stationDesk(station: StationOption) {
  const keys = stationKeys(station);
  return LUGGAGE_DESKS.find((desk) => keys.includes(desk.station)) ?? null;
}

export function stationStorage(station: StationOption) {
  const keys = stationKeys(station);
  return STORAGE_SITES.find((site) => keys.includes(site.station)) ?? null;
}

export type LuggagePlan = "hours" | "send" | "months";
export type BagSize = "bag" | "carryOn" | "large";
export type LuggageService = "tLocker" | "tLuggage" | "storage";

export type LuggagePick = { service: LuggageService; lockerSize?: LockerSize; luggageSize?: LuggageSize };

export function recommendLuggage(plan: LuggagePlan, bag: BagSize, station: StationOption | null): LuggagePick {
  if (plan === "months") return { service: "storage" };
  const luggageSize: LuggageSize = bag === "large" ? "L" : "S";
  if (plan === "send") return { service: "tLuggage", luggageSize };
  if (bag === "large" && station && stationDesk(station)) return { service: "tLuggage", luggageSize };
  const lockerSize: LockerSize = bag === "bag" ? "S" : bag === "carryOn" ? "M" : "L";
  return { service: "tLocker", lockerSize };
}

export function isWeekend(date: Date) {
  const day = date.getDay();
  return day === 0 || day === 6;
}
