import Link from "next/link";
import { GUIDE_STATIONS, guideByKo, guideDetail, stationLineColor, type GuideStation } from "../_lib/guide";
import { guideArticle } from "../_lib/guideArticles";
import { lineLabel, tc } from "../_lib/guideCopy";
import { GUIDE_LANGUAGES } from "../_lib/guideLocale";
import { stationLocalGuide } from "../_lib/stationQuality";
import { ABOUT_FEATURES, DATA_SOURCES, TRUST_UPDATED } from "../_lib/trustPages";
import Footer from "./Footer";

/**
 * Server-rendered Korean guide content for the web root (`/`).
 *
 * AdSense and Googlebot land on `https://www.k-sub.com/` first, which before this block only rendered
 * the thin app home. This section sits below the fold on the web (never inside the Android app shell —
 * `data-web-seo` is hidden when `html[data-platform="app"]`) and gives crawlers and first-time visitors
 * the site's actual content: what K-SUB covers, representative guides, the main station hubs with
 * verified facility facts, data sources and policy links. The app home above it is unchanged.
 */

/** Hub stations for the web guide block — the highest-demand traveler stops, each with a written local guide. */
const HUB_KOS = [
  "명동역",
  "홍대입구역",
  "서울역",
  "강남역",
  "성수역",
  "잠실역",
  "인천공항1터미널역",
  "인천공항2터미널역",
  "광화문역",
  "경복궁역",
  "안국역",
  "이태원역",
  "공덕역",
  "신논현역",
  "압구정로데오역",
  "여의도역",
  "을지로3가역",
  "고속터미널역",
  "신촌역",
  "건대입구역",
] as const;

/** Representative guides on the root page (slugs already translated in Korean). */
const FEATURED_GUIDES = [
  "incheon-airport-to-seoul",
  "t-money-card",
  "how-to-ride-seoul-subway",
  "luggage-lockers-elevators",
  "seoul-station-survival",
  "gate-toilets-double-fare",
  "airport-options-compared",
  "fare-explained",
  "climate-tmoney-wowpass",
  "fast-transfer-cars",
  "totarocker-lockers-guide",
  "last-train-arrival-alarm",
] as const;

/** Root-page FAQ; the same questions are rendered visibly below and sent as FAQPage JSON-LD. */
export const ROOT_FAQ_KO = [
  {
    question: "K-SUB(지하철꿀정보)는 무료인가요?",
    answer:
      "네, 웹사이트(www.k-sub.com)와 웹 앱은 무료이고 Google Play의 안드로이드 앱(지하철꿀정보)도 무료로 설치할 수 있어요. 사이트는 Google AdSense 광고로 운영되며, 광고는 역 정보와 분리해 표시해요.",
  },
  {
    question: "화장실이 개찰구 안에 있는 역은 어떻게 찾나요?",
    answer:
      "역 이름을 검색해 역 페이지를 열면 화장실이 개찰구 안인지 밖인지, 몇 층 어느 출구 쪽인지 바로 보여요. 질문·답변과 요약에도 ‘개찰구 안 1곳’처럼 같은 내용을 정리해 두었어요.",
  },
  {
    question: "캐리어를 끌고 갈 때 어느 출구가 편한가요?",
    answer:
      "역 페이지의 ‘계단 없는 이동(엘리베이터)’ 항목에서 지상과 승강장을 엘리베이터로 연결하는 출구를 확인하세요. T-Locker 보관함은 ‘물품보관함’ 항목에 위치와 개찰구 안/밖 여부, 대략의 칸 수를 적어 두었어요.",
  },
  {
    question: "역 정보는 어디서 가져오며 어떻게 확인하나요?",
    answer:
      "서울교통공사 공개 자료(역별 화장실·물품보관함·환승 안내), 서울 열린데이터광장의 실시간 도착 정보, OpenStreetMap(ODbL) 출구 좌표를 기준으로 정리하고, 이용자 제보는 역 안내도와 운영기관 공지에 비춰 확인한 뒤 반영해요. 자세한 내용은 데이터·편집 정책 페이지에 정리해 두었어요.",
  },
];

function hubFacts(station: GuideStation): string {
  const detail = guideDetail(station);
  const bits: string[] = [station.lines.map((line) => lineLabel(line, "ko")).join("·")];
  if (detail.toilets.length) {
    const inside = detail.toilets.filter((row) => row.gate === "inside").length;
    bits.push(inside ? `화장실 개찰구 안 ${inside}곳` : "화장실 개찰구 밖");
  }
  if (detail.lockers.length) {
    const slots = detail.lockers.reduce((sum, row) => sum + (row.slots ?? 0), 0);
    bits.push(`T-Locker ${detail.lockers.length}곳${slots ? `(약 ${slots}칸)` : ""}`);
  }
  const elevators = [...new Set(detail.elevators.map((row) => row.exit.ko))];
  if (elevators.length) bits.push(`엘리베이터 출구 ${elevators.join("·")}`);
  return bits.join(" · ");
}

