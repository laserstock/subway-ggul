import type { FaqItem } from "./guideCopy";
import { listJoin, stationTitle } from "./guideCopy";
import { contentLocale, type GuideLocale } from "./guideLocale";
import { inScript } from "./hant";
import type { Locale } from "./i18n";
import { formatFare, type RouteFacilitySummary, type RouteGuide } from "./seoRoutes";

function displayName(station: RouteGuide["from"], locale: GuideLocale) {
  if (contentLocale(locale) !== "en") return stationTitle(station, locale);
  const name = station.name.en.replace(/\s+station$/i, "");
  return ["Seoul", "Incheon"].includes(name) ? `${name} Station` : name;
}

function facilityBit(fac: RouteFacilitySummary, locale: Locale, place: "from" | "to") {
  const toilet =
    fac.toiletInside + fac.toiletOutside === 0
      ? locale === "en"
        ? "restroom pins are still being verified"
        : locale === "zh"
          ? "洗手间点位仍在核实"
          : locale === "ja"
            ? "トイレ位置は確認中"
            : "화장실 위치는 확인 중"
      : locale === "en"
        ? `${fac.toiletInside} inside-gate / ${fac.toiletOutside} outside-gate restroom${fac.toiletInside + fac.toiletOutside === 1 ? "" : "s"}` +
          (fac.toiletExits.length ? ` near Exit ${fac.toiletExits.slice(0, 3).join(", ")}` : "")
        : locale === "zh"
          ? `检票口内洗手间${fac.toiletInside}处、口外${fac.toiletOutside}处` +
            (fac.toiletExits.length ? `（近${fac.toiletExits.slice(0, 3).join("、")}号出口）` : "")
          : locale === "ja"
            ? `改札内トイレ${fac.toiletInside}・改札外${fac.toiletOutside}` +
              (fac.toiletExits.length ? `（${fac.toiletExits.slice(0, 3).join("・")}番出口付近）` : "")
            : `개찰구 안 화장실 ${fac.toiletInside}곳·밖 ${fac.toiletOutside}곳` +
              (fac.toiletExits.length ? `(${fac.toiletExits.slice(0, 3).join(", ")}번 출구 근처)` : "");

  const elev =
    fac.elevatorExits.length === 0
      ? locale === "en"
        ? "no verified street-to-platform elevator exit listed yet"
        : locale === "zh"
          ? "暂无已核实的地面—站台电梯出口"
          : locale === "ja"
            ? "地上〜ホームのエレベーター出口は未登録"
            : "지상~승강장 엘리베이터 출구 미등록"
      : locale === "en"
        ? `elevator-backed exits: ${listJoin(fac.elevatorExits.slice(0, 3), locale)}`
        : locale === "zh"
          ? `电梯连通出口：${listJoin(fac.elevatorExits.slice(0, 3), locale)}`
          : locale === "ja"
            ? `エレベーター出口：${listJoin(fac.elevatorExits.slice(0, 3), locale)}`
            : `엘리베이터 출구: ${listJoin(fac.elevatorExits.slice(0, 3), locale)}`;

  const locker =
    fac.lockerBanks === 0
      ? locale === "en"
        ? "no T-Locker banks listed"
        : locale === "zh"
          ? "暂无投币储物柜登记"
          : locale === "ja"
            ? "コインロッカー登録なし"
            : "물품보관함 미등록"
      : locale === "en"
        ? `${fac.lockerBanks} T-Locker bank${fac.lockerBanks === 1 ? "" : "s"}` +
          (fac.lockerSlots ? ` (~${fac.lockerSlots} lockers)` : "")
        : locale === "zh"
          ? `投币储物柜${fac.lockerBanks}处` + (fac.lockerSlots ? `（约${fac.lockerSlots}格）` : "")
          : locale === "ja"
            ? `コインロッカー${fac.lockerBanks}か所` + (fac.lockerSlots ? `（約${fac.lockerSlots}個）` : "")
            : `물품보관함 ${fac.lockerBanks}곳` + (fac.lockerSlots ? `(약 ${fac.lockerSlots}칸)` : "");

  if (locale === "en") {
    return place === "from"
      ? `At departure, ${toilet}; ${elev}; ${locker}.`
      : `On arrival, ${toilet}; ${elev}; ${locker}.`;
  }
  if (locale === "zh") {
    return place === "from" ? `出发站：${toilet}；${elev}；${locker}。` : `到达站：${toilet}；${elev}；${locker}。`;
  }
  if (locale === "ja") {
    return place === "from" ? `出発駅：${toilet}。${elev}。${locker}。` : `到着駅：${toilet}。${elev}。${locker}。`;
  }
  return place === "from" ? `출발역: ${toilet}. ${elev}. ${locker}.` : `도착역: ${toilet}. ${elev}. ${locker}.`;
}

