/** AdSense guide batch 3 (articles 11–15). Pure data, localized ko/en/zh/ja. */
export const GUIDE_ARTICLES_ADSENSE_BATCH3 = [
  {
    slug: "tourist-mistakes-top7",
    icon: "train",
    title: {
      ko: "외국인 관광객이 서울 지하철에서 가장 자주 하는 실수 TOP 7과 해결책",
      en: "Top 7 mistakes tourists make on the Seoul subway, and how to fix them",
      zh: "外国游客在首尔地铁最常犯的7个错误及解决办法",
      ja: "外国人観光客がソウル地下鉄でよくやる失敗TOP7と解決策"
    },
    description: {
      ko: "방면 착각, 출구 번호, 교통카드, 급행열차, 혼잡 시간까지 첫 방문자가 자주 겪는 일곱 가지 실수와 현장에서 바로 쓰는 해결법.",
      en: "Wrong direction, exit numbers, transit cards, express trains and rush hour: seven common first-visit mistakes and quick fixes you can use on the spot.",
      zh: "坐反方向、出口编号、交通卡、快速列车、高峰时段——首次来访者常犯的七个错误，以及现场就能用的解决办法。",
      ja: "方面の取り違え、出口番号、交通カード、急行列車、混雑時間帯など、初めての人がよくやる7つの失敗と、その場で使える対処法。"
    },
    answers: [
      {
        ko: "가장 흔한 실수는 반대 방향 승차, 출구 번호 미확인, 교통카드 준비 부족이에요. 방면은 종착역 이름으로 확인하고, 출구는 타기 전에 정해 두세요.",
        en: "The most common mistakes are boarding the wrong direction, not checking the exit number and not preparing a transit card. Read the direction by the terminal station name and pick your exit before you board.",
        zh: "最常见的错误是坐反方向、没确认出口编号、没准备交通卡。请按终点站名确认方向，并在上车前选好出口。",
        ja: "いちばん多い失敗は、逆方向に乗る、出口番号を確認しない、交通カードを用意しない、の三つです。方面は終点駅名で確認し、出口は乗る前に決めておきましょう。"
      }
    ],
    sections: [
      {
        heading: {
          ko: "실수 TOP 7 한눈에 보기",
          en: "The 7 mistakes at a glance",
          zh: "7个错误一览",
          ja: "失敗TOP7を一覧で確認"
        },
        paragraphs: [
          {
            ko: "서울 지하철은 표지판과 안내 방송이 잘 갖춰져 있지만, 처음 오는 분들이 반복해서 겪는 실수는 거의 비슷해요. 아래 일곱 가지만 미리 알아 두면 헤매는 시간이 크게 줄어요.",
            en: "Seoul’s subway has good signage and announcements, yet first-time visitors keep running into the same problems. Knowing these seven in advance saves a lot of wandering.",
            zh: "首尔地铁的标识和广播很完善，但初次来访的人总是遇到差不多的问题。提前了解下面七点，可以大大减少走冤枉路的时间。",
            ja: "ソウル地下鉄は案内表示や放送が整っていますが、初めての人がつまずくポイントはほぼ決まっています。次の7つを先に知っておけば、迷う時間が大きく減ります。"
          }
        ],
        table: {
          head: [
            { ko: "실수", en: "Mistake", zh: "错误", ja: "失敗" },
            { ko: "해결책", en: "Fix", zh: "解决办法", ja: "対処法" }
          ],
          rows: [
            [
              { ko: "① 반대 방향 승차", en: "1. Wrong direction", zh: "① 坐反方向", ja: "① 逆方向に乗る" },
              { ko: "종착역 이름(방면)으로 확인", en: "Check the terminal station name", zh: "按终点站名（方向）确认", ja: "終点駅名（方面）で確認" }
            ],
            [
              { ko: "② 출구 번호 무시", en: "2. Ignoring exit numbers", zh: "② 忽视出口编号", ja: "② 出口番号を見ない" },
              { ko: "지도 앱에서 번호를 미리 확인", en: "Check the number on a map app first", zh: "先在地图应用查好编号", ja: "地図アプリで事前に確認" }
            ],
            [
              { ko: "③ 교통카드 미준비", en: "3. No transit card ready", zh: "③ 没准备交通卡", ja: "③ 交通カード未準備" },
              { ko: "T-money 등 구입·충전", en: "Buy and top up T-money or similar", zh: "购买并充值T-money等", ja: "T-moneyなどを購入・チャージ" }
            ],
            [
              { ko: "④ 하차 태그 누락", en: "4. Forgetting to tag out", zh: "④ 下车忘记刷卡", ja: "④ 降車時のタッチ忘れ" },
              { ko: "나갈 때 반드시 태그", en: "Always tag when you exit", zh: "出站时务必刷卡", ja: "出るときは必ずタッチ" }
            ],
            [
              { ko: "⑤ 급행 정차역 착각", en: "5. Misreading express stops", zh: "⑤ 误判快车停靠站", ja: "⑤ 急行の停車駅の勘違い" },
              { ko: "전광판의 급행 표시 확인", en: "Check the express label on the board", zh: "查看电子屏上的快车标识", ja: "電光掲示板の急行表示を確認" }
            ],
            [
              { ko: "⑥ 혼잡 시간 캐리어", en: "6. Luggage at rush hour", zh: "⑥ 高峰时拖行李", ja: "⑥ ラッシュ時のスーツケース" },
              { ko: "7~9시·18~20시 피하기", en: "Avoid 07–09 and 18–20", zh: "避开7~9点和18~20点", ja: "7~9時・18~20時を避ける" }
            ],
            [
              { ko: "⑦ 승하차 매너", en: "7. Boarding etiquette", zh: "⑦ 乘车礼仪", ja: "⑦ 乗降マナー" },
              { ko: "내리는 사람 먼저, 배려석 비우기", en: "Let people off first; keep priority seats free", zh: "先下后上，空出爱心座位", ja: "降りる人が先、優先席は空ける" }
            ]
          ]
        }
      },
      {
        heading: {
          ko: "방향·출구·카드: 가장 흔한 세 가지",
          en: "Direction, exits and cards: the top three",
          zh: "方向、出口、交通卡：最常见的三点",
          ja: "方向・出口・カード：特に多い3つ"
        },
        paragraphs: [
          {
            ko: "첫째는 반대 방향 승차예요. 승강장에는 “○○ 방면”처럼 열차가 향하는 종착역 이름이 적혀 있어요. 가려는 역이 아니라 끝 역 이름을 보는 거예요. 기둥의 다음 역 표시로 한 번 더 확인하고, 잘못 탔다면 다음 역에서 내려 반대편 승강장으로 건너가면 대부분의 역에서 개찰구를 나가지 않고 해결돼요.",
            en: "First, boarding the wrong direction. Platforms show the terminal station the train is heading to, such as “toward ○○”. Read that end-of-line name, not your own stop. Confirm with the next-station sign on the pillar. If you boarded wrongly, get off at the next station and cross to the opposite platform; at most stations you need not leave the gates.",
            zh: "第一是坐反方向。站台上会写明列车开往的终点站，例如“○○方向”，要看的是线路终点站名，而不是你要去的站。再用站台柱子上的下一站标识确认一次。如果坐反了，在下一站下车换到对面站台即可，大多数车站不必出闸机。",
            ja: "1つ目は逆方向への乗車です。ホームには「○○方面」のように列車の向かう終点駅名が書かれています。見るのは自分の降りる駅ではなく終点駅名です。柱の次駅表示でも再確認し、間違えたら次の駅で降りて反対側ホームに移れば、ほとんどの駅で改札を出ずに済みます。"
          },
          {
            ko: "둘째는 출구 번호예요. 큰 역은 출구가 10개를 넘고, 출구마다 도보 거리가 10분 이상 차이 나기도 해요. 내리기 전에 목적지 출구 번호를 정하고 개찰구 밖 안내판의 번호를 따라가세요. K-SUB 역 페이지에서 출구·엘리베이터·화장실 위치를 미리 보면 좋아요.",
            en: "Second, exit numbers. Large stations have more than ten exits, and walking time can differ by ten minutes or more between them. Decide your exit before you get off and follow the numbers on signs. Checking exits, elevators and restrooms on the K-SUB station page beforehand helps.",
            zh: "第二是出口编号。大站有十几个出口，不同出口步行时间可能相差十分钟以上。下车前就确定好目的地出口，出站后跟着指示牌上的编号走。事先在K-SUB车站页面查看出口、电梯和洗手间位置会很有帮助。",
            ja: "2つ目は出口番号です。大きな駅は出口が10か所以上あり、出口によって徒歩10分以上差が出ることもあります。降りる前に目的地の出口を決め、案内板の番号に沿って進みましょう。K-SUBの駅ページで出口・エレベーター・トイレの位置を事前に見ておくと便利です。"
          },
          {
            ko: "셋째는 교통카드예요. 해외 신용카드는 개찰구에서 바로 찍히지 않는 경우가 많으니 T-money 같은 교통카드나 모바일 교통카드를 준비하세요. 일회용 카드는 보증금이 붙고 지정 기계에서 돌려받아야 하며, 잔액이 모자라면 나갈 때 개찰구에서 막힐 수 있어요.",
            en: "Third, the transit card. Many foreign credit cards cannot be tapped at the gates directly, so prepare a transit card such as T-money or a mobile one. Single-journey cards carry a deposit you must claim back at designated machines, and a low balance can stop you at the exit gates.",
            zh: "第三是交通卡。很多境外信用卡无法直接在闸机上刷，请准备T-money等交通卡或手机交通卡。单程票需要押金，要在指定机器上退还；余额不足时，出站可能会被闸机拦住。",
            ja: "3つ目は交通カードです。海外のクレジットカードは改札で直接使えないことが多いため、T-moneyなどの交通カードやモバイル交通カードを用意しましょう。1回券にはデポジットがあり、指定の機械で返金を受けます。残高が足りないと出口の改札で止まることがあります。"
          }
        ]
      },
      {
        heading: {
          ko: "탑승 후 놓치기 쉬운 네 가지",
          en: "Four easy-to-miss issues after boarding",
          zh: "上车后容易忽略的四点",
          ja: "乗車後に見落としやすい4つ"
        },
        paragraphs: [
          {
            ko: "넷째는 태그예요. 지하철끼리 개찰구 안에서 갈아타면 추가 태그가 필요 없지만, 개찰구를 나가거나 버스로 갈아탈 때는 하차 태그를 꼭 해야 환승 요금이 반영돼요. 다섯째는 급행·직통 열차예요. 9호선 급행처럼 일부 역만 서는 열차는 내릴 역에 서지 않을 수 있어요. 여섯째는 혼잡 시간 캐리어예요. 평일 출퇴근 때는 큰 짐을 들고 타기 어려워요. 일곱째는 매너예요. 내리는 사람이 먼저이고, 노약자·임산부 배려석은 비워 두며, 에스컬레이터에서는 손잡이를 잡고 안내 방송을 따르세요.",
            en: "Fourth, tagging. Transferring between subway lines inside the gates needs no extra tap, but when you leave the gates or switch to a bus you must tag out for the transfer fare to apply. Fifth, express and direct trains: services like Line 9 Express stop only at some stations and may skip yours. Sixth, luggage at rush hour: big bags are hard to manage on weekday commutes. Seventh, etiquette: let passengers off first, keep priority seats free, and hold the handrail and follow announcements on escalators.",
            zh: "第四是刷卡。地铁线路之间在闸机内换乘无需再刷卡，但出闸机或换乘公交时必须刷卡下车，换乘优惠才会生效。第五是快速、直达列车：像9号线快车只停部分车站，可能不停你要去的站。第六是高峰时拖行李：工作日上下班时段很难带着大件行李乘车。第七是礼仪：先下后上，空出老弱孕专座，在扶梯上请扶好扶手并听从广播。",
            ja: "4つ目はタッチです。地下鉄同士を改札内で乗り換える場合は追加のタッチは不要ですが、改札を出る場合やバスに乗り換える場合は、降車時に必ずタッチしないと乗り換え運賃が反映されません。5つ目は急行・直通列車です。9号線急行のように一部の駅にしか停まらない列車は、目的の駅を通過することがあります。6つ目はラッシュ時の荷物です。平日の通勤時間帯に大きな荷物で乗るのは困難です。7つ目はマナーです。降りる人を先に通し、優先席は空け、エスカレーターでは手すりにつかまって放送に従いましょう。"
          }
        ],
        steps: {
          title: {
            ko: "출발 전 3분 점검",
            en: "A 3-minute pre-departure check",
            zh: "出发前3分钟检查",
            ja: "出発前の3分チェック"
          },
          items: [
            { ko: "목적지 방면(종착역 이름)을 메모해 둔다.", en: "Note the direction (terminal station name).", zh: "记下目的地方向（终点站名）。", ja: "目的地の方面（終点駅名）をメモする。" },
            { ko: "출구 번호와 엘리베이터 위치를 스크린샷으로 저장한다.", en: "Screenshot the exit number and elevator location.", zh: "截图保存出口编号和电梯位置。", ja: "出口番号とエレベーターの位置をスクショで保存する。" },
            { ko: "교통카드 잔액을 확인하고 충전한다.", en: "Check and top up your card balance.", zh: "确认交通卡余额并充值。", ja: "交通カードの残高を確認してチャージする。" }
          ]
        },
        warning: {
          title: { ko: "급행 주의", en: "Express warning", zh: "快车提示", ja: "急行に注意" },
          body: {
            ko: "급행·직통 열차는 정차역이 달라요. 탑승 전 전광판의 정차역을 꼭 확인하세요.",
            en: "Express and direct trains stop at different stations. Check the stops on the display before boarding.",
            zh: "快速、直达列车的停靠站不同。上车前请务必确认电子屏上的停靠站。",
            ja: "急行・直通列車は停車駅が異なります。乗る前に電光掲示板の停車駅を必ず確認してください。"
          }
        }
      },
      {
        heading: {
          ko: "막혔을 때의 대처법",
          en: "What to do when you get stuck",
          zh: "遇到困难时的应对",
          ja: "困ったときの対処法"
        },
        paragraphs: [
          {
            ko: "그래도 막혔을 때는 당황하지 말고 역무원이나 개찰구 옆 안내 인터폰을 이용하세요. 큰 역에는 역무실이 있고, 교통카드 오류나 환급 문제는 역무원이 도와줄 수 있어요. 분실물은 내린 직후 알려야 찾을 가능성이 높아요. 지하에서는 지도 앱 신호가 끊기기도 하니 환승 경로와 출구 번호를 미리 저장하고, 보조 배터리를 챙기면 안심이에요.",
            en: "If you still get stuck, stay calm and use station staff or the help intercom beside the gates. Large stations have staff offices, and staff can help with card errors or refunds. Report lost items right after getting off to improve the chance of recovery. Map signal can drop underground, so save your transfer route and exit number beforehand and carry a power bank.",
            zh: "如果还是遇到困难，请不要慌，可以找站务人员或闸机旁的求助对讲机。大站设有站务室，交通卡故障或退款问题可请站务人员协助。物品遗失要在下车后立即告知，找回的可能性更高。地下有时地图应用会没信号，请提前保存换乘路线和出口编号，并带上充电宝。",
            ja: "それでも困ったときは慌てず、駅員や改札脇のインターホンを利用しましょう。大きな駅には駅事務室があり、カードのエラーや払い戻しの相談にも対応してもらえます。忘れ物は降りた直後に伝えるほど見つかる可能性が高まります。地下では地図アプリの電波が途切れることがあるため、乗り換えルートと出口番号を事前に保存し、モバイルバッテリーも持っておくと安心です。"
          },
          {
            ko: "낯선 역에서는 표지를 구분해서 보세요. 출구 표지는 숫자로, 환승 표지는 호선 색깔과 번호로 표시돼요. 색과 번호를 먼저 확인하면 길을 덜 잃어요.",
            en: "In unfamiliar stations, tell the signs apart. Exit signs use numbers, while transfer signs use line colors and numbers. Checking color and number first keeps you from getting lost.",
            zh: "在陌生车站里，要学会区分标识。出口标识用数字表示，换乘标识则用线路颜色和编号。先看颜色和编号，就不容易迷路。",
            ja: "慣れない駅では案内表示を見分けましょう。出口の表示は数字、乗り換えの表示は路線の色と番号で示されます。色と番号を先に確認すれば、道に迷いにくくなります。"
          }
        ]
      }
    ],
    faq: [
      {
        question: {
          ko: "잘못된 방향으로 탔다면 요금을 또 내야 하나요?",
          en: "Do I pay again if I board the wrong direction?",
          zh: "坐反方向需要再付一次车费吗？",
          ja: "逆方向に乗ってしまったら、運賃をまた払うのですか？"
        },
        answer: {
          ko: "개찰구를 나가지 않고 반대편 승강장으로 건너가면 보통 추가 요금이 없어요. 다만 역 구조에 따라 다를 수 있으니 역무원에게 확인하세요.",
          en: "If you cross to the opposite platform without leaving the gates, there is usually no extra fare. Station layouts differ, so ask station staff if unsure.",
          zh: "如果不出闸机直接换到对面站台，通常不会额外收费。不同车站结构可能不同，不确定请询问站务人员。",
          ja: "改札を出ずに反対側ホームへ移れば、通常は追加運賃はかかりません。駅の構造によって異なることがあるので、不明なときは駅員に確認してください。"
        }
      }
    ],
    related: ["first-timer-mistakes", "fare-explained", "lines-1-9-rush-hour"],
    stations: ["서울역", "강남역", "홍대입구역", "명동역", "잠실역"],
    sources: [
      { label: "Seoul Metro", url: "https://www.seoulmetro.co.kr" },
      { label: "T-money", url: "https://www.t-money.co.kr" },
      { label: "K-SUB", url: "https://www.k-sub.com" }
    ]
  },
  {
    slug: "rainy-day-underground-links",
    icon: "train",
    title: {
      ko: "비 오는 날 우산 없이 이동 가능한 서울 지하철 지하상가·복합쇼핑몰 연결역 정리",
      en: "Staying dry in Seoul: subway stations linked to underground malls and shopping complexes",
      zh: "雨天不撑伞也能走：首尔地铁与地下商街、综合购物中心相连的车站整理",
      ja: "雨の日に傘なしで移動できる、ソウル地下鉄の地下街・複合商業施設直結駅まとめ"
    },
    description: {
      ko: "삼성·잠실·고속터미널·강남 등 지하철역에서 쇼핑몰과 지하상가로 바로 이어지는 역과 비 오는 날 동선 요령을 정리했어요.",
      en: "Stations such as Samseong, Jamsil, Express Bus Terminal and Gangnam connect directly to malls and underground arcades. Here are the links and routing tips for rainy days.",
      zh: "三成、蚕室、高速巴士客运站、江南等车站可直通商场和地下商街。本文整理这些连接站点及雨天的走法技巧。",
      ja: "三成・蚕室・高速ターミナル・江南など、駅から商業施設や地下街へ直結する駅と、雨の日の動線のコツをまとめました。"
    },
    answers: [
      {
        ko: "삼성역(코엑스), 잠실역(롯데월드몰), 고속터미널역(센트럴시티·지하상가), 을지로입구역(롯데백화점) 등은 지하로 이어져 우산 없이 이동하기 좋아요.",
        en: "Samseong (COEX), Jamsil (Lotte World Mall), Express Bus Terminal (Central City and the underground arcade) and Euljiro 1-ga (Lotte Department Store) connect underground, so you can stay dry.",
        zh: "三成站（COEX）、蚕室站（乐天世界购物中心）、高速巴士客运站站（Central City及地下商街）、乙支路入口站（乐天百货）等都有地下通道相连，雨天不用撑伞。",
        ja: "三成駅（COEX）、蚕室駅（ロッテワールドモール）、高速ターミナル駅（セントラルシティ・地下街）、乙支路入口駅（ロッテ百貨店）などは地下でつながっており、傘なしで移動しやすいです。"
      }
    ],
    sections: [
      {
        heading: {
          ko: "비 오는 날 동선의 기본 원칙",
          en: "Basic rules for rainy-day routes",
          zh: "雨天路线的基本原则",
          ja: "雨の日の動線の基本"
        },
        paragraphs: [
          {
            ko: "비 오는 날에는 지상으로 올라가는 횟수를 줄이는 것이 핵심이에요. 개찰구 안 환승으로 구간을 잇고, 목적지 건물이 지하로 연결된 역을 고르면 우산 없이도 이동할 수 있어요. 출구 번호만 보고 바로 지상으로 나가지 말고, 지하 안내도에서 “몰”, “백화점” 방면 표지를 먼저 찾아보세요. 지하 연결 통로의 형태와 출구는 공사나 개편으로 바뀔 수 있으니 현장 안내판을 우선하세요.",
            en: "The key on a rainy day is to go aboveground as little as possible. Link your trip with in-gate transfers and pick stations whose destination building connects underground. Don’t head up the first exit number you see; look for “mall” or “department store” signs on the underground map first. Connection layouts and exits can change with construction, so trust on-site signs first.",
            zh: "雨天的关键是尽量少上地面。先用闸机内换乘衔接路线，再选择目的地建筑有地下通道相连的车站，就可以不撑伞出行。不要只看出口编号就直接上地面，先在地下导览图上找“购物中心”“百货”方向的标识。地下通道的形态和出口可能因施工或改造而变化，请以现场指示牌为准。",
            ja: "雨の日は、地上へ出る回数をできるだけ減らすのがコツです。改札内の乗り換えで区間をつなぎ、目的の建物が地下でつながる駅を選べば、傘なしでも移動できます。出口番号だけを見てすぐ地上へ出ず、まず地下案内図で「モール」「百貨店」方面の表示を探しましょう。連絡通路の形や出口は工事や改修で変わることがあるため、現地の案内板を優先してください。"
          }
        ]
      },
      {
        heading: {
          ko: "지하로 이어지는 대표 역",
          en: "Key stations with underground links",
          zh: "具代表性的地下连通车站",
          ja: "地下でつながる代表的な駅"
        },
        paragraphs: [
          {
            ko: "아래는 이용자가 많은 연결역이에요. 같은 역 안에서도 출구와 개찰구 위치에 따라 연결 방식이 다르니 방문 전 역 페이지를 확인하세요.",
            en: "Below are popular stations with links. Even within one station, the connection depends on the exit and gate you use, so check the station page before visiting.",
            zh: "下面是客流较大的连通站点。同一车站内，连接方式也取决于所用出口和闸机位置，出发前请先查看车站页面。",
            ja: "以下は利用者の多い連絡駅です。同じ駅でも出口や改札の位置によって接続の仕方が異なるため、訪問前に駅ページを確認してください。"
          }
        ],
        table: {
          head: [
            { ko: "역(호선)", en: "Station (line)", zh: "车站（线路）", ja: "駅（路線）" },
            { ko: "이어지는 시설", en: "Connected facility", zh: "连通设施", ja: "接続施設" }
          ],
          rows: [
            [
              { ko: "삼성역(2호선)", en: "Samseong (Line 2)", zh: "三成站（2号线）", ja: "三成駅（2号線）" },
              { ko: "코엑스몰", en: "COEX Mall", zh: "COEX购物中心", ja: "COEXモール" }
            ],
            [
              { ko: "잠실역(2·8호선)", en: "Jamsil (Lines 2, 8)", zh: "蚕室站（2、8号线）", ja: "蚕室駅（2・8号線）" },
              { ko: "롯데월드몰·지하상가", en: "Lotte World Mall and arcade", zh: "乐天世界购物中心及地下商街", ja: "ロッテワールドモール・地下街" }
            ],
            [
              { ko: "고속터미널역(3·7·9호선)", en: "Express Bus Terminal (Lines 3, 7, 9)", zh: "高速巴士客运站站（3、7、9号线）", ja: "高速ターミナル駅（3・7・9号線）" },
              { ko: "센트럴시티·지하상가", en: "Central City and arcade", zh: "Central City及地下商街", ja: "セントラルシティ・地下街" }
            ],
            [
              { ko: "강남역(2호선·신분당선)", en: "Gangnam (Line 2, Shinbundang)", zh: "江南站（2号线、新盆唐线）", ja: "江南駅（2号線・新盆唐線）" },
              { ko: "강남역 지하쇼핑센터", en: "Gangnam underground shopping center", zh: "江南站地下购物中心", ja: "江南駅地下ショッピングセンター" }
            ],
            [
              { ko: "을지로입구역(2호선)", en: "Euljiro 1-ga (Line 2)", zh: "乙支路入口站（2号线）", ja: "乙支路入口駅（2号線）" },
              { ko: "롯데백화점 본점 방면", en: "Toward Lotte Dept. Store flagship", zh: "乐天百货总店方向", ja: "ロッテ百貨店本店方面" }
            ],
            [
              { ko: "영등포역(1호선)", en: "Yeongdeungpo (Line 1)", zh: "永登浦站（1号线）", ja: "永登浦駅（1号線）" },
              { ko: "타임스퀘어 방면", en: "Toward Times Square", zh: "Times Square方向", ja: "タイムズスクエア方面" }
            ],
            [
              { ko: "용산역(1호선·경의중앙선)", en: "Yongsan (Line 1, Gyeongui-Jungang)", zh: "龙山站（1号线、京义中央线）", ja: "龍山駅（1号線・京義中央線）" },
              { ko: "아이파크몰", en: "I’Park Mall", zh: "I'Park购物中心", ja: "アイパークモール" }
            ]
          ]
        }
      },
      {
        heading: {
          ko: "젖은 바닥·짐·영업시간 요령",
          en: "Tips on wet floors, luggage and hours",
          zh: "湿滑地面、行李与营业时间的技巧",
          ja: "濡れた床・荷物・営業時間のコツ"
        },
        paragraphs: [
          {
            ko: "지하 통로는 비에 젖은 바닥이 미끄러워요. 캐리어나 유모차는 엘리베이터를 우선하고, 접이식 우산은 비닐 커버나 가방에 넣어 바닥이 젖지 않게 하세요. 지하상가와 쇼핑몰은 지하철보다 일찍 닫는 곳이 많아 늦은 시간엔 통로가 막힐 수 있으니, 저녁 약속이라면 영업시간을 미리 확인하세요.",
            en: "Underground passages get slippery when wet. Use elevators with suitcases or strollers, and keep folded umbrellas in a plastic cover or bag so floors stay dry. Many arcades and malls close earlier than the subway, so passages may be shut late at night; check opening hours if you meet in the evening.",
            zh: "雨水带进地下通道会让地面变滑。带行李箱或婴儿车时请优先乘电梯，折叠伞要套上塑料袋或收进包里，避免弄湿地面。很多地下商街和购物中心比地铁关门更早，深夜通道可能封闭，晚上有约时请提前确认营业时间。",
            ja: "地下通路は雨で濡れた床が滑りやすくなります。スーツケースやベビーカーはエレベーターを優先し、折りたたみ傘はビニールカバーやバッグに入れて床を濡らさないようにしましょう。地下街やモールは地下鉄より早く閉まる所が多く、夜遅くは通路が閉鎖されることもあるので、夜の待ち合わせでは営業時間を確認してください。"
          }
        ],
        steps: {
          title: {
            ko: "우산 없이 이동하는 순서",
            en: "How to move without an umbrella",
            zh: "不撑伞的移动步骤",
            ja: "傘なしで移動する手順"
          },
          items: [
            { ko: "지도에서 목적지 건물의 지하 연결 여부를 확인한다.", en: "Check on the map whether the destination building has an underground link.", zh: "在地图上确认目的地建筑是否有地下连接。", ja: "地図で目的地の建物に地下連絡があるか確認する。" },
            { ko: "환승이 필요하면 개찰구 안 환승 경로를 고른다.", en: "If you must transfer, choose an in-gate transfer.", zh: "需要换乘时，选择闸机内换乘路线。", ja: "乗り換えが必要なら改札内で乗り換えるルートを選ぶ。" },
            { ko: "출구 번호보다 몰·백화점 방면 표지를 따라간다.", en: "Follow mall or department-store signs rather than exit numbers.", zh: "跟随购物中心、百货方向的标识，而不是只看出口编号。", ja: "出口番号よりモール・百貨店方面の表示に従う。" },
            { ko: "K-SUB 역 페이지에서 엘리베이터와 출구를 미리 본다.", en: "Preview elevators and exits on the K-SUB station page.", zh: "提前在K-SUB车站页面查看电梯和出口。", ja: "K-SUBの駅ページでエレベーターと出口を事前に見る。" }
          ]
        },
        warning: {
          title: { ko: "공사·폐점 주의", en: "Construction and closures", zh: "施工与关闭提示", ja: "工事・閉店に注意" },
          body: {
            ko: "연결 통로는 공사나 영업 종료로 막히거나 우회할 수 있어요. 현장 안내를 우선하세요.",
            en: "Links can be blocked or rerouted by construction or closing time. Follow on-site guidance first.",
            zh: "连通通道可能因施工或结束营业而封闭或绕行，请以现场指引为准。",
            ja: "連絡通路は工事や営業終了で通れなかったり迂回になることがあります。現地の案内を優先してください。"
          }
        }
      },
      {
        heading: {
          ko: "연결역별 이용 팁",
          en: "Tips for each linked station",
          zh: "各连通车站的使用技巧",
          ja: "連絡駅ごとの利用のコツ"
        },
        paragraphs: [
          {
            ko: "삼성역은 2호선 개찰구를 나와 지하로 이어지는 코엑스몰 방면 통로를 따라가면 돼요. 규모가 커서 구역을 헷갈리기 쉬우니 들어가기 전에 목적지 구역 이름을 정해 두세요. 잠실역은 롯데월드몰과 지하상가가 이어져 있어 환승 뒤에도 실내로 이동할 수 있지만, 출구에 따라 지상으로 나와야 할 수도 있으니 안내판을 확인하세요. 고속터미널역은 3·7·9호선이 만나 환승 통로가 길고, 센트럴시티와 지하상가 쪽은 주말에 사람이 많아 시간 여유가 필요해요. 강남역 지하쇼핑센터는 통로 폭이 좁은 곳이 있어 짐이 많다면 엘리베이터를 권해요.",
            en: "At Samseong, leave the Line 2 gates and follow the underground passage toward COEX Mall. It is huge and zones are easy to confuse, so decide your target zone before going in. Jamsil’s Lotte World Mall and underground arcade are linked, so you can stay indoors even after transferring, but some exits lead aboveground, so read the signs. Express Bus Terminal joins Lines 3, 7 and 9 with long transfer corridors, and the Central City and arcade side is busy on weekends, so allow extra time. Parts of the Gangnam underground shopping center are narrow, so take elevators with heavy bags.",
            zh: "三成站出2号线闸机后，沿着通往COEX购物中心方向的地下通道走即可。那里规模很大，容易搞混区域，进去前先确定好目的地区域名称。蚕室站的乐天世界购物中心与地下商街相连，换乘后也可以在室内移动，但有些出口需要走到地面，请留意指示牌。高速巴士客运站站是3、7、9号线交会处，换乘通道很长，通往Central City和地下商街一侧周末人很多，需要多留些时间。江南站地下购物中心有些地方通道较窄，行李多时建议乘坐电梯。",
            ja: "三成駅では、2号線の改札を出て、COEXモール方面へ続く地下通路をたどればOKです。規模が大きくエリアを取り違えやすいので、入る前に目的のエリア名を決めておきましょう。蚕室駅はロッテワールドモールと地下街がつながっていて、乗り換え後も屋内を移動できますが、出口によっては地上に出る場合があるので案内板を確認してください。高速ターミナル駅は3・7・9号線が交わり乗り換え通路が長く、セントラルシティや地下街側は週末に混雑するため時間に余裕を持ちましょう。江南駅の地下ショッピングセンターは幅の狭い場所があるので、荷物が多いときはエレベーターをおすすめします。"
          },
          {
            ko: "우천 시에는 방수 신발이나 여분의 양말, 우산용 비닐 커버를 챙기면 훨씬 쾌적해요. 에어컨이 강한 몰 안에서는 젖은 옷 때문에 추울 수 있으니 얇은 겉옷도 하나 있으면 좋아요.",
            en: "On rainy days, waterproof shoes, spare socks and a plastic umbrella cover make things far more comfortable. Air-conditioned malls can feel cold in wet clothes, so a thin layer helps.",
            zh: "下雨天带上防水鞋、备用袜子和雨伞塑料套，会舒适得多。冷气很强的商场里，湿衣服会让人觉得冷，所以备一件薄外套也不错。",
            ja: "雨の日は、防水の靴や替えの靴下、傘用のビニールカバーを持っていくとぐっと快適になります。冷房の効いたモール内では濡れた服で寒くなることがあるので、薄手の上着もあると安心です。"
          }
        ]
      }
    ],
    faq: [
      {
        question: {
          ko: "지하 연결이 되는 역은 항상 개찰구 안에서 이어지나요?",
          en: "Are underground links always reachable inside the gates?",
          zh: "地下连通一定在闸机内吗？",
          ja: "地下の連絡は常に改札内でつながっていますか？"
        },
        answer: {
          ko: "아니요. 많은 경우 개찰구를 나와 지하 통로로 이어져요. 다시 탈 때는 새로 개찰해야 하니 참고하세요.",
          en: "No. In many cases you exit the gates and then walk through the underground passage, so you tap in again when you return.",
          zh: "不一定。很多情况下需要先出闸机再走地下通道，返回乘车时要重新刷卡进站。",
          ja: "いいえ。多くの場合は改札を出てから地下通路を通ります。再び乗るときは改めて改札を通る必要があります。"
        }
      }
    ],
    related: ["rainy-day-routes", "smart-transfers", "tourist-mistakes-top7"],
    stations: ["삼성역", "잠실역", "고속터미널역", "강남역", "을지로입구역", "영등포역", "용산역"],
    sources: [
      { label: "Seoul Metro", url: "https://www.seoulmetro.co.kr" },
      { label: "K-SUB", url: "https://www.k-sub.com" }
    ]
  },
  {
    slug: "lines-1-9-rush-hour",
    icon: "train",
    title: {
      ko: "서울 지하철 1~9호선 노선별 특징과 출퇴근 혼잡 시간대 피하는 요령",
      en: "Seoul subway Lines 1–9: traits of each line and how to avoid rush hour",
      zh: "首尔地铁1~9号线特点及避开上下班高峰的技巧",
      ja: "ソウル地下鉄1~9号線の特徴と、通勤ラッシュを避けるコツ"
    },
    description: {
      ko: "1~9호선의 성격과 주요 정차 지역, 평일 출퇴근 혼잡 시간대와 덜 붐비는 칸·시간대를 고르는 방법을 정리했어요.",
      en: "A guide to the character and key areas of Lines 1–9, the weekday rush-hour windows, and how to choose calmer cars and times.",
      zh: "整理1~9号线的特点和主要经过区域、工作日高峰时段，以及如何选择较空的车厢和时间。",
      ja: "1~9号線の特徴と主な沿線エリア、平日のラッシュ時間帯、比較的空いている車両や時間帯の選び方をまとめました。"
    },
    answers: [
      {
        ko: "평일 출근은 대략 7~9시, 퇴근은 18~20시에 가장 붐벼요. 2호선과 9호선 급행 등 인기 구간은 이 시간을 피하고 끝 칸을 노리면 한결 편해요.",
        en: "Weekday crowds peak roughly 07:00–09:00 and 18:00–20:00. On popular stretches such as Line 2 and Line 9 Express, avoid those windows and try end cars for a calmer ride.",
        zh: "工作日早高峰大约在7~9点，晚高峰在18~20点。2号线和9号线快车等热门区段，避开这些时段并选择车头车尾车厢会舒服得多。",
        ja: "平日の混雑は朝7~9時ごろと夕方18~20時ごろがピークです。2号線や9号線急行などの人気区間は、この時間を避けて端の車両を狙うと楽になります。"
      }
    ],
    sections: [
      {
        heading: {
          ko: "노선별 특징 한눈에 보기",
          en: "Line-by-line overview",
          zh: "各线路特点一览",
          ja: "路線ごとの特徴一覧"
        },
        paragraphs: [
          {
            ko: "노선마다 성격이 달라서 목적지에 맞게 고르면 환승 횟수와 혼잡을 함께 줄일 수 있어요. 역 정보와 환승 칸은 K-SUB 역 페이지에서 확인하세요.",
            en: "Each line has its own character, so choosing by destination cuts both transfers and crowding. Check station details and transfer cars on K-SUB station pages.",
            zh: "每条线路性格不同，根据目的地来选择，可以同时减少换乘次数和拥挤程度。车站信息和换乘车厢请在K-SUB车站页面查看。",
            ja: "路線ごとに性格が違うため、目的地に合わせて選べば乗り換え回数も混雑も減らせます。駅情報や乗り換え車両はK-SUBの駅ページで確認してください。"
          }
        ],
        table: {
          head: [
            { ko: "호선", en: "Line", zh: "线路", ja: "路線" },
            { ko: "특징", en: "Character", zh: "特点", ja: "特徴" }
          ],
          rows: [
            [
              { ko: "1호선", en: "Line 1", zh: "1号线", ja: "1号線" },
              { ko: "가장 오래된 노선, 서울역·종로, 인천·수원 방면 장거리", en: "Oldest line; Seoul Station, Jongno, long runs to Incheon and Suwon", zh: "最老的线路，经首尔站、钟路，通往仁川、水原的长距离线路", ja: "最も古い路線。ソウル駅・鐘路、仁川・水原方面への長距離" }
            ],
            [
              { ko: "2호선", en: "Line 2", zh: "2号线", ja: "2号線" },
              { ko: "순환선, 강남·홍대·잠실 등 핵심 상권, 내선·외선 구분", en: "Loop line through Gangnam, Hongdae, Jamsil; inner and outer loops", zh: "环线，经江南、弘大、蚕室等核心商圈，分内环、外环", ja: "環状線。江南・弘大・蚕室など主要商業地、内回り・外回り" }
            ],
            [
              { ko: "3호선", en: "Line 3", zh: "3号线", ja: "3号線" },
              { ko: "경복궁·충무로·압구정·고속터미널", en: "Gyeongbokgung, Chungmuro, Apgujeong, Express Bus Terminal", zh: "景福宫、忠武路、狎鸥亭、高速巴士客运站", ja: "景福宮・忠武路・狎鴎亭・高速ターミナル" }
            ],
            [
              { ko: "4호선", en: "Line 4", zh: "4号线", ja: "4号線" },
              { ko: "혜화·동대문·명동·서울역·사당", en: "Hyehwa, Dongdaemun, Myeongdong, Seoul Station, Sadang", zh: "惠化、东大门、明洞、首尔站、舍堂", ja: "恵化・東大門・明洞・ソウル駅・舎堂" }
            ],
            [
              { ko: "5호선", en: "Line 5", zh: "5号线", ja: "5号線" },
              { ko: "광화문·여의도·김포공항을 잇는 동서 노선", en: "East–west line via Gwanghwamun, Yeouido, Gimpo Airport", zh: "经光化门、汝矣岛、金浦机场的东西向线路", ja: "光化門・汝矣島・金浦空港を結ぶ東西の路線" }
            ],
            [
              { ko: "6호선", en: "Line 6", zh: "6号线", ja: "6号線" },
              { ko: "이태원·합정, 상대적으로 한산한 편", en: "Itaewon, Hapjeong; relatively quiet", zh: "梨泰院、合井，相对较空", ja: "梨泰院・合井。比較的すいている" }
            ],
            [
              { ko: "7호선", en: "Line 7", zh: "7号线", ja: "7号線" },
              { ko: "건대입구·고속터미널, 강남을 지나는 긴 노선", en: "Long line via Konkuk Univ. and Express Bus Terminal", zh: "经建大入口、高速巴士客运站的长线路", ja: "建大入口・高速ターミナルを通る長い路線" }
            ],
            [
              { ko: "8호선", en: "Line 8", zh: "8号线", ja: "8号線" },
              { ko: "잠실·가락시장 등 동남권, 짧은 노선", en: "Short line in the southeast: Jamsil, Garak Market", zh: "位于东南部的短线，经蚕室、可乐市场", ja: "蚕室・可楽市場など南東部を走る短い路線" }
            ],
            [
              { ko: "9호선", en: "Line 9", zh: "9号线", ja: "9号線" },
              { ko: "급행·일반 병행, 여의도·고속터미널·김포공항", en: "Express and local service; Yeouido, Express Bus Terminal, Gimpo Airport", zh: "快车与普通车并行，经汝矣岛、高速巴士客运站、金浦机场", ja: "急行と各駅停車が並行。汝矣島・高速ターミナル・金浦空港" }
            ]
          ]
        }
      },
      {
        heading: {
          ko: "출퇴근 혼잡 시간대와 피하는 요령",
          en: "Rush-hour windows and how to avoid them",
          zh: "上下班高峰时段与避开技巧",
          ja: "通勤ラッシュの時間帯と避け方"
        },
        paragraphs: [
          {
            ko: "평일 아침에는 외곽에서 강남·여의도·광화문으로, 저녁에는 반대로 사람이 몰려요. 2호선 강남 일대와 9호선 급행처럼 알려진 혼잡 구간에서는 열차를 한두 대 보내는 것도 방법이에요. 환승 통로와 가까운 칸은 붐비고 양 끝 칸은 상대적으로 덜 붐비는 경우가 많아요. 큰 짐이 있다면 평일 7~9시와 18~20시는 피하세요.",
            en: "On weekday mornings crowds flow from the outskirts toward Gangnam, Yeouido and Gwanghwamun, and the reverse in the evening. On well-known crowded stretches such as Line 2 around Gangnam and Line 9 Express, letting one or two trains go can help. Cars near transfer passages tend to be packed, while end cars are often calmer. With big bags, avoid 07–09 and 18–20 on weekdays.",
            zh: "工作日早上，人流从外围涌向江南、汝矣岛、光化门，晚上则相反。在2号线江南一带和9号线快车这类以拥挤著称的区段，放行一两班列车也是办法。靠近换乘通道的车厢往往最挤，两端车厢则相对较松。如果带大件行李，请避开工作日7~9点和18~20点。",
            ja: "平日の朝は郊外から江南・汝矣島・光化門へ、夕方はその逆に人が集まります。2号線の江南周辺や9号線急行のように混雑で知られる区間では、列車を1~2本見送るのも手です。乗り換え通路に近い車両は混み、両端の車両は比較的空いていることが多いです。大きな荷物がある場合は、平日の7~9時と18~20時を避けましょう。"
          },
          {
            ko: "약속이 있다면 도착 시간에 10분 정도 여유를 두고, 급행이 있는 노선은 정차역을 확인해 불필요한 환승을 줄이세요. 가능하면 출근 시간 전인 7시 이전이나 9시 반 이후로 옮기면 훨씬 쾌적해요.",
            en: "If you have an appointment, build in about ten minutes of buffer, and on lines with express service check the stops to cut needless transfers. Shifting to before 07:00 or after 09:30 makes the ride much more comfortable.",
            zh: "如果有约，请给到达时间留出约10分钟的余量；有快车的线路要确认停靠站，减少不必要的换乘。尽量把出行时间调到7点前或9点半以后，会舒适得多。",
            ja: "約束がある場合は到着時間に10分ほど余裕を持たせ、急行のある路線は停車駅を確認して不要な乗り換えを減らしましょう。7時前か9時半以降にずらせば、ずっと快適です。"
          }
        ],
        steps: {
          title: {
            ko: "덜 붐비게 타는 3단계",
            en: "Three steps for a calmer ride",
            zh: "更舒适乘车的三步",
            ja: "空いている車両に乗る3ステップ"
          },
          items: [
            { ko: "출발 시각을 7시 이전 또는 9시 반 이후로 조정한다.", en: "Shift departure to before 07:00 or after 09:30.", zh: "把出发时间调到7点前或9点半后。", ja: "出発を7時前か9時半以降にずらす。" },
            { ko: "환승 통로에서 먼 끝 칸으로 이동해 탄다.", en: "Walk to an end car away from the transfer passage.", zh: "走到远离换乘通道的两端车厢上车。", ja: "乗り換え通路から遠い端の車両へ移動して乗る。" },
            { ko: "붐비면 한두 대 보내고 다음 열차를 탄다.", en: "If it is packed, let one or two trains pass.", zh: "太挤就放行一两班，乘下一班。", ja: "混んでいたら1~2本見送って次の列車に乗る。" }
          ]
        }
      },
      {
        heading: {
          ko: "노선별 이용 요령",
          en: "Line-specific riding tips",
          zh: "各线路乘车技巧",
          ja: "路線別の利用のコツ"
        },
        paragraphs: [
          {
            ko: "1호선은 급행과 일반 열차가 섞이고 외곽 구간은 지상으로 달려 지연이 생기기 쉬워요. 장거리라면 행선지와 급행 여부를 꼭 확인하세요. 2호선은 한 바퀴 도는 데 한 시간 반 이상 걸려서, 내선·외선을 잘못 타면 한참 돌아가야 해요. 3·4호선은 도심을 가로질러 관광지 접근이 좋고, 5호선은 광화문에서 여의도·김포공항까지 갈아타지 않고 닿아요. 6호선은 비교적 한산해 짐이 많을 때 유리하고, 7호선은 길어서 이동 시간이 길어요. 8호선은 짧지만 잠실·가락시장 이동에 편하고, 9호선은 목적지가 급행 정차역인지 먼저 확인하세요. 공항철도나 신분당선처럼 호선 번호가 없는 노선도 환승 때 함께 살펴보면 선택지가 넓어져요.",
            en: "Line 1 mixes express and local trains, and its outer sections run aboveground where delays are more likely. For long trips, check the destination and whether the train is express. Line 2 takes over an hour and a half to circle, so boarding the wrong inner/outer loop means a long detour. Lines 3 and 4 cut across the city center with good access to sights, and Line 5 runs from Gwanghwamun to Yeouido and Gimpo Airport without transfers. Line 6 is relatively quiet, which suits heavy luggage, while Line 7 is long with long ride times. Line 8 is short but handy for Jamsil and Garak Market. On Line 9, first check whether your stop is an express stop. Also look at lines without numbers, such as AREX and Shinbundang, when transferring to widen your options.",
            zh: "1号线快车与普通车混跑，外围区段在地面行驶，较容易延误。长途出行务必确认终点方向和是否为快车。2号线绕一圈要一个半小时以上，坐错内环、外环就要绕很久。3、4号线横穿市中心，前往景点很方便；5号线从光化门可直达汝矣岛和金浦机场，无需换乘。6号线相对较空，带大件行李时更有利；7号线线路长，乘车时间也长。8号线虽短，但去蚕室、可乐市场很方便。乘9号线时，请先确认目的地是否为快车停靠站。换乘时也可以看看机场铁路、新盆唐线等没有线路编号的线路，选择会更多。",
            ja: "1号線は急行と普通列車が混在し、郊外区間は地上を走るため遅延が起きやすいです。長距離の場合は行き先と急行かどうかを必ず確認しましょう。2号線は一周に1時間半以上かかるので、内回り・外回りを間違えると大きく遠回りになります。3・4号線は都心を横断し観光地へのアクセスが良く、5号線は光化門から汝矣島・金浦空港まで乗り換えなしで行けます。6号線は比較的すいているので荷物が多いときに有利で、7号線は長く乗車時間もかかります。8号線は短いものの、蚕室や可楽市場への移動に便利です。9号線は目的の駅が急行停車駅かをまず確認しましょう。空港鉄道や新盆唐線のように路線番号のない路線も乗り換え時に見ておくと、選択肢が広がります。"
          },
          {
            ko: "혼잡한 환승역에서는 계단과 에스컬레이터 앞이 병목이 돼요. 시간이 급하면 환승 통로에 가까운 칸을, 쾌적함이 우선이면 끝 칸을 고르세요.",
            en: "At crowded transfer stations, the foot of stairs and escalators becomes a bottleneck. Choose cars near the transfer passage if you are in a hurry, or end cars if comfort comes first.",
            zh: "在拥挤的换乘站，楼梯和扶梯入口处容易形成瓶颈。赶时间就选靠近换乘通道的车厢，更看重舒适度则选两端车厢。",
            ja: "混雑する乗換駅では、階段やエスカレーターの手前が混雑のボトルネックになります。急ぐなら乗り換え通路に近い車両、快適さを優先するなら端の車両を選びましょう。"
          }
        ]
      }
    ],
    faq: [
      {
        question: {
          ko: "주말에도 출퇴근처럼 붐비나요?",
          en: "Is it as crowded on weekends as on commutes?",
          zh: "周末也像上下班一样拥挤吗？",
          ja: "週末も通勤時間帯のように混みますか？"
        },
        answer: {
          ko: "주말에는 출퇴근 혼잡은 줄지만 홍대·강남·성수처럼 놀거리가 많은 지역은 오후와 저녁에 붐벼요.",
          en: "Commuter crowds ease on weekends, but entertainment areas such as Hongdae, Gangnam and Seongsu get busy in the afternoon and evening.",
          zh: "周末通勤拥挤会缓解，但弘大、江南、圣水等热门区域在下午和晚上仍然拥挤。",
          ja: "週末は通勤ラッシュは和らぎますが、弘大・江南・聖水など遊び場の多いエリアは午後と夜に混みます。"
        }
      }
    ],
    related: ["smart-transfers", "line9-express", "tourist-mistakes-top7"],
    stations: ["강남역", "홍대입구역", "잠실역", "고속터미널역", "서울역", "여의도역"],
    sources: [
      { label: "Seoul Metro", url: "https://www.seoulmetro.co.kr" },
      { label: "Korail", url: "https://www.letskorail.com" },
      { label: "K-SUB", url: "https://www.k-sub.com" }
    ]
  },
  {
    slug: "meetup-station-picker",
    icon: "train",
    title: {
      ko: "대학생·직장인 중간 약속역 정하기 기준 및 역세권 모임 장소 추천 가이드",
      en: "How students and office workers can pick a fair midpoint station, and where to meet",
      zh: "大学生与上班族如何选择折中的约会车站，以及站点周边聚会地推荐",
      ja: "大学生・会社員のための中間待ち合わせ駅の選び方と、駅周辺のおすすめ集合場所"
    },
    description: {
      ko: "거리가 아닌 이동 시간 기준으로 중간역을 고르는 방법과 환승 편의·막차·출구 약속 장소를 고려한 역세권 추천을 담았어요.",
      en: "Choose a midpoint by travel time instead of distance, with picks that weigh transfer convenience, last trains and exit-based meeting spots.",
      zh: "介绍以行程时间而非距离来选折中车站的方法，并结合换乘便利、末班车和出口集合点给出站点推荐。",
      ja: "距離ではなく所要時間で中間駅を選ぶ方法と、乗り換えの便・終電・出口での待ち合わせを考えた駅周辺のおすすめを紹介します。"
    },
    answers: [
      {
        ko: "거리가 아니라 각자의 이동 시간 차이가 10분 안팎인 역을 고르세요. 환승이 한 번 이하이고 막차가 늦은 큰 환승역이 안전해요.",
        en: "Pick a station where everyone’s travel time differs by about ten minutes, not by distance. A major interchange with at most one transfer and a late last train is safest.",
        zh: "要按每个人的行程时间差在10分钟左右来选站，而不是按距离。换乘不超过一次、末班车较晚的大型换乘站最稳妥。",
        ja: "距離ではなく、全員の所要時間の差が10分前後になる駅を選びましょう。乗り換えが1回以内で終電が遅い大きな乗換駅が安心です。"
      }
    ],
    sections: [
      {
        heading: {
          ko: "중간역을 정하는 네 가지 기준",
          en: "Four criteria for a midpoint station",
          zh: "选择折中车站的四个标准",
          ja: "中間駅を決める4つの基準"
        },
        paragraphs: [
          {
            ko: "첫째, 지도상 가운데가 아니라 소요 시간으로 균형을 맞추세요. 각자 출발역에서 후보역까지 걸리는 시간을 적어 보고 차이가 10분 안팎이면 공평해요. 둘째, 환승은 한 번 이하가 좋아요. 환승이 많으면 지연 위험이 커져요. 셋째, 귀가를 보세요. 모임이 길어질 수 있는 직장인과 대학생은 막차와 심야 이동 수단이 많은 역이 안전해요. 넷째, 약속 장소는 출구 번호와 건물 이름으로 정하세요. “역 앞”은 출구가 많아 엇갈리기 쉬워요.",
            en: "First, balance by travel time, not by the middle of the map. Write down each person’s time to candidate stations; if the gap is around ten minutes, it is fair. Second, keep transfers to one or none, since more transfers add delay risk. Third, consider the trip home: for office workers and students whose meetups run long, pick stations with later last trains and more late-night options. Fourth, set the spot by exit number and building name. “In front of the station” leads to people missing each other because of the many exits.",
            zh: "第一，按行程时间而不是地图上的中点来平衡。写下每个人从出发站到候选站的时间，差距在10分钟左右就算公平。第二，换乘最好不超过一次，换乘越多，延误风险越大。第三，要考虑回家：聚会可能拖得很晚的上班族和大学生，应选择末班车较晚、深夜交通选择多的车站。第四，集合地点用出口编号和建筑名称来约定。“站前”因出口很多，很容易错过。",
            ja: "1つ目は、地図上の真ん中ではなく所要時間でバランスを取ることです。各自の出発駅から候補駅までの時間を書き出し、差が10分前後なら公平です。2つ目は乗り換えを1回以下にすること。乗り換えが多いと遅延のリスクが増えます。3つ目は帰りの足です。集まりが長引きがちな会社員や大学生は、終電が遅く深夜の移動手段が多い駅が安心です。4つ目は、待ち合わせ場所を出口番号と建物名で決めること。「駅前」は出口が多くてすれ違いやすいです。"
          }
        ]
      },
      {
        heading: {
          ko: "상황별 추천 역세권",
          en: "Recommended station areas by situation",
          zh: "按情境推荐的站点商圈",
          ja: "シーン別のおすすめ駅周辺"
        },
        paragraphs: [
          {
            ko: "아래 역은 여러 노선이 만나 어디서든 접근하기 쉬운 곳이에요. 영업 정보와 주변 시설은 변할 수 있으니 방문 전 확인하세요.",
            en: "These stations sit where several lines meet, so they are easy to reach from most places. Business details and nearby facilities change, so check before you go.",
            zh: "下面这些车站是多条线路的交会点，从各处都容易到达。营业信息和周边设施可能变化，出发前请确认。",
            ja: "以下の駅は複数路線が交わり、どこからでもアクセスしやすい場所です。営業情報や周辺施設は変わることがあるため、訪問前に確認してください。"
          }
        ],
        table: {
          head: [
            { ko: "상황", en: "Situation", zh: "情境", ja: "シーン" },
            { ko: "추천 역", en: "Pick", zh: "推荐站", ja: "おすすめ駅" }
          ],
          rows: [
            [
              { ko: "여러 호선 이용자가 한 번에 만남", en: "People on different lines", zh: "使用不同线路的人", ja: "異なる路線を使う人どうし" },
              { ko: "종로3가(1·3·5), 왕십리(2·5 등)", en: "Jongno 3-ga (1, 3, 5), Wangsimni (2, 5, etc.)", zh: "钟路3街（1、3、5号线）、往十里（2、5号线等）", ja: "鐘路3街（1・3・5）、往十里（2・5ほか）" }
            ],
            [
              { ko: "남서·강남권 직장인 모임", en: "Office workers, southwest and Gangnam", zh: "西南部与江南圈上班族聚会", ja: "南西部・江南圏の会社員の集まり" },
              { ko: "사당(2·4), 교대(2·3)", en: "Sadang (2, 4), Seoul Nat’l Univ. of Education (2, 3)", zh: "舍堂（2、4号线）、教大（2、3号线）", ja: "舎堂（2・4）、教大（2・3）" }
            ],
            [
              { ko: "대학생 모임, 가성비 식사", en: "Student meetups, budget meals", zh: "大学生聚会、高性价比用餐", ja: "大学生の集まり、コスパ重視の食事" },
              { ko: "건대입구(2·7), 신촌, 합정(2·6)", en: "Konkuk Univ. (2, 7), Sinchon, Hapjeong (2, 6)", zh: "建大入口（2、7号线）、新村、合井（2、6号线）", ja: "建大入口（2・7）、新村、合井（2・6）" }
            ],
            [
              { ko: "퇴근 후 저녁·막차 중시", en: "After-work dinner, last trains matter", zh: "下班后晚餐、重视末班车", ja: "仕事帰りの夕食・終電重視" },
              { ko: "강남, 선릉, 종각", en: "Gangnam, Seolleung, Jonggak", zh: "江南、宣陵、钟阁", ja: "江南、宣陵、鍾閣" }
            ]
          ]
        }
      },
      {
        heading: {
          ko: "후보 고르는 순서와 약속 장소 팁",
          en: "Order of choosing and meeting-spot tips",
          zh: "筛选顺序与集合点技巧",
          ja: "候補の絞り方と待ち合わせのコツ"
        },
        paragraphs: [
          {
            ko: "비 오는 날이나 인원이 많을 때는 개찰구 안 시설이나 지하 연결 통로 근처를 약속 장소로 잡으면 편해요. 늦는 사람이 있을 때를 대비해 예비 장소도 하나 정해 두세요.",
            en: "On rainy days or with a big group, meeting near inside-gate facilities or an underground passage is easier. Agree on a backup spot too, in case someone is late.",
            zh: "雨天或人多时，把集合点选在闸机内设施或地下通道附近会更方便。再约定一个备用地点，以防有人迟到。",
            ja: "雨の日や人数が多いときは、改札内の施設や地下連絡通路の近くを待ち合わせ場所にすると楽です。遅れる人に備えて予備の場所も決めておきましょう。"
          }
        ],
        steps: {
          title: {
            ko: "중간역 정하는 순서",
            en: "How to settle on a midpoint",
            zh: "确定折中车站的步骤",
            ja: "中間駅を決める手順"
          },
          items: [
            { ko: "각자 출발역에서 후보 2~3곳까지 소요 시간을 적는다.", en: "Each person lists travel times to two or three candidates.", zh: "每个人写下从出发站到2~3个候选站的时间。", ja: "各自の出発駅から候補2~3駅までの所要時間を書き出す。" },
            { ko: "시간 차이가 가장 작고 환승이 적은 역을 고른다.", en: "Choose the one with the smallest gap and fewest transfers.", zh: "选出时间差最小、换乘最少的车站。", ja: "時間差が最も小さく乗り換えが少ない駅を選ぶ。" },
            { ko: "K-SUB 역 페이지에서 출구와 막차를 확인한다.", en: "Check exits and last trains on the K-SUB station page.", zh: "在K-SUB车站页面确认出口和末班车。", ja: "K-SUBの駅ページで出口と終電を確認する。" },
            { ko: "출구 번호와 건물 이름으로 약속 장소를 공유한다.", en: "Share the spot by exit number and building name.", zh: "用出口编号和建筑名称共享集合地点。", ja: "出口番号と建物名で待ち合わせ場所を共有する。" }
          ]
        }
      },
      {
        heading: {
          ko: "역세권 모임 장소 고르는 팁",
          en: "Tips for choosing a meetup spot near the station",
          zh: "站点周边聚会地的选择技巧",
          ja: "駅周辺の集合場所を選ぶコツ"
        },
        paragraphs: [
          {
            ko: "역세권 모임은 식당가 밀도, 소음 수준, 예약 가능 여부를 함께 보세요. 홍대·강남처럼 사람이 몰리는 곳은 금요일 저녁 대기가 길어 미리 예약하는 편이 좋고, 조용히 대화하려면 큰길에서 한두 블록 떨어진 골목을 고르세요. 직장인은 퇴근 시각이 엇갈리므로 가장 늦게 도착하는 사람을 기준으로 약속 시각을 잡아야 해요. 인원이 5명을 넘으면 단체석이 있는 식당을 미리 찾고, 이차 장소는 같은 역세권에서 걸어갈 수 있는 곳으로 정해 두세요.",
            en: "For station-area meetups, weigh restaurant density, noise level and whether you can reserve. Busy places like Hongdae and Gangnam have long Friday-evening waits, so book ahead, and for quiet conversation choose side streets a block or two off the main road. Office workers leave at different times, so set the time around whoever arrives last. With more than five people, find a restaurant with group seating in advance, and pick a second venue within walking distance in the same station area.",
            zh: "选择站点周边聚会地时，要同时看餐饮密度、噪音程度和能否预约。弘大、江南这类人多的地方，周五晚上排队很久，最好提前预订；想安静聊天，可以选离大路一两个街区的小巷。上班族下班时间不一，约定时间要以最晚到达的人为准。超过5人时，提前找有团体座位的餐厅，第二场地点也选在同一站点周边步行可达之处。",
            ja: "駅周辺で集まるときは、飲食店の密度、騒がしさ、予約の可否をあわせて見ましょう。弘大・江南のように人が集まる場所は金曜夜の待ち時間が長いので事前予約がおすすめで、静かに話したいなら大通りから1~2ブロック離れた路地を選びます。会社員は退勤時間がバラバラなので、いちばん遅く着く人を基準に時間を決めましょう。人数が5人を超えるときは団体席のある店を先に探し、二次会は同じ駅周辺で歩いて行ける場所にしておくと便利です。"
          },
          {
            ko: "귀가할 때는 환승 없이 가는 사람부터 먼저 보내고, 막차가 가까운 사람의 시간을 우선 배려하세요. 부모님이나 어르신이 함께라면 엘리베이터 출구가 있는 역이 좋고, 짐이 많다면 K-SUB 역 페이지로 화장실·보관함 위치를 확인해 두세요.",
            en: "When heading home, let people without transfers go first and prioritize whoever is nearest to their last train. If parents or older relatives join, choose stations with elevator exits, and with heavy bags check restroom and locker locations on the K-SUB station page.",
            zh: "回家时，让不用换乘的人先走，并优先照顾离末班车最近的人。如果有父母或长辈同行，选有电梯出口的车站更好；带的行李多，可在K-SUB车站页面查看洗手间和储物柜位置。",
            ja: "帰りは乗り換えなしの人から先に送り出し、終電が近い人の時間を優先して配慮しましょう。親や年配の方が一緒ならエレベーター出口のある駅が望ましく、荷物が多い場合はK-SUBの駅ページでトイレやロッカーの位置を確認しておくと安心です。"
          }
        ]
      }
    ],
    faq: [
      {
        question: {
          ko: "세 명 이상일 때도 같은 방법을 쓰나요?",
          en: "Does the same method work for three or more people?",
          zh: "三人以上也用同样的方法吗？",
          ja: "3人以上でも同じ方法でいいですか？"
        },
        answer: {
          ko: "네. 가장 먼 사람의 이동 시간을 기준으로 후보를 줄이고, 나머지 사람과의 차이를 비교하면 돼요.",
          en: "Yes. Narrow candidates using the farthest person’s travel time, then compare the gap with everyone else.",
          zh: "可以。以最远那个人的行程时间为基准缩小候选范围，再比较与其他人的差距。",
          ja: "はい。いちばん遠い人の所要時間を基準に候補を絞り、ほかの人との差を比べます。"
        }
      }
    ],
    related: ["smart-transfers", "late-night-last-train", "lines-1-9-rush-hour"],
    stations: ["종로3가역", "왕십리역", "사당역", "교대역", "건대입구역", "합정역", "강남역"],
    sources: [
      { label: "Seoul Metro", url: "https://www.seoulmetro.co.kr" },
      { label: "K-SUB", url: "https://www.k-sub.com" }
    ]
  },
  {
    slug: "ksub-web-app-tips",
    icon: "train",
    title: {
      ko: "K-SUB 서울 지하철 꿀정보 웹과 안드로이드 앱 200% 활용하는 법",
      en: "Getting the most out of the K-SUB Seoul subway web guide and Android app",
      zh: "充分利用K-SUB首尔地铁实用信息网站与安卓应用的方法",
      ja: "K-SUBソウル地下鉄お役立ち情報のウェブとAndroidアプリを使いこなす方法"
    },
    description: {
      ko: "www.k-sub.com의 다국어 가이드와 역 페이지(출구·화장실·보관함·엘리베이터), Google Play 앱(com.ksub.app)의 도착 알림을 쓰는 순서를 안내해요.",
      en: "How to use the multilingual guides and station pages (exits, restrooms, lockers, elevators) at www.k-sub.com, and the arrival alerts in the Google Play app (com.ksub.app).",
      zh: "介绍如何使用www.k-sub.com的多语言指南与车站页面（出口、洗手间、储物柜、电梯），以及Google Play应用（com.ksub.app）的到站提醒。",
      ja: "www.k-sub.comの多言語ガイドや駅ページ（出口・トイレ・ロッカー・エレベーター）、Google Playアプリ（com.ksub.app）の到着通知の使い方を案内します。"
    },
    answers: [
      {
        ko: "출발 전에는 www.k-sub.com에서 가이드와 역 페이지로 출구·화장실·보관함·엘리베이터를 확인하고, 이동 중에는 Google Play의 K-SUB 앱(com.ksub.app) 도착 알림을 켜 두세요.",
        en: "Before you leave, check guides and station pages at www.k-sub.com for exits, restrooms, lockers and elevators; while riding, turn on arrival alerts in the K-SUB app (com.ksub.app) from Google Play.",
        zh: "出发前，在www.k-sub.com查看指南和车站页面，了解出口、洗手间、储物柜和电梯；乘车时，请开启Google Play上K-SUB应用（com.ksub.app）的到站提醒。",
        ja: "出発前にwww.k-sub.comのガイドと駅ページで出口・トイレ・ロッカー・エレベーターを確認し、移動中はGoogle PlayのK-SUBアプリ（com.ksub.app）の到着通知をオンにしましょう。"
      }
    ],
    sections: [
      {
        heading: {
          ko: "웹(www.k-sub.com)에서 할 수 있는 일",
          en: "What you can do on the web (www.k-sub.com)",
          zh: "在网站（www.k-sub.com）上能做什么",
          ja: "ウェブ（www.k-sub.com）でできること"
        },
        paragraphs: [
          {
            ko: "www.k-sub.com은 한국어·영어·중국어·일본어 가이드를 제공해서 여행 전 계획을 세우기 좋아요. 막차, 환승, 요금, 비 오는 날 동선 같은 주제별 글을 읽으면 지하철 이용 흐름을 한눈에 잡을 수 있어요. 역 페이지에서는 출구, 화장실, 보관함, 엘리베이터 정보를 볼 수 있어서 캐리어를 든 여행자나 유모차 이용자가 동선을 미리 세우는 데 도움이 돼요. 지하에서는 신호가 약할 수 있으니 중요한 역 페이지는 출발 전에 스크린샷으로 저장해 두세요.",
            en: "www.k-sub.com offers guides in Korean, English, Chinese and Japanese, which makes pre-trip planning easy. Topic articles on last trains, transfers, fares and rainy-day routes give you the overall flow of using the subway. Station pages show exits, restrooms, lockers and elevators, helping travelers with suitcases or strollers plan their path ahead. Signal can be weak underground, so save key station pages as screenshots before you leave.",
            zh: "www.k-sub.com提供韩、英、中、日四种语言的指南，很适合出行前做计划。阅读末班车、换乘、票价、雨天路线等专题文章，就能快速掌握乘坐地铁的整体流程。车站页面提供出口、洗手间、储物柜和电梯信息，方便带行李箱或婴儿车的旅客提前规划路线。地下信号可能较弱，请在出发前把重要的车站页面截图保存。",
            ja: "www.k-sub.comは韓国語・英語・中国語・日本語のガイドを提供しており、旅行前の計画に便利です。終電、乗り換え、運賃、雨の日の動線などのテーマ別記事を読めば、地下鉄利用の全体像がつかめます。駅ページでは出口、トイレ、ロッカー、エレベーターの情報が見られ、スーツケースやベビーカーを使う人が動線を事前に立てるのに役立ちます。地下では電波が弱いことがあるので、大事な駅ページは出発前にスクリーンショットで保存しておきましょう。"
          }
        ]
      },
      {
        heading: {
          ko: "안드로이드 앱 도착 알림 쓰는 법",
          en: "Using arrival alerts in the Android app",
          zh: "使用安卓应用到站提醒的方法",
          ja: "Androidアプリの到着通知の使い方"
        },
        paragraphs: [
          {
            ko: "Google Play에서 K-SUB 앱(패키지 com.ksub.app)을 설치하면 도착 알림을 쓸 수 있어요. 내릴 역을 정하고 알림을 켜면 앱이 위치를 바탕으로 하차 시점을 알려 줘서, 졸음이 오는 퇴근길이나 낯선 노선에서 도움이 돼요. 위치는 기기에서만 사용되고 서버에 저장되지 않는다고 개인정보 안내에 밝혀 두었어요. 알림이 켜져 있는 동안에는 진행 중 알림이 표시되고, 알림을 끄거나 도착하면 추적이 멈춰요.",
            en: "Install the K-SUB app (package com.ksub.app) from Google Play to use arrival alerts. Choose your stop and turn the alert on, and the app uses your location to tell you when to get off, which helps on sleepy commutes or unfamiliar lines. Our privacy notice states that location is used only on your device and is not stored on our servers. While an alert is on, an ongoing notification is shown, and tracking stops when you switch it off or arrive.",
            zh: "在Google Play安装K-SUB应用（包名com.ksub.app）即可使用到站提醒。选好下车站并开启提醒后，应用会根据位置提示下车时机，对犯困的下班路上或不熟悉的线路很有帮助。隐私说明中写明，位置信息仅在设备上使用，不会存储到服务器。提醒开启期间会显示持续通知，关闭提醒或到站后即停止追踪。",
            ja: "Google PlayからK-SUBアプリ（パッケージ com.ksub.app）をインストールすると、到着通知が使えます。降りる駅を選んで通知をオンにすると、アプリが位置情報をもとに降車のタイミングを知らせてくれるので、眠くなりがちな帰り道や慣れない路線で役立ちます。位置情報は端末内でのみ使われ、サーバーには保存されないとプライバシー案内に記載しています。通知がオンの間は継続通知が表示され、オフにするか到着すると追跡は止まります。"
          }
        ],
        steps: {
          title: {
            ko: "여행 단계별 활용 순서",
            en: "Using K-SUB step by step",
            zh: "按行程阶段使用",
            ja: "旅の段階別の使い方"
          },
          items: [
            { ko: "출발 전 웹에서 가이드를 읽고 주요 역 페이지를 저장한다.", en: "Before leaving, read guides on the web and save key station pages.", zh: "出发前在网站阅读指南并保存主要车站页面。", ja: "出発前にウェブでガイドを読み、主要な駅ページを保存する。" },
            { ko: "Google Play에서 앱을 설치하고 위치·알림 권한을 확인한다.", en: "Install the app from Google Play and check location and notification permissions.", zh: "从Google Play安装应用，并确认位置和通知权限。", ja: "Google Playでアプリをインストールし、位置情報と通知の権限を確認する。" },
            { ko: "탑승 후 내릴 역을 정하고 도착 알림을 켠다.", en: "After boarding, pick your stop and turn on the arrival alert.", zh: "上车后选好下车站并开启到站提醒。", ja: "乗車後に降りる駅を選んで到着通知をオンにする。" }
          ]
        },
        warning: {
          title: { ko: "알림은 보조 수단", en: "Alerts are a backup", zh: "提醒仅为辅助", ja: "通知は補助手段" },
          body: {
            ko: "지하 신호나 기기 배터리 설정에 따라 알림이 늦거나 안 올 수 있어요. 안내 방송과 전광판을 함께 확인하세요.",
            en: "Underground signal or battery settings can delay or block alerts. Keep checking announcements and the display too.",
            zh: "受地下信号或设备电池设置影响，提醒可能延迟或收不到。请同时留意广播和电子屏。",
            ja: "地下の電波や端末のバッテリー設定によって、通知が遅れたり届かないことがあります。放送や電光掲示板も併せて確認してください。"
          }
        }
      },
      {
        heading: {
          ko: "역 페이지·가이드 활용 팁",
          en: "Tips for station pages and guides",
          zh: "车站页面与指南的使用技巧",
          ja: "駅ページとガイドの活用のコツ"
        },
        paragraphs: [
          {
            ko: "역 페이지는 목적에 따라 읽는 순서가 있어요. 처음 가는 큰 역이라면 출구 정보를 먼저 보고 목적지에 가까운 번호를 정한 뒤, 엘리베이터와 화장실 위치를 확인하세요. 짐이 많다면 보관함 정보를 보고 개찰구 안팎 중 어느 쪽인지 체크해요. 밤에 이동한다면 막차 가이드를, 비 오는 날이라면 지하 연결 가이드를 열어 보세요. 정보는 시기에 따라 바뀔 수 있으니 운영 시간과 요금은 공식 안내와 함께 확인하는 것이 안전해요.",
            en: "Station pages work best when read in order of purpose. For a big station you have never visited, check exit information first, pick the number closest to your destination, then look up elevators and restrooms. With heavy luggage, read the locker information and note whether it is inside or outside the gates. If you travel at night, open the last-train guide; on rainy days, the underground-link guide. Information can change over time, so confirm hours and fares with official notices as well.",
            zh: "车站页面可以按目的来安排阅读顺序。第一次去的大站，先看出口信息，选定离目的地最近的编号，再确认电梯和洗手间位置。行李多的话，查看储物柜信息，并留意它在闸机内还是闸机外。夜间出行就打开末班车指南，雨天则查看地下连通指南。信息会随时间变化，运营时间和票价请同时以官方公告为准。",
            ja: "駅ページは目的に合わせて読む順番があります。初めて行く大きな駅なら、まず出口情報を見て目的地に近い番号を決め、そのあとエレベーターとトイレの位置を確認しましょう。荷物が多いならロッカーの情報を見て、改札の内側か外側かをチェックします。夜に移動するなら終電ガイド、雨の日なら地下連絡のガイドを開いてみてください。情報は時期によって変わることがあるため、運行時間や運賃は公式の案内もあわせて確認すると安全です。"
          },
          {
            ko: "앱을 쓸 때는 위치 권한과 알림 권한을 허용하고, 기기의 배터리 절약 설정이 앱 동작을 막지 않는지 확인하세요. 한국어가 어려운 동행에게는 해당 언어로 가이드를 열어 공유하고, 잘못된 정보를 발견하면 웹의 문의 페이지로 알려 주세요.",
            en: "When using the app, allow location and notification permissions and make sure your device’s battery-saving settings do not block it. For companions who find Korean hard, open the guide in their language and share it, and if you spot incorrect information, tell us through the contact page on the web.",
            zh: "使用应用时，请允许位置和通知权限，并确认设备的省电设置不会阻止应用运行。对看不懂韩语的同伴，可以用对应语言打开指南并分享给他们；如果发现错误信息，请通过网站的联系页面告知我们。",
            ja: "アプリを使うときは、位置情報と通知の権限を許可し、端末の省電力設定がアプリの動作を妨げていないか確認しましょう。韓国語が難しい同行者には、その言語でガイドを開いて共有し、誤った情報を見つけたらウェブのお問い合わせページから知らせてください。"
          }
        ]
      }
    ],
    faq: [
      {
        question: {
          ko: "iPhone에서도 앱을 쓸 수 있나요?",
          en: "Can I use the app on iPhone?",
          zh: "iPhone上能使用该应用吗？",
          ja: "iPhoneでもアプリを使えますか？"
        },
        answer: {
          ko: "현재 안내된 앱은 Google Play의 안드로이드 앱이에요. 그 외 기기에서는 웹(www.k-sub.com)을 이용해 주세요.",
          en: "The app described here is the Android app on Google Play. On other devices, please use the web version at www.k-sub.com.",
          zh: "这里介绍的应用是Google Play上的安卓应用。其他设备请使用网站www.k-sub.com。",
          ja: "ここで案内しているアプリはGoogle PlayのAndroidアプリです。それ以外の端末ではウェブ（www.k-sub.com）をご利用ください。"
        }
      }
    ],
    related: ["tourist-mistakes-top7", "rainy-day-underground-links", "late-night-last-train"],
    stations: ["서울역", "강남역", "홍대입구역", "명동역", "김포공항역"],
    sources: [
      { label: "K-SUB", url: "https://www.k-sub.com" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.ksub.app" }
    ]
  }
] as const;
