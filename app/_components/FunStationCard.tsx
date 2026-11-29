import {
  funAmenityLabel,
  funStationByKo,
  funStationBySlug,
  funStationLabel,
  type FunStation,
} from "../_lib/funStations";
import type { GuideLocale } from "../_lib/guideLocale";
import type { Locale } from "../_lib/i18n";

const CARD_COPY = {
  prefix: {
    ko: "지하철 특화 공간",
    en: "Metro specialty space",
    zh: "地铁特色空间",
    ja: "地下鉄特化スペース",
  },
  location: { ko: "위치", en: "Where", zh: "位置", ja: "場所" },
  hours: { ko: "운영", en: "Hours", zh: "开放", ja: "営業" },
  amenities: { ko: "시설", en: "Amenities", zh: "设施", ja: "設備" },
} as const;

function copy(key: keyof typeof CARD_COPY, locale: Locale | GuideLocale) {
  const base = locale === "zh-tw" ? "zh" : (locale as Locale);
  return CARD_COPY[key][base] ?? CARD_COPY[key].en;
}

type Props = {
  stationKo?: string | null;
  slug?: string | null;
  locale: Locale | GuideLocale;
  /** Compact badge-style chip for summary rows. */
  variant?: "card" | "badge";
  className?: string;
};

function resolve(stationKo?: string | null, slug?: string | null): FunStation | null {
  return funStationByKo(stationKo) ?? funStationBySlug(slug);
}

/** Honey-styled Fun Station callout — renders nothing unless the station is one of the 6. */
export default function FunStationCard({ stationKo, slug, locale, variant = "card", className = "" }: Props) {
  const row = resolve(stationKo, slug);
  if (!row) return null;

  const name = funStationLabel(row.facilityName, locale);
  const location = funStationLabel(row.location, locale);
  const hours = funStationLabel(row.hours, locale);
  const note = row.locationNote ? funStationLabel(row.locationNote, locale) : null;
  const amenities = row.amenities.map((id) => funAmenityLabel(id, locale));

  if (variant === "badge") {
    return (
      <span
        className={`inline-flex max-w-full items-center gap-1 rounded-full border border-honey/50 bg-honey-soft px-2 py-0.5 text-[11px] font-extrabold text-honey-strong ${className}`}
      >
        <span aria-hidden>🏃</span>
        <span className="truncate">
          {copy("prefix", locale)}: {name}
        </span>
      </span>
    );
  }

  return (
    <aside
      className={`rounded-2xl border-2 border-honey/45 bg-gradient-to-br from-honey-soft to-[#fffdf6] px-3.5 py-3 shadow-[0_1px_3px_rgba(15,23,42,0.04)] ${className}`}
      aria-label={`${copy("prefix", locale)}: ${name}`}
    >
      <p className="flex items-center gap-1.5 text-[13px] font-extrabold leading-snug text-ink lg:text-[14px]">
        <span aria-hidden>🏃</span>
        <span>
          {copy("prefix", locale)}: <span className="text-honey-strong">{name}</span>
        </span>
      </p>
      <p className="mt-1.5 line-clamp-2 text-[12px] leading-snug text-ink-muted lg:text-[13px]">
        <span className="font-bold text-ink">{copy("location", locale)}</span> {location}
        {note ? <span className="font-bold text-honey-strong"> · {note}</span> : null}
      </p>
      <p className="mt-0.5 text-[12px] leading-snug text-ink-muted lg:text-[13px]">
        <span className="font-bold text-ink">{copy("hours", locale)}</span> {hours}
      </p>
      <ul className="mt-2 flex flex-wrap gap-1" aria-label={copy("amenities", locale)}>
        {amenities.map((label) => (
          <li
            key={label}
            className="rounded-full border border-honey/30 bg-white/80 px-2 py-0.5 text-[11px] font-bold text-honey-strong"
          >
            {label}
          </li>
        ))}
      </ul>
    </aside>
  );
}
