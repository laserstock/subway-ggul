import { distanceMeters, guideByKo, type GuideDetail, type GuideStation } from "./guide";
import {
  exitName,
  floorText,
  linesPhrase,
  listJoin,
  lockerSpot,
  minutes,
  quickestTransfer,
  stationTitle,
} from "./guideCopy";
import { contentLocale, type GuideLocale } from "./guideLocale";
import { funStationSeoBlurb } from "./funStations";
import { inScript } from "./hant";
import { t, type Locale } from "./i18n";
import { stationSpotsFor } from "./planner";
import { findRoute, networkStationId } from "./routeFinder";
import { STATION_LOCAL_GUIDES } from "./stationLocalGuides";

export type DeepGuideBlock = { heading: string; paragraphs: string[] };

export type StationDeepGuide = {
  keySummary: DeepGuideBlock;
  exitRoutes: DeepGuideBlock;
  hubTravel: DeepGuideBlock | null;
  /** Combined plain text length (content locale) for QA / thin-content checks. */
  charCount: number;
};

/** Major Seoul hubs used for unique “how long from here” sentences on every station page. */
const HUB_TRAVEL_KOS = ["서울역", "명동역", "홍대입구역", "강남역", "인천공항1터미널역"] as const;

function variant(slug: string, mod: number) {
  return [...slug].reduce((sum, char) => sum + char.charCodeAt(0), 0) % mod;
}

function localIntro(station: GuideStation, locale: Locale) {
  const guide = STATION_LOCAL_GUIDES[station.ko];
  return guide ? t(guide.intro, locale) : null;
}

function toiletNarrative(station: GuideStation, detail: GuideDetail, locale: Locale, title: string) {
  const toilets = detail.toilets;
  const inside = toilets.filter((row) => row.gate === "inside").length;
  const outside = toilets.length - inside;
  const sample = toilets[0];
  const floor = sample ? floorText(sample.floor, locale) : "";
  const exit = sample?.exit
    ? locale === "en"
      ? ` near Exit ${sample.exit}`
      : locale === "zh"
        ? `（近${sample.exit}号出口）`
        : locale === "ja"
          ? `（${sample.exit}番出口付近）`
          : `(${sample.exit}번 출구 근처)`
    : "";

  if (!toilets.length) {
    if (locale === "en")
      return `K-Sub has not yet verified a restroom pin for ${title}; look for the restroom symbol by the ticket gates and confirm whether it is inside or outside the paid area before you tap in.`;
    if (locale === "zh")
      return `K-Sub暂未核实${title}的洗手间点位。请在检票口附近查看洗手间标志，并在刷卡前进确认位于检票口内还是外。`;
    if (locale === "ja")
      return `${title}のトイレ位置は未確認です。改札付近のトイレ表示を見て、改札内か改札外かを入場前に確かめてください。`;
    return `${title}의 화장실 위치는 아직 확인되지 않았어요. 개찰구 근처 안내 표시로 개찰구 안/밖 여부를 들어간 뒤에 헤매지 않도록 미리 확인하세요.`;
  }

  if (locale === "en") {
    if (toilets.length === 1)
      return inside
        ? `The only restroom at ${title} is inside the ticket gates (${floor}${exit}), so you can use it mid-ride without tapping out.`
        : `The only restroom at ${title} is outside the ticket gates (${floor}${exit}) — finish before you tap in.`;
    if (inside && outside)
      return `${title} lists ${toilets.length} restrooms: ${inside} inside the ticket gates and ${outside} outside (${floor}${exit} is one reference point). Inside-gate toilets are the ones to use between trains.`;
    if (inside)
      return `All ${toilets.length} listed restrooms at ${title} sit inside the ticket gates (${floor}${exit}), which is ideal when you are already in the paid area.`;
    return `All ${toilets.length} listed restrooms at ${title} sit outside the ticket gates (${floor}${exit}). Go before you enter the paid area.`;
  }

  if (locale === "zh") {
    if (toilets.length === 1)
      return inside
        ? `${title}仅有1处洗手间，位于检票口内（${floor}${exit}），行程中无需出站即可使用。`
        : `${title}仅有1处洗手间，位于检票口外（${floor}${exit}），请刷卡前进站前使用。`;
    if (inside && outside)
      return `${title}共登记${toilets.length}处洗手间：检票口内${inside}处、检票口外${outside}处（参考${floor}${exit}）。换乘间隙优先使用检票口内洗手间。`;
    if (inside) return `${title}登记的${toilets.length}处洗手间均在检票口内（${floor}${exit}），已在付费区时最方便。`;
    return `${title}登记的${toilets.length}处洗手间均在检票口外（${floor}${exit}），请先使用再进站。`;
  }

  if (locale === "ja") {
    if (toilets.length === 1)
      return inside
        ? `${title}のトイレは改札内に1か所（${floor}${exit}）だけです。乗車中でも改札を出ずに利用できます。`
        : `${title}のトイレは改札外に1か所（${floor}${exit}）です。入場前に済ませておきましょう。`;
    if (inside && outside)
      return `${title}のトイレは${toilets.length}か所で、改札内${inside}・改札外${outside}（目安は${floor}${exit}）です。乗り換え途中は改札内を優先してください。`;
    if (inside) return `${title}の登録トイレ${toilets.length}か所はすべて改札内（${floor}${exit}）です。`;
    return `${title}の登録トイレ${toilets.length}か所はすべて改札外（${floor}${exit}）です。改札に入る前に利用してください。`;
  }

  if (toilets.length === 1)
    return inside
      ? `${title} 화장실은 개찰구 안에 1곳(${floor}${exit})이에요. 이미 개찰을 통과한 뒤에도 나갈 필요 없이 이용할 수 있어요.`
      : `${title} 화장실은 개찰구 밖에 1곳(${floor}${exit})이에요. 개찰구에 들어가기 전에 이용하세요.`;
  if (inside && outside)
    return `${title} 화장실은 총 ${toilets.length}곳이며 개찰구 안 ${inside}곳·밖 ${outside}곳이에요(참고: ${floor}${exit}). 환승 중에는 개찰구 안 화장실을 우선하세요.`;
  if (inside) return `${title}에 등록된 화장실 ${toilets.length}곳은 모두 개찰구 안(${floor}${exit})이에요.`;
  return `${title}에 등록된 화장실 ${toilets.length}곳은 모두 개찰구 밖(${floor}${exit})이에요. 개찰 전에 이용하세요.`;
}

