import Link from "next/link";
import PlayQrCode from "../../../_components/PlayQrCode";
import PlayStoreButton from "../../../_components/PlayStoreButton";
import { TrainMark } from "../../../_components/icons";
import LanguageSelector from "../../../_components/LanguageSelector";
import { GUIDE_STATIONS, lineSlug, stationLineColor, type GuideStation } from "../../../_lib/guide";
import { BRAND_SHORT, gt, lineLabel, TAGLINE, tc } from "../../../_lib/guideCopy";
import { contentLocale, type GuideLocale } from "../../../_lib/guideLocale";
import { inScript } from "../../../_lib/hant";
import type { GuideSearchItem } from "./GuideSearch";
import { normalizeQuery } from "./searchKeys";

export function GuideHeader({ locale }: { locale: GuideLocale }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-app/90 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-[760px] items-center justify-between gap-3 px-4 py-2.5 lg:max-w-[min(1024px,calc(100vw-64px))] lg:px-0 lg:py-3">
        <Link
          href={`/${locale}`}
          aria-label="k-sub.com — K-SUB home"
          title="k-sub.com"
          className="flex min-w-0 items-center gap-2.5 rounded-xl hover:opacity-80 lg:-mx-2 lg:px-2 lg:py-1 lg:transition-all lg:duration-200"
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-honey-soft text-honey"
            role="img"
            aria-label="k-sub.com"
          >
            <TrainMark size={24} />
          </span>
          <span className="min-w-0">
            <span className="block text-[16px] font-extrabold leading-tight tracking-tight text-honey-strong">
              {gt(BRAND_SHORT, locale)}
            </span>
            <span className="block break-words text-[11px] font-semibold text-ink-muted">
              {gt(TAGLINE, locale)} · k-sub.com
            </span>
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href={`/${locale}/guides`}
            className="inline-flex min-h-9 items-center rounded-full border border-honey/40 bg-honey-soft px-3 py-1.5 text-[12px] font-extrabold text-honey-strong transition hover:border-honey hover:bg-honey hover:text-white active:scale-[0.98] sm:px-3.5 sm:text-[13px]"
          >
            {tc("navGuides", locale)}
          </Link>
          <LanguageSelector current={locale} label={tc("language", locale)} />
        </div>
      </div>
    </header>
  );
}

/** Download box: Google Play plus the web app. Hidden inside the native app shell. */
export function AppPromo({ locale }: { locale: GuideLocale }) {
  return (
    <section
      aria-labelledby="get-app"
      data-web-only
      className="rounded-3xl bg-gradient-to-br from-[#fff8e1] to-[#fffdf6] p-5 ring-1 ring-[#f6e3a8] lg:p-8"
    >
      <div className="flex items-start gap-3 lg:gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-honey text-white">
          <TrainMark size={30} />
        </span>
        <div className="min-w-0">
          <h2 id="get-app" className="text-[18px] font-extrabold tracking-tight text-ink lg:text-[22px]">
            {tc("appTitle", locale)}
          </h2>
          <p className="mt-1 text-[14px] leading-relaxed text-ink-muted lg:mt-2 lg:max-w-2xl lg:text-[16px]">
            {tc("appBody", locale)}
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 lg:mt-6 lg:pl-16">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-2 lg:gap-3">
            <PlayStoreButton locale={locale} />
            <a
              href={`/?lang=${contentLocale(locale)}`}
              className="inline-flex min-h-11 items-center rounded-xl bg-honey px-4 py-2.5 text-[14px] font-bold text-white transition hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_8px_18px_rgba(245,167,0,0.35)] active:scale-[0.98] lg:px-5 lg:text-[15px] lg:duration-200"
            >
              {tc("openWebApp", locale)} →
            </a>
          </div>
          <p className="mt-2.5 text-[12px] text-ink-muted lg:text-[13px]">{tc("appLiveNote", locale)}</p>
        </div>
        <PlayQrCode caption={tc("appQrCaption", locale)} locale={locale} />
      </div>
    </section>
  );
}

export function LineChip({ line, locale }: { line: string; locale: GuideLocale }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-bold text-white"
      style={{ backgroundColor: stationLineColor(line) }}
    >
      {lineLabel(line, locale)}
    </span>
  );
}

/** A line chip that opens the line's station list. */
/** `large` gives a 44px touch target, for pages where a chip is a main way forward. */
export function LineLink({ line, locale, large = false }: { line: string; locale: GuideLocale; large?: boolean }) {
  return (
    <Link
      href={`/${locale}/lines/${lineSlug(line)}`}
      className={`inline-flex items-center gap-1 rounded-full font-bold text-white transition hover:-translate-y-0.5 hover:shadow-[0_4px_10px_rgba(15,23,42,0.18)] hover:brightness-110 active:scale-95 lg:duration-200 ${
        large ? "min-h-11 px-4 text-[14px]" : "px-2.5 py-1 text-[12px] lg:px-3 lg:py-1.5 lg:text-[13px]"
      }`}
      style={{ backgroundColor: stationLineColor(line) }}
    >
      {lineLabel(line, locale)}
      <span aria-hidden>›</span>
    </Link>
  );
}

export function searchItems(locale: GuideLocale): GuideSearchItem[] {
  return GUIDE_STATIONS.map((station) => {
    const zh = station.name.zh ?? "";
    return {
      slug: station.slug,
      label: gt(station.name, locale),
      sub: station.lines.map((line) => lineLabel(line, locale)).join(" · "),
      color: stationLineColor(station.lines[0] ?? ""),
      keys: [station.name.ko, station.name.en, zh, inScript("zh-tw", zh), station.name.ja ?? ""]
        .map(normalizeQuery)
        .filter(Boolean)
        .join("|"),
    };
  });
}

export function StationLink({
  station,
  locale,
  large = false,
}: {
  station: GuideStation;
  locale: GuideLocale;
  /** 44px touch target, as on LineLink. */
  large?: boolean;
}) {
  const name = gt(station.name, locale);
  return (
    <Link
      href={`/${locale}/stations/${station.slug}`}
      aria-label={tc("relatedOpen", locale, { station: name })}
      className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-surface font-semibold text-ink hover:-translate-y-0.5 hover:border-honey/50 hover:shadow-[0_4px_12px_rgba(15,23,42,0.08)] active:bg-surface-muted lg:transition-all lg:duration-200 ${
        large ? "min-h-11 px-4 text-[14px]" : "px-3 py-1.5 text-[13px] lg:px-3.5 lg:py-2 lg:text-[14px]"
      }`}
    >
      <span
        className="h-2 w-2 shrink-0 rounded-full"
        style={{ backgroundColor: stationLineColor(station.lines[0] ?? "") }}
        aria-hidden
      />
      {name}
    </Link>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
