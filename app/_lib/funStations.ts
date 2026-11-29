import type { Localized } from "./i18n";
import { t, type Locale } from "./i18n";
import { contentLocale, type GuideLocale } from "./guideLocale";
import { inScript } from "./hant";

/**
 * Seoul Metro “Fun Station” specialty spaces (러너/핏/스마트운동).
 * Only 6 stations as of 2026-03-31 — kept as a static module so most stations stay unchanged.
 */

export type FunAmenityId =
  | "changingRoom"
  | "powderRoom"
  | "lockers"
  | "gym"
  | "shower"
  | "parkGolf"
  | "fitnessCheck"
  | "indoorBike"
  | "runningVending";

export type FunStation = {
  /** Canonical Korean name with 역. */
  ko: string;
  /** Guide / sitemap slug when known. */
  slug: string;
  line: Localized;
  facilityName: Localized;
  location: Localized;
  /** Highlight callout (e.g. Hoehyeon paid-area gate). */
  locationNote?: Localized;
  hours: Localized;
  content: Localized;
  amenities: FunAmenityId[];
  /** Source snapshot date (YYYY-MM-DD). */
  asOf: string;
};

export const FUN_AMENITY_LABELS: Record<FunAmenityId, Localized> = {
  changingRoom: { ko: "탈의실", en: "Changing room", zh: "更衣室", ja: "更衣室" },
  powderRoom: { ko: "파우더룸", en: "Powder room", zh: "化妆间", ja: "パウダールーム" },
  lockers: { ko: "물품보관함", en: "Lockers", zh: "储物柜", ja: "ロッカー" },
  gym: { ko: "헬스장", en: "Gym", zh: "健身房", ja: "ジム" },
  shower: { ko: "샤워시설", en: "Showers", zh: "淋浴", ja: "シャワー" },
  parkGolf: { ko: "파크골프", en: "Park golf", zh: "公园高尔夫", ja: "パークゴルフ" },
  fitnessCheck: { ko: "체력측정", en: "Fitness check", zh: "体能测试", ja: "体力測定" },
  indoorBike: { ko: "실내바이크", en: "Indoor bikes", zh: "室内单车", ja: "室内バイク" },
  runningVending: {
    ko: "러닝 용품 자판기",
    en: "Running-gear vending",
    zh: "跑步用品贩卖机",
    ja: "ランニング用品自販機",
  },
};