function lockerNarrative(station: GuideStation, detail: GuideDetail, locale: Locale, title: string) {
  const banks = detail.lockers.length;
  const slots = detail.lockers.reduce((sum, row) => sum + (row.slots ?? 0), 0);
  const spots = [...new Set(detail.lockers.map((row) => lockerSpot(row, locale)))].slice(0, 3);
  const desk = detail.luggageDesk ? t(detail.luggageDesk, locale) : null;

  let base: string;
  if (locale === "en") {
    base = banks
      ? `${title} has ${banks} T-Locker coin bank${banks === 1 ? "" : "s"}${slots ? ` (about ${slots} lockers)` : ""} at ${listJoin(spots, locale)}.` +
        (desk ? ` A staffed luggage desk is also listed: ${desk}.` : "")
      : desk
        ? `${title} has no coin locker banks listed, but a staffed luggage desk is available: ${desk}.`
        : `No T-Locker banks are listed at ${title} yet. If you need storage, check a nearby station with lockers before you travel.`;
  } else if (locale === "zh") {
    base = banks
      ? `${title}设有投币储物柜（T-Locker）${banks}处${slots ? `（约${slots}格）` : ""}，位置：${listJoin(spots, locale)}。` +
        (desk ? `另有人工行李柜台：${desk}。` : "")
      : desk
        ? `${title}暂无投币储物柜登记，但有人工行李柜台：${desk}。`
        : `${title}暂未登记T-Locker。需要寄存行李时，请先查看邻近车站的储物柜信息。`;
  } else if (locale === "ja") {
    base = banks
      ? `${title}のコインロッカー（T-Locker）は${banks}か所${slots ? `・約${slots}個` : ""}で、${listJoin(spots, locale)}にあります。` +
        (desk ? `有人の荷物カウンターもあります：${desk}。` : "")
      : desk
        ? `${title}にコインロッカー登録はありませんが、有人荷物カウンターがあります：${desk}。`
        : `${title}にはT-Lockerの登録がありません。荷物預かりが必要なら、近隣駅のロッカー情報を確認してください。`;
  } else {
    base = banks
      ? `${title} 물품보관함(또타라커/코인락커)은 ${banks}곳${slots ? `(약 ${slots}칸)` : ""}이며 위치는 ${listJoin(spots, locale)}예요.` +
        (desk ? ` 유인 수하물 데스크도 있어요: ${desk}.` : "")
      : desk
        ? `${title}에는 코인락커 등록은 없지만 유인 수하물 데스크가 있어요: ${desk}.`
        : `${title}에는 등록된 물품보관함이 아직 없어요. 짐을 맡겨야 한다면 가까운 역의 보관함 정보를 먼저 확인해 보세요.`;
  }
  const fun = funStationSeoBlurb(station.ko, locale);
  return fun ? `${base} ${fun}` : base;
}