export function routeMetaTitle(guide: RouteGuide, locale: GuideLocale) {
  const from = displayName(guide.from, locale);
  const to = displayName(guide.to, locale);
  const base = contentLocale(locale);
  if (base === "en") return `How to get from ${from} to ${to} by Seoul Subway (Time, Fare & Exit Tips) | K-SUB`;
  if (base === "zh") return `${from}到${to}地铁怎么走（时间·换乘·票价·出口） | K-SUB`;
  if (base === "ja") return `${from}から${to}への地下鉄アクセス（所要時間・乗換・運賃・出口） | K-SUB`;
  return `${from}에서 ${to} 지하철 가는법 (소요시간, 환승, 출구·화장실 정보) | 지하철꿀정보`;
}

export function routeMetaDescription(guide: RouteGuide, locale: GuideLocale) {
  const from = displayName(guide.from, locale);
  const to = displayName(guide.to, locale);
  const base = contentLocale(locale);
  const fare = formatFare(locale, guide.fareWon);
  const via =
    guide.transferNames.length === 0
      ? ""
      : base === "en"
        ? ` Transfer at ${listJoin(guide.transferNames, base)}.`
        : base === "zh"
          ? `在${listJoin(guide.transferNames, base)}换乘。`
          : base === "ja"
            ? `${listJoin(guide.transferNames, base)}で乗換。`
            : ` ${listJoin(guide.transferNames, base)}에서 환승.`;
  if (base === "en") {
    return (
      `${from} → ${to} on Seoul Subway: about ${guide.minutes} min, ${guide.stops} stops, ` +
      `${guide.transfers} transfer${guide.transfers === 1 ? "" : "s"}, adult card fare around ${fare}.` +
      via +
      ` Exit, restroom and elevator tips for both stations.`
    );
  }
  if (base === "zh") {
    return (
      `${from}→${to}：约${guide.minutes}分钟、${guide.stops}站、换乘${guide.transfers}次，成人交通卡约${fare}。` +
      via +
      `含两端车站出口、洗手间与电梯提示。`
    );
  }
  if (base === "ja") {
    return (
      `${from}→${to}：約${guide.minutes}分・${guide.stops}駅・乗換${guide.transfers}回、交通カード運賃の目安は${fare}。` +
      via +
      `両駅の出口・トイレ・エレベーター情報付き。`
    );
  }
  return (
    `${from}→${to}: 약 ${guide.minutes}분, ${guide.stops}정거장, 환승 ${guide.transfers}회, 교통카드 요금 약 ${fare}.` +
    via +
    ` 출발·도착 역 출구·화장실·엘리베이터 팁 포함.`
  );
}

export function routeH1(guide: RouteGuide, locale: GuideLocale) {
  const from = displayName(guide.from, locale);
  const to = displayName(guide.to, locale);
  const base = contentLocale(locale);
  if (base === "en") return `How to get from ${from} to ${to} by Seoul Subway`;
  if (base === "zh") return `${from}到${to}：首尔地铁怎么走`;
  if (base === "ja") return `${from}から${to}へ地下鉄で行く方法`;
  return `${from}에서 ${to} 지하철 가는 법`;
}