/** Public Seoul Metro Fun Station rows — 2026-03-31 snapshot. */
export const FUN_STATIONS: readonly FunStation[] = [
  {
    ko: "여의나루역",
    slug: "yeouinaru",
    line: { ko: "5호선", en: "Line 5", zh: "5号线", ja: "5号線" },
    facilityName: { ko: "러너스테이션", en: "Runner Station", zh: "跑者驿站", ja: "ランナーステーション" },
    location: {
      ko: "M1~B1층 대합실 (1~4번 출구)",
      en: "Concourse M1–B1 (Exits 1–4)",
      zh: "M1~B1层大厅（1~4号出口）",
      ja: "M1〜B1階コンコース（1〜4番出口）",
    },
    hours: {
      ko: "매일 06:00~24:00",
      en: "Daily 06:00–24:00",
      zh: "每天 06:00~24:00",
      ja: "毎日 06:00〜24:00",
    },
    content: { ko: "러닝", en: "Running", zh: "跑步", ja: "ランニング" },
    amenities: ["changingRoom", "powderRoom", "lockers"],
    asOf: "2026-03-31",
  },
  {
    ko: "뚝섬역",
    slug: "ttukseom",
    line: { ko: "2호선", en: "Line 2", zh: "2号线", ja: "2号線" },
    facilityName: { ko: "핏스테이션", en: "Fit Station", zh: "健身驿站", ja: "フィットステーション" },
    location: {
      ko: "2층 대합실 (3~6번 출구)",
      en: "2F concourse (Exits 3–6)",
      zh: "2层大厅（3~6号出口）",
      ja: "2階コンコース（3〜6番出口）",
    },
    hours: {
      ko: "평일 06:30~20:30, 주말 10:00~23:50",
      en: "Weekdays 06:30–20:30 · Weekends 10:00–23:50",
      zh: "工作日 06:30~20:30，周末 10:00~23:50",
      ja: "平日 06:30〜20:30、土日 10:00〜23:50",
    },
    content: { ko: "그룹피티", en: "Group PT", zh: "团课私教", ja: "グループPT" },
    amenities: ["gym", "changingRoom", "lockers", "shower", "powderRoom"],
    asOf: "2026-03-31",
  },
  {
    ko: "먹골역",
    slug: "meokgol",
    line: { ko: "7호선", en: "Line 7", zh: "7号线", ja: "7号線" },
    facilityName: {
      ko: "스마트운동스테이션",
      en: "Smart Workout Station",
      zh: "智能运动驿站",
      ja: "スマート運動ステーション",
    },
    location: {
      ko: "B1층 역무실 앞 (1번, 8번 출구)",
      en: "B1 in front of the station office (Exits 1 & 8)",
      zh: "B1层站务室前（1号、8号出口）",
      ja: "B1階・駅事務室前（1番・8番出口）",
    },
    hours: {
      ko: "평일 10:00~21:00, 토요일/공휴일 10:00~20:00",
      en: "Weekdays 10:00–21:00 · Sat/holidays 10:00–20:00",
      zh: "工作日 10:00~21:00，周六/公休日 10:00~20:00",
      ja: "平日 10:00〜21:00、土曜・祝日 10:00〜20:00",
    },
    content: { ko: "파크골프, 체력측정", en: "Park golf & fitness check", zh: "公园高尔夫与体能测试", ja: "パークゴルフ・体力測定" },
    amenities: ["parkGolf", "fitnessCheck", "indoorBike", "lockers"],
    asOf: "2026-03-31",
  },
  {
    ko: "광화문역",
    slug: "gwanghwamun",
    line: { ko: "5호선", en: "Line 5", zh: "5号线", ja: "5号線" },
    facilityName: { ko: "러너지원공간", en: "Runner support space", zh: "跑者支持空间", ja: "ランナー支援スペース" },
    location: {
      ko: "B2층 대합실 통로 (3~6번 출구)",
      en: "B2 concourse passage (Exits 3–6)",
      zh: "B2层大厅通道（3~6号出口）",
      ja: "B2階コンコース通路（3〜6番出口）",
    },
    hours: {
      ko: "매일 05:30~23:00",
      en: "Daily 05:30–23:00",
      zh: "每天 05:30~23:00",
      ja: "毎日 05:30〜23:00",
    },
    content: { ko: "러닝", en: "Running", zh: "跑步", ja: "ランニング" },
    amenities: ["changingRoom", "powderRoom", "lockers", "runningVending"],
    asOf: "2026-03-31",
  },
  {
    ko: "월드컵경기장역",
    slug: "world-cup-stadium",
    line: { ko: "6호선", en: "Line 6", zh: "6号线", ja: "6号線" },
    facilityName: { ko: "러너지원공간", en: "Runner support space", zh: "跑者支持空间", ja: "ランナー支援スペース" },
    location: {
      ko: "B2층(구.수방창고) (3번 출구와 개찰구)",
      en: "B2 (former flood warehouse) near Exit 3 & gates",
      zh: "B2层（原防洪仓库）靠近3号出口与检票口",
      ja: "B2階（旧・水防倉庫）3番出口と改札付近",
    },
    hours: {
      ko: "매일 05:30~23:00",
      en: "Daily 05:30–23:00",
      zh: "每天 05:30~23:00",
      ja: "毎日 05:30〜23:00",
    },
    content: { ko: "러닝", en: "Running", zh: "跑步", ja: "ランニング" },
    amenities: ["changingRoom", "powderRoom", "lockers", "runningVending"],
    asOf: "2026-03-31",
  },
  {
    ko: "회현역",
    slug: "hoehyeon",
    line: { ko: "4호선", en: "Line 4", zh: "4号线", ja: "4号線" },
    facilityName: { ko: "러너지원공간", en: "Runner support space", zh: "跑者支持空间", ja: "ランナー支援スペース" },
    location: {
      ko: "B1층 (5번 개찰구 내)",
      en: "B1 inside Gate 5 (paid area)",
      zh: "B1层（5号检票口内）",
      ja: "B1階（5番改札内）",
    },
    locationNote: {
      ko: "5번 개찰구 안 — 이미 개찰을 통과한 뒤 이용",
      en: "Inside Gate 5 — use after tapping in",
      zh: "位于5号检票口内，需进站后使用",
      ja: "5番改札の内側。入場後に利用",
    },
    hours: {
      ko: "매일 05:30~23:00",
      en: "Daily 05:30–23:00",
      zh: "每天 05:30~23:00",
      ja: "毎日 05:30〜23:00",
    },
    content: { ko: "러닝", en: "Running", zh: "跑步", ja: "ランニング" },
    amenities: ["changingRoom", "powderRoom", "lockers", "runningVending"],
    asOf: "2026-03-31",
  },
] as const;

/** Strip 역 / Station / 站 / 駅 and whitespace for fuzzy matching. */
export function normalizeFunStationKey(name: string) {
  return name
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/역$/u, "")
    .replace(/station$/i, "")
    .replace(/站$/u, "")
    .replace(/駅$/u, "");
}