function elevatorNarrative(station: GuideStation, detail: GuideDetail, locale: Locale, title: string) {
  const exits = [
    ...new Set(detail.elevators.map((row) => exitName(t(row.exit, locale), locale))),
  ];
  if (locale === "en") {
    if (exits.length)
      return `${title} has a street-to-platform elevator route via ${listJoin(exits, locale)}.`;
    return `${title} does not yet have a verified street-to-platform elevator exit in K-Sub. Follow elevator pictograms on exit boards, or ask staff at the gates.`;
  }
  if (locale === "zh") {
    if (exits.length)
      return `在${title}携带婴儿车或大件行李时，可走${listJoin(exits, locale)}的地面—站台电梯动线。`;
    return `${title}暂无已核实的地面至站台电梯出口。请查看出口指示牌上的电梯标志，或向检票口站务询问。`;
  }
  if (locale === "ja") {
    if (exits.length)
      return `${title}でベビーカーや重い荷物があるときは、${listJoin(exits, locale)}の地上〜ホームエレベーターを使えます。`;
    return `${title}の地上〜ホームエレベーター出口は未確認です。出口案内のエレベーター表示を見るか、改札の駅員に尋ねてください。`;
  }
  if (exits.length)
    return `${title}에서 유모차·캐리어를 끌 때는 ${listJoin(exits, locale)} 엘리베이터 동선을 이용하세요.`;
  return `${title}의 지상~승강장 엘리베이터 출구는 아직 확인되지 않았어요. 출구 안내판의 엘리베이터 표시를 보거나 개찰구 역무원에게 문의하세요.`;
}

function transferNarrative(station: GuideStation, detail: GuideDetail, locale: Locale, title: string) {
  const quickest = quickestTransfer(detail);
  const lines = linesPhrase(station.lines, locale);
  if (!quickest) {
    if (station.lines.length > 1) {
      if (locale === "en")
        return `${title} connects ${lines}. Follow the transfer signs inside the paid area to change lines.`;
      if (locale === "zh") return `${title}连接${lines}。请在付费区内跟随换乘指示。`;
      if (locale === "ja")
        return `${title}は${lines}の乗換駅です。改札内の乗換案内に従ってください。`;
      return `${title}은 ${lines} 환승역이에요. 개찰구 안 환승 안내를 따라가세요.`;
    }
    return null;
  }
  const [car, door = ""] = quickest.alight.split("-");
  const from = linesPhrase([quickest.fromLine], locale);
  const to = linesPhrase([quickest.toLine], locale);
  const toward = quickest.fromToward ? t(quickest.fromToward.name, locale) : quickest.fromTowardKo;
  const walk = minutes(quickest.seconds!);
  if (locale === "en")
    return `Fastest verified transfer at ${title}: from ${from} (toward ${toward}) to ${to}, ride car ${car} door ${door} — about ${walk} minutes on foot inside the paid area.`;
  if (locale === "zh")
    return `${title}已核实的最快换乘：从${from}（开往${toward}）换乘${to}时，在${car}号车厢${door}号门下车，付费区内步行约${walk}分钟。`;
  if (locale === "ja")
    return `${title}の確認済み最短乗換は、${from}（${toward}方面）→${to}で${car}号車${door}番ドア、改札内徒歩約${walk}分です。`;
  return `${title} 확인된 최단 환승은 ${from}(${toward} 방면)→${to}, ${car}칸 ${door}번 문이며 개찰구 안 도보 약 ${walk}분이에요.`;
}

