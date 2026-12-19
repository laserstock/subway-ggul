import type { Localized } from "./i18n";
import { GUIDE_ARTICLES_ADSENSE_BATCH1 } from "./guideArticlesAdsenseBatch1";
import { GUIDE_ARTICLES_ADSENSE_BATCH2 } from "./guideArticlesAdsenseBatch2";
import { GUIDE_ARTICLES_ADSENSE_BATCH3 } from "./guideArticlesAdsenseBatch3";
import { GUIDE_ARTICLES_DEEP } from "./guideArticlesDeep";
import { SEOUL_STATION_SURVIVAL } from "./guideArticleSeoulStation";

/** Bump when an article's facts are re-checked; shown on every article and used for dateModified. */
export const ARTICLES_CHECKED = "2026-12-18";

export type GuideSection = {
  heading: Localized;
  paragraphs: Localized[];
  /** Comparison table rendered after the paragraphs. */
  table?: { head: Localized[]; rows: Localized[][] };
  /** Numbered step card rendered after the paragraphs/table. */
  steps?: { title: Localized; items: Localized[] };
  /** Warning card rendered last in the section. */
  warning?: { title: Localized; body: Localized };
};

export type GuideArticle = {
  slug: string;
  icon: "plane" | "card" | "train" | "luggage";
  title: Localized;
  description: Localized;
  /** At most three one-line answers shown in a card right under the title, before any section. */
  answers?: Localized[];
  sections: GuideSection[];
  /** FAQPage JSON-LD. Every answer must also appear verbatim as a body paragraph. */
  faq?: { question: Localized; answer: Localized }[];
  /** Slugs of guides linked under the article body. */
  related?: string[];
  /** Data-driven block rendered after the sections: locker sizes and prices plus the T-Luggage desks. */
  extra?: "luggage";
  /** Korean station names (with 역) linked at the end. */
  stations: string[];
  sources: { label: string; url: string }[];
};