const BY_KEY = new Map<string, FunStation>();
const BY_SLUG = new Map<string, FunStation>();

/** Extra lookup keys (romanization / short forms) so AI stationHint matches in any locale. */
const EXTRA_KEYS: Record<string, string> = {
  yeouinaru: "여의나루역",
  ttukseom: "뚝섬역",
  meokgol: "먹골역",
  gwanghwamun: "광화문역",
  "worldcupstadium": "월드컵경기장역",
  "world-cup-stadium": "월드컵경기장역",
  hoehyeon: "회현역",
  汝矣渡口: "여의나루역",
  纛岛: "뚝섬역",
  墨谷: "먹골역",
  光化门: "광화문역",
  光化門: "광화문역",
  世界杯体育场: "월드컵경기장역",
  会贤: "회현역",
  会賢: "회현역",
  汝矣ナル: "여의나루역",
  トゥクソム: "뚝섬역",
  モッコル: "먹골역",
  ワールドカップ競技場: "월드컵경기장역",
  会賢駅: "회현역",
};

for (const row of FUN_STATIONS) {
  BY_KEY.set(normalizeFunStationKey(row.ko), row);
  BY_SLUG.set(row.slug, row);
}
for (const [alias, ko] of Object.entries(EXTRA_KEYS)) {
  const row = BY_KEY.get(normalizeFunStationKey(ko));
  if (row) BY_KEY.set(normalizeFunStationKey(alias), row);
}

export function funStationByKo(name: string | null | undefined): FunStation | null {
  if (!name) return null;
  return BY_KEY.get(normalizeFunStationKey(name)) ?? null;
}

export function funStationBySlug(slug: string | null | undefined): FunStation | null {
  if (!slug) return null;
  return BY_SLUG.get(slug) ?? funStationByKo(slug);
}

export function funAmenityLabel(id: FunAmenityId, locale: Locale | GuideLocale) {
  const base = locale === "zh-tw" ? "zh" : (locale as Locale);
  const text = t(FUN_AMENITY_LABELS[id], base);
  return locale === "zh-tw" ? inScript("zh-tw", text) : text;
}

export function funStationLabel(value: Localized, locale: Locale | GuideLocale) {
  const base = contentLocale(locale === "zh-tw" ? "zh-tw" : (locale as GuideLocale));
  const text = t(value, base);
  return locale === "zh-tw" ? inScript("zh-tw", text) : text;
}

/** Compact lines for AI concierge system context. */
export function funStationContextLines(stationKo: string): string[] {
  const row = funStationByKo(stationKo);
  if (!row) return [];
  const amenities = row.amenities.map((id) => FUN_AMENITY_LABELS[id].ko).join(", ");
  return [
    `- fun_station: ${row.facilityName.ko} (${row.line.ko})`,
    `- fun_location: ${row.location.ko}${row.locationNote ? ` / ${row.locationNote.ko}` : ""}`,
    `- fun_hours: ${row.hours.ko}`,
    `- fun_content: ${row.content.ko}`,
    `- fun_amenities: ${amenities}`,
    `- fun_as_of: ${row.asOf}`,
  ];
}

/** One SEO/FAQ sentence for the station guide. */
export function funStationSeoBlurb(stationKo: string, locale: GuideLocale): string | null {
  const row = funStationByKo(stationKo);
  if (!row) return null;
  const base = contentLocale(locale);
  const name = funStationLabel(row.facilityName, locale);
  const loc = funStationLabel(row.location, locale);
  const hours = funStationLabel(row.hours, locale);
  const amenities = row.amenities.map((id) => funAmenityLabel(id, locale)).join(base === "en" ? ", " : "·");
  const note = row.locationNote ? funStationLabel(row.locationNote, locale) : "";
  if (base === "en") {
    return (
      `${name} (Seoul Metro Fun Station) is at ${loc}; open ${hours}. Amenities: ${amenities}.` +
      (note ? ` Note: ${note}.` : "")
    );
  }
  if (base === "zh") {
    return `本站有地铁特色空间「${name}」，位置${loc}，开放时间${hours}，设施包括${amenities}。` + (note ? `${note}。` : "");
  }
  if (base === "ja") {
    return `この駅には地下鉄特化スペース「${name}」があり、場所は${loc}、営業は${hours}、設備は${amenities}です。` + (note ? `${note}。` : "");
  }
  return (
    `이 역에는 서울교통공사 펀스테이션 「${name}」이 있어요. 위치 ${loc}, 운영 ${hours}, 시설 ${amenities}.` +
    (note ? ` ${note}.` : "")
  );
}