function openingNarrative(
  station: GuideStation,
  detail: GuideDetail,
  locale: Locale,
  title: string,
  intro: string | null,
) {
  const lines = linesPhrase(station.lines, locale);
  const neighbors = [
    ...new Map(detail.neighbors.flatMap((group) => group.stations).map((next) => [next.slug, next])).values(),
  ]
    .slice(0, 4)
    .map((next) => stationTitle(next, locale));
  const exits = detail.exits.length;
  const v = variant(station.slug, 3);
  const neighborBit =
    neighbors.length === 0
      ? ""
      : locale === "en"
        ? ` Neighbouring stops include ${listJoin(neighbors, locale)}.`
        : locale === "zh"
          ? `相邻车站包括${listJoin(neighbors, locale)}。`
          : locale === "ja"
            ? `隣駅は${listJoin(neighbors, locale)}です。`
            : ` 인접 역은 ${listJoin(neighbors, locale)}이에요.`;

  if (intro) {
    if (locale === "en")
      return `${intro} ${title} is on ${lines}${exits ? ` with ${exits} numbered exits` : ""}.${neighborBit}`;
    if (locale === "zh")
      return `${intro}${title}属于${lines}${exits ? `，编号出口${exits}个` : ""}。${neighborBit}`;
    if (locale === "ja")
      return `${intro}${title}は${lines}${exits ? `・出口${exits}か所` : ""}です。${neighborBit}`;
    return `${intro} ${title}은 ${lines}${exits ? `, 출구 ${exits}개` : ""}예요.${neighborBit}`;
  }

  if (locale === "en") {
    const open = [
      `${title} is a station on ${lines}.`,
      `${title} sits on ${lines}.`,
      `${title} is a stop along ${lines}.`,
    ][v];
    return `${open}${exits ? ` There are ${exits} numbered exits above street level.` : ""}${neighborBit}`;
  }
  if (locale === "zh") {
    const open = [
      `${title}是${lines}沿线车站。`,
      `${title}位于${lines}。`,
      `${title}是${lines}上的一站。`,
    ][v];
    return `${open}${exits ? `编号出口共${exits}个。` : ""}${neighborBit}`;
  }
  if (locale === "ja") {
    const open = [
      `${title}は${lines}の駅です。`,
      `${title}は${lines}沿いにある駅です。`,
      `${title}は${lines}の駅で、改札内外の施設情報をまとめています。`,
    ][v];
    return `${open}${exits ? `出口は${exits}か所です。` : ""}${neighborBit}`;
  }
  const open = [
    `${title}은 ${lines} 역이에요.`,
    `${title}은 ${lines}에 있는 역이에요.`,
    `${title}(${lines}) 역 안팎의 시설 정보를 정리했어요.`,
  ][v];
  return `${open}${exits ? ` 출구는 ${exits}개예요.` : ""}${neighborBit}`;
}

/** Korean subject particle for names ending in Hangul or a digit (0–9 read in Korean). */
function josaKo(word: string, afterConsonant: string, afterVowel: string) {
  let end = word.length - 1;
  while (end > 0 && " )]}.…”.".includes(word.charAt(end))) end -= 1;
  const last = word.charCodeAt(end);
  const hangul = last - 0xac00;
  if (hangul >= 0 && hangul <= 11171) return word + (hangul % 28 ? afterConsonant : afterVowel);
  if (last >= 0x30 && last <= 0x39) return word + ([0, 1, 3, 6, 7, 8].includes(last - 0x30) ? afterConsonant : afterVowel);
  return `${word}${afterConsonant}(${afterVowel})`;
}

