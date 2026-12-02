import type { Localized } from "./i18n";

/**
 * AREX Express arrival at Seoul Station (Express train → Line 1/4).
 *
 * One source for the guide article `seoul-station-survival`, its FAQPage JSON-LD and the station-page card, so the
 * body text, the structured data and the card can never drift apart. zh is Traditional (Taiwan) on purpose.
 *
 * Floors confirmed by AREX's own floor guide (airportrailroad.com/train/normal/info/010): platforms B7, all-stop
 * ticket office + Line 1/4 transfer passage B3, Express ticket machines + City Airport Terminal B2.
 * NOT confirmed: whether the Express-only exit gate sits on B2 or B3 (sources disagree), so no copy names that floor.
 */

export const AREX_FLOORS = {
  platform: "B7",
  allStopTicketAndTransfer: "B3",
  expressTicketAndCityTerminal: "B2",
} as const;

/** The three lines under the article title ("what this page answers"). Also the station-page card body. */
export const AREX_EXPRESS_ANSWERS: Localized[] = [
  {
    ko: "직통열차 QR은 지하철 개찰구에서 안 열려요. 주황색 전용 게이트로 먼저 나오세요.",
    en: "Your Express QR code will not open a subway gate. Leave through the orange Express gate first.",
    zh: "直達列車的QR碼打不開地鐵閘門，請先從橘色專用閘門出站。",
    ja: "直通列車のQRコードは地下鉄の改札では開きません。まずオレンジ色の専用ゲートから出てください。",
  },
  {
    ko: "그다음 금속 게이트에 T-money나 1회권을 찍어요. 카드가 없으면 게이트 밖에서 사요.",
    en: "Then tap T-money or a single-journey ticket at the metal gate. No card? Buy one outside the gates.",
    zh: "接著在金屬閘門刷T-money或單程票。沒有卡片，就先在閘門外的售票機購買。",
    ja: "そのあと金属製のゲートでT-moneyか1回券をタッチ。カードがなければゲートの外の券売機で買います。",
  },
  {
    ko: "안 열려도 다른 카드를 찍지 말고 호출 버튼을 누르세요. 이중 결제를 피할 수 있어요.",
    en: "If a gate stays shut, don't try another card. Press the call button, or you may be charged twice.",
    zh: "閘門打不開時別改刷其他卡片，請按呼叫鈕，以免重複扣款。",
    ja: "ゲートが開かなくても別のカードはタッチせず、呼び出しボタンを。二重課金を避けられます。",
  },
];

/** FAQ answers. Each one is also a paragraph of the article body, character for character. */
export const AREX_FAQ_ANSWERS = {
  qrNotRead: {
    ko: "직통열차 QR이나 종이 승차권을 지하철 쪽 개찰구에 대면 열리지 않아요. 주황색 직통열차 전용 게이트에서 QR을 찍고 공항철도 유료구역을 먼저 나온 다음, 금속 게이트에서 T-money나 1회권으로 다시 들어가는 순서예요.",
    en: "Your Express QR code or paper ticket will not open the subway gates. You scan it at the orange Express-only gate first to leave the AREX paid area, then you go through the metal gate with T-money or a single-journey ticket to enter the subway.",
    zh: "直達列車的QR碼或紙本車票打不開地鐵閘門。要先在橘色的直達列車專用閘門掃描QR碼，離開機場鐵路付費區，再到金屬閘門用T-money或單程票重新進站。",
    ja: "直通列車のQRコードや紙の乗車券は、地下鉄側の改札では開きません。まずオレンジ色の直通列車専用ゲートでQRをかざして空港鉄道の有料エリアを出て、そのあと金属製のゲートでT-moneyか1回券を使って入り直す流れです。",
  },
  noTmoney: {
    ko: "T-money 카드가 없으면 금속 게이트 앞에서 막혀요. 주황색 게이트를 나온 뒤 개찰구 밖에서 1회권을 먼저 사세요. 공항철도 공식 층별 안내 기준으로 승차권 발매기는 지하 3층 중앙의 고객안내센터 옆에 있어요.",
    en: "Without a T-money card you will be stopped at the metal gate. Once you are out through the orange gate, buy a single-journey ticket outside the gates first; AREX's floor guide puts the ticket machines beside the customer centre in the middle of B3.",
    zh: "沒有T-money卡片的話，會在金屬閘門前被擋下來。從橘色閘門出來後，請先在閘門外購買單程票；依機場鐵路官方樓層導覽，售票機在地下3層中央的客服中心旁。",
    ja: "T-moneyカードがないと、金属製のゲートで止められます。オレンジ色のゲートを出たら、まずゲートの外で1回券を買ってください。空港鉄道公式のフロア案内では、券売機は地下3階中央のカスタマーセンターの横にあります。",
  },
  doubleCharge: {
    ko: "직통열차 요금은 이미 승차권으로 냈는데, 안 열리는 게이트를 지나려고 후불 교통카드를 찍으면 일반열차 요금이 따로 처리돼서 두 요금이 겹쳐요.",
    en: "You already paid the Express fare with your ticket, so if you tap a postpaid transit card to get past a shut gate, a regular AREX fare is charged on top and the two fares overlap.",
    zh: "直達列車的車資已經用車票付過了，如果為了通過打不開的閘門而刷後付費交通卡，就會另外扣一筆一般列車車資，兩筆車資重疊。",
    ja: "直通列車の運賃は乗車券ですでに払っているので、開かないゲートを通ろうと後払いの交通カードをタッチすると、一般列車の運賃が別に引かれて二重になります。",
  },
  floors: {
    ko: "공항철도 공식 층별 안내 기준으로 승강장은 지하 7층, 일반열차 매표소와 1·4호선 환승통로는 지하 3층, 직통열차 승차권 발매기와 도심공항터미널은 지하 2층이에요. 직통열차 전용 게이트는 층 번호보다 주황색 표시를 따라가는 게 더 정확해요.",
    en: "By AREX's own floor guide, the platforms are on B7, the all-stop ticket office and the passage to Lines 1 and 4 are on B3, and the Express ticket machines and the City Airport Terminal are on B2. The Express-only gate is easiest to find by its orange colour rather than by a floor number.",
    zh: "依機場鐵路官方的樓層導覽，月台在地下7層，一般列車售票處與通往1·4號線的轉乘通道在地下3層，直達列車售票機與市區機場航廈在地下2層。直達列車專用閘門的樓層請以橘色標示為準，比記樓層號碼更準確。",
    ja: "空港鉄道公式のフロア案内では、ホームは地下7階、一般列車の券売所と1・4号線への乗換通路は地下3階、直通列車の券売機と都心空港ターミナルは地下2階です。直通列車専用ゲートの階は、階数よりオレンジ色の表示を目印に探すほうが確実です。",
  },
} satisfies Record<string, Localized>;