function formatUpdated(isoDate: string) {
  return new Intl.DateTimeFormat(GUIDE_LANGUAGES.ko.htmlLang, {
    dateStyle: "long",
    timeZone: "Asia/Seoul",
  }).format(new Date(`${isoDate}T00:00:00+09:00`));
}

export default function HomeWebGuide() {
  const hubs = HUB_KOS.map((ko) => guideByKo(ko)).filter((station): station is GuideStation => station !== null);
  const guides = FEATURED_GUIDES.map((slug) => guideArticle(slug)).filter((article) => article !== null);
  const updated = formatUpdated(TRUST_UPDATED);

  return (
    <div id="k-sub-guide" data-web-seo className="border-t border-line bg-app text-ink">
      <div className="mx-auto w-full max-w-[760px] px-4 pb-12 pt-10 lg:max-w-[900px] lg:pt-14">
        <header>
          <p className="text-[12px] font-extrabold tracking-wide text-honey-strong">K-SUB · 서울 지하철 가이드</p>
          <h2 className="mt-1 break-words text-[24px] font-extrabold leading-tight tracking-tight text-ink lg:text-[34px]">
            서울 지하철, 출구·화장실·물품보관함·엘리베이터를 역마다 한 페이지로
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink lg:mt-4 lg:text-[17px]">
            K-SUB(지하철꿀정보)는 서울·수도권 {GUIDE_STATIONS.length}개 전철역의 출구 위치, 개찰구 안팎 화장실, 물품보관함(T-Locker·T-Luggage),
            엘리베이터 출구, 빠른 환승 칸을 한국어·영어·일본어·중국어(간체·번체)로 정리한 무료 지하철 가이드예요. 지하철 앱에서 내려서
            헤매는 건 보통 열차를 놓쳤을 때가 아니라, 출구 번호와 개찰구 안팎 시설을 미리 몰라서 생기는 일이라 보고 역마다 꼭 필요한
            정보를 한 페이지에 모았어요.
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-muted lg:mt-3 lg:text-[16px]">
            위쪽 화면은 폰에서 바로 쓰는 지하철 앱 홈이에요. 지금 역을 찾거나 역 이름을 검색해 실시간 도착·하차 알림·주변 시설을 열어 볼 수
            있어요. 웹 브라우저에서는 이 아래로 서울 지하철 여행 가이드와 주요 역 링크가 이어집니다.
          </p>
        </header>

        <section aria-labelledby="web-features" className="mt-8 lg:mt-12">
          <h3 id="web-features" className="text-[19px] font-extrabold tracking-tight text-ink lg:text-[24px]">
            역 페이지에서 바로 확인하는 것
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:mt-4 lg:grid-cols-3 lg:gap-3">
            {ABOUT_FEATURES.map((feature) => (
              <li key={feature.icon} className="rounded-2xl border border-line bg-surface px-4 py-3 lg:px-5 lg:py-4">
                <p className="text-[15px] font-extrabold text-ink">{feature.title.ko}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-muted lg:text-[14px]">{feature.body.ko}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="web-guides" className="mt-9 lg:mt-14">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h3 id="web-guides" className="text-[19px] font-extrabold tracking-tight text-ink lg:text-[24px]">
              대표 서울 지하철 가이드
            </h3>
            <Link href="/ko/guides" className="text-[13px] font-bold text-honey-strong underline-offset-2 hover:underline lg:text-[14px]">
              가이드 전체 보기 →
            </Link>
          </div>
          <p className="mt-1 text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">
            공항철도 타는 법부터 교통카드·요금·환승·짐 보관·막차까지, 서울 지하철 여행에서 자주 막히는 지점을 주제별로 정리했어요.
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:mt-4 lg:gap-3">
            {guides.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/ko/guides/${article.slug}`}
                  className="block h-full rounded-2xl border border-line bg-surface px-4 py-3 transition hover:-translate-y-0.5 hover:border-honey/45 hover:shadow-[0_8px_18px_rgba(15,23,42,0.08)] lg:px-5 lg:py-4"
                >
                  <span className="block break-words text-[15px] font-extrabold leading-snug text-ink lg:text-[16px]">
                    {article.title.ko}
                  </span>
                  <span className="mt-1 block break-words text-[13px] leading-relaxed text-ink-muted lg:text-[14px]">
                    {article.description.ko}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="web-hubs" className="mt-9 lg:mt-14">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h3 id="web-hubs" className="text-[19px] font-extrabold tracking-tight text-ink lg:text-[24px]">
              주요 역 가이드
            </h3>
            <Link href="/ko/stations" className="text-[13px] font-bold text-honey-strong underline-offset-2 hover:underline lg:text-[14px]">
              전체 역 목록 →
            </Link>
          </div>
          <p className="mt-1 text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">
            여행자와 출퇴근길에 많이 찾는 역이에요. 화장실이 개찰구 안인지 밖인지, 물품보관함이 몇 곳인지, 엘리베이터로 나가는 출구가
            어디인지 역 페이지에서 바로 확인할 수 있어요.
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:mt-4 lg:gap-3">
            {hubs.map((station) => {
              const local = stationLocalGuide(station);
              return (
                <li key={station.slug}>
                  <Link
                    href={`/ko/stations/${station.slug}`}
                    className="block h-full rounded-2xl border border-line bg-surface px-4 py-3 transition hover:-translate-y-0.5 hover:border-honey/45 hover:shadow-[0_8px_18px_rgba(15,23,42,0.08)] lg:px-5 lg:py-4"
                  >
                    <span className="flex items-center gap-1.5">
                      <span
                        aria-hidden
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: stationLineColor(station.lines[0] ?? "") }}
                      />
                      <span className="text-[15px] font-extrabold text-ink lg:text-[16px]">{station.name.ko}</span>
                    </span>
                    <span className="mt-1 block text-[12px] font-semibold text-honey-strong lg:text-[13px]">
                      {hubFacts(station)}
                    </span>
                    {local ? (
                      <span className="mt-1 block break-words text-[13px] leading-relaxed text-ink-muted lg:text-[14px]">
                        {local.intro.ko}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-bold lg:text-[14px]">
            <Link href="/ko/map" className="text-honey-strong underline-offset-2 hover:underline">
              서울 지하철 노선도 →
            </Link>
            <Link href="/ko/planner" className="text-honey-strong underline-offset-2 hover:underline">
              여행 코스 플래너 →
            </Link>
            <Link href="/ko/lines/line-2" className="text-honey-strong underline-offset-2 hover:underline">
              2호선 역 목록 →
            </Link>
          </p>
        </section>

        <section aria-labelledby="web-sources" className="mt-9 lg:mt-14">
          <h3 id="web-sources" className="text-[19px] font-extrabold tracking-tight text-ink lg:text-[24px]">
            데이터 출처와 검수
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-ink lg:text-[15px]">
            역 시설과 노선 정보는 아래 공개 자료를 기준으로 정리하고, 이용자 제보는 역 안내도와 운영기관 공지에 비춰 확인한 뒤 반영해요.
            데이터로 뒷받침되지 않는 문장으로 분량을 채우지 않아요. 공사나 임시 폐쇄처럼 현장 사정이 다를 때는 역 안내판과 직원 안내가
            우선이에요.
          </p>
          <ul className="mt-3 flex flex-col gap-1.5 text-[13px] leading-relaxed text-ink-muted lg:text-[14px]">
            {DATA_SOURCES.map((source) => (
              <li key={source.name.ko} className="rounded-xl bg-surface-muted px-3 py-2">
                <span className="font-bold text-ink">{source.name.ko}</span> · {source.publisher.ko} — {source.use.ko}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[12px] text-ink-muted lg:text-[13px]">
            {tc("dataNote", "ko")} · 데이터·편집 정책 최종 업데이트: {updated}
          </p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-bold lg:text-[14px]">
            <Link href="/ko/editorial-policy" className="text-honey-strong underline-offset-2 hover:underline">
              데이터·편집 정책 →
            </Link>
            <Link href="/ko/about" className="text-honey-strong underline-offset-2 hover:underline">
              K-SUB 소개 →
            </Link>
            <Link href="/ko/contact" className="text-honey-strong underline-offset-2 hover:underline">
              문의·오류 제보 →
            </Link>
          </p>
        </section>

        <section aria-labelledby="web-faq" className="mt-9 lg:mt-14">
          <h3 id="web-faq" className="text-[19px] font-extrabold tracking-tight text-ink lg:text-[24px]">
            자주 묻는 질문
          </h3>
          <dl className="mt-3 flex flex-col gap-2 lg:mt-4 lg:grid lg:grid-cols-2 lg:gap-3">
            {ROOT_FAQ_KO.map((item) => (
              <div key={item.question} className="rounded-2xl border border-line bg-surface px-4 py-3 lg:px-5 lg:py-4">
                <dt className="text-[14px] font-extrabold text-ink lg:text-[16px]">{item.question}</dt>
                <dd className="mt-1 text-[13px] leading-relaxed text-ink-muted lg:text-[14px]">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="web-languages" className="mt-9 lg:mt-14">
          <h3 id="web-languages" className="text-[19px] font-extrabold tracking-tight text-ink lg:text-[24px]">
            다른 언어로 보기
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2 text-[13px] font-bold lg:text-[14px]">
            {(
              [
                ["/en", "English guide"],
                ["/ja", "日本語ガイド"],
                ["/zh", "简体中文指南"],
                ["/zh-tw", "繁體中文指南"],
              ] as const
            ).map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-ink hover:border-honey/50 hover:text-honey-strong"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] leading-relaxed text-ink-muted lg:text-[14px]">
            영어·일본어·중국어 가이드에서도 공항철도, 교통카드, 짐 보관, 개찰구 안팎 화장실, 환승 같은 같은 주제를 그 언어로 읽을 수 있어요.
          </p>
        </section>

      </div>
      <Footer locale="ko" />
    </div>
  );
}