function exitRoutesNarrative(station: GuideStation, detail: GuideDetail, locale: GuideLocale, title: string) {
  const base = contentLocale(locale);
  const spots = stationSpotsFor(station, detail, locale).slice(0, 5);
  const paragraphs: string[] = [];

  if (spots.length) {
    const lines = spots.map((spot) => {
      const exit = spot.exit
        ? base === "en"
          ? `Exit ${spot.exit}`
          : base === "zh"
            ? `${spot.exit}号出口`
            : base === "ja"
              ? `${spot.exit}番出口`
              : `${spot.exit}번 출구`
        : base === "en"
          ? "the nearest mapped exit"
          : base === "zh"
            ? "最近的编号出口"
            : base === "ja"
              ? "最寄りの番号出口"
              : "가장 가까운 번호 출구";
      if (base === "en") return `${spot.name} is about ${spot.walk} min on foot from ${exit}`;
      if (base === "zh") return `前往${spot.name}可走${exit}，步行约${spot.walk}分钟`;
      if (base === "ja") return `${spot.name}へは${exit}から徒歩約${spot.walk}分`;
      return `${josaKo(spot.name, "은", "는")} ${exit}에서 도보 약 ${spot.walk}분`;
    });
    if (base === "en") paragraphs.push(`Exit tips around ${title}: ${listJoin(lines, base)}.`);
    else if (base === "zh") paragraphs.push(`${title}附近的热门地点与出口：${listJoin(lines, base)}。`);
    else if (base === "ja") paragraphs.push(`${title}周辺の人気スポットと出口：${listJoin(lines, base)}。`);
    else paragraphs.push(`${title} 주변 명소와 출구: ${listJoin(lines, base)}.`);
  } else if (detail.exits.length) {
    const sample = detail.exits
      .slice(0, 6)
      .map((exit) =>
        base === "en"
          ? `Exit ${exit.label}`
          : base === "zh"
            ? `${exit.label}号出口`
            : base === "ja"
              ? `${exit.label}番出口`
              : `${exit.label}번 출구`,
      );
    const spread = (() => {
      let widest = 0;
      for (const a of detail.exits)
        for (const b of detail.exits) widest = Math.max(widest, distanceMeters(a.lat, a.lng, b.lat, b.lng));
      return Math.round(widest);
    })();
    if (base === "en")
      paragraphs.push(
        `${title} has ${detail.exits.length} numbered exits (${listJoin(sample, base)}${detail.exits.length > sample.length ? ", …" : ""}).` +
          (spread > 250
            ? ` The farthest exits are about ${spread} m apart.`
            : ` The exits sit within about ${Math.max(spread, 50)} m of one another.`),
      );
    else if (base === "zh")
      paragraphs.push(
        `${title}共有${detail.exits.length}个编号出口（${listJoin(sample, base)}${detail.exits.length > sample.length ? "等" : ""}）。` +
          (spread > 250
            ? `出口之间最远约相距${spread}米。`
            : `出口集中在约${Math.max(spread, 50)}米范围内。`),
      );
    else if (base === "ja")
      paragraphs.push(
        `${title}の出口は${detail.exits.length}か所（${listJoin(sample, base)}${detail.exits.length > sample.length ? "など" : ""}）です。` +
          (spread > 250
            ? `出口同士は最も離れた場所で約${spread}mあります。`
            : `出口は約${Math.max(spread, 50)}mの範囲にまとまっています。`),
      );
    else
      paragraphs.push(
        `${title} 출구는 ${detail.exits.length}개예요(${listJoin(sample, base)}${detail.exits.length > sample.length ? " 등" : ""}).` +
          (spread > 250
            ? ` 출구 간 거리는 가장 먼 곳이 약 ${spread}m예요.`
            : ` 출구는 약 ${Math.max(spread, 50)}m 범위에 모여 있어요.`),
      );
  } else {
    if (base === "en") paragraphs.push(`Street-exit coordinates for ${title} are not published yet.`);
    else if (base === "zh") paragraphs.push(`${title}的地面出口坐标尚未公布。`);
    else if (base === "ja") paragraphs.push(`${title}の地上出口の座標はまだ整備されていません。`);
    else paragraphs.push(`${title}의 지상 출구 좌표는 아직 정리되지 않았어요.`);
  }

  return paragraphs;
}

function headings(title: string, locale: Locale): { summary: string; routes: string; hubs: string } {
  if (locale === "en")
    return {
      summary: `${title}: key facility summary`,
      routes: `${title}: exit routes and nearby places`,
      hubs: `${title}: travel times to major Seoul hubs`,
    };
  if (locale === "zh")
    return {
      summary: `${title}使用要点摘要`,
      routes: `${title}出口动线与周边景点`,
      hubs: `${title}到首尔主要枢纽的预计车程`,
    };
  if (locale === "ja")
    return {
      summary: `${title}利用の要点まとめ`,
      routes: `${title}出口別おすすめ動線と周辺スポット`,
      hubs: `${title}から主要拠点までの目安所要時間`,
    };
  return {
    summary: `${title} 이용 핵심 요약`,
    routes: `${title} 출구별 추천 동선 및 주변 명소`,
    hubs: `${title}에서 서울 주요 거점까지 예상 이동 시간`,
  };
}