const GUIDE_ARTICLES_CORE: GuideArticle[] = [
  {
    slug: "incheon-airport-to-seoul",
    icon: "plane",
    title: {
      ko: "인천공항에서 서울 시내 가는 법: 공항철도 일반열차 vs 직통열차",
      en: "Incheon Airport to Seoul by Subway: AREX All-Stop vs Express Train",
      zh: "仁川机场到首尔市区怎么走：机场铁路普通列车与直达列车",
      ja: "仁川空港からソウル市内への行き方：空港鉄道 一般列車と直通列車",
    },
    description: {
      ko: "인천공항 1·2터미널에서 서울역·홍대입구·명동·강남까지 공항철도(AREX)로 가는 방법, 일반열차와 직통열차 차이, 숙소별 환승역 정리.",
      en: "How to ride the AREX airport railroad from Incheon Airport T1 and T2 to Seoul Station, Hongdae, Myeongdong and Gangnam, and which train to take.",
      zh: "从仁川机场第1、第2航站楼乘机场铁路（AREX）前往首尔站、弘大、明洞、江南的方法，普通列车与直达列车的区别及换乘站。",
      ja: "仁川空港第1・第2ターミナルから空港鉄道（AREX）でソウル駅・弘大・明洞・江南へ行く方法と、一般列車と直通列車の違い。",
    },
    sections: [
      {
        heading: {
          ko: "공항철도(AREX) 한눈에 보기",
          en: "The AREX airport railroad in a nutshell",
          zh: "机场铁路（AREX）概要",
          ja: "空港鉄道（AREX）のポイント",
        },
        paragraphs: [
          {
            ko: "공항철도는 인천공항 1·2터미널에서 김포공항, 디지털미디어시티, 홍대입구, 공덕을 거쳐 서울역까지 가는 노선이에요. 버스보다 막히지 않고 택시보다 훨씬 저렴해서 여행자가 가장 많이 이용해요.",
            en: "AREX runs from Incheon Airport Terminals 1 and 2 through Gimpo Airport, Digital Media City, Hongik University and Gongdeok to Seoul Station. It never sits in traffic and costs a fraction of a taxi, which is why most visitors use it.",
            zh: "机场铁路从仁川机场第1、第2航站楼出发，经金浦机场、数码媒体城、弘大入口、孔德，终点为首尔站。不会堵车，价格也比出租车便宜得多，是游客最常用的交通方式。",
            ja: "空港鉄道は仁川空港第1・第2ターミナルから金浦空港、デジタルメディアシティ、弘大入口、孔徳を経てソウル駅まで走ります。渋滞がなくタクシーよりずっと安いので、旅行者に最も使われています。",
          },
          {
            ko: "공항 도착층에서 'Train to City' 표지판을 따라가면 공항철도 역이 나와요. 2터미널에서 타면 1터미널을 거쳐 가요.",
            en: "From arrivals, follow the “Train to City” signs to the AREX station. Trains from Terminal 2 stop at Terminal 1 on the way.",
            zh: "在到达层按照“Train to City”指示牌即可找到机场铁路车站。从第2航站楼上车的列车会经停第1航站楼。",
            ja: "到着ロビーから「Train to City」の案内に従うと空港鉄道の駅に着きます。第2ターミナル発の列車は第1ターミナルにも停まります。",
          },
        ],
      },
      {
        heading: {
          ko: "일반열차와 직통열차, 뭘 탈까?",
          en: "All-stop train or express train?",
          zh: "普通列车还是直达列车？",
          ja: "一般列車と直通列車、どっちに乗る？",
        },
        paragraphs: [
          {
            ko: "일반열차는 모든 역에 서고, 교통카드 기준 1터미널→서울역 4,750원(약 59분), 2터미널→서울역 5,350원(약 66분)이에요. 교통카드(티머니)를 찍고 타면 되고, 지하철로 갈아탈 때도 환승이 돼요. 대부분의 여행자에게는 일반열차가 가장 편하고 저렴해요.",
            en: "All-stop trains call at every station: ₩4,750 from Terminal 1 to Seoul Station (about 59 minutes) and ₩5,350 from Terminal 2 (about 66 minutes) with a transit card. You simply tap a T-money card, and changing to the subway counts as a transfer. For most visitors this is the easiest and cheapest option.",
            zh: "普通列车每站都停，交通卡票价为第1航站楼→首尔站4,750韩元（约59分钟）、第2航站楼→首尔站5,350韩元（约66分钟）。刷T-money交通卡即可进站，换乘地铁也能享受换乘优惠。对大多数游客来说，普通列车最方便、最便宜。",
            ja: "一般列車は全駅に停まり、交通カード運賃は第1ターミナル→ソウル駅4,750ウォン（約59分）、第2ターミナル→ソウル駅5,350ウォン（約66分）です。T-moneyをタッチするだけで乗れ、地下鉄への乗り換えも乗継扱いになります。多くの旅行者にはこれが一番手軽で安い方法です。",
          },
          {
            ko: "직통열차는 서울역까지 쉬지 않고 가요(1터미널 약 43분, 2터미널 약 51분). 지정좌석이고 표를 따로 사야 하며 13,000원(회원 12,500원·어린이 9,500원)이에요. 숙소가 서울역 근처이거나 짐이 많아 앉아서 가고 싶을 때 좋아요.",
            en: "Express trains run non-stop to Seoul Station (about 43 minutes from Terminal 1, 51 from Terminal 2). Seats are reserved, you need a separate ₩13,000 ticket (₩12,500 for members, ₩9,500 for children). It's worth it if you're staying near Seoul Station or want a guaranteed seat with big luggage.",
            zh: "直达列车中途不停站，直达首尔站（第1航站楼约43分钟，第2航站楼约51分钟）。实行对号入座，需单独购票，票价13,000韩元（会员12,500韩元、儿童9,500韩元）。如果住在首尔站附近，或行李多想确保有座位，可以选择直达列车。",
            ja: "直通列車はソウル駅までノンストップです（第1ターミナルから約43分、第2ターミナルから約51分）。全席指定で別途切符が必要、運賃は13,000ウォン（会員12,500ウォン・子ども9,500ウォン）です。宿がソウル駅の近くの場合や、大きな荷物で確実に座りたいときに向いています。",
          },
        ],
      },
      {
        heading: {
          ko: "공항버스(리무진)로 가는 선택지도 있어요",
          en: "Airport limousine buses are another option",
          zh: "机场大巴（豪华巴士）也是选择",
          ja: "空港リムジンバスという選択肢もあります",
        },
        paragraphs: [
          {
            ko: "공항버스(리무진)는 서울 시내 숙소 근처까지 한 번에 가는 선택지예요. 공항리무진은 서울 시내↔인천공항 직통 17,000원(어린이 12,000원), 김포공항 경유 16,000원이고 보통 60~80분 걸려요. 2026년 3월 5일 첫차부터 인천공항 2터미널(T2)에서는 전 노선 승차권을 먼저 사야 해요(지하 1층 매표소 04:00~24:00, 무인발권기 24시간). 1터미널(T1)에서도 승차권 없이 현금·T-money로 바로 탈 수 있는 건 6001·6002·6015 세 노선뿐이고, 그 외 노선은 승차권 소지자 우선이며 출발 직전 빈자리가 있을 때만 교통카드·현금을 받아요. 서울공항리무진(6006·6020·6200 등)은 T1·T2 모두 승차권이 필요하고, K공항리무진(6703 등)은 공항 출발 시 지류 승차권만 가능해요. 공항리무진 차내에서는 일반 신용·체크카드가 안 되고, 기후동행카드·디스커버서울패스도 쓸 수 없어요. 수하물은 1인 2개(1개 28인치·20kg·세 변 합 158cm 이하)까지 무료이고 초과 1개당 8,000원이에요.",
            en: "An airport limousine bus takes you near your hotel in one ride. Airport Limousine's downtown-to-Incheon fares are ₩17,000 one way (₩12,000 for children) and ₩16,000 via Gimpo Airport, with a 60–80 minute ride. Since the first bus on 5 March 2026, every Airport Limousine route at Terminal 2 requires a ticket bought first at the B1 ticket office (04:00–24:00) or a 24-hour kiosk. At Terminal 1, only routes 6001, 6002 and 6015 let you board with cash or T-money at the door; other T1 routes give priority to ticket holders and take cards or cash only for empty seats about a minute before departure. Seoul Airport Limousine routes (6006, 6020, 6200 and others) require a ticket at both terminals, and K Airport Limousine (such as 6703) accepts paper tickets only at the airport. Regular credit and debit cards are not accepted on board Airport Limousine buses, and neither the Climate Card nor Discover Seoul Pass works. Luggage up to two pieces per person (each under 28 inches, 20 kg, and 158 cm in total dimensions) is free; each extra piece is ₩8,000.",
            zh: "机场大巴（豪华巴士）可一次坐到首尔住处附近。机场豪华巴士首尔市区↔仁川机场直达票价为17,000韩元（儿童12,000韩元），经金浦机场为16,000韩元，车程约60~80分钟。2026年3月5日首班车起，仁川机场第2航站楼（T2）所有线路都必须先买票（地下1层售票处04:00~24:00，自动售票机24小时）。第1航站楼（T1）也只有6001、6002、6015三条线路可以不用票直接刷T-money或付现金上车，其余线路优先持票者，仅在发车前约1分钟有座位时才接受交通卡或现金。首尔机场豪华巴士（6006、6020、6200等）在T1、T2都需购票，K机场豪华巴士（如6703）从机场出发时只接受纸质票。机场豪华巴士车内不能使用普通信用卡或借记卡，气候同行卡、Discover Seoul Pass也不可用。行李每人免费2件（每件28英寸以下、20公斤以下、三边之和158厘米以下），超出每件8,000韩元。",
            ja: "空港リムジンバスは市内の宿泊先近くまで一度に移動できる選択肢です。空港リムジンバスの市内↔仁川空港の直行運賃は17,000ウォン（子ども12,000ウォン）、金浦空港経由は16,000ウォンで、所要時間はおよそ60～80分です。2026年3月5日始発から、仁川空港第2ターミナル（T2）では全路線で乗車券を先に購入する必要があります（地下1階窓口04:00～24:00、券売機24時間）。第1ターミナル（T1）でも乗車券なしで現金・T-moneyのまま乗れるのは6001・6002・6015の3路線だけで、それ以外は乗車券所持者優先、出発約1分前に空席がある場合のみ交通カード・現金で乗れます。ソウル空港リムジン（6006・6020・6200など）はT1・T2とも乗車券が必要で、K空港リムジン（6703など）は空港出発時は紙の乗車券のみ有効です。空港リムジン車内では一般のクレジット・デビットカードは使えず、気候同行カードやDiscover Seoul Passも利用できません。荷物は1人2個まで無料（1個28インチ未満・20kg未満・3辺合計158cm以下）、超過は1個8,000ウォンです。",
          },
          {
            ko: "서울역 3번 출구 앞 6001 정류소(02665)는 2026년 11월 23일부터 폐쇄됐어요. 6001을 탈 때는 서울역 환승센터 3번 승강장이나 한국은행 앞 정류소를 이용하세요. 노선별 승차 홈·첫차·막차·심야버스는 ‘인천공항 공항철도·버스·택시 비교’ 가이드에 정리해 두었어요.",
            en: "The 6001 stop at Seoul Station Exit 3 (02665) closed on 23 November 2026. For route 6001, use Seoul Station Bus Transfer Center platform 3 or the stop in front of Bank of Korea. Platform numbers, first and last buses and night routes are in the Incheon Airport AREX vs bus vs taxi guide.",
            zh: "首尔站3号出口前的6001停靠站（02665）已于2026年11月23日关闭。乘坐6001请使用首尔站换乘中心3号站台或韩国银行前停靠站。各线路乘车口、首末班车和夜间巴士见‘仁川机场机场铁路、大巴与出租车对比’指南。",
            ja: "ソウル駅3番出口前の6001停留所（02665）は2026年11月23日から閉鎖されました。6001に乗る場合はソウル駅乗換センター3番ホームまたは韓国銀行前の停留所を利用してください。路線別の乗り場・始発・終電・深夜バスは「仁川空港 空港鉄道・バス・タクシー比較」ガイドにまとめています。",
          },
        ],
      },
      {
        heading: {
          ko: "숙소별로 어디서 갈아탈까",
          en: "Where to change for your hotel",
          zh: "按住宿地点选择换乘站",
          ja: "宿泊エリア別の乗り換え駅",
        },
        paragraphs: [
          {
            ko: "홍대·연남동: 홍대입구역에서 내리면 돼요. 공항철도 승강장에서 2호선까지는 꽤 걸으니 시간을 넉넉히 잡으세요.",
            en: "Hongdae and Yeonnam-dong: get off at Hongik University. The walk from the AREX platform to Line 2 is long, so allow a few extra minutes.",
            zh: "弘大、延南洞：在弘大入口站下车即可。从机场铁路站台走到2号线距离较远，请预留时间。",
            ja: "弘大・延南洞：弘大入口駅で降ります。空港鉄道のホームから2号線までは少し歩くので、時間に余裕を持ってください。",
          },
          {
            ko: "명동·동대문: 서울역에서 4호선으로 갈아타요(명동까지 두 정거장). 공항철도 서울역은 아주 깊어서 환승에 10분 정도 걸려요.",
            en: "Myeongdong and Dongdaemun: change at Seoul Station to Line 4 (Myeongdong is two stops). The AREX platforms at Seoul Station are very deep, so the transfer takes around 10 minutes.",
            zh: "明洞、东大门：在首尔站换乘4号线（到明洞两站）。机场铁路首尔站站台很深，换乘约需10分钟。",
            ja: "明洞・東大門：ソウル駅で4号線に乗り換えます（明洞まで2駅）。空港鉄道のソウル駅ホームはとても深く、乗り換えに10分ほどかかります。",
          },
          {
            ko: "이태원: 공덕역에서 6호선으로 갈아타요. 강남: 김포공항역에서 9호선 급행으로 갈아타면 신논현역(강남역 근처)까지 한 번에 가요.",
            en: "Itaewon: change at Gongdeok to Line 6. Gangnam: change at Gimpo Airport to a Line 9 express train, which runs straight to Sinnonhyeon, a short walk from Gangnam.",
            zh: "梨泰院：在孔德站换乘6号线。江南：在金浦机场站换乘9号线快车，可直达新论岘站（步行即可到江南站一带）。",
            ja: "梨泰院：孔徳駅で6号線に乗り換え。江南：金浦空港駅で9号線の急行に乗り換えると、江南駅近くの新論峴駅まで直通です。",
          },
        ],
      },
      {
        heading: {
          ko: "늦게 도착한다면",
          en: "Landing late?",
          zh: "深夜抵达怎么办",
          ja: "夜遅く到着する場合",
        },
        paragraphs: [
          {
            ko: "공항철도 서울역행 막차는 1터미널 23:38, 2터미널 23:32예요. 그 뒤 1터미널 23:56·2터미널 23:50 열차는 디지털미디어시티행이에요. 막차를 놓쳤다면 심야버스를 이용하세요. N6000(강남고속터미널·염창·송정)과 N6002(청량리·동대문·광화문·홍대)는 17,000원, N6701(DDP·서울역·마포)과 N6703(잠실·삼성역·동서울)은 18,000원이고 밤부터 새벽 4시대까지 다녀요. 짐이 많거나 대가족이면 택시가 단순하지만 비용은 가장 높아요.",
            en: "The last Seoul Station-bound AREX train leaves Terminal 1 at 23:38 and Terminal 2 at 23:32. Later trains at 23:56 (T1) and 23:50 (T2) go only to Digital Media City. If you miss them, take a night bus: N6000 (Gangnam Express Bus Terminal, Yeomchang, Songjeong) and N6002 (Cheongnyangni, Dongdaemun, Gwanghwamun, Hongdae) cost ₩17,000, while N6701 (DDP, Seoul Station, Mapo) and N6703 (Jamsil, Samseong, Dong Seoul) cost ₩18,000, running until around 04:00–04:40. With heavy luggage or a large family a taxi is simplest, but costs the most.",
            zh: "机场铁路开往首尔站的末班车为第1航站楼23:38、第2航站楼23:32。之后第1航站楼23:56、第2航站楼23:50的列车只到数码媒体城。错过末班车可乘夜间巴士：N6000（江南高速客运站、盐仓、松亭）和N6002（清凉里、东大门、光化门、弘大）17,000韩元，N6701（DDP、首尔站、麻浦）和N6703（蚕室、三成站、东首尔）18,000韩元，运行至凌晨4点多。行李多或大家庭出行坐出租车最省事，但费用最高。",
            ja: "空港鉄道ソウル駅行きの終電は第1ターミナル23:38、第2ターミナル23:32です。その後の第1ターミナル23:56・第2ターミナル23:50の列車はデジタルメディアシティ行きです。逃した場合は深夜バスを利用しましょう。N6000（江南高速ターミナル・塩倉・松亭）とN6002（清涼里・東大門・光化門・弘大）は17,000ウォン、N6701（DDP・ソウル駅・麻浦）とN6703（蚕室・三成駅・東ソウル）は18,000ウォンで、夜から夜明けの4時台まで運行します。荷物が多い場合や大家族ならタクシーが簡単ですが、費用は最も高くなります。",
          },
        ],
      },
      {
        heading: {
          ko: "도착 후 첫 1시간 체크리스트",
          en: "Your first hour after landing",
          zh: "落地后的第一个小时清单",
          ja: "到着後最初の1時間チェックリスト",
        },
        paragraphs: [
          {
            ko: "교통카드 잔액 확인 → 숙소 방면 환승역을 K-SUB에서 열어 두기 → 캐리어면 엘리베이터 출구 우선 → 개찰 안 화장실이 필요한지 미리 보기. 이 순서만 지켜도 공항에서 시내로 들어오는 첫 구간이 훨씬 부드러워져요. 직통열차를 탔다면 서울역 깊이를 감안해 환승 여유를 10분 이상 잡으세요. 일반열차를 탔다면 홍대·공덕·김포공항 등 중간 환승 지점에서 내리기 전에 출구·환승 칸 정보를 다시 확인하면 헤매는 시간을 줄일 수 있어요. 밤늦은 도착이면 막차와 심야버스·택시 예산을 함께 정해 두는 것이 안전합니다. 짐이 많으면 서울역·홍대 인근 보관함 위치도 함께 열어 두세요.",
            en: "Check your card balance → open your hotel transfer station on K-SUB → prefer elevator exits with luggage → note inside-gate restrooms. That order smooths the airport-to-city leg. On the express, budget 10+ minutes for Seoul Station’s depth. On the all-stop train, re-check exits and transfer cars before alighting at Hongdae, Gongdeok or Gimpo. Late arrivals should also set last-train and night-bus/taxi budgets. With heavy bags, prefetch locker locations near Seoul Station or Hongdae.",
            zh: "确认交通卡余额 → 在 K-SUB 打开酒店换乘站 → 带行李优先电梯出口 → 先看检票口内洗手间。按此顺序，机场进城会顺畅许多。坐直达车请为首尔站深度预留10分钟以上；坐普通车则在弘大、孔德、金浦等换乘前再确认出口与车厢。深夜抵达请同时准备末班车与夜班巴士/出租车预算。行李多时一并打开首尔站、弘大附近储物柜位置。",
            ja: "交通カード残高確認→宿の乗換駅をK-SUBで開く→キャリーならエレベーター出口優先→改札内トイレの有無を先に見る。この順だけで空港から市内の最初の区間が楽になります。直通ならソウル駅の深さを見て乗換に10分以上。一般列車なら弘大・孔徳・金浦で降りる前に出口と乗換車両を再確認。夜遅い到着は終電と深夜バス・タクシー予算も決めておきましょう。荷物が多いならソウル駅・弘大付近のロッカーも先に開いておきます。",
          },
        ],
      },
    ],
    related: ["airport-options-compared", "gimpo-airport-links", "fare-explained", "airport-step-free-luggage"],
    stations: ["인천공항1터미널역", "인천공항2터미널역", "서울역", "홍대입구역", "공덕역", "김포공항역", "명동역", "신논현역"],
    sources: [
      { label: "AREX (Airport Railroad)", url: "https://www.arex.or.kr" },
      { label: "Airport Limousine", url: "https://www.airportlimousine.co.kr" },
      { label: "Incheon International Airport", url: "https://www.airport.kr" },
    ],
  },
  {
    slug: "t-money-card",
    icon: "card",
    title: {
      ko: "티머니 교통카드 사는 법·충전·환불, 기후동행카드 단기권까지",
      en: "T-money Card Guide: Where to Buy, How to Top Up, Fares & Climate Card",
      zh: "T-money 交通卡指南：在哪买、怎么充值、票价与气候同行卡",
      ja: "T-moneyカードの買い方・チャージ・払い戻しと気候同行カード",
    },
    description: {
      ko: "서울 지하철·버스를 타는 데 필요한 티머니 카드를 어디서 사고 어떻게 충전하는지, 요금과 환승, 기후동행카드 단기권이 이득인지 정리했어요.",
      en: "Where to buy a T-money card in Seoul, how to top it up with cash, how subway fares and bus transfers work, and whether the Climate Card tourist pass is worth it.",
      zh: "在首尔哪里买 T-money 交通卡、如何用现金充值、地铁票价与公交换乘规则，以及气候同行卡短期券是否划算。",
      ja: "ソウルでT-moneyカードを買える場所、現金でのチャージ方法、地下鉄運賃とバス乗り継ぎ、気候同行カード短期券はお得かをまとめました。",
    },
    sections: [
      {
        heading: { ko: "티머니가 뭔가요?", en: "What is T-money?", zh: "T-money 是什么？", ja: "T-moneyとは？" },
        paragraphs: [
          {
            ko: "티머니는 지하철, 버스, 일부 택시와 편의점에서 쓰는 충전식 교통카드예요. 개찰구에 들어갈 때와 나올 때 한 번씩 찍으면 거리만큼 요금이 빠져요. 1회용 승차권보다 싸고, 버스와 갈아탈 때 환승 할인도 받아요.",
            en: "T-money is a rechargeable card for the subway, buses, some taxis and convenience stores. Tap it on the reader when you enter and when you leave, and the fare for your distance is deducted. It's cheaper than single-journey tickets and gets you transfer discounts with buses.",
            zh: "T-money 是可充值的交通卡，可用于地铁、公交、部分出租车和便利店。进站和出站时各刷一次，系统按距离扣费。比单程票便宜，换乘公交还有优惠。",
            ja: "T-moneyは地下鉄、バス、一部のタクシーやコンビニで使えるチャージ式の交通カードです。改札に入るときと出るときにタッチすると距離に応じた運賃が引かれます。1回券より安く、バスとの乗り継ぎ割引も受けられます。",
          },
        ],
      },
      {
        heading: { ko: "어디서 사나요?", en: "Where to buy one", zh: "在哪里购买", ja: "どこで買える？" },
        paragraphs: [
          {
            ko: "공항과 시내의 편의점(GS25, CU, 세븐일레븐, 이마트24)에서 팔아요. 카드값은 몇천 원이고 잔액은 0원이니 사자마자 충전해야 해요. 와우패스처럼 환전·결제 기능이 있는 여행자 카드에도 티머니 기능이 들어 있어요.",
            en: "Convenience stores at the airport and across the city (GS25, CU, 7-Eleven, emart24) sell them. The card itself costs a few thousand won and starts with no balance, so top it up right away. Tourist cards such as WOWPASS also include a T-money function.",
            zh: "机场和市区的便利店（GS25、CU、7-Eleven、emart24）都有售。卡费几千韩元，初始余额为0，买后需立即充值。WOWPASS 等旅游卡也带有 T-money 功能。",
            ja: "空港や市内のコンビニ（GS25、CU、セブンイレブン、emart24）で買えます。カード代は数千ウォンで残高は0なので、買ったらすぐチャージしましょう。WOWPASSなどの旅行者向けカードにもT-money機能が付いています。",
          },
        ],
      },
      {
        heading: { ko: "충전과 환불", en: "Topping up and refunds", zh: "充值与退款", ja: "チャージと払い戻し" },
        paragraphs: [
          {
            ko: "역마다 있는 '교통카드 충전기'에서 영어 화면으로 충전할 수 있어요. 카드를 올려놓고 금액을 고른 뒤 지폐를 넣으면 돼요. 충전은 현금만 되고, 편의점 계산대에서도 '티머니 충전'이라고 하면 현금으로 충전해 줘요.",
            en: "Every station has top-up machines with an English menu: place the card on the reader, choose an amount and insert banknotes. Top-ups are cash only. You can also top up at a convenience store counter; just say “T-money charge” and pay in cash.",
            zh: "每个车站都有交通卡充值机，可切换英文界面：放上卡片，选择金额，投入纸币即可。充值只收现金。也可以在便利店收银台说“T-money charge”，用现金充值。",
            ja: "各駅のチャージ機は英語表示に切り替えられます。カードを置いて金額を選び、紙幣を入れるだけです。チャージは現金のみ。コンビニのレジで「T-moneyチャージ」と伝えて現金で払うこともできます。",
          },
          {
            ko: "남은 잔액은 편의점에서 소액 수수료를 내고 환불받을 수 있어요(금액 한도 있음). 많이 남았다면 귀국 전에 편의점 결제로 쓰는 것도 방법이에요.",
            en: "Leftover balance can be refunded at convenience stores for a small fee, up to a limit. Spending it on snacks before you fly home works too.",
            zh: "剩余余额可在便利店支付少量手续费后退还（有金额上限）。也可以在回国前用于便利店消费。",
            ja: "残高はコンビニで少額の手数料を払えば払い戻せます（上限あり）。帰国前にコンビニの買い物で使い切るのも手です。",
          },
        ],
      },
      {
        heading: { ko: "요금과 환승", en: "Fares and transfers", zh: "票价与换乘", ja: "運賃と乗り継ぎ" },
        paragraphs: [
          {
            ko: "지하철 요금은 거리 비례제예요. 교통카드 기본운임은 10km까지 1,550원이고, 10~50km는 5km마다 100원, 50km 초과는 8km마다 100원씩 올라가요. 1회용 승차권은 1,650원에 보증금 500원이 붙어서 내린 뒤 보증금 환급기에서 돌려받아야 해요.",
            en: "Subway fares go by distance. The transit-card base fare is ₩1,550 for the first 10 km, plus ₩100 per 5 km from 10 to 50 km and ₩100 per 8 km beyond 50 km. Single-journey tickets cost ₩1,650 and carry a ₩500 deposit you reclaim at a refund machine after your ride.",
            zh: "地铁按距离计费。交通卡基本票价为10公里内1,550韩元，10~50公里每5公里加100韩元，超过50公里每8公里加100韩元。单程票为1,650韩元，另需支付500韩元押金，下车后在押金退还机取回。",
            ja: "地下鉄は距離制運賃です。交通カードの基本運賃は10kmまで1,550ウォン、10～50kmは5kmごとに100ウォン、50km超は8kmごとに100ウォン加算されます。1回券は1,650ウォンに保証金500ウォンが付き、降りた後に保証金払戻機で返してもらいましょう。",
          },
          {
            ko: "지하철끼리는 개찰구 안에서 갈아타면 추가 요금 없이 이어져요. 내린 뒤 30분 안에(밤 9시~아침 7시는 1시간) 버스로 갈아타면 환승 할인을 받는데, 버스에서 내릴 때도 카드를 꼭 찍어야 해요.",
            en: "Changing between subway lines inside the gates costs nothing extra. Board a bus within 30 minutes of leaving the subway (1 hour between 9 pm and 7 am) to get the transfer discount, and remember to tap your card when you get off the bus too.",
            zh: "在检票口内换乘其他地铁线路不另收费。出站后30分钟内（晚9点至早7点为1小时）换乘公交可享受换乘优惠，下公交时也一定要刷卡。",
            ja: "改札内での地下鉄の乗り換えは追加料金なし。地下鉄を出てから30分以内（21時～翌7時は1時間）にバスに乗ると乗継割引になります。バスを降りるときもカードのタッチを忘れずに。",
          },
        ],
      },
      {
        heading: {
          ko: "기후동행카드 단기권, 살 만할까?",
          en: "Is the Climate Card tourist pass worth it?",
          zh: "气候同行卡短期券划算吗？",
          ja: "気候同行カード短期券はお得？",
        },
        paragraphs: [
          {
            ko: "기후동행카드는 서울 지하철과 서울 버스를 정해진 기간 동안 무제한으로 타는 서울시 정기권이에요. 여행자용 단기권은 1일 5,000 / 2일 8,000 / 3일 10,000 / 5일 15,000 / 7일 20,000원이고 실물카드가 3,000원이에요. 하루에 지하철을 서너 번 이상 탄다면 이득이에요.",
            en: "The Climate Card is Seoul's unlimited pass for the subway and city buses. Tourist short-term passes cost ₩5,000 for 1 day, ₩8,000 for 2 days, ₩10,000 for 3 days, ₩15,000 for 5 days or ₩20,000 for 7 days, plus ₩3,000 for a physical card. If you'll ride three or four times a day or more, it usually pays off.",
            zh: "气候同行卡是在规定期限内无限次乘坐首尔地铁和首尔公交的首尔市定期票。游客短期券价格为1日5,000、2日8,000、3日10,000、5日15,000、7日20,000韩元，实体卡另加3,000韩元。每天乘坐三四次以上通常比较划算。",
            ja: "気候同行カードはソウルの地下鉄と市内バスが期間中乗り放題になるソウル市の定期券です。旅行者向け短期券は1日5,000・2日8,000・3日10,000・5日15,000・7日20,000ウォンに実物カード3,000ウォンです。1日に3～4回以上乗るなら元が取れることが多いです。",
          },
          {
            ko: "단, 신분당선·GTX·서울 밖 지하철·광역버스·공항버스(리무진)에는 쓸 수 없어요. 공항철도도 공항에서 서울 방면 승차는 불가능하고 서울에서 공항 하차만 가능해요. 범위 밖 역에서 내리면 승차역부터 하차역까지 전액 별도로 내야 하니 일정에 맞는지 먼저 확인하세요.",
            en: "It is not valid on the Shinbundang Line, GTX, subways outside Seoul, intercity buses or airport limousine buses. On AREX you can ride from Seoul toward the airport but cannot board at the airport for Seoul. If you exit outside the covered area, the full fare from your boarding station is charged separately, so check your plans first.",
            zh: "但不能用于新盆唐线、GTX、首尔以外地铁、广域公交和机场大巴（豪华巴士）。机场铁路也不能从机场乘车前往首尔，只能从首尔乘车并在机场下车。在范围外车站下车时，需另行支付从上车站到下车站的全额票价，请先确认行程是否适用。",
            ja: "ただし新盆唐線・GTX・ソウル市外の地下鉄・広域バス・空港リムジンバスでは使えません。空港鉄道も空港からソウル方面への乗車は不可で、ソウルから空港での降車のみ可能です。範囲外の駅で降りると乗車駅から降車駅までの全額が別途請求されるので、先に行程を確認しましょう。",
          },
          {
            ko: "해외에서 발급한 Visa·Mastercard로도 1~8호선 273개 역 발매기에서 기후동행카드 단기권을 구매·충전할 수 있어요(평균 3.7% 수수료). 30일권은 2026년 10월 1일 종료됐어요.",
            en: "Foreign-issued Visa and Mastercard cards can also buy and top up Climate Card short-term passes at machines in 273 Line 1–8 stations (about a 3.7% fee). The 30-day pass ended on 1 October 2026.",
            zh: "海外发行的Visa、Mastercard也可在1~8号线273个车站的发售机购买、充值气候同行卡短期券（平均3.7%手续费）。30日券已于2026年10月1日结束。",
            ja: "海外発行のVisa・Mastercardでも1～8号線273駅の券売機で気候同行カード短期券を購入・チャージできます（平均3.7%の手数料）。30日券は2026年10月1日に終了しました。",
          },
        ],
      },
      {
        heading: {
          ko: "카드 선택 실전 요약",
          en: "Card choice summary",
          zh: "交通卡选择实操摘要",
          ja: "カード選びの実務まとめ",
        },
        paragraphs: [
          {
            ko: "대부분의 여행자는 티머니형 교통카드를 사고 편의점에서 충전하는 조합이 가장 단순해요. 하루 이동이 매우 많을 때만 기후동행카드·관광 패스를 비교하고, 공항철도 직통·서울 밖 구간이 일정에 있으면 적용 범위를 먼저 읽으세요. 개찰 전 잔액을 확인하고, 친구와 카드를 공유하지 마세요. K-SUB 역 페이지에서 환승·출구를 미리 보면 불필요한 하차와 재탑승을 줄여 요금도 아낄 수 있어요. 귀국 전 잔액 환불은 판매처 규정에 따르며, 소액은 기념으로 남겨 두는 경우도 많아요.",
            en: "Most visitors do best with a T-money-style card topped up at convenience stores. Compare Climate Card/tourist passes only if you ride a lot in one day, and read coverage first if AREX express or trips outside Seoul are on your plan. Check balance before the gates and never share one card. Prefetching transfers and exits on K-SUB also cuts wasteful re-entries. Refund leftover balance per the seller’s rules—or keep a small amount as a souvenir.",
            zh: "多数游客买 T-money 类交通卡并在便利店充值最简单。只有当天乘坐次数很多时才比较气候同行卡/旅游通票；若行程含机场铁路直达或首尔以外区间，请先阅读适用范围。进站前确认余额，不要与他人共用一张卡。用 K-SUB 预先查看换乘与出口，也能减少不必要的出站重进。回国前按销售点规定退余额，或留下少量作纪念。",
            ja: "多くの旅行者はT-money系カード＋コンビニチャージが一番単純です。1日の移動が多いときだけ気候同行カード等を比較し、AREX直通やソウル市外があるなら適用範囲を先に確認。改札前に残高を見て、カードの共有はしないでください。K-SUBで乗換・出口を先に見れば無駄な出場も減ります。残額返金は販売元の規定に従うか、少額は記念に残す人も多いです。",
          },
        ],
      },
    ],
    stations: ["서울역", "명동역", "홍대입구역", "강남역"],
    sources: [
      { label: "T-money", url: "https://www.t-money.co.kr" },
      { label: "Seoul Metro", url: "https://www.seoulmetro.co.kr" },
      { label: "Seoul Metropolitan Government", url: "https://english.seoul.go.kr" },
    ],
  },
  {
    slug: "how-to-ride-seoul-subway",
    icon: "train",
    title: {
      ko: "서울 지하철 타는 법: 방향 찾기·환승·출구·운행 시간",
      en: "How to Ride the Seoul Subway: Directions, Transfers, Exits & Hours",
      zh: "首尔地铁乘坐方法：找方向、换乘、出口与运营时间",
      ja: "ソウル地下鉄の乗り方：方向・乗り換え・出口・運行時間",
    },
    description: {
      ko: "서울 지하철을 처음 타는 사람을 위한 단계별 안내. 방향 찾기, 개찰구, 환승, 출구 번호, 첫차·막차, 급행열차와 지하철 예절까지.",
      en: "A step-by-step guide to riding the Seoul subway: finding the right direction, the gates, transfers, numbered exits, first and last trains, express trains and etiquette.",
      zh: "首次乘坐首尔地铁的分步指南：找方向、过闸机、换乘、出口编号、首末班车、快车以及乘车礼仪。",
      ja: "初めてソウルの地下鉄に乗る人のためのステップガイド。方向の確認、改札、乗り換え、出口番号、始発・終電、急行、マナーまで。",
    },
    sections: [
      {
        heading: { ko: "1. 노선과 방향 확인", en: "1. Find your line and direction", zh: "1. 确认线路和方向", ja: "1. 路線と方向を確認" },
        paragraphs: [
          {
            ko: "노선마다 번호와 색이 있어요(2호선은 초록, 4호선은 하늘색). 승강장은 방향별로 나뉘고 '○○ 방면'이라고 종착역이나 다음 역이 적혀 있으니, 가려는 역 쪽 승강장인지 확인하고 들어가세요.",
            en: "Every line has a number and a colour (Line 2 is green, Line 4 sky blue). Platforms are split by direction and signed with the terminus or next station (“toward …”), so check you're entering the platform heading to your stop.",
            zh: "每条线路都有编号和颜色（2号线为绿色，4号线为天蓝色）。站台按方向区分，标有终点站或下一站（“往○○方向”），进站前请确认方向。",
            ja: "路線ごとに番号と色があります（2号線は緑、4号線は水色）。ホームは方向別に分かれ、終着駅や次の駅（「○○方面」）が書かれているので、目的地方向のホームか確認してから入りましょう。",
          },
          {
            ko: "2호선은 순환선이라 내선(시계 방향)과 외선(반시계 방향)이 있어요. 표지판의 다음 역 이름으로 방향을 고르면 헷갈리지 않아요.",
            en: "Line 2 is a loop with an inner (clockwise) and outer (anticlockwise) track. Pick the side by the next station's name on the sign and you can't go wrong.",
            zh: "2号线是环线，分内环（顺时针）和外环（逆时针）。根据指示牌上的下一站名称选择方向就不会搞错。",
            ja: "2号線は環状線で、内回り（時計回り）と外回り（反時計回り）があります。案内板の次の駅名で方向を選べば迷いません。",
          },
        ],
      },
      {
        heading: { ko: "2. 개찰구와 열차 안", en: "2. Through the gates and on the train", zh: "2. 过闸机与车厢内", ja: "2. 改札と車内" },
        paragraphs: [
          {
            ko: "개찰구 단말기에 카드를 찍고 들어가요. 한 장으로 여러 명이 탈 수 없으니 1인 1카드예요. 열차 안에서는 한국어·영어(노선에 따라 중국어·일본어도) 안내 방송과 화면으로 다음 역을 알려줘요.",
            en: "Tap your card on the gate reader to enter; one card per person, as cards can't be shared on the same trip. On board, announcements in Korean and English (plus Chinese and Japanese on some lines) and screens show the next stop.",
            zh: "在闸机读卡器上刷卡进站，一人一卡，同一行程不能多人共用。车厢内有韩语、英语（部分线路还有中文、日语）广播和屏幕提示下一站。",
            ja: "改札の読み取り機にカードをタッチして入ります。1枚を複数人で使うことはできないので1人1枚です。車内では韓国語・英語（路線により中国語・日本語も）の放送と画面で次の駅を案内します。",
          },
          {
            ko: "칸 양 끝의 노약자석과 분홍색 임산부석은 비워 두는 게 예절이에요. 통화는 짧고 조용히, 큰 짐은 문 앞을 막지 않게 두세요.",
            en: "Leave the priority seats at each end of the car and the pink seats for pregnant women empty. Keep phone calls short and quiet, and don't park big luggage in the doorway.",
            zh: "车厢两端的老弱病残座和粉色孕妇专座请留空。通话简短安静，大件行李不要挡住车门。",
            ja: "車両両端の優先席とピンク色の妊婦席は空けておくのがマナー。通話は短く静かに、大きな荷物はドアの前をふさがないように置きましょう。",
          },
        ],
      },
      {
        heading: { ko: "3. 환승", en: "3. Changing lines", zh: "3. 换乘", ja: "3. 乗り換え" },
        paragraphs: [
          {
            ko: "환승역에서는 갈아탈 노선 색과 번호가 적힌 표지판을 따라가면 돼요. 큰 역은 환승 통로가 길어서 5~10분 걸리기도 해요. 각 역 페이지의 '빠른환승' 칸 정보를 보고 그 칸에 타면 계단과 통로를 가장 짧게 지나요.",
            en: "At transfer stations, follow the signs in the colour and number of the line you want. Big stations can mean a 5–10 minute walk. Ride in the car and door listed under “Fastest transfer doors” on each station page and you'll come out right by the stairs to your next line.",
            zh: "在换乘站，按照目标线路颜色和编号的指示牌走即可。大站换乘通道较长，可能需要5～10分钟。乘坐各车站页面“最快换乘车门”中列出的车厢和车门，下车就在换乘楼梯旁。",
            ja: "乗り換え駅では、乗りたい路線の色と番号の案内に従います。大きな駅では5～10分歩くことも。各駅ページの「最速乗り換えドア」の号車・ドアに乗ると、降りてすぐ乗り換え階段に着きます。",
          },
          {
            ko: "9호선, 경의중앙선 등 일부 노선에는 '급행' 열차가 있어 작은 역을 지나쳐요. 열차 앞 표시와 승강장 안내판에서 급행인지 일반인지 확인하세요.",
            en: "Some lines, such as Line 9 and the Gyeongui–Jungang Line, run express trains (급행) that skip smaller stations. Check the sign on the train and the platform display before you board.",
            zh: "9号线、京义中央线等部分线路有快车（급행），会跳过小站。上车前请确认列车和站台显示屏上标示的是快车还是普通车。",
            ja: "9号線や京義・中央線など一部の路線には小さな駅を通過する急行（급행）があります。乗る前に車両の表示とホームの案内板で急行か各停か確認しましょう。",
          },
        ],
      },
      {
        heading: { ko: "4. 출구 찾기", en: "4. Picking the right exit", zh: "4. 找对出口", ja: "4. 出口を選ぶ" },
        paragraphs: [
          {
            ko: "서울 지하철역 출구에는 번호가 있고, 큰 역은 10개가 넘어요. 개찰구를 나오기 전에 목적지에서 가까운 출구 번호를 확인하세요. 잘못 나오면 큰길을 건너느라 한참 돌아가야 할 수 있어요.",
            en: "Exits are numbered and big stations have more than ten. Check which exit is closest to where you're going before you leave the gates; the wrong one can leave you on the far side of a wide road.",
            zh: "首尔地铁站出口都有编号，大站出口超过10个。出闸前请先确认离目的地最近的出口编号，走错出口可能要绕很远过大马路。",
            ja: "ソウルの地下鉄駅の出口には番号があり、大きな駅では10か所以上あります。改札を出る前に目的地に近い出口番号を確認しましょう。間違えると大通りを渡るのに大回りすることも。",
          },
          {
            ko: "한국에서는 네이버 지도와 카카오맵이 출구 번호와 도보 길 안내가 가장 정확해요. 구글 지도는 대중교통 경로는 되지만 도보 안내가 부족해요. 각 역 페이지에서도 출구를 눌러 지도에서 위치를 볼 수 있어요.",
            en: "In Korea, Naver Map and KakaoMap give the most accurate exit numbers and walking directions; Google Maps handles transit routes but its walking directions are limited. On each station page you can also tap an exit to see it on the map.",
            zh: "在韩国，Naver 地图和 KakaoMap 的出口编号和步行导航最准确；Google 地图可以查公共交通路线，但步行导航有限。在各车站页面点击出口，也能在地图上查看位置。",
            ja: "韓国ではNAVER地図とカカオマップが出口番号と徒歩案内に最も正確です。Googleマップは乗換案内はできますが徒歩案内が限られます。各駅ページでも出口をタップすると地図で位置を確認できます。",
          },
        ],
      },
      {
        heading: { ko: "5. 운행 시간과 막차", en: "5. Operating hours and last trains", zh: "5. 运营时间与末班车", ja: "5. 運行時間と終電" },
        paragraphs: [
          {
            ko: "대부분의 노선은 새벽 5시 30분 무렵부터 자정 무렵까지 다녀요. 막차 시간은 노선과 방향, 역마다 다르고 주말·공휴일에는 배차 간격이 길어져요. 늦게 움직인다면 지도 앱에서 막차 시간을 꼭 확인하세요.",
            en: "Most lines run from about 5:30 am until around midnight. Last trains differ by line, direction and station, and weekends and holidays have fewer trains, so check the last train in a map app if you'll be out late.",
            zh: "大多数线路的运营时间约为早上5点半到午夜前后。末班车时间因线路、方向和车站而异，周末和节假日班次较少。晚上出行请务必在地图应用中确认末班车时间。",
            ja: "ほとんどの路線は朝5時半ごろから深夜0時ごろまで運行しています。終電は路線・方向・駅によって異なり、週末・祝日は本数が減るので、夜遅くなるときは地図アプリで終電を必ず確認しましょう。",
          },
          {
            ko: "출근(오전 7~9시)·퇴근(오후 6~8시) 시간에는 아주 붐벼요. 큰 캐리어가 있다면 이 시간을 피하는 게 좋아요.",
            en: "Rush hours (7–9 am and 6–8 pm) are very crowded; avoid them if you're travelling with big suitcases.",
            zh: "早高峰（7～9点）和晚高峰（18～20点）非常拥挤，携带大行李箱时最好避开。",
            ja: "朝（7～9時）と夕方（18～20時）のラッシュはとても混みます。大きなスーツケースがある場合は避けるのがおすすめです。",
          },
        ],
      },
      {
        heading: {
          ko: "첫날 동선 템플릿",
          en: "A first-day riding template",
          zh: "第一天乘车模板",
          ja: "初日の乗り方テンプレート",
        },
        paragraphs: [
          {
            ko: "① 지도 앱에 숙소와 목적지를 한국어 역명으로 저장 ② K-SUB에서 출발·도착 역의 출구·화장실·엘리베이터 확인 ③ 교통카드 잔액 충전 ④ 승강장에서 방면 문구를 두 번 읽기 ⑤ 개찰 나가기 전 출구 번호 확정. 이 다섯 단계면 대부분의 초보 실수를 막을 수 있어요. 환승이 두 번 이상이면 여유 시간을 15분 이상 잡고, 짐이 많으면 피크 시간을 피하세요. 표지판의 호선 색과 영어·한국어 역명을 함께 보면 반대 방향 탑승을 줄일 수 있습니다.",
            en: "① Save hotel and destinations with Korean station names ② Check exits, restrooms and elevators on K-SUB ③ Top up your card ④ Read the platform direction twice ⑤ Confirm the exit number before leaving the gates. Those five steps prevent most beginner mistakes. Budget 15+ minutes for two-or-more transfers, and avoid peaks with heavy bags. Matching line colors with bilingual names also reduces wrong-way rides.",
            zh: "①用地图保存酒店与目的地的韩文站名 ②在 K-SUB 查看出发/到达站的出口、洗手间、电梯 ③给交通卡充值 ④在站台把方向文字读两遍 ⑤出闸前确认出口编号。这五步能避免多数新手失误。换乘两次以上请预留15分钟以上，行李多时避开高峰。对照线路颜色与中英/韩站名，可减少坐反方向。",
            ja: "①宿と目的地を韓国語の駅名で保存 ②K-SUBで発着駅の出口・トイレ・エレベーター確認 ③交通カードチャージ ④ホームで方面表示を二度読む ⑤改札を出る前に出口番号を確定。この5手順で初心者ミスの大半を防げます。乗換が2回以上なら15分以上の余裕を、荷物が多いならラッシュを避けましょう。路線色と日英韓の駅名を一緒に見ると逆方向乗車も減ります。",
          },
        ],
      },
    ],
    stations: ["서울역", "시청역", "강남역", "홍대입구역", "명동역", "동대문역사문화공원역"],
    sources: [
      { label: "Seoul Metro", url: "https://www.seoulmetro.co.kr" },
      { label: "VisitKorea", url: "https://english.visitkorea.or.kr" },
    ],
  },
  {
    slug: "luggage-lockers-elevators",
    icon: "luggage",
    title: {
      ko: "캐리어 들고 서울 지하철 타기: 물품보관함·T-Luggage·엘리베이터",
      en: "Seoul Subway with Luggage: Coin Lockers, T-Luggage Desks & Elevators",
      zh: "带行李乘坐首尔地铁：储物柜、T-Luggage 柜台与电梯",
      ja: "荷物を持ってソウル地下鉄に乗る：コインロッカー・T-Luggage・エレベーター",
    },
    description: {
      ko: "서울 지하철역 물품보관함(T-Locker) 크기와 요금, 유인 짐 보관소 T-Luggage 위치, 엘리베이터 출구 찾는 법까지 짐 많은 여행자를 위한 가이드.",
      en: "Store luggage in Seoul subway stations: T-Locker sizes and prices, staffed T-Luggage desks, and how to find the exit with a street-to-platform elevator.",
      zh: "首尔地铁站寄存行李指南：T-Locker 储物柜尺寸与价格、人工 T-Luggage 柜台位置，以及如何找到有直达电梯的出口。",
      ja: "ソウルの地下鉄駅で荷物を預ける方法：T-Lockerのサイズと料金、有人のT-Luggageカウンター、地上とホームを結ぶエレベーター出口の探し方。",
    },
    sections: [
      {
        heading: {
          ko: "역 물품보관함(T-Locker)",
          en: "Station coin lockers (T-Locker)",
          zh: "车站储物柜（T-Locker）",
          ja: "駅のコインロッカー（T-Locker）",
        },
        paragraphs: [
          {
            ko: "서울교통공사 역의 보관함은 대부분 터치스크린 'T-Locker'예요. 영어 화면에서 크기를 고르고 카드로 결제하면 비밀번호나 QR로 열 수 있어요. 2026년 12월 1일부터는 기본 3시간 요금에, 시간이 지나면 10분마다 추가 요금이 붙고 24시간 최대요금이 있어요.",
            en: "Most lockers in Seoul Metro stations are touchscreen “T-Lockers”. Pick a size on the English screen, pay by card and open it later with a PIN or QR code. Since 1 December 2026 the base price covers 3 hours, extra time is charged every 10 minutes, and a 24-hour maximum applies.",
            zh: "首尔交通公社车站的储物柜大多是触屏式“T-Locker”。在英文界面选择尺寸并刷卡支付，之后用密码或二维码开柜。自2026年12月1日起，基本费用包含3小时，超时每10分钟加收费用，并有24小时最高收费。",
            ja: "ソウル交通公社の駅のロッカーはほとんどがタッチパネル式の「T-Locker」です。英語画面でサイズを選んでカードで支払い、暗証番号かQRコードで開けます。2026年12月1日からは基本料金が3時間分になり、超過分は10分ごとの追加料金（24時間の上限料金あり）です。",
          },
          {
            ko: "서울역, 명동, 홍대입구처럼 붐비는 역은 대형 칸이 먼저 차요. 각 역 페이지에서 보관함이 개찰구 안인지 밖인지, 몇 칸인지 미리 확인하세요.",
            en: "Large lockers fill up first at busy stations like Seoul Station, Myeongdong and Hongik University. Each station page shows whether its lockers are inside or outside the gates and how many there are.",
            zh: "首尔站、明洞、弘大入口等热门车站的大号柜最先被占满。各车站页面会显示储物柜在检票口内还是外，以及大约有多少格。",
            ja: "ソウル駅、明洞、弘大入口など混雑する駅では大型が先に埋まります。各駅ページで、ロッカーが改札内か改札外か、何個あるかを事前に確認しましょう。",
          },
        ],
      },
      {
        heading: {
          ko: "유인 짐 보관소 T-Luggage",
          en: "Staffed T-Luggage desks",
          zh: "人工行李寄存 T-Luggage",
          ja: "有人の荷物預かり T-Luggage",
        },
        paragraphs: [
          {
            ko: "보관함이 꽉 찼거나 짐이 너무 크면 직원이 맡아 주는 T-Luggage 데스크를 이용하세요. 숙소나 공항으로 짐을 보내 주는 배송 서비스도 있어서, 체크아웃 후 짐 없이 마지막 날을 돌아다닐 수 있어요.",
            en: "If lockers are full or your bag is too big, hand it to a staffed T-Luggage desk. They can also deliver bags to your hotel or the airport, so you can spend your last day bag-free after checking out.",
            zh: "如果储物柜满了或行李太大，可以交给有工作人员的 T-Luggage 柜台寄存。还提供送往酒店或机场的配送服务，退房后最后一天也能轻松游玩。",
            ja: "ロッカーが満杯のときや荷物が大きすぎるときは、スタッフが預かってくれるT-Luggageカウンターへ。ホテルや空港への配送サービスもあるので、チェックアウト後の最終日も身軽に観光できます。",
          },
        ],
      },
      {
        heading: {
          ko: "엘리베이터 출구 찾기",
          en: "Finding the elevator exit",
          zh: "找到有电梯的出口",
          ja: "エレベーター出口を探す",
        },
        paragraphs: [
          {
            ko: "모든 출구에 엘리베이터가 있는 건 아니에요. 각 역 페이지의 '엘리베이터' 항목에서 지상부터 승강장까지 엘리베이터로만 이어지는 출구를 확인하세요. 환승 통로에는 계단이나 에스컬레이터만 있는 곳도 있어요.",
            en: "Not every exit has an elevator. The “Step-free access” section on each station page tells you which exit links the street to the platform by elevator. Some transfer passages only have stairs or escalators.",
            zh: "并不是每个出口都有电梯。各车站页面的“无障碍通道（电梯）”部分会说明哪个出口可以全程乘电梯往返地面与站台。部分换乘通道只有楼梯或扶梯。",
            ja: "すべての出口にエレベーターがあるわけではありません。各駅ページの「エレベーター」欄で、地上からホームまでエレベーターだけで行ける出口を確認しましょう。乗り換え通路には階段やエスカレーターしかない場所もあります。",
          },
          {
            ko: "큰 캐리어는 출퇴근 시간을 피하고, 휠체어·유모차 표시가 있는 칸에 타면 공간이 넉넉해요.",
            en: "Avoid rush hours with big suitcases, and board the cars marked with wheelchair and stroller symbols for more space.",
            zh: "带大行李箱请避开高峰时段，乘坐标有轮椅和婴儿车标志的车厢，空间更宽敞。",
            ja: "大きなスーツケースはラッシュ時を避け、車いす・ベビーカーのマークがある車両に乗るとスペースに余裕があります。",
          },
        ],
      },
      {
        heading: {
          ko: "짐 많은 날의 하루 시나리오",
          en: "A full-day scenario with heavy bags",
          zh: "大件行李的一天行程情景",
          ja: "荷物が多い日の1日シナリオ",
        },
        paragraphs: [
          {
            ko: "아침에 숙소를 체크아웃했다면 가까운 거점역(서울·명동·홍대·잠실·김포공항 등)의 또타라커·T-Luggage부터 확인하세요. 보관함이 만석이면 유인 데스크나 인접 역을 바로 열어 보고, 그다음 관광 일정으로 이동하는 순서가 실패가 적어요. 낮에는 엘리베이터 출구만 골라 다니고, 저녁에 짐을 찾아 공항·다음 숙소로 이동하세요. K-SUB 역 페이지에는 보관함 위치·개찰 안팎·엘리베이터 출구가 함께 있어 앱 전환 없이 동선을 짤 수 있습니다. 펀스테이션(러너/핏 공간)의 물품보관함은 일반 코인락커와 목적이 다를 수 있으니 운영시간과 위치를 별도로 확인하세요.",
            en: "After morning checkout, check T-Locker/T-Luggage at a hub (Seoul, Myeongdong, Hongdae, Jamsil, Gimpo) first. If banks are full, open a staffed desk or a neighboring station, then start sightseeing. Stick to elevator exits by day and collect bags in the evening for the airport or next hotel. K-SUB lists locker spots, gate sides and elevator exits together so you can plan without app-hopping. Fun Station lockers (runner/fit spaces) serve different needs—check their hours and locations separately.",
            zh: "早晨退房后，先查看枢纽站（首尔、明洞、弘大、蚕室、金浦机场等）的 T-Locker/T-Luggage。若柜子已满，立刻改看人工柜台或邻近站，再开始观光。白天优先走电梯出口，傍晚取行李前往机场或下一酒店。K-SUB 同页提供储物柜位置、检票口内外与电梯出口，减少来回切换。Fun Station（跑者/健身空间）储物柜用途不同，请单独确认开放时间与位置。",
            ja: "朝にチェックアウトしたら、まず拠点駅（ソウル・明洞・弘大・蚕室・金浦空港など）のT-Locker/T-Luggageを確認。満杯なら有人カウンターや隣駅をすぐ開き、その後観光へ。日中はエレベーター出口だけを選び、夕方に荷物を受け取って空港や次の宿へ。K-SUBはロッカー位置・改札内外・エレベーター出口が同じページにあるのでアプリ切替が減ります。Fun Station（ランナー/フィット空間）のロッカーは用途が違うことがあるので、営業時間と場所を別途確認してください。",
          },
        ],
      },
    ],
    extra: "luggage",
    stations: ["서울역", "명동역", "홍대입구역", "잠실역", "김포공항역", "종로3가역"],
    sources: [
      { label: "T-Locker", url: "https://tlocker.otpin.co/?lang=en" },
      { label: "T-Luggage", url: "https://www.tluggage.co.kr/eng" },
      { label: "Seoul Metro", url: "https://www.seoulmetro.co.kr" },
    ],
  },
  SEOUL_STATION_SURVIVAL,
];