/** Three or more unique paragraphs driven by route + facility facts. */
export function routeGuideParagraphs(guide: RouteGuide, locale: GuideLocale): string[] {
  const base = contentLocale(locale);
  const from = displayName(guide.from, locale);
  const to = displayName(guide.to, locale);
  const fare = formatFare(locale, guide.fareWon);
  const lines = listJoin(guide.lineNames, base);
  const paras: string[] = [];

  if (base === "en") {
    paras.push(
      guide.direct
        ? `The fastest daytime ride from ${from} to ${to} is a direct Seoul Subway trip on ${lines}: about ${guide.minutes} minutes and ${guide.stops} stops with no transfer. Plan roughly ${fare} on an adult T-money / climate card (distance estimate ~${guide.distanceKm} km; Shinbundang or other surcharges may add a little).`
        : `From ${from} to ${to}, K-Sub’s fastest routing takes about ${guide.minutes} minutes across ${guide.stops} stops with ${guide.transfers} transfer${guide.transfers === 1 ? "" : "s"}` +
            (guide.transferNames.length ? ` at ${listJoin(guide.transferNames, base)}` : "") +
            ` on ${lines}. Budget around ${fare} for an adult transit card (~${guide.distanceKm} km). Stay inside the paid area at transfers unless your ticket type requires otherwise.`,
    );
    paras.push(facilityBit(guide.fromFacilities, base, "from"));
    paras.push(facilityBit(guide.toFacilities, base, "to"));
    if (guide.toFacilities.lockerBanks > 0) {
      paras.push(
        `${to} lists coin lockers, so you can stash a carry-on after alighting before sightseeing. Prefer elevator-backed exits if you are rolling luggage from the platform to the street.`,
      );
    } else if (guide.toFacilities.elevatorExits.length > 0) {
      paras.push(
        `${to} highlights elevator-connected exits for strollers and heavy bags — match that exit number on the platform screen before you climb. If you need lockers, open a neighbouring hub guide from the links below.`,
      );
    } else {
      paras.push(
        `Before you ride ${from} → ${to}, save this page for the transfer count and fare ballpark, then open each station guide for live exit maps. First and last trains change by weekday and direction — confirm on platform screens.`,
      );
    }
  } else if (base === "zh") {
    paras.push(
      guide.direct
        ? `${from}到${to}最快日间路线为${lines}直达，约${guide.minutes}分钟、${guide.stops}站、无需换乘。成人交通卡约${fare}（里程约${guide.distanceKm}公里；新盆唐线等加收可能另计）。`
        : `${from}到${to}：K-Sub最快路径约${guide.minutes}分钟、${guide.stops}站、换乘${guide.transfers}次` +
            (guide.transferNames.length ? `（${listJoin(guide.transferNames, base)}）` : "") +
            `，线路为${lines}。成人卡约${fare}（约${guide.distanceKm}公里）。换乘时尽量留在付费区内。`,
    );
    paras.push(facilityBit(guide.fromFacilities, base, "from"));
    paras.push(facilityBit(guide.toFacilities, base, "to"));
    paras.push(
      guide.toFacilities.lockerBanks > 0
        ? `${to}有投币储物柜，下车后可先寄手提行李再去景点。拖行李请优先电梯出口。`
        : `出发前可收藏本页掌握换乘与票价区间，再打开两端车站指南查看出口地图。首末班车因工作日与方向而异，请以站台屏幕为准。`,
    );
  } else if (base === "ja") {
    paras.push(
      guide.direct
        ? `${from}から${to}へは${lines}の直通が最短で、約${guide.minutes}分・${guide.stops}駅・乗換なしです。大人の交通カード運賃の目安は${fare}（約${guide.distanceKm}km。新盆唐線などの加算は別途）。`
        : `${from}→${to}の最短ルートは約${guide.minutes}分・${guide.stops}駅・乗換${guide.transfers}回` +
            (guide.transferNames.length ? `（${listJoin(guide.transferNames, base)}）` : "") +
            `、路線は${lines}です。運賃目安は${fare}（約${guide.distanceKm}km）。乗換は改札内で済ませるのが基本です。`,
    );
    paras.push(facilityBit(guide.fromFacilities, base, "from"));
    paras.push(facilityBit(guide.toFacilities, base, "to"));
    paras.push(
      guide.toFacilities.elevatorExits.length > 0
        ? `${to}ではエレベーター接続出口を優先するとキャリーが楽です。ホームの電光掲示で出口番号を合わせてから上がってください。`
        : `乗換回数と運賃の目安はこのページ、出口マップは各駅ガイドで確認し、始発・終電はホーム掲示で再確認してください。`,
    );
  } else {
    paras.push(
      guide.direct
        ? `${from}→${to} 최단 낮 시간대 경로는 ${lines} 직통으로 약 ${guide.minutes}분·${guide.stops}정거장·환승 없음이에요. 성인 교통카드 요금은 약 ${fare}(거리 약 ${guide.distanceKm}km, 신분당선 등 할증은 별도일 수 있어요).`
        : `${from}→${to} K-Sub 최단 경로는 약 ${guide.minutes}분·${guide.stops}정거장·환승 ${guide.transfers}회` +
            (guide.transferNames.length ? `(${listJoin(guide.transferNames, base)})` : "") +
            `, 노선은 ${lines}예요. 성인 교통카드 약 ${fare}(약 ${guide.distanceKm}km). 환승은 가능하면 개찰구 안에서 이어 타세요.`,
    );
    paras.push(facilityBit(guide.fromFacilities, base, "from"));
    paras.push(facilityBit(guide.toFacilities, base, "to"));
    paras.push(
      guide.toFacilities.lockerBanks > 0
        ? `${to}에 물품보관함이 있어 하차 후 캐리어를 맡기고 관광하기 좋아요. 짐이 있으면 엘리베이터 출구를 우선하세요.`
        : `환승·요금 감은 이 페이지에서, 출구 지도는 각 역 가이드에서 확인하고, 첫차·막차는 승강장 전광판을 다시 보세요.`,
    );
  }

  return paras.filter(Boolean).map((text) => inScript(locale, text));
}