function hubTravelNarrative(station: GuideStation, locale: Locale, title: string): string | null {
  const fromId = networkStationId(station.ko, station);
  if (fromId === null) return null;

  const bits: string[] = [];
  for (const ko of HUB_TRAVEL_KOS) {
    const hub = guideByKo(ko);
    if (!hub || hub.slug === station.slug) continue;
    const toId = networkStationId(hub.ko, hub);
    if (toId === null) continue;
    const route = findRoute(fromId, toId, "fastest");
    if (!route) continue;
    const mins = Math.max(1, Math.round(route.seconds / 60));
    const hubTitle = stationTitle(hub, locale);
    const xfers = route.transfers.length;
    if (locale === "en") {
      bits.push(
        xfers === 0
          ? `${hubTitle} about ${mins} min (no transfer)`
          : `${hubTitle} about ${mins} min (${xfers} transfer${xfers === 1 ? "" : "s"})`,
      );
    } else if (locale === "zh") {
      bits.push(xfers === 0 ? `到${hubTitle}约${mins}分钟（直达）` : `到${hubTitle}约${mins}分钟（换乘${xfers}次）`);
    } else if (locale === "ja") {
      bits.push(xfers === 0 ? `${hubTitle}まで約${mins}分（乗換なし）` : `${hubTitle}まで約${mins}分（乗換${xfers}回）`);
    } else {
      bits.push(xfers === 0 ? `${hubTitle}까지 약 ${mins}분(환승 없음)` : `${hubTitle}까지 약 ${mins}분(환승 ${xfers}회)`);
    }
    if (bits.length >= 5) break;
  }
  if (!bits.length) return null;

  if (locale === "en")
    return `Typical daytime subway times from ${title} (K-Sub fastest routing, waiting time excluded): ${listJoin(bits, locale)}. Actual rides vary with headways and crowding — re-check the in-app planner before you leave.`;
  if (locale === "zh")
    return `从${title}出发的白天常规地铁车程（K-Sub最快路径、不含候车）：${listJoin(bits, locale)}。实际会因发车间隔与拥挤而变化，出发前请再用应用内行程规划确认。`;
  if (locale === "ja")
    return `${title}からの日中の目安所要時間（K-Sub最短ルート・待ち時間除く）：${listJoin(bits, locale)}。運行間隔や混雑で前後するため、出発前にアプリの経路も再確認してください。`;
  return `${title} 기준 낮 시간대 예상 이동 시간(K-Sub 최단 경로, 대기 시간 제외): ${listJoin(bits, locale)}. 배차·혼잡에 따라 달라질 수 있으니 출발 전 앱 경로 안내로 한 번 더 확인하세요.`;
}

/**
 * Station-specific, server-rendered prose for the station page: the opening facts, restroom,
 * locker, elevator and transfer notes, the exit routes, and travel times to major hubs — all built
 * from the station’s own data. Nothing here is padded or repeated to hit a word count; stations
 * with less published data simply have shorter guides.
 */
export function stationDeepGuide(station: GuideStation, detail: GuideDetail, locale: GuideLocale): StationDeepGuide {
  const base = contentLocale(locale);
  const title = stationTitle(station, base);
  const intro = localIntro(station, base);
  const heads = headings(title, base);

  const summaryParas = [
    openingNarrative(station, detail, base, title, intro),
    toiletNarrative(station, detail, base, title),
    lockerNarrative(station, detail, base, title),
    elevatorNarrative(station, detail, base, title),
    transferNarrative(station, detail, base, title),
  ].filter((p): p is string => !!p);

  const routeParas = exitRoutesNarrative(station, detail, locale, title);
  const hubPara = hubTravelNarrative(station, base, title);

  const write = (text: string) => inScript(locale, text);
  const keySummary = { heading: write(heads.summary), paragraphs: summaryParas.map(write) };
  const exitRoutes = { heading: write(heads.routes), paragraphs: routeParas.map(write) };
  const hubTravel = hubPara
    ? { heading: write(heads.hubs), paragraphs: [write(hubPara)] }
    : null;
  const charCount = [...keySummary.paragraphs, ...exitRoutes.paragraphs, ...(hubTravel?.paragraphs ?? [])].join("")
    .length;

  return { keySummary, exitRoutes, hubTravel, charCount };
}