export const AREX_FAQ: { question: Localized; answer: Localized }[] = [
  {
    question: {
      ko: "직통열차 QR이 지하철 개찰구에서 안 읽히는 이유는 뭔가요?",
      en: "Why won't my AREX Express QR code work at the subway gate?",
      zh: "為什麼直達列車的QR碼在地鐵閘門刷不過？",
      ja: "直通列車のQRコードが地下鉄の改札で読み取られないのはなぜですか？",
    },
    answer: AREX_FAQ_ANSWERS.qrNotRead,
  },
  {
    question: {
      ko: "T-money 카드 없이 서울역에 도착하면 어떻게 하나요?",
      en: "What if I reach Seoul Station without a T-money card?",
      zh: "沒有T-money卡片就抵達首爾站，該怎麼辦？",
      ja: "T-moneyカードなしでソウル駅に着いたらどうすればいいですか？",
    },
    answer: AREX_FAQ_ANSWERS.noTmoney,
  },
  {
    question: {
      ko: "서울역에서 직통열차 요금과 일반열차 요금이 이중으로 나가는 이유는 뭔가요?",
      en: "Why can I be charged twice at Seoul Station, for the Express and the all-stop train?",
      zh: "為什麼在首爾站會同時被扣直達列車和一般列車的車資？",
      ja: "ソウル駅で直通列車と一般列車の運賃が二重に引かれるのはなぜですか？",
    },
    answer: AREX_FAQ_ANSWERS.doubleCharge,
  },
  {
    question: {
      ko: "서울역에서 직통열차를 타고 내려 1·4호선으로 갈아타려면 몇 층으로 가야 하나요?",
      en: "Which floor do I use to transfer from the AREX Express to Line 1 or 4 at Seoul Station?",
      zh: "在首爾站從直達列車轉乘1·4號線，要到哪一層？",
      ja: "ソウル駅で直通列車から1・4号線に乗り換えるには、何階へ行けばいいですか？",
    },
    answer: AREX_FAQ_ANSWERS.floors,
  },
];

export type StationGateFlow = {
  title: Localized;
  body: Localized[];
  linkLabel: Localized;
  guideSlug: string;
};

/** Cards shown at the very top of "Tips for Travelers", keyed by the Korean station name with 역. */
export const STATION_GATE_FLOWS: Readonly<Record<string, StationGateFlow>> = {
  서울역: {
    title: {
      ko: "공항철도 직통열차로 도착했다면",
      en: "AREX Express arrival",
      zh: "搭機場鐵路直達列車抵達",
      ja: "空港鉄道の直通列車で到着したら",
    },
    body: AREX_EXPRESS_ANSWERS,
    linkLabel: {
      ko: "6단계 동선과 층별 안내 보기",
      en: "See the six steps and the floor guide",
      zh: "查看6個步驟與樓層導覽",
      ja: "6ステップとフロア案内を見る",
    },
    guideSlug: "seoul-station-survival",
  },
};

export function stationGateFlow(stationKo: string): StationGateFlow | null {
  return STATION_GATE_FLOWS[stationKo] ?? null;
}