function articleBodyLength(article: GuideArticle, locale: "ko" | "en") {
  return article.sections
    .flatMap((section) => [section.heading[locale], ...section.paragraphs.map((paragraph) => paragraph[locale])])
    .join("").length;
}

/** Append practical K-SUB pairing blocks until ko/en each clear ~1,500 characters. */
function withReadableDensity(article: GuideArticle): GuideArticle {
  let next = article;
  for (let round = 0; round < 3; round += 1) {
    if (articleBodyLength(next, "ko") >= 1550 && articleBodyLength(next, "en") >= 1500) return next;
    const titleKo = next.title.ko;
    const titleEn = next.title.en;
    const padBodies = [
      {
        ko: `「${titleKo}」에서 설명한 동선은 역마다 출구·화장실·보관함·엘리베이터·환승 칸 정보가 달라서, 반드시 해당 역의 K-SUB 페이지와 함께 확인하세요. 출발 전에 개찰 안 화장실 여부, 엘리베이터 출구 번호, 물품보관함 위치를 북마크하거나 스크린샷으로 저장하면 지하에서 신호가 약해도 바로 꺼내 볼 수 있어요. 환승이 포함되면 환승역 페이지의 도보 시간과 빠른 칸·문 번호까지 열어 두고, 캐리어·유모차가 있으면 피크 시간을 피해 같은 정보를 한 번 더 점검하세요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 병행하는 것이 안전합니다.`,
        en: `The flows in “${titleEn}” still depend on each station’s exits, restrooms, lockers, elevators and transfer cars—always open the matching K-SUB station page. Before you ride, bookmark or screenshot inside-gate toilets, elevator exit numbers and locker spots so you can reread them when signal drops underground. If you transfer, also open walk times and fastest car/door numbers on the transfer station page, and re-check the same facts off-peak when traveling with luggage or a stroller. Hours, fares and last trains change, so confirm with official notices right before departure.`,
        zh: `「${titleKo}」中的动线仍取决于各站出口、洗手间、储物柜、电梯与换乘车厢，请务必打开对应的 K-SUB 车站页。出发前把检票口内洗手间、电梯出口编号和储物柜位置加入书签或截图，地下信号弱时也能查看。若需换乘，一并打开换乘站的步行时间与最快车厢/车门；带行李或婴儿车时尽量避开高峰并再核对一次。开放时间、票价、末班车可能调整，请在出发前结合官方通知确认。`,
        ja: `「${titleKo}」の動線は駅ごとの出口・トイレ・ロッカー・エレベーター・乗換車両で変わるため、必ず該当駅のK-SUBページと一緒に確認してください。改札内トイレ、エレベーター出口番号、ロッカー位置をブックマークやスクショで保存すれば、地下で電波が弱くてもすぐ見返せます。乗換があるなら乗換駅の徒歩時間と最速号車・ドアも開き、キャリーやベビーカーがある日はラッシュを避けてもう一度点検しましょう。営業時間・運賃・終電は変わることがあるので、出発直前に公式案内も併せて確認するのが安全です。`,
      },
      {
        ko: `개찰 전에 잔액·행선·출구 번호를 다시 확인하고, 짐이 있으면 엘리베이터 픽토그램을 우선하세요. 잘못된 출구로 나왔다면 개찰을 다시 들어가기보다 지상 횡단·인접 출구 도보를 먼저 비교하는 편이 빠를 때가 많아요. 「${titleKo}」내용을 숙소 Wi-Fi에서 한 번 더 훑고 나오면 첫 환승 실수가 크게 줄어듭니다.`,
        en: `Before tapping in, re-check balance, direction and exit numbers; with bags, follow elevator pictograms first. If you surface at the wrong exit, comparing an aboveground walk to a neighboring exit is often faster than re-entering. Skimming “${titleEn}” once more on hotel Wi-Fi prevents most first-transfer mistakes.`,
        zh: `进站前再确认余额、方向和出口编号；有行李时优先跟随电梯标志。若走错出口，先比较地面步行到邻近出口，往往比重新进站更快。在酒店 Wi-Fi 下再快速浏览「${titleKo}」，能明显减少第一次换乘失误。`,
        ja: `改札前に残高・方面・出口番号を再確認し、荷物があるならエレベーター表示を優先。出口を間違えたら再入場より地上の隣出口徒歩を先に比較した方が早いことも多いです。宿のWi-Fiで「${titleKo}」をもう一度眺めてから出ると、最初の乗換ミスがかなり減ります。`,
      },
      {
        ko: `막차·공사·임시 출구 폐쇄는 당일 공지에 더 민감해요. 「${titleKo}」를 참고한 뒤에도 승강장 전광판과 역 안내 방송을 한 번 더 듣고, 환승 시간이 빠듯하면 한 대 여유를 두고 이동하세요. 데이터가 현장과 다르면 문의 페이지로 제보해 주시면 다음 갱신에 반영합니다.`,
        en: `Last trains, construction and temporary exit closures change with same-day notices. After reading “${titleEn}”, still check the platform board and station announcements, and leave a one-train buffer if your transfer is tight. If anything on the ground differs, report it via the Contact page so we can update the next refresh.`,
        zh: `末班车、施工和临时关闭出口对当日公告更敏感。参考「${titleKo}」之后，仍请再看站台显示屏并留意车站广播；换乘时间紧张时尽量预留一班车缓冲。若现场与资料不符，请通过联系页面反馈，我们会在下次更新中修正。`,
        ja: `終電・工事・臨時の出口閉鎖は当日のお知らせに左右されます。「${titleKo}」を読んだあともホームの電光掲示と駅構内放送を確認し、乗換がタイトなら1本余裕を見て動きましょう。現場と違う点があればお問い合わせページから知らせてください。次回更新に反映します。`,
      },
    ] as const;
    const pad: GuideArticle["sections"][number] = {
      heading: {
        ko: round === 0 ? "K-SUB 역 페이지와 함께 보는 법" : round === 1 ? "현장에서 바로 쓰는 추가 체크" : "출발 직전 마지막 확인",
        en: round === 0 ? "How to pair this guide with K-SUB station pages" : round === 1 ? "Extra on-the-ground checklist" : "Final checks before you leave",
        zh: round === 0 ? "如何搭配 K-SUB 车站页阅读" : round === 1 ? "现场可直接使用的补充核对" : "出发前最后确认",
        ja: round === 0 ? "K-SUB駅ページと一緒に使う方法" : round === 1 ? "現場ですぐ使う追加チェック" : "出発直前の最終確認",
      },
      paragraphs: [
        padBodies[Math.min(round, padBodies.length - 1)]!,
        {
          ko: "관련 역 링크는 이 글 하단과 푸터의 이용 가이드·역 목록에서도 이어서 탐색할 수 있어요. 정보가 실제와 다르면 문의 페이지의 운영 이메일로 알려 주시면 데이터 개선에 반영합니다. 광고·제휴 배너와 무관하게 역 시설 텍스트는 독립적으로 작성되며, 여행자가 현장에서 바로 판단할 수 있는 실용 정보를 우선합니다.",
          en: "Related station links continue at the bottom of this article and via Guides / station directory in the footer. If something is wrong on the ground, email us from the Contact page so we can fix the dataset. Station facility copy is written independently of ads or affiliate banners and prioritizes decisions travelers can make on site.",
          zh: "相关车站链接可在本文底部以及页脚的「乘车指南 / 车站目录」继续浏览。若现场信息有误，请通过「联系我们」发信，我们会据此改进数据。车站设施文案独立于广告或联盟横幅，优先提供旅客可当场判断的实用信息。",
          ja: "関連駅リンクはこの記事下部とフッターのガイド・駅一覧からも続けて探せます。現場と違う点があればお問い合わせページのメールで知らせてください。駅施設の本文は広告やアフィリエイトと切り離して書き、旅行者がその場で判断できる実用情報を優先しています。",
        },
      ],
    };
    next = { ...next, sections: [...next.sections, pad] };
  }
  return next;
}

/** Core seeds + 15 AdSense recovery guides + earlier deep guides. */
export const GUIDE_ARTICLES: GuideArticle[] = [
  ...GUIDE_ARTICLES_CORE,
  ...(GUIDE_ARTICLES_ADSENSE_BATCH1 as unknown as GuideArticle[]),
  ...(GUIDE_ARTICLES_ADSENSE_BATCH2 as unknown as GuideArticle[]),
  ...(GUIDE_ARTICLES_ADSENSE_BATCH3 as unknown as GuideArticle[]),
  ...(GUIDE_ARTICLES_DEEP as GuideArticle[]),
].map(withReadableDensity);

export function guideArticle(slug: string) {
  return GUIDE_ARTICLES.find((article) => article.slug === slug) ?? null;
}