/** Exactly three Q&As unique to this OD pair for FAQPage + visible accordion. */
export function routeFaq(guide: RouteGuide, locale: GuideLocale): FaqItem[] {
  const base = contentLocale(locale);
  const from = displayName(guide.from, locale);
  const to = displayName(guide.to, locale);
  const fare = formatFare(locale, guide.fareWon);

  const items: FaqItem[] =
    base === "en"
      ? [
          {
            question: `How long does the Seoul Subway take from ${from} to ${to}?`,
            answer: guide.direct
              ? `About ${guide.minutes} minutes with no transfer (${guide.stops} stops) on ${listJoin(guide.lineNames, base)}. Add a few minutes for walking to/from the platform and waiting for the first train.`
              : `About ${guide.minutes} minutes including ${guide.transfers} transfer${guide.transfers === 1 ? "" : "s"}` +
                (guide.transferNames.length ? ` at ${listJoin(guide.transferNames, base)}` : "") +
                ` across ${guide.stops} stops. Platform waits can add time at busy hours.`,
          },
          {
            question: `How much is the subway fare from ${from} to ${to}?`,
            answer: `Adult T-money / climate-card fare is typically around ${fare} for this distance (~${guide.distanceKm} km). Youth/child discounts and line surcharges (for example Shinbundang) can change the total — treat this as a planning estimate.`,
          },
          {
            question: `Are there elevators or lockers when arriving at ${to} from ${from}?`,
            answer:
              (guide.toFacilities.elevatorExits.length
                ? `Yes — elevator-backed exits at ${to} include ${listJoin(guide.toFacilities.elevatorExits.slice(0, 3), base)}. `
                : `K-Sub has no verified street-to-platform elevator exit listed for ${to} yet; follow elevator signs inside the station. `) +
              (guide.toFacilities.lockerBanks
                ? `Coin lockers: ${guide.toFacilities.lockerBanks} bank${guide.toFacilities.lockerBanks === 1 ? "" : "s"}` +
                  (guide.toFacilities.lockerSlots ? ` (~${guide.toFacilities.lockerSlots} lockers)` : "") +
                  `.`
                : `No T-Locker banks are listed at ${to}; check a nearby hub if you need storage.`),
          },
        ]
      : base === "zh"
        ? [
            {
              question: `${from}到${to}地铁要多久？`,
              answer: guide.direct
                ? `约${guide.minutes}分钟，直达共${guide.stops}站（${listJoin(guide.lineNames, base)}）。另预留进站与候车时间。`
                : `约${guide.minutes}分钟，换乘${guide.transfers}次` +
                  (guide.transferNames.length ? `（${listJoin(guide.transferNames, base)}）` : "") +
                  `，共${guide.stops}站。高峰候车可能更久。`,
            },
            {
              question: `${from}到${to}地铁票价多少？`,
              answer: `成人交通卡大约${fare}（里程约${guide.distanceKm}公里）。儿童优惠或新盆唐线等加收可能使总额变化，请作参考。`,
            },
            {
              question: `从${from}到${to}下车后有电梯或储物柜吗？`,
              answer:
                (guide.toFacilities.elevatorExits.length
                  ? `${to}电梯出口包括${listJoin(guide.toFacilities.elevatorExits.slice(0, 3), base)}。`
                  : `${to}暂无已核实的地面至站台电梯出口，请看站内标志。`) +
                (guide.toFacilities.lockerBanks
                  ? ` 投币储物柜${guide.toFacilities.lockerBanks}处` +
                    (guide.toFacilities.lockerSlots ? `（约${guide.toFacilities.lockerSlots}格）` : "") +
                    `。`
                  : ` 暂无储物柜登记，需要寄物时可查看邻近枢纽站。`),
            },
          ]
        : base === "ja"
          ? [
              {
                question: `${from}から${to}まで地下鉄で何分？`,
                answer: guide.direct
                  ? `約${guide.minutes}分・乗換なし（${guide.stops}駅、${listJoin(guide.lineNames, base)}）。改札〜ホームの移動と待ち時間を少し見ておいてください。`
                  : `約${guide.minutes}分・乗換${guide.transfers}回` +
                    (guide.transferNames.length ? `（${listJoin(guide.transferNames, base)}）` : "") +
                    `・${guide.stops}駅。ラッシュ時は待ちが伸びることがあります。`,
              },
              {
                question: `${from}→${to}の運賃はいくら？`,
                answer: `大人の交通カードで目安${fare}（約${guide.distanceKm}km）。小児割引や新盆唐線などの加算で前後します。`,
              },
              {
                question: `${to}到着後にエレベーターやロッカーはある？`,
                answer:
                  (guide.toFacilities.elevatorExits.length
                    ? `${to}のエレベーター出口は${listJoin(guide.toFacilities.elevatorExits.slice(0, 3), base)}です。`
                    : `${to}の地上〜ホームエレベーターは未登録です。構内表示を確認してください。`) +
                  (guide.toFacilities.lockerBanks
                    ? ` コインロッカーは${guide.toFacilities.lockerBanks}か所` +
                      (guide.toFacilities.lockerSlots ? `（約${guide.toFacilities.lockerSlots}個）` : "") +
                      `。`
                    : ` ロッカー登録はありません。荷物預けは近隣ハブ駅をどうぞ。`),
              },
            ]
          : [
              {
                question: `${from}에서 ${to}까지 지하철로 얼마나 걸려요?`,
                answer: guide.direct
                  ? `약 ${guide.minutes}분, 환승 없이 ${guide.stops}정거장(${listJoin(guide.lineNames, base)})이에요. 개찰~승강장 이동과 대기 시간을 조금 더 보세요.`
                  : `약 ${guide.minutes}분, 환승 ${guide.transfers}회` +
                    (guide.transferNames.length ? `(${listJoin(guide.transferNames, base)})` : "") +
                    `, ${guide.stops}정거장이에요. 출퇴근 시간에는 대기가 길어질 수 있어요.`,
              },
              {
                question: `${from}→${to} 지하철 요금은 얼마인가요?`,
                answer: `성인 교통카드 기준 약 ${fare}(거리 약 ${guide.distanceKm}km)예요. 어린이 할인·신분당선 할증 등으로 달라질 수 있으니 참고 금액으로 보세요.`,
              },
              {
                question: `${to}에 내리면 엘리베이터·물품보관함이 있나요?`,
                answer:
                  (guide.toFacilities.elevatorExits.length
                    ? `${to} 엘리베이터 출구: ${listJoin(guide.toFacilities.elevatorExits.slice(0, 3), base)}. `
                    : `${to}의 지상~승강장 엘리베이터 출구는 아직 등록되지 않았어요. 역 안 안내를 확인하세요. `) +
                  (guide.toFacilities.lockerBanks
                    ? `물품보관함 ${guide.toFacilities.lockerBanks}곳` +
                      (guide.toFacilities.lockerSlots ? `(약 ${guide.toFacilities.lockerSlots}칸)` : "") +
                      `.`
                    : `등록된 물품보관함은 없어요. 보관이 필요하면 인근 거점역을 보세요.`),
              },
            ];

  return items.map((item) => ({
    question: inScript(locale, item.question),
    answer: inScript(locale, item.answer),
  }));
}
