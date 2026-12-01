/** Long-form AdSense/recovery guides (paired with the original four seed articles). */
export const GUIDE_ARTICLES_DEEP = [
  {
    slug: "late-night-last-train",
    icon: "train",
    title: {
      ko: "서울 지하철 막차·심야 이용 완전 가이드",
      en: "Seoul subway last trains and late-night riding",
      zh: "Seoul subway last trains and late-night riding",
      ja: "Seoul subway last trains and late-night riding"
    },
    description: {
      ko: "막차 시간 확인법, 심야 환승 함정, 공항·숙소별 대안까지 정리한 실전 야간 이동 가이드.",
      en: "How to check last trains, avoid late transfer traps, and recover when you miss the subway at night.",
      zh: "How to check last trains, avoid late transfer traps, and recover when you miss the subway at night.",
      ja: "How to check last trains, avoid late transfer traps, and recover when you miss the subway at night."
    },
    sections: [
      {
        heading: {
          ko: "막차는 왜 역마다 다른가",
          en: "Why last-train times differ by station",
          zh: "Why last-train times differ by station",
          ja: "Why last-train times differ by station"
        },
        paragraphs: [
          {
            ko: "서울·수도권 전철은 노선·행선·평일/주말에 따라 막차 시각이 달라요. “자정에 끊긴다”는 말은 대략적인 감각일 뿐, 같은 노선이라도 외곽으로 갈수록 더 일찍 끊기고 도심 환승역은 조금 더 늦게까지 있어요. 여행 전날 밤에 숙소 근처 역의 막차를 K-SUB 역 페이지나 공식 앱에서 확인하는 습관이 가장 안전해요. 행선이 여러 개인 역은 전광판의 방면 표시까지 같이 보세요.",
            en: "Last trains on Seoul’s network vary by line, destination and weekday/weekend. “It stops around midnight” is only a rough rule: outer stations finish earlier, while central transfer hubs often run later. The safest habit is checking your hotel station’s last departure the night before on K-SUB or an official app. At multi-destination stations, also read the direction boards.",
            zh: "Last trains on Seoul’s network vary by line, destination and weekday/weekend. “It stops around midnight” is only a rough rule: outer stations finish earlier, while central transfer hubs often run later. The safest habit is checking your hotel station’s last departure the night before on K-SUB or an official app. At multi-destination stations, also read the direction boards.",
            ja: "Last trains on Seoul’s network vary by line, destination and weekday/weekend. “It stops around midnight” is only a rough rule: outer stations finish earlier, while central transfer hubs often run later. The safest habit is checking your hotel station’s last departure the night before on K-SUB or an official app. At multi-destination stations, also read the direction boards."
          },
          {
            ko: "공항철도·9호선 급행·신분당선처럼 별도 운영 구간은 일반 2·4호선과 막차 패턴이 완전히 달라요. 환승이 필요한 여정이면 “첫 열차의 막차”가 아니라 “갈아탈 열차의 막차”까지 맞춰야 해요. K-SUB 경로 가이드에서 환승역을 열어 시설과 동선을 미리 보면 심야에 헤매는 시간을 줄일 수 있어요. 특히 서울역처럼 층고가 깊은 환승은 도보만으로도 수 분이 더 들어가니, 표상 막차보다 5–10분 여유를 두는 것이 현실적입니다.",
            en: "AREX, Line 9 express and the Shinbundang Line keep their own schedules. If your trip needs a transfer, match the last train of the connecting service—not only the first leg. Opening the transfer station on K-SUB beforehand cuts the minutes you lose wandering after dark. Deep hubs like Seoul Station add walking minutes—leave a 5–10 minute buffer beyond the printed last train.",
            zh: "AREX, Line 9 express and the Shinbundang Line keep their own schedules. If your trip needs a transfer, match the last train of the connecting service—not only the first leg. Opening the transfer station on K-SUB beforehand cuts the minutes you lose wandering after dark. Deep hubs like Seoul Station add walking minutes—leave a 5–10 minute buffer beyond the printed last train.",
            ja: "AREX, Line 9 express and the Shinbundang Line keep their own schedules. If your trip needs a transfer, match the last train of the connecting service—not only the first leg. Opening the transfer station on K-SUB beforehand cuts the minutes you lose wandering after dark. Deep hubs like Seoul Station add walking minutes—leave a 5–10 minute buffer beyond the printed last train."
          }
        ]
      },
      {
        heading: {
          ko: "심야에 놓치기 쉬운 실수",
          en: "Common late-night mistakes",
          zh: "Common late-night mistakes",
          ja: "Common late-night mistakes"
        },
        paragraphs: [
          {
            ko: "개찰구 밖에서 화장실·편의점을 들렀다가 막차를 놓치는 경우가 많아요. 심야에는 개찰구 안 시설을 먼저 확인하고, 짐은 역 안 보관함보다 “오늘 숙소까지 들고 갈지”를 먼저 결정하세요. 막차 직전에는 엘리베이터 대기 줄도 길어질 수 있어, 캐리어가 있으면 한 대 빠른 열차를 목표로 잡는 편이 좋아요.",
            en: "People often miss the last train after leaving the gates for a restroom or convenience store. At night, prefer inside-gate facilities and decide early whether bags go to the hotel tonight. Elevator queues grow before last trains, so aim one train earlier if you have a suitcase.",
            zh: "People often miss the last train after leaving the gates for a restroom or convenience store. At night, prefer inside-gate facilities and decide early whether bags go to the hotel tonight. Elevator queues grow before last trains, so aim one train earlier if you have a suitcase.",
            ja: "People often miss the last train after leaving the gates for a restroom or convenience store. At night, prefer inside-gate facilities and decide early whether bags go to the hotel tonight. Elevator queues grow before last trains, so aim one train earlier if you have a suitcase."
          },
          {
            ko: "택시·심야버스는 대안이지만 요금·대기 시간이 들쭉날쭉해요. 명동·홍대·강남처럼 수요가 몰리는 지역은 금요일 밤 배차가 밀릴 수 있으니, 막차 후보를 두 개(정시+한 대 전)로 잡아 두는 편이 좋아요. 카드 잔액도 미리 충전해 두면 개찰에서 막히는 일을 줄일 수 있어요.",
            en: "Taxis and late buses work as backups but fares and waits swing wildly. Busy areas like Myeongdong, Hongdae and Gangnam can backlog on Friday nights—plan two last-train candidates (on-time plus one earlier). Top up your transit card early so you are not stuck at the gates.",
            zh: "Taxis and late buses work as backups but fares and waits swing wildly. Busy areas like Myeongdong, Hongdae and Gangnam can backlog on Friday nights—plan two last-train candidates (on-time plus one earlier). Top up your transit card early so you are not stuck at the gates.",
            ja: "Taxis and late buses work as backups but fares and waits swing wildly. Busy areas like Myeongdong, Hongdae and Gangnam can backlog on Friday nights—plan two last-train candidates (on-time plus one earlier). Top up your transit card early so you are not stuck at the gates."
          }
        ]
      },
      {
        heading: {
          ko: "공항·숙소별 체크리스트",
          en: "Airport and hotel checklist",
          zh: "Airport and hotel checklist",
          ja: "Airport and hotel checklist"
        },
        paragraphs: [
          {
            ko: "인천공항에서 늦게 도착하면 공항철도 막차와 서울역·홍대 환승 막차를 함께 보세요. 놓치면 심야버스나 택시가 현실적인 선택이에요. 김포공항은 5·9호선 연결이 핵심이라 행선 방면 막차를 미리 확인하세요. 공항에서 산 교통카드로도 일반 전철 막차를 탈 수 있어요.",
            en: "Late Incheon arrivals should check AREX last trains plus Seoul Station/Hongdae transfer cutoffs; otherwise use a night bus or taxi. At Gimpo, Lines 5 and 9 matter—verify direction cutoffs early. A transit card bought at the airport still works on the regular subway.",
            zh: "Late Incheon arrivals should check AREX last trains plus Seoul Station/Hongdae transfer cutoffs; otherwise use a night bus or taxi. At Gimpo, Lines 5 and 9 matter—verify direction cutoffs early. A transit card bought at the airport still works on the regular subway.",
            ja: "Late Incheon arrivals should check AREX last trains plus Seoul Station/Hongdae transfer cutoffs; otherwise use a night bus or taxi. At Gimpo, Lines 5 and 9 matter—verify direction cutoffs early. A transit card bought at the airport still works on the regular subway."
          },
          {
            ko: "숙소가 언덕·골목 쪽이면 막차 이후 도보가 더 힘들어져요. 가능하면 엘리베이터 출구가 확인된 역(K-SUB 무장애 항목) 근처로 짐을 옮기고, 다음 날 낮에 다시 움직이는 편이 안전합니다. 회현·광화문처럼 러너 지원 공간이 있는 역도 심야에는 운영이 끝날 수 있으니 운영시간을 별도로 보세요.",
            en: "Hotels on hills or alleys get harder after last trains. If needed, move luggage near a verified elevator exit (K-SUB step-free notes) and continue next day. Specialty spaces such as runner support rooms can close at night—check their hours separately.",
            zh: "Hotels on hills or alleys get harder after last trains. If needed, move luggage near a verified elevator exit (K-SUB step-free notes) and continue next day. Specialty spaces such as runner support rooms can close at night—check their hours separately.",
            ja: "Hotels on hills or alleys get harder after last trains. If needed, move luggage near a verified elevator exit (K-SUB step-free notes) and continue next day. Specialty spaces such as runner support rooms can close at night—check their hours separately."
          }
        ]
      },
      {
        heading: {
          ko: "실전 요약",
          en: "Quick summary",
          zh: "Quick summary",
          ja: "Quick summary"
        },
        paragraphs: [
          {
            ko: "① 숙소 역 막차를 전날 확인 ② 환승이 있으면 환승 열차 막차까지 맞추기 ③ 심야에는 개찰 안 시설 우선 ④ 놓치면 택시/심야버스 예산을 미리 정해 두기. 이 네 가지만 지켜도 밤 이동 스트레스가 크게 줄어요. K-SUB 역 페이지의 환승·엘리베이터·보관함 정보를 낮에 북마크해 두면 밤에도 바로 꺼내 볼 수 있어요. 단체 이동이라면 만날 지점을 ‘개찰 안 미팅 포인트’로 정해 두면 지상에서 헤매는 시간을 줄일 수 있고, 카드 잔액·배터리·숙소 주소 한글 저장까지 함께 점검하면 심야 변수가 한결 줄어듭니다. 비 오는 밤에는 출구 처마와 택시 승강장 위치도 미리 확인하세요.",
            en: "① Check your hotel station’s last train the day before ② Match connecting last trains if you transfer ③ Prefer inside-gate facilities at night ④ Pre-budget a taxi/night bus fallback. Bookmark K-SUB transfer, elevator and locker notes during the day so you can reopen them after dark. Groups should pick an inside-gate meeting point, and also check card balance, phone battery and a Korean hotel address before the evening starts.",
            zh: "① Check your hotel station’s last train the day before ② Match connecting last trains if you transfer ③ Prefer inside-gate facilities at night ④ Pre-budget a taxi/night bus fallback. Bookmark K-SUB transfer, elevator and locker notes during the day so you can reopen them after dark. Groups should pick an inside-gate meeting point, and also check card balance, phone battery and a Korean hotel address before the evening starts.",
            ja: "① Check your hotel station’s last train the day before ② Match connecting last trains if you transfer ③ Prefer inside-gate facilities at night ④ Pre-budget a taxi/night bus fallback. Bookmark K-SUB transfer, elevator and locker notes during the day so you can reopen them after dark. Groups should pick an inside-gate meeting point, and also check card balance, phone battery and a Korean hotel address before the evening starts."
          }
        ]
      }
    ],
    stations: [
      "서울역",
      "홍대입구역",
      "강남역",
      "명동역",
      "신논현역",
      "김포공항역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "Korail",
        url: "https://www.letskorail.com"
      }
    ]
  },
  {
    slug: "smart-transfers",
    icon: "train",
    title: {
      ko: "서울 지하철 환승 실전 팁",
      en: "Practical Seoul subway transfer tips",
      zh: "Practical Seoul subway transfer tips",
      ja: "Practical Seoul subway transfer tips"
    },
    description: {
      ko: "환승 도보 시간, 빠른 칸·문, 캐리어 동선까지 한 번에 정리.",
      en: "Walk times, fastest car doors, and luggage-friendly transfer routes.",
      zh: "Walk times, fastest car doors, and luggage-friendly transfer routes.",
      ja: "Walk times, fastest car doors, and luggage-friendly transfer routes."
    },
    sections: [
      {
        heading: {
          ko: "환승은 ‘칸 번호’가 절반이다",
          en: "Car numbers are half the battle",
          zh: "Car numbers are half the battle",
          ja: "Car numbers are half the battle"
        },
        paragraphs: [
          {
            ko: "같은 환승역이라도 칸·문에 따라 도보가 1~5분 차이 나요. K-SUB 역 페이지의 빠른 환승 칸/문과 도보 초를 출발 전에 메모하세요. 출퇴근 시간에는 그 차이가 두 배로 벌어져요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Even at the same station, car and door choice can change the walk by 1–5 minutes. Note K-SUB’s fastest car/door and walk seconds before you ride—rush hour doubles the gap. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Even at the same station, car and door choice can change the walk by 1–5 minutes. Note K-SUB’s fastest car/door and walk seconds before you ride—rush hour doubles the gap. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Even at the same station, car and door choice can change the walk by 1–5 minutes. Note K-SUB’s fastest car/door and walk seconds before you ride—rush hour doubles the gap. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "개찰을 나가지 않는 환승",
          en: "Stay inside the paid area",
          zh: "Stay inside the paid area",
          ja: "Stay inside the paid area"
        },
        paragraphs: [
          {
            ko: "대부분 환승은 개찰구 안에서 이뤄져요. 개찰을 나가면 환승 할인이 끊기고 다시 찍어야 해요. 화장실이 급하면 환승 전에 개찰 안 화장실 위치를 K-SUB에서 확인하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Most transfers stay inside the fare gates. Leaving the gates breaks the transfer discount. If you need a restroom, check K-SUB for inside-gate toilets before you change lines. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Most transfers stay inside the fare gates. Leaving the gates breaks the transfer discount. If you need a restroom, check K-SUB for inside-gate toilets before you change lines. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Most transfers stay inside the fare gates. Leaving the gates breaks the transfer discount. If you need a restroom, check K-SUB for inside-gate toilets before you change lines. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "캐리어·유모차 환승",
          en: "Luggage and stroller transfers",
          zh: "Luggage and stroller transfers",
          ja: "Luggage and stroller transfers"
        },
        paragraphs: [
          {
            ko: "환승 통로에 계단만 있는 구간이 있어요. 무장애 엘리베이터 동선이 표시된 역을 우선하고, 안 되면 한 정거장 옆에서 갈아타는 우회가 더 빠를 때도 있어요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Some transfer corridors are stairs-only. Prefer stations with verified elevator routes; sometimes transferring one stop away is faster than forcing a stairs corridor. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Some transfer corridors are stairs-only. Prefer stations with verified elevator routes; sometimes transferring one stop away is faster than forcing a stairs corridor. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Some transfer corridors are stairs-only. Prefer stations with verified elevator routes; sometimes transferring one stop away is faster than forcing a stairs corridor. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "복잡 환승역 우선순위",
          en: "Tough hubs to plan first",
          zh: "Tough hubs to plan first",
          ja: "Tough hubs to plan first"
        },
        paragraphs: [
          {
            ko: "종로3가·신도림·왕십리·고속터미널·공덕은 노선이 많아 표지판을 천천히 읽어야 해요. 첫 방문이면 여유 시간 10분을 더 잡고, K-SUB에서 행선 방면 문구를 미리 한국어로 저장해 두세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Jongno 3-ga, Sindorim, Wangsimni, Express Bus Terminal and Gongdeok pack many lines—read signs slowly. Add 10 spare minutes on a first visit and save the Korean direction text from K-SUB. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Jongno 3-ga, Sindorim, Wangsimni, Express Bus Terminal and Gongdeok pack many lines—read signs slowly. Add 10 spare minutes on a first visit and save the Korean direction text from K-SUB. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Jongno 3-ga, Sindorim, Wangsimni, Express Bus Terminal and Gongdeok pack many lines—read signs slowly. Add 10 spare minutes on a first visit and save the Korean direction text from K-SUB. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "종로3가역",
      "왕십리역",
      "신도림역",
      "고속터미널역",
      "공덕역",
      "디지털미디어시티역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "tourist-hub-exits",
    icon: "train",
    title: {
      ko: "명동·홍대·강남 출구 고르는 법",
      en: "Choosing exits in Myeongdong, Hongdae and Gangnam",
      zh: "Choosing exits in Myeongdong, Hongdae and Gangnam",
      ja: "Choosing exits in Myeongdong, Hongdae and Gangnam"
    },
    description: {
      ko: "관광 핵심 세 지역의 출구·엘리베이터·보관함 동선을 비교.",
      en: "Compare exits, elevators and lockers across Seoul’s three busiest tourist hubs.",
      zh: "Compare exits, elevators and lockers across Seoul’s three busiest tourist hubs.",
      ja: "Compare exits, elevators and lockers across Seoul’s three busiest tourist hubs."
    },
    sections: [
      {
        heading: {
          ko: "명동·회현",
          en: "Myeongdong & Hoehyeon",
          zh: "Myeongdong & Hoehyeon",
          ja: "Myeongdong & Hoehyeon"
        },
        paragraphs: [
          {
            ko: "명동은 출구가 많아 숙소·백화점 방면을 미리 정해야 해요. 캐리어면 엘리베이터 출구를 우선하고, 쇼핑 전에는 회현·명동 인근 보관함도 함께 보세요. 회현 러너지원공간은 5번 개찰구 안이라는 점도 기억하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Myeongdong has many exits—pick the hotel/department side first. With luggage, prefer elevator exits and check nearby lockers at Hoehyeon/Myeongdong. Hoehyeon’s runner space sits inside Gate 5. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Myeongdong has many exits—pick the hotel/department side first. With luggage, prefer elevator exits and check nearby lockers at Hoehyeon/Myeongdong. Hoehyeon’s runner space sits inside Gate 5. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Myeongdong has many exits—pick the hotel/department side first. With luggage, prefer elevator exits and check nearby lockers at Hoehyeon/Myeongdong. Hoehyeon’s runner space sits inside Gate 5. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "홍대입구",
          en: "Hongdae",
          zh: "Hongdae",
          ja: "Hongdae"
        },
        paragraphs: [
          {
            ko: "공항철도·2·경의중앙이 만나 환승 거리가 길어요. 연남·메인스트리트·공항철도 방면 출구가 달라서, 숙소 주소를 기준으로 출구 번호를 고르세요. 밤에는 막차와 엘리베이터 줄을 함께 계산하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "AREX, Line 2 and Gyeongui–Jungang meet with long walks. Exits differ for Yeonnam, the main street and AREX—match your hotel address. At night, budget both last trains and elevator queues. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "AREX, Line 2 and Gyeongui–Jungang meet with long walks. Exits differ for Yeonnam, the main street and AREX—match your hotel address. At night, budget both last trains and elevator queues. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "AREX, Line 2 and Gyeongui–Jungang meet with long walks. Exits differ for Yeonnam, the main street and AREX—match your hotel address. At night, budget both last trains and elevator queues. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "강남·신논현",
          en: "Gangnam & Sinnonhyeon",
          zh: "Gangnam & Sinnonhyeon",
          ja: "Gangnam & Sinnonhyeon"
        },
        paragraphs: [
          {
            ko: "강남역은 지하상가와 출구가 미로처럼 이어져요. 테헤란로·강남대로·신논현(9호선) 방향을 먼저 정하면 헤매는 시간이 줄어요. 출근 시간대는 에스컬레이터 정체가 심하니 엘리베이터 동선을 대안으로 두세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Gangnam’s exits and underground malls form a maze. Decide Teheran-ro vs Gangnam-daero vs Sinnonhyeon (Line 9) first. Morning escalators jam—keep an elevator route as backup. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Gangnam’s exits and underground malls form a maze. Decide Teheran-ro vs Gangnam-daero vs Sinnonhyeon (Line 9) first. Morning escalators jam—keep an elevator route as backup. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Gangnam’s exits and underground malls form a maze. Decide Teheran-ro vs Gangnam-daero vs Sinnonhyeon (Line 9) first. Morning escalators jam—keep an elevator route as backup. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "공통 체크",
          en: "Shared checklist",
          zh: "Shared checklist",
          ja: "Shared checklist"
        },
        paragraphs: [
          {
            ko: "출구 번호 → 엘리베이터 여부 → 개찰 안 화장실 → 보관함 순으로 보면 실패가 적어요. K-SUB 각 역 페이지에 이 순서가 이미 정리돼 있어요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Follow exit number → elevator → inside-gate restroom → lockers. K-SUB station pages already list that order. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Follow exit number → elevator → inside-gate restroom → lockers. K-SUB station pages already list that order. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Follow exit number → elevator → inside-gate restroom → lockers. K-SUB station pages already list that order. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "명동역",
      "회현역",
      "홍대입구역",
      "합정역",
      "강남역",
      "신논현역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "seoul-station-survival",
    icon: "train",
    title: {
      ko: "서울역 완전 정복 가이드",
      en: "Seoul Station survival guide for travelers",
      zh: "Seoul Station survival guide for travelers",
      ja: "Seoul Station survival guide for travelers"
    },
    description: {
      ko: "공항철도·KTX·1·4호선이 겹치는 서울역을 짐·환승·출구 기준으로 풀어 설명.",
      en: "Luggage, transfers and exits when AREX, KTX, Line 1 and Line 4 overlap at Seoul Station.",
      zh: "Luggage, transfers and exits when AREX, KTX, Line 1 and Line 4 overlap at Seoul Station.",
      ja: "Luggage, transfers and exits when AREX, KTX, Line 1 and Line 4 overlap at Seoul Station."
    },
    sections: [
      {
        heading: {
          ko: "층과 노선을 분리해서 생각",
          en: "Separate floors and lines",
          zh: "Separate floors and lines",
          ja: "Separate floors and lines"
        },
        paragraphs: [
          {
            ko: "서울역은 지상 역사·지하 전철·공항철도가 깊고 복잡하게 연결돼요. 표지판의 ‘공항철도/1호선/4호선’ 색과 문자를 따라가고, 환승 예상 시간을 10분 이상으로 잡는 편이 안전해요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Seoul Station stacks a rail terminal, underground metro and deep AREX platforms. Follow color-coded signs and budget 10+ minutes for transfers. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Seoul Station stacks a rail terminal, underground metro and deep AREX platforms. Follow color-coded signs and budget 10+ minutes for transfers. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Seoul Station stacks a rail terminal, underground metro and deep AREX platforms. Follow color-coded signs and budget 10+ minutes for transfers. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "짐 많은 날의 동선",
          en: "Heavy-luggage flow",
          zh: "Heavy-luggage flow",
          ja: "Heavy-luggage flow"
        },
        paragraphs: [
          {
            ko: "캐리어가 있으면 엘리베이터·에스컬레이터 표지를 우선하세요. 물품보관함·러기지 데스크 위치는 변동될 수 있으니 K-SUB와 현장 안내를 함께 보세요. 개찰 밖으로 나갔다 다시 들어오면 시간이 크게 늘어나요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "With suitcases, chase elevator/escalator pictograms first. Locker and luggage-desk locations can shift—cross-check K-SUB with on-site signs. Leaving and re-entering the gates burns a lot of time. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "With suitcases, chase elevator/escalator pictograms first. Locker and luggage-desk locations can shift—cross-check K-SUB with on-site signs. Leaving and re-entering the gates burns a lot of time. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "With suitcases, chase elevator/escalator pictograms first. Locker and luggage-desk locations can shift—cross-check K-SUB with on-site signs. Leaving and re-entering the gates burns a lot of time. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "도심으로 나가는 법",
          en: "Leaving toward downtown",
          zh: "Leaving toward downtown",
          ja: "Leaving toward downtown"
        },
        paragraphs: [
          {
            ko: "명동은 4호선 두 정거장, 시청·광화문은 도보·1호선 조합이 흔해요. 출구 번호를 고르기 전에 숙소 지도를 열어 ‘어느 대로변인지’를 확인하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Myeongdong is two stops on Line 4; City Hall/Gwanghwamun often combine walking and Line 1. Check which boulevard your hotel faces before picking an exit. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Myeongdong is two stops on Line 4; City Hall/Gwanghwamun often combine walking and Line 1. Check which boulevard your hotel faces before picking an exit. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Myeongdong is two stops on Line 4; City Hall/Gwanghwamun often combine walking and Line 1. Check which boulevard your hotel faces before picking an exit. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "첫 방문 체크리스트",
          en: "First-visit checklist",
          zh: "First-visit checklist",
          ja: "First-visit checklist"
        },
        paragraphs: [
          {
            ko: "잔액 충전 → 행선 확인 → 환승 표지 → 출구 번호 순으로 움직이면 실패가 적어요. 영어·일본어·중국어 안내판도 많지만, 한국어 역명을 K-SUB에서 미리 보면 표지판 매칭이 빨라져요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Top up → confirm direction → follow transfer signs → pick the exit. Multilingual signs help, but saving Korean station names from K-SUB speeds matching. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Top up → confirm direction → follow transfer signs → pick the exit. Multilingual signs help, but saving Korean station names from K-SUB speeds matching. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Top up → confirm direction → follow transfer signs → pick the exit. Multilingual signs help, but saving Korean station names from K-SUB speeds matching. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "서울역",
      "회현역",
      "숙대입구역",
      "남영역",
      "시청역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "step-free-family",
    icon: "train",
    title: {
      ko: "유모차·휠체어로 서울 지하철 타는 법",
      en: "Step-free Seoul subway for strollers and wheelchairs",
      zh: "Step-free Seoul subway for strollers and wheelchairs",
      ja: "Step-free Seoul subway for strollers and wheelchairs"
    },
    description: {
      ko: "지상~승강장 엘리베이터 동선, 환승 계단 우회, 가족 동선 팁.",
      en: "Street-to-platform elevators, stairs-free transfer workarounds, and family flow tips.",
      zh: "Street-to-platform elevators, stairs-free transfer workarounds, and family flow tips.",
      ja: "Street-to-platform elevators, stairs-free transfer workarounds, and family flow tips."
    },
    sections: [
      {
        heading: {
          ko: "엘리베이터 출구부터 고른다",
          en: "Start with elevator exits",
          zh: "Start with elevator exits",
          ja: "Start with elevator exits"
        },
        paragraphs: [
          {
            ko: "모든 출구에 엘리베이터가 있는 것은 아니에요. K-SUB 역 페이지의 무장애/엘리베이터 항목에서 지상~승강장 연결 출구를 먼저 고르고, 그다음 숙소 방향을 맞추세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Not every exit has an elevator. On K-SUB, pick a street-to-platform elevator exit first, then match your hotel direction. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Not every exit has an elevator. On K-SUB, pick a street-to-platform elevator exit first, then match your hotel direction. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Not every exit has an elevator. On K-SUB, pick a street-to-platform elevator exit first, then match your hotel direction. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "환승 통로의 함정",
          en: "Transfer corridor traps",
          zh: "Transfer corridor traps",
          ja: "Transfer corridor traps"
        },
        paragraphs: [
          {
            ko: "환승만 계단·에스컬레이터인 역이 있어요. 그럴 때는 한 역 더 가서 엘리베이터 환승이 되는 역을 쓰거나, 지상으로 나와 버스를 섞는 편이 나을 수 있어요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Some transfers are stairs/escalator only. Riding one extra stop for an elevator transfer—or mixing a bus aboveground—can be kinder. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Some transfers are stairs/escalator only. Riding one extra stop for an elevator transfer—or mixing a bus aboveground—can be kinder. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Some transfers are stairs/escalator only. Riding one extra stop for an elevator transfer—or mixing a bus aboveground—can be kinder. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "출퇴근 시간 피하기",
          en: "Avoid peak crush",
          zh: "Avoid peak crush",
          ja: "Avoid peak crush"
        },
        paragraphs: [
          {
            ko: "출근·퇴근 시간에는 엘리베이터 앞이 가장 붐벼요. 가능하면 10–16시 이동을 권장하고, 유모차는 접을 수 있게 준비하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Elevators jam hardest at commute peaks. Travel 10:00–16:00 when you can, and be ready to fold a stroller. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Elevators jam hardest at commute peaks. Travel 10:00–16:00 when you can, and be ready to fold a stroller. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Elevators jam hardest at commute peaks. Travel 10:00–16:00 when you can, and be ready to fold a stroller. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "역무원 도움",
          en: "Ask staff",
          zh: "Ask staff",
          ja: "Ask staff"
        },
        paragraphs: [
          {
            ko: "휠체어·대형 유모차는 역무원 호출 버튼이나 안내센터를 활용하세요. 영어가 어려우면 스마트폰에 목적 역 한국어 이름을 보여 주는 것만으로도 충분할 때가 많아요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Use staff call buttons or information centers for wheelchairs and large strollers. Showing the Korean station name on your phone often works when English is limited. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Use staff call buttons or information centers for wheelchairs and large strollers. Showing the Korean station name on your phone often works when English is limited. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Use staff call buttons or information centers for wheelchairs and large strollers. Showing the Korean station name on your phone often works when English is limited. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "서울역",
      "잠실역",
      "여의도역",
      "고속터미널역",
      "김포공항역",
      "디지털미디어시티역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "fare-explained",
    icon: "card",
    title: {
      ko: "수도권 지하철 요금·환승 할인 이해",
      en: "Seoul metro fares and transfer discounts explained",
      zh: "Seoul metro fares and transfer discounts explained",
      ja: "Seoul metro fares and transfer discounts explained"
    },
    description: {
      ko: "거리 비례 요금, 환승 할인, 교통카드 잔액, 어린이·경로 요금의 기본.",
      en: "Distance-based fares, transfer discounts, card balances, and child/senior basics.",
      zh: "Distance-based fares, transfer discounts, card balances, and child/senior basics.",
      ja: "Distance-based fares, transfer discounts, card balances, and child/senior basics."
    },
    sections: [
      {
        heading: {
          ko: "기본 구조",
          en: "How fares work",
          zh: "How fares work",
          ja: "How fares work"
        },
        paragraphs: [
          {
            ko: "수도권 전철은 거리·환승에 따라 요금이 늘어나는 구조예요. 교통카드(티머니 등)로 탑승하면 환승 할인이 적용되고, 일회용 토큰보다 편리해요. 정확한 금액은 시기에 따라 달라질 수 있으니 공식 고시를 참고하되, 여행자는 ‘카드 잔액을 넉넉히’ 유지하는 게 핵심이에요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Capital-area metro fares grow with distance and transfers. A T-money-style card applies transfer discounts and beats single-ride tokens. Exact won amounts change over time—keep a comfortable card balance. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Capital-area metro fares grow with distance and transfers. A T-money-style card applies transfer discounts and beats single-ride tokens. Exact won amounts change over time—keep a comfortable card balance. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Capital-area metro fares grow with distance and transfers. A T-money-style card applies transfer discounts and beats single-ride tokens. Exact won amounts change over time—keep a comfortable card balance. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "환승 할인 조건",
          en: "Transfer discount rules",
          zh: "Transfer discount rules",
          ja: "Transfer discount rules"
        },
        paragraphs: [
          {
            ko: "정해진 시간 안에 다음 교통수단으로 갈아타야 환승으로 인정돼요. 개찰을 오래 나가 있거나 시간 초과면 새 요금이 부과될 수 있어요. 쇼핑·식사로 개찰 밖 체류가 길면 다시 찍는 비용을 감안하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "You must board the next mode within the allowed window. Long trips outside the gates can restart the fare. If you linger aboveground for shopping, budget a fresh tap. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "You must board the next mode within the allowed window. Long trips outside the gates can restart the fare. If you linger aboveground for shopping, budget a fresh tap. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "You must board the next mode within the allowed window. Long trips outside the gates can restart the fare. If you linger aboveground for shopping, budget a fresh tap. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "잔액·충전",
          en: "Balance and top-ups",
          zh: "Balance and top-ups",
          ja: "Balance and top-ups"
        },
        paragraphs: [
          {
            ko: "개찰구에서 잔액 부족으로 막히면 줄이 길어요. 편의점·역 충전기·앱 충전을 이동 전에 하세요. 공항에서 산 카드도 시내에서 동일하게 쓸 수 있어요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Insufficient balance at the gates creates queues—top up at convenience stores, station machines or apps before you ride. Airport-bought cards work downtown too. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Insufficient balance at the gates creates queues—top up at convenience stores, station machines or apps before you ride. Airport-bought cards work downtown too. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Insufficient balance at the gates creates queues—top up at convenience stores, station machines or apps before you ride. Airport-bought cards work downtown too. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "여행자 팁",
          en: "Traveler tips",
          zh: "Traveler tips",
          ja: "Traveler tips"
        },
        paragraphs: [
          {
            ko: "단거리 여러 번보다 환승을 활용한 한 번의 이동이 유리한 경우가 많아요. K-SUB 경로 추정과 함께 보면 불필요한 하차를 줄일 수 있어요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "One transferred journey often beats many short hops. Pair that mindset with K-SUB route checks to avoid unnecessary exits. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "One transferred journey often beats many short hops. Pair that mindset with K-SUB route checks to avoid unnecessary exits. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "One transferred journey often beats many short hops. Pair that mindset with K-SUB route checks to avoid unnecessary exits. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "서울역",
      "강남역",
      "홍대입구역",
      "잠실역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "gimpo-airport-links",
    icon: "plane",
    title: {
      ko: "김포공항에서 시내 가는 법",
      en: "Gimpo Airport subway links into central Seoul",
      zh: "Gimpo Airport subway links into central Seoul",
      ja: "Gimpo Airport subway links into central Seoul"
    },
    description: {
      ko: "5호선·9호선·공항철도 연결을 목적지별로 비교.",
      en: "Compare Line 5, Line 9 and AREX connections by destination.",
      zh: "Compare Line 5, Line 9 and AREX connections by destination.",
      ja: "Compare Line 5, Line 9 and AREX connections by destination."
    },
    sections: [
      {
        heading: {
          ko: "김포공항 환승 한눈",
          en: "Gimpo at a glance",
          zh: "Gimpo at a glance",
          ja: "Gimpo at a glance"
        },
        paragraphs: [
          {
            ko: "김포공항은 국내선 중심이지만 5·9호선과 공항철도가 만나 도심 접근이 좋아요. 터미널·탑승 층 표지를 따라 전철 방면으로 이동하고, 캐리어면 엘리베이터를 우선하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Gimpo is domestic-heavy but Lines 5/9 and AREX connect well. Follow terminal signs toward the metro and prefer elevators with luggage. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Gimpo is domestic-heavy but Lines 5/9 and AREX connect well. Follow terminal signs toward the metro and prefer elevators with luggage. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Gimpo is domestic-heavy but Lines 5/9 and AREX connect well. Follow terminal signs toward the metro and prefer elevators with luggage. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "강남·신논현",
          en: "Toward Gangnam",
          zh: "Toward Gangnam",
          ja: "Toward Gangnam"
        },
        paragraphs: [
          {
            ko: "9호선 급행을 이용하면 신논현·고속터미널 방면이 빨라요. 일반과 급행 정차역이 다르니 행선 LED를 꼭 확인하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Line 9 express is fast toward Sinnonhyeon and Express Bus Terminal. Express and local stop patterns differ—read the LED destination. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Line 9 express is fast toward Sinnonhyeon and Express Bus Terminal. Express and local stop patterns differ—read the LED destination. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Line 9 express is fast toward Sinnonhyeon and Express Bus Terminal. Express and local stop patterns differ—read the LED destination. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "여의도·홍대",
          en: "Yeouido & Hongdae",
          zh: "Yeouido & Hongdae",
          ja: "Yeouido & Hongdae"
        },
        paragraphs: [
          {
            ko: "여의도는 5호선, 홍대는 공항철도·환승 조합이 흔해요. 도착 시간에 따라 막차도 함께 보세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Yeouido often uses Line 5; Hongdae often uses AREX plus a transfer. Check last trains when you land late. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Yeouido often uses Line 5; Hongdae often uses AREX plus a transfer. Check last trains when you land late. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Yeouido often uses Line 5; Hongdae often uses AREX plus a transfer. Check last trains when you land late. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "짐·대기",
          en: "Bags and waiting",
          zh: "Bags and waiting",
          ja: "Bags and waiting"
        },
        paragraphs: [
          {
            ko: "출도착이 겹치는 시간대는 엘리베이터·개찰 줄이 길어져요. 교통카드 잔액을 미리 충전하고, K-SUB에서 환승역 시설을 열어 두세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Peak arrival banks lengthen elevator and gate lines. Top up early and open your transfer station’s K-SUB page in advance. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Peak arrival banks lengthen elevator and gate lines. Top up early and open your transfer station’s K-SUB page in advance. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Peak arrival banks lengthen elevator and gate lines. Top up early and open your transfer station’s K-SUB page in advance. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "김포공항역",
      "여의도역",
      "당산역",
      "신논현역",
      "디지털미디어시티역",
      "홍대입구역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "rainy-day-routes",
    icon: "train",
    title: {
      ko: "비 오는 날 서울 지하철 실내 동선",
      en: "Rainy-day indoor routes through Seoul stations",
      zh: "Rainy-day indoor routes through Seoul stations",
      ja: "Rainy-day indoor routes through Seoul stations"
    },
    description: {
      ko: "우산 없이 환승·지하상가·출구 처마를 활용하는 방법.",
      en: "Transfers, underground malls and covered exits when you want to stay dry.",
      zh: "Transfers, underground malls and covered exits when you want to stay dry.",
      ja: "Transfers, underground malls and covered exits when you want to stay dry."
    },
    sections: [
      {
        heading: {
          ko: "환승으로 비를 피하기",
          en: "Stay dry via transfers",
          zh: "Stay dry via transfers",
          ja: "Stay dry via transfers"
        },
        paragraphs: [
          {
            ko: "가능한 한 개찰 안 환승으로 이동하면 우산 없이도 구간을 이을 수 있어요. 지상 버스 환승이 필요하면 역 출구의 처마·지하연결 여부를 K-SUB·지도로 확인하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Paid-area transfers keep you covered. If you must meet a bus, check whether the exit has a canopy or underground link. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Paid-area transfers keep you covered. If you must meet a bus, check whether the exit has a canopy or underground link. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Paid-area transfers keep you covered. If you must meet a bus, check whether the exit has a canopy or underground link. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "지하상가 활용",
          en: "Use underground malls",
          zh: "Use underground malls",
          ja: "Use underground malls"
        },
        paragraphs: [
          {
            ko: "강남·잠실·고속터미널 등은 지하상가가 길어 비를 피하며 이동하기 좋아요. 출구 번호만 보고 지상으로 바로 나가지 말고, 지하 안내도를 한 번 더 보세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Gangnam, Jamsil and Express Bus Terminal have long underground malls. Don’t rush aboveground on the first exit number—read the underground map once more. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Gangnam, Jamsil and Express Bus Terminal have long underground malls. Don’t rush aboveground on the first exit number—read the underground map once more. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Gangnam, Jamsil and Express Bus Terminal have long underground malls. Don’t rush aboveground on the first exit number—read the underground map once more. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "미끄러운 계단",
          en: "Slippery stairs",
          zh: "Slippery stairs",
          ja: "Slippery stairs"
        },
        paragraphs: [
          {
            ko: "비 오는 날 계단·에스컬레이터 입구가 미끄러워요. 캐리어는 엘리베이터를 우선하고, 급하게 뛰지 마세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Stair landings get slick in rain. Prefer elevators with luggage and skip running. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Stair landings get slick in rain. Prefer elevators with luggage and skip running. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Stair landings get slick in rain. Prefer elevators with luggage and skip running. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "우산·짐",
          en: "Umbrellas and bags",
          zh: "Umbrellas and bags",
          ja: "Umbrellas and bags"
        },
        paragraphs: [
          {
            ko: "우산 보관이 어려운 역이 많아요. 접이식 우산과 방수 가방 커버가 실용적이고, 젖은 우산은 객차 통로를 막지 않게 접어 주세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Few stations store wet umbrellas. Pack a foldable umbrella and bag cover, and fold umbrellas so they don’t block aisles. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Few stations store wet umbrellas. Pack a foldable umbrella and bag cover, and fold umbrellas so they don’t block aisles. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Few stations store wet umbrellas. Pack a foldable umbrella and bag cover, and fold umbrellas so they don’t block aisles. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "강남역",
      "잠실역",
      "홍대입구역",
      "을지로입구역",
      "고속터미널역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "first-timer-mistakes",
    icon: "train",
    title: {
      ko: "처음 타는 사람이 하는 실수 10",
      en: "Ten first-timer mistakes on the Seoul subway",
      zh: "Ten first-timer mistakes on the Seoul subway",
      ja: "Ten first-timer mistakes on the Seoul subway"
    },
    description: {
      ko: "개찰·환승·출구·카드에서 흔한 실패를 미리 막는 체크리스트.",
      en: "A checklist that prevents common gate, transfer, exit and card failures.",
      zh: "A checklist that prevents common gate, transfer, exit and card failures.",
      ja: "A checklist that prevents common gate, transfer, exit and card failures."
    },
    sections: [
      {
        heading: {
          ko: "카드·개찰",
          en: "Cards and gates",
          zh: "Cards and gates",
          ja: "Cards and gates"
        },
        paragraphs: [
          {
            ko: "잔액 부족, 잘못된 개찰 방향, 단체로 한 장 카드 쓰기 실수가 잦아요. 한 사람당 한 장, 들어가고 나오는 방향을 확인하고, 문짝이 닫히면 억지로 밀지 마세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Low balance, wrong gate direction and sharing one card are common. One card per person, check in/out direction, and never force a closing flap. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Low balance, wrong gate direction and sharing one card are common. One card per person, check in/out direction, and never force a closing flap. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Low balance, wrong gate direction and sharing one card are common. One card per person, check in/out direction, and never force a closing flap. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "출구 미로",
          en: "Exit mazes",
          zh: "Exit mazes",
          ja: "Exit mazes"
        },
        paragraphs: [
          {
            ko: "유명한 역일수록 출구가 많아요. 지도 앱의 ‘출구 번호’와 K-SUB 출구 카드를 맞춰 본 뒤 지상으로 나가세요. 잘못된 출구는 큰길을 사이에 두고 10분 우회가 되기도 해요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Busy stations have many exits. Match map exit numbers with K-SUB exit cards before surfacing—wrong exits can add a 10-minute boulevard detour. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Busy stations have many exits. Match map exit numbers with K-SUB exit cards before surfacing—wrong exits can add a 10-minute boulevard detour. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Busy stations have many exits. Match map exit numbers with K-SUB exit cards before surfacing—wrong exits can add a 10-minute boulevard detour. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "환승 과신",
          en: "Overconfidence on transfers",
          zh: "Overconfidence on transfers",
          ja: "Overconfidence on transfers"
        },
        paragraphs: [
          {
            ko: "환승 시간 5분으로 잡고 뛰면 실패하기 쉬워요. 첫날은 10–15분 여유, 빠른 칸 정보는 보너스로 보세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Assuming a 5-minute transfer invites failure. Budget 10–15 minutes on day one; fast-car tips are a bonus. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Assuming a 5-minute transfer invites failure. Budget 10–15 minutes on day one; fast-car tips are a bonus. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Assuming a 5-minute transfer invites failure. Budget 10–15 minutes on day one; fast-car tips are a bonus. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "피크 시간",
          en: "Peak hours",
          zh: "Peak hours",
          ja: "Peak hours"
        },
        paragraphs: [
          {
            ko: "출근·퇴근·금요일 밤을 피하면 경험치가 크게 좋아져요. 짐이 많으면 낮 이동이 정답에 가깝습니다. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Avoid commute peaks and Friday nights when you can. Heavy luggage almost always belongs in daytime. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Avoid commute peaks and Friday nights when you can. Heavy luggage almost always belongs in daytime. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Avoid commute peaks and Friday nights when you can. Heavy luggage almost always belongs in daytime. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "명동역",
      "홍대입구역",
      "강남역",
      "서울역",
      "성수역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "family-with-kids",
    icon: "train",
    title: {
      ko: "아이와 함께 서울 지하철 타기",
      en: "Riding the Seoul subway with kids",
      zh: "Riding the Seoul subway with kids",
      ja: "Riding the Seoul subway with kids"
    },
    description: {
      ko: "유모차·수유·화장실·혼잡 시간 대응을 가족 기준으로 정리.",
      en: "Strollers, restrooms, feeding breaks and crowd timing for families.",
      zh: "Strollers, restrooms, feeding breaks and crowd timing for families.",
      ja: "Strollers, restrooms, feeding breaks and crowd timing for families."
    },
    sections: [
      {
        heading: {
          ko: "시간대 고르기",
          en: "Pick the hour",
          zh: "Pick the hour",
          ja: "Pick the hour"
        },
        paragraphs: [
          {
            ko: "아이와 이동은 10–16시가 가장 덜 힘들어요. 출퇴근 혼잡에서는 유모차 공간이 부족하고 엘리베이터 대기가 길어져요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Family trips feel easiest between 10:00 and 16:00. Peak hours shrink stroller space and stretch elevator waits. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Family trips feel easiest between 10:00 and 16:00. Peak hours shrink stroller space and stretch elevator waits. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Family trips feel easiest between 10:00 and 16:00. Peak hours shrink stroller space and stretch elevator waits. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "시설 우선순위",
          en: "Facility priority",
          zh: "Facility priority",
          ja: "Facility priority"
        },
        paragraphs: [
          {
            ko: "개찰 안 화장실 → 엘리베이터 출구 → (필요 시) 보관함 순으로 보면 동선이 단순해져요. K-SUB에서 세 가지를 미리 열어 두세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Inside-gate restroom → elevator exit → lockers if needed. Open those three blocks on K-SUB before you ride. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Inside-gate restroom → elevator exit → lockers if needed. Open those three blocks on K-SUB before you ride. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Inside-gate restroom → elevator exit → lockers if needed. Open those three blocks on K-SUB before you ride. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "객차 위치",
          en: "Where to board",
          zh: "Where to board",
          ja: "Where to board"
        },
        paragraphs: [
          {
            ko: "휠체어·유모차 마크가 있는 칸이 상대적으로 공간이 넓어요. 문 앞 대기 시 아이 손을 잡고, 급정차에도 대비하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Cars marked for wheelchairs/strollers usually have more space. Hold small hands while waiting at the doors. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Cars marked for wheelchairs/strollers usually have more space. Hold small hands while waiting at the doors. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Cars marked for wheelchairs/strollers usually have more space. Hold small hands while waiting at the doors. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "휴식 지점",
          en: "Break points",
          zh: "Break points",
          ja: "Break points"
        },
        paragraphs: [
          {
            ko: "박물관·공원 일정 사이에는 역 인근 벤치·지하상가 휴게 공간을 끼워 넣으세요. 무리한 환승보다 한 정거장 더 가는 편이 아이 기준으로는 나을 수 있어요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Insert benches or mall rest spots between museum/park legs. One extra stop can beat a brutal transfer with tired kids. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Insert benches or mall rest spots between museum/park legs. One extra stop can beat a brutal transfer with tired kids. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Insert benches or mall rest spots between museum/park legs. One extra stop can beat a brutal transfer with tired kids. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "잠실역",
      "여의도역",
      "서울역",
      "홍대입구역",
      "경복궁역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "line9-express",
    icon: "train",
    title: {
      ko: "9호선 급행 vs 일반 완벽 비교",
      en: "Line 9 express vs local trains",
      zh: "Line 9 express vs local trains",
      ja: "Line 9 express vs local trains"
    },
    description: {
      ko: "정차역 차이, 김포공항·강남 방면 고르는 법, 혼잡 팁.",
      en: "Stop patterns, Gimpo–Gangnam choices, and crowding tips on Line 9.",
      zh: "Stop patterns, Gimpo–Gangnam choices, and crowding tips on Line 9.",
      ja: "Stop patterns, Gimpo–Gangnam choices, and crowding tips on Line 9."
    },
    sections: [
      {
        heading: {
          ko: "급행이 빠른 이유",
          en: "Why express is faster",
          zh: "Why express is faster",
          ja: "Why express is faster"
        },
        paragraphs: [
          {
            ko: "9호선 급행은 주요 역만 정차해 김포공항~강남권 이동 시간을 줄여 줘요. 대신 일반만 서는 역은 급행을 타면 지나치니, 목적 역이 급행 정차인지 반드시 확인하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Line 9 express skips minor stops and shortens Gimpo–Gangnam travel. If your stop is local-only, an express train will pass it—verify first. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Line 9 express skips minor stops and shortens Gimpo–Gangnam travel. If your stop is local-only, an express train will pass it—verify first. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Line 9 express skips minor stops and shortens Gimpo–Gangnam travel. If your stop is local-only, an express train will pass it—verify first. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "플랫폼에서 구분",
          en: "Spotting them on the platform",
          zh: "Spotting them on the platform",
          ja: "Spotting them on the platform"
        },
        paragraphs: [
          {
            ko: "행선 LED·안내방송·플랫폼 스크린에 급행/일반이 표시돼요. 영어 ‘Express’와 한국어 ‘급행’을 함께 보면 실수가 줄어요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "LED boards, announcements and platform screens mark express vs local. Matching English “Express” with Korean “급행” prevents mix-ups. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "LED boards, announcements and platform screens mark express vs local. Matching English “Express” with Korean “급행” prevents mix-ups. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "LED boards, announcements and platform screens mark express vs local. Matching English “Express” with Korean “급행” prevents mix-ups. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "혼잡",
          en: "Crowding",
          zh: "Crowding",
          ja: "Crowding"
        },
        paragraphs: [
          {
            ko: "출퇴근 때 급행은 더 붐빌 수 있어요. 짐이 많으면 일반으로 한 역 여유 있게 가거나, 엘리베이터 가까운 칸을 노리세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Express trains can be denser at rush hour. With luggage, a local train—or a car nearer elevators—may feel calmer. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Express trains can be denser at rush hour. With luggage, a local train—or a car nearer elevators—may feel calmer. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Express trains can be denser at rush hour. With luggage, a local train—or a car nearer elevators—may feel calmer. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "환승 연계",
          en: "Transfer links",
          zh: "Transfer links",
          ja: "Transfer links"
        },
        paragraphs: [
          {
            ko: "신논현(강남)·고속터미널·노량진 등에서 다른 노선과 만나니, K-SUB에서 환승 칸 정보를 미리 보면 좋아요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Sinnonhyeon, Express Bus Terminal and Noryangjin connect to other lines—preload K-SUB transfer car tips. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Sinnonhyeon, Express Bus Terminal and Noryangjin connect to other lines—preload K-SUB transfer car tips. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Sinnonhyeon, Express Bus Terminal and Noryangjin connect to other lines—preload K-SUB transfer car tips. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "김포공항역",
      "당산역",
      "노량진역",
      "신논현역",
      "고속터미널역",
      "종합운동장역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "airport-options-compared",
    icon: "plane",
    title: {
      ko: "인천공항 공항철도·버스·택시 비교",
      en: "AREX vs airport bus vs taxi from Incheon",
      zh: "AREX vs airport bus vs taxi from Incheon",
      ja: "AREX vs airport bus vs taxi from Incheon"
    },
    description: {
      ko: "비용·시간·짐·심야 기준으로 세 가지 공항 이동을 비교.",
      en: "Compare cost, time, luggage and late-night realities for three airport options.",
      zh: "Compare cost, time, luggage and late-night realities for three airport options.",
      ja: "Compare cost, time, luggage and late-night realities for three airport options."
    },
    sections: [
      {
        heading: {
          ko: "공항철도(AREX)",
          en: "AREX railroad",
          zh: "AREX railroad",
          ja: "AREX railroad"
        },
        paragraphs: [
          {
            ko: "정시성과 요금 안정이 장점이에요. 일반은 교통카드 환승이 되고, 직통은 좌석 확보가 장점입니다. 심야에는 막차를 꼭 확인하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Punctual and price-stable. All-stop trains transfer with transit cards; express trains guarantee seats. Always check last trains at night. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Punctual and price-stable. All-stop trains transfer with transit cards; express trains guarantee seats. Always check last trains at night. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Punctual and price-stable. All-stop trains transfer with transit cards; express trains guarantee seats. Always check last trains at night. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "공항버스",
          en: "Airport buses",
          zh: "Airport buses",
          ja: "Airport buses"
        },
        paragraphs: [
          {
            ko: "숙소 근처 정류장에 내리면 환승이 줄어 편리하지만 도로 정체에 영향받아요. 캐리어가 많고 숙소가 버스 노선에 있으면 매력적이에요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Buses drop near hotels and cut transfers, but traffic matters. Great when your stay sits on a bus route and bags are heavy. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Buses drop near hotels and cut transfers, but traffic matters. Great when your stay sits on a bus route and bags are heavy. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Buses drop near hotels and cut transfers, but traffic matters. Great when your stay sits on a bus route and bags are heavy. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "택시",
          en: "Taxis",
          zh: "Taxis",
          ja: "Taxis"
        },
        paragraphs: [
          {
            ko: "심야·대가족·문앞 드롭에 유리하지만 비용이 가장 커요. 내비게이션 목적지 한국어 저장과 요금 상한 감각을 미리 두세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Best for late nights, large families and door-to-door drops, but costliest. Save the Korean destination and expect a wide fare range. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Best for late nights, large families and door-to-door drops, but costliest. Save the Korean destination and expect a wide fare range. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Best for late nights, large families and door-to-door drops, but costliest. Save the Korean destination and expect a wide fare range. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "선택 기준",
          en: "How to choose",
          zh: "How to choose",
          ja: "How to choose"
        },
        paragraphs: [
          {
            ko: "낮+짐보통=AREX, 숙소가 버스 노선=버스, 막차 이후·아이 많음=택시. K-SUB로 도착 역 시설을 미리 보면 공항 이후 1시간이 부드러워져요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Daytime + normal bags = AREX; hotel on a bus line = bus; after last trains / many kids = taxi. Prefetch arrival-station facilities on K-SUB. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Daytime + normal bags = AREX; hotel on a bus line = bus; after last trains / many kids = taxi. Prefetch arrival-station facilities on K-SUB. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Daytime + normal bags = AREX; hotel on a bus line = bus; after last trains / many kids = taxi. Prefetch arrival-station facilities on K-SUB. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "인천공항1터미널역",
      "인천공항2터미널역",
      "서울역",
      "홍대입구역",
      "김포공항역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "toilets-inside-gates",
    icon: "train",
    title: {
      ko: "개찰구 안 화장실 찾는 법",
      en: "Finding restrooms inside Seoul fare gates",
      zh: "Finding restrooms inside Seoul fare gates",
      ja: "Finding restrooms inside Seoul fare gates"
    },
    description: {
      ko: "환승 중 급한 화장실, 개찰 안/밖 차이, 여행자 실수 방지.",
      en: "Urgent toilets mid-transfer, inside vs outside gates, and traveler pitfalls.",
      zh: "Urgent toilets mid-transfer, inside vs outside gates, and traveler pitfalls.",
      ja: "Urgent toilets mid-transfer, inside vs outside gates, and traveler pitfalls."
    },
    sections: [
      {
        heading: {
          ko: "왜 개찰 안이 중요한가",
          en: "Why inside-gate matters",
          zh: "Why inside-gate matters",
          ja: "Why inside-gate matters"
        },
        paragraphs: [
          {
            ko: "환승 중에 급하면 개찰을 나가지 않고 쓸 수 있는 화장실이 필요해요. 나가면 시간·요금·짐 동선이 한 번에 꼬여요. K-SUB는 역마다 개찰 안/밖을 구분해 보여 줍니다. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Mid-transfer urgency needs an inside-gate restroom. Leaving the gates snarls time, fare and bags. K-SUB labels inside vs outside per station. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Mid-transfer urgency needs an inside-gate restroom. Leaving the gates snarls time, fare and bags. K-SUB labels inside vs outside per station. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Mid-transfer urgency needs an inside-gate restroom. Leaving the gates snarls time, fare and bags. K-SUB labels inside vs outside per station. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "표지판 읽는 법",
          en: "Reading signs",
          zh: "Reading signs",
          ja: "Reading signs"
        },
        paragraphs: [
          {
            ko: "화장실 픽토그램과 함께 층·방면 화살표를 보세요. 큰 환승역은 화장실까지도 걸어가야 하니, 승강장에서 내리자마자 표지를 찾는 습관이 좋아요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Follow restroom pictograms plus floor/direction arrows. Big hubs still require a walk—spot signs as soon as you alight. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Follow restroom pictograms plus floor/direction arrows. Big hubs still require a walk—spot signs as soon as you alight. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Follow restroom pictograms plus floor/direction arrows. Big hubs still require a walk—spot signs as soon as you alight. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "아이·고령 동행",
          en: "Kids and seniors",
          zh: "Kids and seniors",
          ja: "Kids and seniors"
        },
        paragraphs: [
          {
            ko: "개찰 밖 화장실만 있는 역도 있어요. 동행이 있으면 출발 전에 K-SUB에서 ‘안’ 표시가 있는 역인지 확인하고, 없으면 한 정거장 계획을 바꾸세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Some stations only list outside-gate toilets. Check K-SUB for an inside mark before you ride; otherwise adjust by one stop. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Some stations only list outside-gate toilets. Check K-SUB for an inside mark before you ride; otherwise adjust by one stop. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Some stations only list outside-gate toilets. Check K-SUB for an inside mark before you ride; otherwise adjust by one stop. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "위생·혼잡",
          en: "Cleanliness and queues",
          zh: "Cleanliness and queues",
          ja: "Cleanliness and queues"
        },
        paragraphs: [
          {
            ko: "피크 시간에는 줄이 길어요. 가능하면 출발역에서 해결하고, 손소독제·티슈를 작은 파우치에 두면 편해요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Queues grow at peaks. Use the origin station when you can, and keep sanitizer/tissues in a small pouch. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Queues grow at peaks. Use the origin station when you can, and keep sanitizer/tissues in a small pouch. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Queues grow at peaks. Use the origin station when you can, and keep sanitizer/tissues in a small pouch. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "강남역",
      "홍대입구역",
      "서울역",
      "종로3가역",
      "신도림역",
      "왕십리역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "rush-hour-survival",
    icon: "train",
    title: {
      ko: "출퇴근 혼잡 피하는 실전 팁",
      en: "Surviving Seoul subway rush hour",
      zh: "Surviving Seoul subway rush hour",
      ja: "Surviving Seoul subway rush hour"
    },
    description: {
      ko: "혼잡 시간대, 칸 위치, 짐·관광객 동선 전략.",
      en: "Peak windows, car positioning, and luggage strategy for crowded trains.",
      zh: "Peak windows, car positioning, and luggage strategy for crowded trains.",
      ja: "Peak windows, car positioning, and luggage strategy for crowded trains."
    },
    sections: [
      {
        heading: {
          ko: "언제가 피크인가",
          en: "When peaks hit",
          zh: "When peaks hit",
          ja: "When peaks hit"
        },
        paragraphs: [
          {
            ko: "평일 아침·저녁이 가장 붐비고, 금요일 저녁·행사일은 더 길어질 수 있어요. 관광 일정이 유연하면 피크를 피해 이동하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Weekday mornings and evenings are densest; Friday evenings and event days stretch longer. Shift tourist legs off-peak when flexible. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Weekday mornings and evenings are densest; Friday evenings and event days stretch longer. Shift tourist legs off-peak when flexible. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Weekday mornings and evenings are densest; Friday evenings and event days stretch longer. Shift tourist legs off-peak when flexible. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "칸 고르기",
          en: "Pick your car",
          zh: "Pick your car",
          ja: "Pick your car"
        },
        paragraphs: [
          {
            ko: "엘리베이터·환승 계단 근처 칸은 더 붐비는 경우가 많아요. 반대로 빠른 환승이 필요하면 그 칸을 목표로 하되, 캐리어는 문 쪽 공간을 확보하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Cars by elevators/transfer stairs often pack denser. Aim there for fast transfers, but claim door-adjacent floor space for suitcases. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Cars by elevators/transfer stairs often pack denser. Aim there for fast transfers, but claim door-adjacent floor space for suitcases. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Cars by elevators/transfer stairs often pack denser. Aim there for fast transfers, but claim door-adjacent floor space for suitcases. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "짐 전략",
          en: "Luggage strategy",
          zh: "Luggage strategy",
          ja: "Luggage strategy"
        },
        paragraphs: [
          {
            ko: "피크에 대형 캐리어는 모두에게 힘들어요. 보관함에 맡기거나 낮 이동으로 바꾸세요. 백팩은 앞에 메면 충돌이 줄어요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Peak hours plus large suitcases strain everyone—use lockers or move by day. Wear backpacks on your front to reduce bumps. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Peak hours plus large suitcases strain everyone—use lockers or move by day. Wear backpacks on your front to reduce bumps. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Peak hours plus large suitcases strain everyone—use lockers or move by day. Wear backpacks on your front to reduce bumps. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "내림 준비",
          en: "Prepare to alight",
          zh: "Prepare to alight",
          ja: "Prepare to alight"
        },
        paragraphs: [
          {
            ko: "한 정거장 전에 출구 쪽으로 이동해 두세요. 문이 열리고 급하게 밀리면 위험해요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Shift toward the door one station early. Surging when doors open is unsafe. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Shift toward the door one station early. Surging when doors open is unsafe. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Shift toward the door one station early. Surging when doors open is unsafe. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "강남역",
      "신도림역",
      "을지로입구역",
      "홍대입구역",
      "잠실역",
      "교대역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "signs-apps-english",
    icon: "card",
    title: {
      ko: "영어 안내판·앱으로 길찾기",
      en: "English signs and apps for Seoul subway navigation",
      zh: "English signs and apps for Seoul subway navigation",
      ja: "English signs and apps for Seoul subway navigation"
    },
    description: {
      ko: "영어 표기 규칙, 한국어 역명 저장, K-SUB와 지도 앱 조합.",
      en: "English naming rules, saving Korean station names, and pairing K-SUB with maps.",
      zh: "English naming rules, saving Korean station names, and pairing K-SUB with maps.",
      ja: "English naming rules, saving Korean station names, and pairing K-SUB with maps."
    },
    sections: [
      {
        heading: {
          ko: "표기 규칙",
          en: "Naming patterns",
          zh: "Naming patterns",
          ja: "Naming patterns"
        },
        paragraphs: [
          {
            ko: "영어 역명은 로마자 표기를 쓰고, Line 2처럼 호선 번호가 병기돼요. 같은 발음이라도 표기가 헷갈릴 수 있어 K-SUB에 보이는 영어명과 한국어명을 함께 저장하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "English names use romanization with line numbers like Line 2. Spellings can confuse—save both the English and Korean labels shown on K-SUB. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "English names use romanization with line numbers like Line 2. Spellings can confuse—save both the English and Korean labels shown on K-SUB. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "English names use romanization with line numbers like Line 2. Spellings can confuse—save both the English and Korean labels shown on K-SUB. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "표지판 색",
          en: "Sign colors",
          zh: "Sign colors",
          ja: "Sign colors"
        },
        paragraphs: [
          {
            ko: "호선 색띠를 먼저 보고, 그다음 행선 방면 문구를 읽으면 속도가 나요. 색만 보고 타면 반대 방향을 탈 수 있으니 방면 문구는 필수예요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Read the line color first, then the destination text. Color alone can send you the wrong way. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Read the line color first, then the destination text. Color alone can send you the wrong way. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Read the line color first, then the destination text. Color alone can send you the wrong way. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "앱 조합",
          en: "App pairing",
          zh: "App pairing",
          ja: "App pairing"
        },
        paragraphs: [
          {
            ko: "K-SUB로 출구·화장실·보관함을 정한 뒤, 지도 앱으로 지상 도보를 이어가면 역할이 나뉘어 헷갈림이 줄어요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Use K-SUB for exits/restrooms/lockers, then a maps app for the aboveground walk—split jobs, fewer mistakes. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Use K-SUB for exits/restrooms/lockers, then a maps app for the aboveground walk—split jobs, fewer mistakes. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Use K-SUB for exits/restrooms/lockers, then a maps app for the aboveground walk—split jobs, fewer mistakes. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "오프라인 대비",
          en: "Offline backup",
          zh: "Offline backup",
          ja: "Offline backup"
        },
        paragraphs: [
          {
            ko: "지하에서는 신호가 약할 수 있어요. 핵심 역 페이지를 미리 열어 두거나 스크린샷을 저장해 두세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Signal drops underground. Prefetch key station pages or save screenshots. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Signal drops underground. Prefetch key station pages or save screenshots. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Signal drops underground. Prefetch key station pages or save screenshots. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "서울역",
      "명동역",
      "강남역",
      "홍대입구역",
      "경복궁역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  },
  {
    slug: "day-pass-vs-tmoney",
    icon: "card",
    title: {
      ko: "티머니 vs 관광·일일권 어떻게 고를까",
      en: "T-money vs tourist day passes in Seoul",
      zh: "T-money vs tourist day passes in Seoul",
      ja: "T-money vs tourist day passes in Seoul"
    },
    description: {
      ko: "체류 기간·환승·공항 이동 기준으로 카드 선택을 비교.",
      en: "Choose cards by trip length, transfers and airport legs.",
      zh: "Choose cards by trip length, transfers and airport legs.",
      ja: "Choose cards by trip length, transfers and airport legs."
    },
    sections: [
      {
        heading: {
          ko: "티머니형 교통카드",
          en: "T-money-style cards",
          zh: "T-money-style cards",
          ja: "T-money-style cards"
        },
        paragraphs: [
          {
            ko: "대부분의 여행자에게 기본값이에요. 버스·전철 환승에 유리하고 편의점에서 충전하기 쉬워요. 카드는 기념으로 가져가도 되고, 잔액 환불 규정은 판매처마다 다를 수 있어요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "The default for most visitors: easy bus/metro transfers and convenience-store top-ups. Keep it as a souvenir; refund rules vary by seller. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "The default for most visitors: easy bus/metro transfers and convenience-store top-ups. Keep it as a souvenir; refund rules vary by seller. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "The default for most visitors: easy bus/metro transfers and convenience-store top-ups. Keep it as a souvenir; refund rules vary by seller. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "일일·관광 패스",
          en: "Day/tourist passes",
          zh: "Day/tourist passes",
          ja: "Day/tourist passes"
        },
        paragraphs: [
          {
            ko: "하루 동안 이동이 매우 많을 때 검토할 만해요. 다만 공항철도 직통·일부 별도 요금 구간은 제외될 수 있으니 조건을 읽으세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Consider them only if you ride a lot in one day. AREX express and some special fares may be excluded—read the fine print. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Consider them only if you ride a lot in one day. AREX express and some special fares may be excluded—read the fine print. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Consider them only if you ride a lot in one day. AREX express and some special fares may be excluded—read the fine print. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "체류 기간별",
          en: "By trip length",
          zh: "By trip length",
          ja: "By trip length"
        },
        paragraphs: [
          {
            ko: "2–3일이면 교통카드 충전이 단순하고, 장기 체류·재방문이면 카드를 재사용하는 편이 편해요. 일정이 지하철 위주인지 버스 혼합인지 먼저 보세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "For 2–3 days, simple card top-ups win; longer or return trips favor reusing a card. Decide metro-only vs bus mix first. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "For 2–3 days, simple card top-ups win; longer or return trips favor reusing a card. Decide metro-only vs bus mix first. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "For 2–3 days, simple card top-ups win; longer or return trips favor reusing a card. Decide metro-only vs bus mix first. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      },
      {
        heading: {
          ko: "실수 방지",
          en: "Avoid mistakes",
          zh: "Avoid mistakes",
          ja: "Avoid mistakes"
        },
        paragraphs: [
          {
            ko: "친구와 카드 공유, 잔액 0으로 개찰 시도, 패스 적용 구간 오해가 대표적 실패예요. 출발 전 잔액·적용 범위를 확인하세요. 이 가이드는 여행자가 현장에서 바로 판단할 수 있도록 출구·환승·시설 기준으로 작성했으며, 역별 상세는 K-SUB 역 페이지의 화장실·보관함·엘리베이터·환승 칸 정보와 함께 보시면 더 정확해요. 운영 시간·요금·막차는 시기에 따라 바뀔 수 있으니 출발 직전 공식 안내와 함께 확인하세요.",
            en: "Sharing cards, tapping with zero balance and misunderstanding pass coverage are classic failures—verify balance and coverage before you go. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            zh: "Sharing cards, tapping with zero balance and misunderstanding pass coverage are classic failures—verify balance and coverage before you go. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go.",
            ja: "Sharing cards, tapping with zero balance and misunderstanding pass coverage are classic failures—verify balance and coverage before you go. This guide is written around exits, transfers and facilities so travelers can decide on the spot. Pair it with each station’s restroom, locker, elevator and transfer-car notes on K-SUB for precision. Hours, fares and last trains change—confirm with official notices right before you go."
          },
          {
            ko: "관련 역을 미리 북마크해 두면 지하에서 신호가 약할 때도 스크린샷으로 출구 번호와 개찰 안 시설을 확인할 수 있어요. 캐리어·유모차가 있다면 피크 시간을 피하고 엘리베이터 동선을 우선하세요. 문의나 오류 제보는 K-SUB 문의 페이지의 운영 이메일로 보내 주시면 데이터 개선에 반영합니다.",
            en: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            zh: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset.",
            ja: "Bookmark related stations so you can still check exit numbers and inside-gate facilities from screenshots when signal drops underground. With luggage or strollers, avoid peak hours and prioritize elevator routes. Send questions or corrections via the K-SUB contact email so we can improve the dataset."
          }
        ]
      }
    ],
    stations: [
      "인천공항1터미널역",
      "서울역",
      "홍대입구역",
      "강남역"
    ],
    sources: [
      {
        label: "Seoul Metro",
        url: "https://www.seoulmetro.co.kr"
      },
      {
        label: "K-SUB",
        url: "https://www.k-sub.com"
      }
    ]
  }
];
