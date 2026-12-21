import type { StationLocalGuide } from "./stationLocalGuides";

/**
 * Hand-written local notes added for the high-traffic station guides that previously had only
 * templated copy (2026-12-21). Kept in a separate file so the original table stays easy to diff;
 * merged into STATION_LOCAL_GUIDES at the end of stationLocalGuides.ts.
 *
 * Exit numbers stay out of these notes — the station page takes them from the planner spots and
 * exit tables.
 */
export const EXTRA_STATION_LOCAL_GUIDES: Record<string, StationLocalGuide> = {
  신논현역: {
    intro: {
      ko: "신논현역은 9호선과 신분당선이 만나는 환승역으로, 강남대로를 따라 음식점·카페·병원이 밀집한 논현동·강남역 서쪽 상권의 중심이에요.",
      en: "Sinnonhyeon Station is the transfer stop between Line 9 and the Shinbundang Line, at the heart of the Gangnam-daero strip of restaurants, cafés and clinics west of Gangnam Station.",
      zh: "新论岘站是9号线与新盆唐线的换乘站，位于江南大道路段，是论岘洞及江南站以西一带有密集餐厅、咖啡馆和诊所的商圈中心。",
      ja: "新論峴（シンノンヒョン）駅は9号線と新盆唐線の乗換駅で、江南大通り沿いに飲食店・カフェ・クリニックが集まる論峴洞、江南駅西側エリアの中心です。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "신분당선으로 강남역까지 한 정거장이라 2호선으로 갈아타는 것보다 빠를 때가 많아요. 9호선은 급행 정차역이어서 여의도·김포공항 방면 급행을 타면 시간을 줄일 수 있어요.",
          en: "The Shinbundang Line reaches Gangnam Station in one stop, often faster than changing to Line 2. Line 9 express trains stop here, so taking an express toward Yeouido or Gimpo Airport saves time.",
          zh: "乘新盆唐线到江南站只有一站，常常比换乘2号线更快。9号线急行列车在此停靠，往汝矣岛、金浦机场方向坐急行可节省时间。",
          ja: "新盆唐線で江南駅まで1駅なので、2号線に乗り換えるより早いことが多いです。9号線の急行も停車するので、汝矣島・金浦空港方面は急行に乗ると時間を短縮できます。",
        },
      },
      {
        kind: "access",
        text: {
          ko: "강남대로 양쪽으로 음식점과 병원이 밀집해 있어 목적지가 도로 어느 쪽인지 확인하고 출구를 고르세요. 주말 저녁에는 인파가 많아 인근 강남역·논현역과 비교해 보는 편이 좋아요.",
          en: "Restaurants and clinics line both sides of Gangnam-daero, so check which side your destination is on before picking an exit. On weekend evenings it gets crowded; comparing routes via nearby Gangnam or Nonhyeon stations can be quicker.",
          zh: "江南大道两侧餐厅和医院密集，请先确认目的地在道路哪一侧再选出口。周末傍晚人流较多，和附近的江南站、论岘站比较一下路线会更方便。",
          ja: "江南大通りの両側に飲食店やクリニックが密集しているので、目的地が道路のどちら側か確認して出口を選びましょう。週末の夕方は混み合うので、近くの江南駅・論峴駅と比べてみるのもおすすめです。",
        },
      },
    ],
  },
  건대입구역: {
    intro: {
      ko: "건대입구역은 2호선과 7호선이 만나는 환승역으로, 건국대학교·세종대학교와 건대 맛의 거리가 가까운 대학가 번화가예요.",
      en: "Konkuk University Station connects Line 2 and Line 7 and sits beside Konkuk and Sejong universities and the busy Konkuk food street.",
      zh: "建大入口站是2号线与7号线的换乘站，靠近建国大学、世宗大学和建大美食街，是热闹的大学城商圈。",
      ja: "建大入口駅は2号線と7号線の乗換駅で、建国大学・世宗大学や建大のグルメ街が近い学生街の繁華街です。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "2호선과 7호선 승강장이 꽤 떨어져 있어 환승에 시간이 걸려요. 7호선을 타면 어린이대공원역이 바로 다음 역이에요.",
          en: "The Line 2 and Line 7 platforms are far apart, so allow extra time for transfers. Children's Grand Park is the very next stop on Line 7.",
          zh: "2号线与7号线站台相距较远，换乘需要多留时间。7号线下一站就是儿童大公园站。",
          ja: "2号線と7号線のホームは離れているので、乗り換えには時間を見込んでください。7号線の次の駅が子ども大公園駅です。",
        },
      },
      {
        kind: "timing",
        text: {
          ko: "저녁과 주말에는 승강장과 맛의 거리가 붐비고, 평일 낮에는 비교적 한산해요.",
          en: "Evenings and weekends are busy both on the platforms and along the food street; weekday daytime is calmer.",
          zh: "傍晚和周末站台和美食街都很热闹，平日白天相对清静。",
          ja: "夕方と週末はホームもグルメ街も混み合いますが、平日の昼間は比較的空いています。",
        },
      },
    ],
  },
  왕십리역: {
    intro: {
      ko: "왕십리역은 2호선·5호선·경의중앙선·수인분당선이 만나는 4개 노선 환승역으로, 복합환승센터와 주변 상권이 모여 있는 서울 동부의 교통 거점이에요.",
      en: "Wangsimni Station is a four-line hub where Line 2, Line 5, the Gyeongui–Jungang Line and the Suin–Bundang Line meet, attached to a large transit centre in eastern Seoul.",
      zh: "往十里站是2号线、5号线、京义中央线和水仁盆唐线交汇的四线换乘站，是连接大型综合换乘中心的首尔东部交通枢纽。",
      ja: "往十里駅は2号線・5号線・京義中央線・水仁盆唐線が集まる4路線の乗換駅で、複合乗換センターを備えたソウル東部の交通拠点です。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "노선마다 승강장 위치와 높이가 크게 달라 계단과 환승 통로 이동이 많아요. 5호선·경의중앙선·수인분당선 사이 환승은 5~10분 정도 여유를 두세요.",
          en: "Platforms sit at very different levels, so transfers involve stairs and long passages. Allow 5–10 minutes when changing between Line 5, the Gyeongui–Jungang Line and the Suin–Bundang Line.",
          zh: "各线路站台的位置和高度差异很大，换乘需要走不少楼梯和通道。在5号线、京义中央线和水仁盆唐线之间换乘时请预留5～10分钟。",
          ja: "路線ごとにホームの位置や高さが大きく異なり、階段や連絡通路を歩く距離が長めです。5号線・京義中央線・水仁盆唐線の乗換は5～10分ほど余裕を見てください。",
        },
      },
      {
        kind: "access",
        text: {
          ko: "ITX-청춘이 정차하는 복합환승센터라 용산·청량리 방면 열차와 버스로 바로 갈아탈 수 있어요. 캐리어가 있으면 엘리베이터 동선을 먼저 확인하세요.",
          en: "The transit centre also serves ITX-Cheongchun trains, so you can switch directly between trains toward Yongsan or Cheongnyangni and city buses. With luggage, check the elevator route first.",
          zh: "这里是ITX-清春列车停靠的综合换乘中心，可直接换乘往龙山、清凉里方向的列车和公交。带行李时请先确认电梯路线。",
          ja: "ITX-青春が停車する複合乗換センターなので、龍山・清凉里方面の列車やバスへ直接乗り換えられます。荷物があるときはエレベーターの動線を先に確認しましょう。",
        },
      },
    ],
  },
  선릉역: {
    intro: {
      ko: "선릉역은 2호선과 수인분당선이 만나는 환승역으로, 테헤란로 업무지구와 삼성동·강남구청 방면의 길목에 있어요.",
      en: "Seolleung Station links Line 2 and the Suin–Bundang Line at the northern end of the Teheran-ro business district, on the way to Samseong and Gangnam-gu Office.",
      zh: "宣陵站是2号线与水仁盆唐线的换乘站，位于德黑兰路商务区，通往三成洞和江南区厅方向的要道。",
      ja: "宣陵（ソルルン）駅は2号線と水仁盆唐線の乗換駅で、テヘラン路ビジネス街、三成洞・江南区庁方面の通り道にあります。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "수인분당선으로 서울숲·압구정로데오 방면과 강남구청·왕십리 방면을 오갈 수 있고, 2호선으로 삼성역·강남역 방면 이동이 편해요.",
          en: "The Suin–Bundang Line connects toward Seoul Forest and Apgujeong Rodeo in one direction and Gangnam-gu Office and Wangsimni in the other, while Line 2 runs to Samseong and Gangnam.",
          zh: "乘水仁盆唐线可前往首尔林、狎鸥亭罗德奥方向和江南区厅、往十里方向，乘2号线往返三成站、江南站也很方便。",
          ja: "水仁盆唐線でソウルの森・狎鴎亭ロデオ方面や江南区庁・往十里方面へ移動でき、2号線で三成駅・江南駅方面も便利です。",
        },
      },
      {
        kind: "timing",
        text: {
          ko: "평일 출퇴근 시간에는 2호선과 환승 통로가 특히 붐비니, 약속이 있으면 10분 정도 일찍 움직이는 편이 좋아요.",
          en: "Line 2 and the transfer passages are especially crowded during weekday rush hours — leave about 10 minutes earlier if you have an appointment.",
          zh: "工作日上下班时间2号线和换乘通道特别拥挤，有约的话最好提前10分钟左右出发。",
          ja: "平日の通勤時間は2号線と乗換通路が特に混み合うので、約束があるときは10分ほど早めに動きましょう。",
        },
      },
    ],
  },
  역삼역: {
    intro: {
      ko: "역삼역은 2호선 역삼역 사거리 일대의 테헤란로 업무지구와 역삼1동 먹자골목이 가까운 역이에요.",
      en: "Yeoksam Station on Line 2 serves the Teheran-ro office district around Yeoksam intersection and the Yeoksam 1-dong dining alley.",
      zh: "驿三站位于2号线，靠近驿三站十字路口一带的德黑兰路商务区和驿三1洞美食街。",
      ja: "駅三（ヨッサム）駅は2号線の駅で、駅三駅交差点一帯のテヘラン路ビジネス街と駅三1洞の飲食店街が近くにあります。",
    },
    notes: [
      {
        kind: "access",
        text: {
          ko: "테헤란로 양쪽으로 오피스 빌딩과 식당이 밀집해 있어 목적지가 도로 어느 쪽인지 확인하고 출구를 고르세요. 점심시간에는 식당가가, 퇴근 시간에는 개찰구가 붐빕니다.",
          en: "Offices and restaurants line both sides of Teheran-ro, so check which side your destination is on before choosing an exit. Restaurants get busy at lunchtime and the gates at commuting hours.",
          zh: "德黑兰路两侧写字楼和餐厅密集，请先确认目的地在路哪一侧再选出口。午餐时间餐厅街拥挤，下班时间检票口拥挤。",
          ja: "テヘラン路の両側にオフィスビルや飲食店が密集しているので、目的地が道路のどちら側か確認して出口を選びましょう。昼時は飲食店街が、退勤時間は改札が混み合います。",
        },
      },
      {
        kind: "timing",
        text: {
          ko: "주말에는 업무지구라 상대적으로 한산하고, 주변 식당·카페 영업시간이 평일과 다를 수 있어 방문 전에 확인하세요.",
          en: "Weekends are relatively quiet because it is an office district; nearby cafés and restaurants may keep different hours, so check before you go.",
          zh: "周末因为是商务区相对清静，周边餐厅、咖啡馆的营业时间可能与平日不同，前往前请确认。",
          ja: "週末はビジネス街なので比較的空いています。周辺の飲食店やカフェは営業時間が平日と異なる場合があるので、出かける前に確認してください。",
        },
      },
    ],
  },
  교대역: {
    intro: {
      ko: "교대역은 2호선과 3호선이 만나는 환승역으로, 서울중앙지법·서울중앙지검 등 서초동 법조단지와 강남역 서쪽 상권이 가까워요.",
      en: "Seoul National University of Education Station connects Line 2 and Line 3, close to the Seocho legal complex (Seoul Central District Court and Prosecutor's Office) and the shops west of Gangnam Station.",
      zh: "教大站是2号线与3号线的换乘站，靠近首尔中央地方法院、首尔中央地方检察厅等瑞草洞法律园区以及江南站西侧商圈。",
      ja: "教大（キョデ）駅は2号線と3号線の乗換駅で、ソウル中央地裁・ソウル中央地検などの瑞草洞・法曹団地や江南駅西側の商店街が近いです。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "2호선으로 강남역까지 한 정거장이지만 출구에 따라 도보가 더 빠를 수도 있어요. 3호선으로 고속터미널·약수·충무로 방면이 바로 이어집니다.",
          en: "Gangnam Station is one stop away on Line 2, though walking can be as fast depending on your exit. Line 3 leads directly toward Express Bus Terminal, Yaksu and Chungmuro.",
          zh: "乘2号线到江南站只有一站，但根据出口不同，步行也可能更快。3号线可直达高速客运站、药水、忠武路方向。",
          ja: "2号線で江南駅まで1駅ですが、出口によっては歩いた方が速いこともあります。3号線で高速ターミナル・薬水・忠武路方面へ直接つながっています。",
        },
      },
      {
        kind: "access",
        text: {
          ko: "법원·검찰청과 서초동 학원가가 서로 다른 출구 방향이라 방문 목적지에 맞는 출구를 고르세요.",
          en: "The court and prosecutor's complex and the Seocho hagwon streets sit in different exit directions, so pick the exit that matches your destination.",
          zh: "法院、检察厅与瑞草洞补习街位于不同出口方向，请根据目的地选择出口。",
          ja: "裁判所・検察庁と瑞草洞の塾街は出口の方向が異なるので、訪問先に合わせて出口を選びましょう。",
        },
      },
    ],
  },
  사당역: {
    intro: {
      ko: "사당역은 2호선과 4호선이 만나는 서울 남부의 핵심 환승역으로, 관악구·과천 방면 버스와 열차가 모이는 거점이에요.",
      en: "Sadang Station is the key southern transfer between Line 2 and Line 4, a hub for buses and trains toward Gwanak-gu and Gwacheon.",
      zh: "舍堂站是2号线与4号线交汇的首尔南部核心换乘站，是通往冠岳区、果川方向公交和列车的集散点。",
      ja: "舎堂（サダン）駅は2号線と4号線が交わるソウル南部の主要乗換駅で、冠岳区・果川方面のバスや列車が集まる拠点です。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "4호선은 서울역·명동 방면(동작·이촌 경유)과 과천·안산 방면이 갈라지니 승강장의 행선지 표시를 확인하세요. 2호선은 교대·강남 방면과 낙성대·신림 방면으로 나뉩니다.",
          en: "Line 4 splits between trains toward Seoul Station and Myeongdong (via Dongjak and Ichon) and trains toward Gwacheon and Ansan — check the destination signs on the platform. Line 2 runs toward Seoul National University of Education and Gangnam on one side, Nakseongdae and Sillim on the other.",
          zh: "4号线分为往首尔站、明洞方向（经铜雀、二村）和往果川、安山方向，请确认站台的方向标识。2号线则分为往教大、江南方向和往落星垈、新林方向。",
          ja: "4号線はソウル駅・明洞方面（銅雀・二村経由）と果川・安山方面に分かれるので、ホームの行先表示を確認してください。2号線は教大・江南方面と落星垈・新林方面に分かれます。",
        },
      },
      {
        kind: "access",
        text: {
          ko: "2호선과 4호선 환승 통로가 길고 경사가 있어 환승에 5분 이상 걸릴 수 있어요. 관악구·과천 방면 버스 정류소도 여러 방향으로 나뉘어 목적지에 맞는 출구를 고르세요.",
          en: "The Line 2–Line 4 transfer passage is long and sloped, so transfers can take five minutes or more. Bus stops for Gwanak-gu and Gwacheon are spread across different exits, so choose the one for your destination.",
          zh: "2号线与4号线的换乘通道较长且有坡度，换乘可能需要5分钟以上。通往冠岳区、果川方向的公交站分布在各个出口方向，请选择适合目的地的出口。",
          ja: "2号線と4号線の乗換通路は長く勾配もあるので、乗り換えに5分以上かかることがあります。冠岳区・果川方面のバス停も出口ごとに分かれているので、目的地に合う出口を選びましょう。",
        },
      },
    ],
  },
  신도림역: {
    intro: {
      ko: "신도림역은 1호선과 2호선이 만나는 대형 환승역으로, 2호선 신정지선이 갈라지는 곳이자 디큐브시티가 있는 상업 거점이에요.",
      en: "Sindorim Station is a large transfer between Line 1 and Line 2, where the Line 2 Sinjeong branch splits off, next to the D-Cube City complex.",
      zh: "新道林站是1号线与2号线交汇的大型换乘站，2号线新亭支线在此分出，旁边就是D-Cube City商业综合体。",
      ja: "新道林（シンドリム）駅は1号線と2号線が交わる大型乗換駅で、2号線の新亭支線が分かれる場所であり、Dキューブシティがある商業拠点です。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "2호선 신정지선(까치산 방면) 열차는 승강장 위치가 다를 수 있으니 행선지 표시를 확인하세요. 1호선으로 인천·수원·천안 방면을 갈 때는 급행과 일반 열차를 구분해 타세요.",
          en: "Trains on the Line 2 Sinjeong branch (toward Kkachisan) may use a different platform — check the destination signs. On Line 1 toward Incheon, Suwon and Cheonan, express and all-stop trains both run, so read the signs.",
          zh: "2号线新亭支线（往喜鹊山方向）列车可能停靠不同站台，请确认方向标识。乘1号线前往仁川、水原、天安方向时，请区分急行与普通列车。",
          ja: "2号線の新亭支線（カチ山方面）の列車はホームが異なる場合があるので、行先表示を確認してください。1号線で仁川・水原・天安方面へ行くときは、急行と普通列車を見分けて乗りましょう。",
        },
      },
      {
        kind: "luggage",
        text: {
          ko: "1호선과 2호선 승강장 층이 달라 캐리어를 끌고 환승할 때는 엘리베이터 위치를 먼저 확인하세요. 인근 디큐브시티에서 쇼핑하기 전후로 짐을 맡길 곳이 필요하면 역 보관함과 주변 거점역을 비교해 보세요.",
          en: "Line 1 and Line 2 platforms are on different levels, so check the elevators before transferring with a suitcase. If you need storage around shopping at D-Cube City, compare the station lockers with nearby hub stations.",
          zh: "1号线与2号线站台楼层不同，拖着行李箱换乘时请先确认电梯位置。在附近D-Cube City购物前后需要寄存行李时，可比较站内储物柜和周边枢纽站。",
          ja: "1号線と2号線はホームの階が違うので、スーツケースで乗り換えるときはエレベーターの位置を先に確認しましょう。近くのDキューブシティで買い物の前後に荷物を預けたいときは、駅のロッカーと周辺の拠点駅を比べてみてください。",
        },
      },
    ],
  },
  공덕역: {
    intro: {
      ko: "공덕역은 5호선·6호선·공항철도·경의중앙선이 만나는 4개 노선 환승역으로, 마포대로 업무지구와 공덕시장이 가까워요.",
      en: "Gongdeok Station brings together Line 5, Line 6, the airport railroad (AREX) and the Gyeongui–Jungang Line, beside the Mapo-daero office district and Gongdeok Market.",
      zh: "孔德站是5号线、6号线、机场铁路和京义中央线交汇的四线换乘站，靠近麻浦大路商务区和孔德市场。",
      ja: "孔徳（コンドク）駅は5号線・6号線・空港鉄道・京義中央線が集まる4路線の乗換駅で、麻浦大路ビジネス街と孔徳市場が近いです。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "공항철도 일반열차를 타면 인천공항까지 환승 없이 갈 수 있어요. 직통열차는 서울역과 공항만 정차해 공덕에는 서지 않아요.",
          en: "AREX all-stop trains run straight to Incheon Airport without a transfer. The express train stops only at Seoul Station and the airport, not at Gongdeok.",
          zh: "乘机场铁路普通列车可直达仁川机场，无需换乘。直达列车只在首尔站和机场停靠，不在孔德停。",
          ja: "空港鉄道の一般列車に乗れば仁川空港まで乗り換えなしで行けます。直通列車はソウル駅と空港にだけ停車し、孔徳には停まりません。",
        },
      },
      {
        kind: "access",
        text: {
          ko: "5·6호선과 공항철도·경의중앙선 승강장이 여러 층으로 나뉘어 있어 환승에 5~10분 정도 여유를 두세요. 마포대로 업무지구와 공덕시장이 역 주변에 있어 점심시간대 출구가 붐빕니다.",
          en: "The Line 5/6 and AREX/Gyeongui–Jungang platforms sit on different levels, so allow 5–10 minutes for transfers. Exits get busy at lunchtime with workers from the Mapo-daero offices and shoppers heading to Gongdeok Market.",
          zh: "5、6号线与机场铁路、京义中央线站台分布在多个楼层，换乘请预留5～10分钟。麻浦大路商务区和孔德市场就在车站周边，午餐时间出口较拥挤。",
          ja: "5・6号線と空港鉄道・京義中央線のホームは階が分かれているので、乗り換えには5～10分ほど余裕を見てください。麻浦大路ビジネス街と孔徳市場が駅の周辺にあり、昼時は出口が混み合います。",
        },
      },
    ],
  },
  합정역: {
    intro: {
      ko: "합정역은 2호선과 6호선이 만나는 환승역으로, 홍대·연남동과 망원동 사이에 있는 카페·음식점·공연장 밀집 지역이에요.",
      en: "Hapjeong Station connects Line 2 and Line 6 in the neighbourhood of cafés, restaurants and small music venues between Hongdae, Yeonnam-dong and Mangwon-dong.",
      zh: "合井站是2号线与6号线的换乘站，位于弘大、延南洞与望远洞之间，咖啡馆、餐厅和小型演出场地密集。",
      ja: "合井（ハプチョン）駅は2号線と6号線の乗換駅で、弘大・延南洞と望远洞のあいだにあるカフェ・飲食店・ライブハウスが集まるエリアです。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "홍대입구역까지 2호선으로 한 정거장이라 도보 산책과 지하철을 함께 고려하면 좋아요. 6호선으로 망원동·월드컵경기장·디지털미디어시티 방면이 바로 이어집니다.",
          en: "Hongik University Station is one stop away on Line 2, so compare walking with the subway. Line 6 leads straight toward Mangwon-dong, World Cup Stadium and Digital Media City.",
          zh: "乘2号线到弘大入口站只有一站，可以结合步行和地铁一起考虑。6号线可直达望远洞、世界杯体育场、数码媒体城方向。",
          ja: "2号線で弘大入口駅まで1駅なので、徒歩と地下鉄を合わせて考えましょう。6号線で望远洞・ワールドカップ競技場・デジタルメディアシティ方面へ直接つながります。",
        },
      },
      {
        kind: "timing",
        text: {
          ko: "금요일 저녁과 주말에는 카페·공연장이 밀집한 홍대·합정 일대와 2호선이 붐비니, 공연 시간이 있으면 한 대 일찍 오세요.",
          en: "Friday evenings and weekends are busy around Hapjeong and Hongdae and on Line 2; if you have a show to catch, come one train earlier.",
          zh: "周五晚上和周末，咖啡馆和演出场地密集的弘大、合井一带及2号线比较拥挤，有演出的话建议早一班车出发。",
          ja: "金曜の夜と週末は、カフェやライブハウスが集まる弘大・合井エリアと2号線が混み合います。公演があるなら1本早めに来ましょう。",
        },
      },
    ],
  },
  압구정역: {
    intro: {
      ko: "압구정역은 3호선 역으로, 압구정동과 신사동 가로수길 사이에 있어 갤러리·카페·고급 상권이 모인 지역이에요.",
      en: "Apgujeong Station on Line 3 sits between Apgujeong-dong and the Garosu-gil street in Sinsa-dong, an area of galleries, cafés and upscale shops.",
      zh: "狎鸥亭站位于3号线，介于狎鸥亭洞与新沙洞林荫道之间，是画廊、咖啡馆和高端商铺聚集的区域。",
      ja: "狎鴎亭（アックジョン）駅は3号線の駅で、狎鴎亭洞と新沙洞カロスキルの中間にあり、ギャラリーやカフェ、高級ショップが集まるエリアです。",
    },
    notes: [
      {
        kind: "access",
        text: {
          ko: "압구정로데오역(수인분당선)과는 다른 역이에요. 압구정동 로데오거리·신사동 가로수길 목적지는 도보 거리에 따라 두 역 중 가까운 쪽을 고르세요.",
          en: "It is not the same station as Apgujeong Rodeo on the Suin–Bundang Line. For Apgujeong Rodeo Street or Sinsa's Garosu-gil, compare walking distances and pick whichever of the two stations is closer.",
          zh: "这里与狎鸥亭罗德奥站（水仁盆唐线）不是同一个站。前往狎鸥亭罗德奥街或新沙洞林荫道时，请根据步行距离在两个站中选择更近的一个。",
          ja: "狎鴎亭ロデオ駅（水仁盆唐線）とは別の駅です。狎鴎亭ロデオ通りや新沙洞カロスキルへ行くときは、徒歩距離を比べて2駅のうち近い方を選びましょう。",
        },
      },
      {
        kind: "timing",
        text: {
          ko: "금요일 저녁과 주말에는 압구정로 차량 정체가 심해 지하철이 더 빠를 때가 많아요.",
          en: "On Friday evenings and weekends traffic along Apgujeong-ro is heavy, so the subway is often faster.",
          zh: "周五晚上和周末狎鸥亭路一带堵车严重，坐地铁往往更快。",
          ja: "金曜の夜と週末は狎鴎亭通りの渋滞がひどく、地下鉄の方が早いことが多いです。",
        },
      },
    ],
  },
  청량리역: {
    intro: {
      ko: "청량리역은 1호선·경의중앙선·수인분당선·경춘선이 만나는 서울 동북부의 철도 거점으로, 경동시장과 청량리종합시장, 롯데백화점 청량리점이 가까워요.",
      en: "Cheongnyangni Station is the railway gateway of northeastern Seoul, where Line 1, the Gyeongui–Jungang, Suin–Bundang and Gyeongchun lines meet, near Gyeongdong Market, Cheongnyangni Market and the Lotte Department Store.",
      zh: "清凉里站是首尔东北部的铁路枢纽，1号线、京义中央线、水仁盆唐线和京春线在此交汇，靠近京东市场、清凉里综合市场和乐天百货清凉里店。",
      ja: "清凉里駅は1号線・京義中央線・水仁盆唐線・京春線が集まるソウル東北部の鉄道拠点で、京東市場や清凉里総合市場、ロッテ百貨店清凉里店が近いです。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "1호선과 경의중앙선·수인분당선·경춘선 환승 통로가 길고 계단이 많아요. 캐리어가 있으면 엘리베이터 위치를 먼저 확인하고, ITX-청춘 등 일반열차 승강장도 따로 확인하세요.",
          en: "Transfer passages between Line 1 and the Gyeongui–Jungang, Suin–Bundang and Gyeongchun lines are long with many stairs. With a suitcase, find the elevators first, and check the separate platform for ITX-Cheongchun and other mainline trains.",
          zh: "1号线与京义中央线、水仁盆唐线、京春线之间的换乘通道较长、楼梯较多。带行李箱时请先确认电梯位置，ITX-清春等普通铁路列车站台也需另行确认。",
          ja: "1号線と京義中央線・水仁盆唐線・京春線の乗換通路は長く階段も多いです。スーツケースがあるときはエレベーターの位置を先に確認し、ITX-青春など一般列車のホームも別途確認してください。",
        },
      },
      {
        kind: "timing",
        text: {
          ko: "경동시장·청량리종합시장은 점포마다 영업시간이 달라 이른 오전부터 여는 곳과 일찍 닫는 곳이 섞여 있어요. 시장 방문은 오전 시간대가 비교적 여유로워요.",
          en: "Shops at Gyeongdong Market and Cheongnyangni Market keep different hours, mixing early openers with places that close in the afternoon. Mornings are usually the calmest time to visit.",
          zh: "京东市场、清凉里综合市场各店铺营业时间不同，有的一大早开门，有的下午就关门。上午去逛相对从容。",
          ja: "京東市場・清凉里総合市場は店ごとに営業時間が異なり、早朝から開く店と早めに閉まる店が混在しています。市場めぐりは午前中が比較的ゆったりしています。",
        },
      },
    ],
  },
  종각역: {
    intro: {
      ko: "종각역은 1호선 종로2가와 종로3가 사이에 있어 청계천·탑골공원·인사동이 도보권인 도심 번화가역이에요.",
      en: "Jonggak Station on Line 1 lies between Jongno 2-ga and 3-ga, within walking distance of Cheonggyecheon, Tapgol Park and Insa-dong.",
      zh: "钟阁站位于1号线钟路2街与钟路3街之间，步行即可到达清溪川、塔谷公园和仁寺洞，是市中心繁华街区。",
      ja: "鐘閣駅は1号線の鐘路2街と鐘路3街のあいだにあり、清渓川・タプコル公園・仁寺洞が徒歩圏内の都心繁華街です。",
    },
    notes: [
      {
        kind: "access",
        text: {
          ko: "청계천·탑골공원·인사동이 가까워 종로 일대를 걸어서 묶어 둘러보기 좋아요. 광화문·종로3가역과도 도보권이라 지하철과 도보 중 편한 쪽을 고르세요.",
          en: "Cheonggyecheon, Tapgol Park and Insa-dong are all close, so you can explore the Jongno area on foot. Gwanghwamun and Jongno 3-ga stations are also walkable — pick whichever is easier.",
          zh: "清溪川、塔谷公园和仁寺洞都很近，适合步行把钟路一带串起来逛。光化门站、钟路3街站也在步行范围内，可根据方便选择地铁或步行。",
          ja: "清渓川・タプコル公園・仁寺洞が近く、鐘路一帯を歩いて回るのに向いています。光化門駅・鐘路3街駅も徒歩圏内なので、地下鉄と徒歩の便利な方を選びましょう。",
        },
      },
      {
        kind: "timing",
        text: {
          ko: "평일 점심과 퇴근 시간에는 종로 일대 직장인과 관광객이 몰리니, 주말 오전이 비교적 한산해요.",
          en: "Weekday lunch and commuting hours bring crowds of office workers and visitors to Jongno; weekend mornings are comparatively quiet.",
          zh: "工作日午餐和下班时段钟路一带上班族和游客较多，周末上午相对清静。",
          ja: "平日の昼時と退勤時間は鐘路一帯に会社員や観光客が集まるので、週末の午前中が比較的空いています。",
        },
      },
    ],
  },
  수서역: {
    intro: {
      ko: "수서역은 3호선·수인분당선·GTX-A가 만나는 환승역이자 SRT 수서역이 있는 서울 남동부의 교통 거점이에요.",
      en: "Suseo Station is the southeastern Seoul hub where Line 3, the Suin–Bundang Line and GTX-A meet at SRT Suseo Station.",
      zh: "水西站是3号线、水仁盆唐线和GTX-A交汇的换乘站，也是SRT水西站所在的首尔东南部交通枢纽。",
      ja: "水西（スソ）駅は3号線・水仁盆唐線・GTX-Aが集まる乗換駅で、SRT水西駅を併設するソウル南東部の交通拠点です。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "SRT를 탈 때는 서울역발 열차와 수서발 열차를 구분해 예매해야 해요. GTX-A로 동탄·수원 방면 이동이 빨라졌고, 3호선·수인분당선 환승 통로는 길어요.",
          en: "When booking SRT, check whether the train departs from Seoul Station or Suseo. GTX-A has made trips toward Dongtan and Suwon much faster, and the Line 3–Suin–Bundang transfer passage is long.",
          zh: "预订SRT时需分清是从首尔站出发还是从水西出发的列车。乘GTX-A前往东滩、水原方向已快了很多，3号线与水仁盆唐线的换乘通道较长。",
          ja: "SRTはソウル駅発と水西発を区別して予約する必要があります。GTX-Aで東灘・水原方面が速くなりましたが、3号線と水仁盆唐線の乗換通路は長めです。",
        },
      },
      {
        kind: "access",
        text: {
          ko: "SRT 승강장과 지하철역이 연결돼 있지만, 열차 출발 시간이 가까우면 개찰과 보안검색 시간을 넉넉히 잡으세요.",
          en: "The SRT platforms connect to the subway station, but leave enough time for the gates and security check if your train is close.",
          zh: "SRT站台与地铁站相连，但如果离发车时间较近，请为检票和安检预留足够时间。",
          ja: "SRTホームは地下鉄駅とつながっていますが、発車時刻が近いときは改札と手荷物検査の時間を十分に確保しましょう。",
        },
      },
    ],
  },
  판교역: {
    intro: {
      ko: "판교역은 신분당선과 경강선이 만나는 환승역으로, 판교 테크노밸리와 현대백화점 판교점, 판교 카페거리가 가까워요.",
      en: "Pangyo Station connects the Shinbundang Line and the Gyeonggang Line, close to Pangyo Techno Valley, the Hyundai Department Store and the Pangyo café street.",
      zh: "板桥站是新盆唐线与京江线的换乘站，靠近板桥科技谷、现代百货板桥店和板桥咖啡街。",
      ja: "板橋（パンギョ）駅は新盆唐線と京江線の乗換駅で、板橋テクノバレーや現代百貨店板橋店、板橋カフェ通りが近いです。",
    },
    notes: [
      {
        kind: "route",
        text: {
          ko: "신분당선으로 강남역까지 10분 안팎이라 서울 강남과 판교를 오가기 편하고, 경강선으로 이천·여주 방면으로 이어집니다.",
          en: "The Shinbundang Line takes about ten minutes to Gangnam Station, convenient for moving between Gangnam and Pangyo, and the Gyeonggang Line continues toward Icheon and Yeoju.",
          zh: "乘新盆唐线到江南站约十分钟，往返首尔江南与板桥很方便，京江线则通往利川、骊州方向。",
          ja: "新盆唐線で江南駅まで10分前後なので江南と板橋の行き来に便利で、京江線は利川・驪州方面へつながります。",
        },
      },
      {
        kind: "timing",
        text: {
          ko: "평일 출퇴근 시간에는 판교 테크노밸리 방면 버스와 신분당선이 붐비고, 주말에는 판교 카페거리와 백화점 방문객이 많아요.",
          en: "Weekday rush hours are busy on Shinbundang Line trains and buses to Pangyo Techno Valley; weekends bring crowds to the café street and department store.",
          zh: "工作日上下班时间前往板桥科技谷的公交和新盆唐线比较拥挤，周末板桥咖啡街和百货店则人流较多。",
          ja: "平日の通勤時間は板橋テクノバレー方面のバスと新盆唐線が混み合い、週末は板橋カフェ通りや百貨店の来店客が多くなります。",
        },
      },
    ],
  },
};
