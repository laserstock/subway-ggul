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
    "slug": "fare-explained",
    "icon": "card",
    "title": {
      "ko": "서울 지하철 요금·환승 완전 정리: 1,550원 기본운임, 30분 규칙, 신분당선 별도운임",
      "en": "Seoul Subway Fares & Transfers: ₩1,550 Base Fare, the 30-Minute Rule and Shinbundang Surcharges",
      "zh": "首尔地铁票价与换乘完全指南：1,550韩元基本票价、30分钟规则与新盆唐线附加费",
      "ja": "ソウル地下鉄の運賃と乗り換え完全ガイド：基本1,550ウォン・30分ルール・新盆唐線の別運賃"
    },
    "description": {
      "ko": "수도권 지하철 기본운임 1,550원과 거리 추가 요금, 환승 30·60분 규칙, 하차 미태그 1,550원, 신분당선 별도운임, 기후동행카드 단기권 범위까지 한 번에 정리했어요.",
      "en": "Capital-area subway fares explained: the ₩1,550 base fare, distance add-ons, 30/60-minute transfer windows, the missed tap-out penalty, Shinbundang Line surcharges and Climate Card coverage.",
      "zh": "一篇讲清首都圈地铁1,550韩元基本票价、距离加价、30/60分钟换乘规则、下车未刷卡罚金、新盆唐线附加费和气候同行卡短期券适用范围。",
      "ja": "首都圏地下鉄の基本運賃1,550ウォンと距離加算、乗り換え30・60分ルール、降車タッチ忘れの1,550ウォン、新盆唐線の別運賃、気候同行カード短期券の範囲をまとめました。"
    },
    "answers": [
      {
        "ko": "교통카드 기본운임은 10km까지 1,550원, 1회용 승차권은 1,650원에 보증금 500원이에요.",
        "en": "The transit-card base fare is ₩1,550 for up to 10 km; a single-journey ticket is ₩1,650 plus a refundable ₩500 deposit.",
        "zh": "交通卡基本票价为10公里内1,550韩元；单程票为1,650韩元，另加500韩元押金（可退）。",
        "ja": "交通カードの基本運賃は10kmまで1,550ウォン、1回券は1,650ウォンに保証金500ウォンが付きます。"
      },
      {
        "ko": "환승은 하차 태그 후 30분(21시~익일 7시는 60분) 안에 최대 4회까지 할인돼요.",
        "en": "Transfers must start within 30 minutes after tapping out (60 minutes from 21:00 to 07:00), up to four times.",
        "zh": "换乘须在下车刷卡后30分钟内（21:00至次日07:00为60分钟）开始，最多可换乘4次。",
        "ja": "乗り換えは降車タッチから30分以内（21時～翌7時は60分）に最大4回まで割引になります。"
      },
      {
        "ko": "2026년 3월 7일부터 하차 태그를 빠뜨리면 다음 승차 때 기본운임이 한 번 더 부과돼요.",
        "en": "Since 7 March 2026, a missed tap-out adds the base fare to your next ride.",
        "zh": "自2026年3月7日起，下车未刷卡将在下次乘车时加收一次基本票价。",
        "ja": "2026年3月7日から、降車時のタッチを忘れると次回乗車時に基本運賃が追加で課されます。"
      }
    ],
    "sections": [
      {
        "heading": {
          "ko": "기본운임과 거리 요금",
          "en": "Base fare and distance charges",
          "zh": "基本票价与距离加价",
          "ja": "基本運賃と距離加算"
        },
        "paragraphs": [
          {
            "ko": "서울·수도권 도시철도의 교통카드 기본운임은 10km까지 1,550원이에요. 10km를 넘으면 10~50km 구간은 5km마다 100원, 50km를 넘으면 8km마다 100원씩 올라가요. 대부분의 시내 관광 동선은 10km 안팎이라 카드로 한 번 찍으면 1,550원이면 끝나는 경우가 많아요.",
            "en": "The transit-card base fare on Seoul and capital-area urban rail is ₩1,550 for the first 10 km. Beyond 10 km it adds ₩100 for every 5 km up to 50 km, and ₩100 for every 8 km after 50 km. Most city sightseeing trips stay near or under 10 km, so a single tap is often just ₩1,550.",
            "zh": "首尔及首都圈城市铁路的交通卡基本票价为10公里内1,550韩元。超过10公里后，10~50公里每5公里加收100韩元，超过50公里每8公里加收100韩元。市内大部分观光路线都在10公里左右，刷卡乘车往往1,550韩元就够了。",
            "ja": "ソウル・首都圏の都市鉄道の交通カード基本運賃は10kmまで1,550ウォンです。10kmを超えると10～50kmは5kmごとに100ウォン、50km超は8kmごとに100ウォン加算されます。市内観光の多くは10km前後なので、カード1回タッチで1,550ウォンで済むことが多いです。"
          },
          {
            "ko": "1회용 승차권은 1,650원이고 보증금 500원이 별도로 붙어요. 도착역 보증금 환급기에 승차권을 넣으면 500원을 돌려받을 수 있어요. 06:30 이전 첫 승차에는 20% 조조할인이 적용돼요.",
            "en": "A single-journey ticket costs ₩1,650 plus a ₩500 deposit. Insert the ticket into a deposit refund machine at your arrival station to get the ₩500 back. Boarding your first ride before 06:30 gets a 20% early-bird discount.",
            "zh": "单程票为1,650韩元，另需支付500韩元押金。到站后把车票投入押金退还机即可取回500韩元。早上06:30前首次乘车可享20%早鸟优惠。",
            "ja": "1回券は1,650ウォンで、保証金500ウォンが別途かかります。到着駅の保証金払戻機に切符を入れると500ウォンが返ってきます。06:30より前の初回乗車には20%の早朝割引が適用されます。"
          }
        ]
      },
      {
        "heading": {
          "ko": "환승은 ‘무료’가 아니라 거리 합산",
          "en": "Transfers are not free: one base fare, total distance",
          "zh": "换乘不是“免费”，而是合并计算距离",
          "ja": "乗り換えは「無料」ではなく距離で精算"
        },
        "paragraphs": [
          {
            "ko": "지하철끼리 개찰구 안에서 갈아타면 추가 기본운임이 없어요. 버스나 다른 노선으로 갈아탈 때도 한 장의 카드로 하차 태그 후 30분 안(21시~익일 7시는 60분)에 타면 환승 할인이 적용돼요. 환승은 최대 4회(총 5회 승차)까지 인정돼요.",
            "en": "Changing between subway lines inside the fare gates does not charge a second base fare. The same applies when switching to a bus or another line: tap out, then board within 30 minutes (60 minutes from 21:00 to 07:00) using the same card. Up to four transfers (five rides in total) are allowed.",
            "zh": "在检票口内换乘地铁线路不会再次收取基本票价。换乘公交或其他线路也一样，下车刷卡后用同一张卡在30分钟内（21:00至次日07:00为60分钟）上车即可享受换乘优惠。最多可换乘4次（共乘车5次）。",
            "ja": "改札内で地下鉄同士を乗り換える場合、基本運賃は二重にかかりません。バスや別路線に乗り換えるときも、同じカードで降車タッチから30分以内（21時～翌7時は60分）に乗れば乗継割引が適用されます。乗り換えは最大4回（合計5回乗車）まで認められます。"
          },
          {
            "ko": "환승 요금은 ‘이용한 수단 중 가장 높은 기본운임 + 전체 이동 거리에 따른 추가운임’이에요. 다시 말해 두 번째 교통수단이 공짜인 게 아니라, 기본운임을 한 번만 내고 전체 거리로 정산하는 구조예요. 같은 노선·같은 차량에 바로 다시 타는 경우와 개찰구를 나갔다가 다시 들어오는 지하철→지하철 이동은 환승으로 인정되지 않아요. 버스에서 내릴 때도 카드를 찍어야 환승이 이어져요.",
            "en": "The fare is the highest base fare among the modes you used, plus the distance charge on the total distance travelled. In other words, the second mode is not literally free: you pay one base fare and settle the total distance. Reboarding the same line or the same train does not count as a transfer, and leaving the gates to re-enter for another subway line breaks the subway-to-subway transfer. Tap out when leaving a bus too so the transfer carries over.",
            "zh": "换乘票价按“所乘交通工具中最高的基本票价 + 总移动距离的加价”计算。也就是说，第二种交通工具并非完全免费，而是只付一次基本票价，再按总距离结算。同一线路、同一车辆立即重新上车，或出站后再进站换乘地铁，都不算换乘。下公交时也要刷卡，换乘才会延续。",
            "ja": "乗継運賃は「利用した交通手段のうち最も高い基本運賃＋総移動距離に応じた加算運賃」です。つまり2つ目の交通手段が完全に無料なわけではなく、基本運賃を一度だけ払って全体の距離で精算する仕組みです。同じ路線・同じ車両への乗り直しや、改札を出てから再入場する地下鉄→地下鉄の移動は乗継と認められません。バスを降りる時もカードをタッチして乗継を引き継ぎましょう。"
          }
        ]
      },
      {
        "heading": {
          "ko": "하차 태그를 빠뜨리면 1,550원이 더 붙어요",
          "en": "A missed tap-out adds ₩1,550",
          "zh": "下车未刷卡会再加收1,550韩元",
          "ja": "降車タッチを忘れると1,550ウォン追加"
        },
        "paragraphs": [
          {
            "ko": "2026년 3월 7일 첫차부터 수도권 도시철도 전 구간에서 하차 태그를 빠뜨리면 다음 승차 때 기본운임이 추가로 부과돼요. 어른 1,550원, 청소년 900원, 어린이 550원이에요. 지하철만 탈 때도 예외가 아니니 내릴 때 반드시 카드를 찍어야 해요. 정기권·1회권·우대권은 이 방식이 적용되지 않아요.",
            "en": "Since the first train on 7 March 2026, missing a tap-out anywhere on metropolitan urban rail adds the base fare to your next ride: ₩1,550 for adults, ₩900 for youth and ₩550 for children. Riding the subway only is no exception, so always tap out on exit. Period passes, single-journey tickets and preferential tickets are not charged this way.",
            "zh": "自2026年3月7日首班车起，在首都圈城市铁路全线，下车未刷卡将在下次乘车时加收基本票价：成人1,550韩元、青少年900韩元、儿童550韩元。只坐地铁也不例外，下车时一定要刷卡。定期票、单程票和优惠票不适用此规则。",
            "ja": "2026年3月7日の始発から、首都圏の都市鉄道全線で降車タッチを忘れると次回乗車時に基本運賃が追加されます。大人1,550ウォン、青少年900ウォン、子ども550ウォンです。地下鉄だけの利用でも例外ではないので、降りる時は必ずカードをタッチしましょう。定期券・1回券・優待券にはこの方式は適用されません。"
          }
        ],
        "warning": {
          "title": {
            "ko": "지하철만 타도 하차 태그는 필수예요",
            "en": "Tap out even when you only ride the subway",
            "zh": "只坐地铁也要下车刷卡",
            "ja": "地下鉄だけでも降車タッチは必須"
          },
          "body": {
            "ko": "하차 태그를 빠뜨린 채 다음에 개찰구를 통과하면 그 승차에 기본운임 1,550원이 함께 빠져나가요. 내릴 때 카드가 안 찍혔다면 역무원이나 승차역 안내센터에 먼저 확인하세요.",
            "en": "If you pass the gate next time without having tapped out, your next ride is charged the base fare of ₩1,550 as well. If the exit reader did not register your card, check with station staff or the information center before your next ride.",
            "zh": "下车未刷卡就直接在下次进闸，会在当次乘车费之外再扣一次1,550韩元基本票价。如果出站时刷卡没有反应，请先向站务员或上车站客服中心确认。",
            "ja": "降車タッチを忘れたまま次に改札を通ると、その乗車の基本運賃1,550ウォンが一緒に引かれます。降りる時にタッチできなかった場合は、駅係員か乗車駅の案内所に先に確認してください。"
          }
        }
      },
      {
        "heading": {
          "ko": "15분 안에 같은 역에서 다시 타면 기본운임은 한 번만",
          "en": "Re-entering the same station within 15 minutes",
          "zh": "15分钟内从同一车站重新进站",
          "ja": "同じ駅で15分以内に再入場した場合"
        },
        "paragraphs": [
          {
            "ko": "같은 역·같은 호선에서 15분 안에 다시 들어오면 1회에 한해 기본운임을 다시 받지 않아요. 예를 들어 화장실이나 물건을 두고 와서 같은 역에 다시 들어가는 경우에 유용해요. 다만 공항철도·신분당선·김포골드라인·인천1·2호선 등 일부 노선은 제외되고, 1회권·정기권에도 적용되지 않아요.",
            "en": "Re-entering the same station on the same line within 15 minutes does not charge the base fare again, once per trip. That helps when you step out for a restroom or leave something behind in the station area. It does not apply on some lines — including AREX, the Shinbundang Line, Gimpo Goldline and Incheon Lines 1 and 2 — or to single-journey tickets and period passes.",
            "zh": "在同一车站同一条线路，15分钟内重新进站时，一次可免收基本票价。比如出去上洗手间或把东西落在站内，再回到同一车站时很有用。但机场铁路、新盆唐线、金浦轻轨、仁川1、2号线等部分线路除外，单程票和定期票也不适用。",
            "ja": "同じ駅・同じ路線で15分以内に再入場すると、1回に限り基本運賃は再利用されません。トイレに寄ったり忘れ物をして同じ駅に戻るときに便利です。ただし空港鉄道・新盆唐線・金浦軽電鉄・仁川1・2号線など一部路線は対象外で、1回券や定期券にも適用されません。"
          }
        ]
      },
      {
        "heading": {
          "ko": "신분당선·공항철도는 별도운임이 있어요",
          "en": "Separate-fare lines: Shinbundang and AREX",
          "zh": "新盆唐线和机场铁路另收附加费",
          "ja": "新盆唐線・空港鉄道には別運賃があります"
        },
        "paragraphs": [
          {
            "ko": "신분당선은 일반 지하철 요금에 별도운임이 붙는 노선이에요. 승차할 때 기본운임을 내고, 하차·환승 게이트에서 구간별 별도운임을 정산해요. 별도운임은 왕복 각각 부과돼요. 1회권은 교통카드보다 100원 더해요(신사~강남 1회권 2,350원). 예를 들어 신사→강남은 2,250원(기본 1,550원+별도운임 700원), 강남→판교는 2,650원(기본 1,550원+별도운임 1,000원+거리 100원)이에요.",
            "en": "The Shinbundang Line adds a separate surcharge on top of the regular subway fare. You pay the base fare on entry and settle the section surcharge at the exit or transfer gate. The surcharge is charged in each direction. Single-journey tickets cost ₩100 more than transit cards (Sinsa–Gangnam single ticket: ₩2,350). For example, Sinsa→Gangnam is ₩2,250 (₩1,550 base + ₩700 surcharge), and Gangnam→Pangyo is ₩2,650 (₩1,550 base + ₩1,000 surcharge + ₩100 distance).",
            "zh": "新盆唐线在普通地铁票价之外另收附加费。进站时支付基本票价，出站或换乘闸机时按区间结算附加费，往返方向各收一次。单程票比交通卡贵100韩元（新沙~江南单程票2,350韩元）。例如新沙→江南为2,250韩元（基本1,550+附加700），江南→板桥为2,650韩元（基本1,550+附加1,000+距离加价100）。",
            "ja": "新盆唐線は通常の地下鉄運賃に別運賃が加算される路線です。乗車時に基本運賃を払い、降車・乗換ゲートで区間ごとの別運賃を精算します。別運賃は往復それぞれにかかります。1回券は交通カードより100ウォン高く（新沙～江南の1回券2,350ウォン）、例えば新沙→江南は2,250ウォン（基本1,550＋別運賃700）、江南→板橋は2,650ウォン（基本1,550＋別運賃1,000＋距離100）です。"
          }
        ],
        "table": {
          "head": [
            {
              "ko": "구간",
              "en": "Section",
              "zh": "区间",
              "ja": "区間"
            },
            {
              "ko": "별도운임(교통카드)",
              "en": "Surcharge (transit card)",
              "zh": "附加费（交通卡）",
              "ja": "別運賃（交通カード）"
            },
            {
              "ko": "참고",
              "en": "Note",
              "zh": "备注",
              "ja": "備考"
            }
          ],
          "rows": [
            [
              {
                "ko": "신사~강남",
                "en": "Sinsa–Gangnam",
                "zh": "新沙~江南",
                "ja": "新沙～江南"
              },
              {
                "ko": "700원",
                "en": "₩700",
                "zh": "700韩元",
                "ja": "700ウォン"
              },
              {
                "ko": "1회권 2,350원",
                "en": "Single ticket ₩2,350",
                "zh": "单程票2,350韩元",
                "ja": "1回券2,350ウォン"
              }
            ],
            [
              {
                "ko": "강남~정자",
                "en": "Gangnam–Jeongja",
                "zh": "江南~亭子",
                "ja": "江南～亭子"
              },
              {
                "ko": "1,000원",
                "en": "₩1,000",
                "zh": "1,000韩元",
                "ja": "1,000ウォン"
              },
              {
                "ko": "—",
                "en": "—",
                "zh": "—",
                "ja": "—"
              }
            ],
            [
              {
                "ko": "정자~광교",
                "en": "Jeongja–Gwanggyo",
                "zh": "亭子~光教",
                "ja": "亭子～光教"
              },
              {
                "ko": "1,000원",
                "en": "₩1,000",
                "zh": "1,000韩元",
                "ja": "1,000ウォン"
              },
              {
                "ko": "—",
                "en": "—",
                "zh": "—",
                "ja": "—"
              }
            ],
            [
              {
                "ko": "강남~광교",
                "en": "Gangnam–Gwanggyo",
                "zh": "江南~光教",
                "ja": "江南～光教"
              },
              {
                "ko": "1,500원",
                "en": "₩1,500",
                "zh": "1,500韩元",
                "ja": "1,500ウォン"
              },
              {
                "ko": "—",
                "en": "—",
                "zh": "—",
                "ja": "—"
              }
            ],
            [
              {
                "ko": "신사~정자",
                "en": "Sinsa–Jeongja",
                "zh": "新沙~亭子",
                "ja": "新沙～亭子"
              },
              {
                "ko": "1,700원",
                "en": "₩1,700",
                "zh": "1,700韩元",
                "ja": "1,700ウォン"
              },
              {
                "ko": "—",
                "en": "—",
                "zh": "—",
                "ja": "—"
              }
            ],
            [
              {
                "ko": "신사~광교",
                "en": "Sinsa–Gwanggyo",
                "zh": "新沙~光教",
                "ja": "新沙～光教"
              },
              {
                "ko": "2,200원",
                "en": "₩2,200",
                "zh": "2,200韩元",
                "ja": "2,200ウォン"
              },
              {
                "ko": "—",
                "en": "—",
                "zh": "—",
                "ja": "—"
              }
            ]
          ]
        }
      },
      {
        "heading": {
          "ko": "공항철도는 청라~인천공항 구간이 독립운임",
          "en": "AREX: the Cheongna–Incheon Airport section is separate",
          "zh": "机场铁路：青罗~仁川机场区间单独计费",
          "ja": "空港鉄道は青羅～仁川空港が独立運賃"
        },
        "paragraphs": [
          {
            "ko": "공항철도는 서울역~청라국제도시 구간이 통합환승에 포함되고, 청라국제도시~인천공항2터미널 구간은 독립운임이에요. 인천공항에서 서울역까지 일반열차는 교통카드 기준 1터미널 4,750원, 2터미널 5,350원이에요. 서울역~인천공항 직통열차는 별도 승차권 13,000원이에요.",
            "en": "On AREX, Seoul Station to Cheongna International City is part of the integrated transfer fare, while Cheongna International City to Incheon Airport Terminal 2 is an independent-fare section. An all-stop train from the airport to Seoul Station costs ₩4,750 from Terminal 1 and ₩5,350 from Terminal 2 with a transit card; the Seoul Station–Incheon Airport express train requires a separate ₩13,000 ticket.",
            "zh": "机场铁路的首尔站~青罗国际都市区间纳入综合换乘，青罗国际都市~仁川机场第2航站楼区间则单独计费。机场到首尔站的普通列车交通卡票价为第1航站楼4,750韩元、第2航站楼5,350韩元；首尔站~仁川机场直达列车需另购13,000韩元车票。",
            "ja": "空港鉄道はソウル駅～青羅国際都市が統合乗継に含まれ、青羅国際都市～仁川空港第2ターミナルは独立運賃区間です。空港からソウル駅までの一般列車は交通カードで第1ターミナル4,750ウォン、第2ターミナル5,350ウォン、ソウル駅～仁川空港の直通列車は別途13,000ウォンの乗車券が必要です。"
          }
        ]
      },
      {
        "heading": {
          "ko": "기후동행카드 단기권: 서울 안에서만 통하는 무제한권",
          "en": "Climate Card short-term pass: unlimited rides inside Seoul",
          "zh": "气候同行卡短期券：仅限首尔市内的无限乘车券",
          "ja": "気候同行カード短期券：ソウル市内限定の乗り放題"
        },
        "paragraphs": [
          {
            "ko": "기후동행카드 단기권은 서울시 지하철과 서울시 면허 시내·마을·심야버스를 정해진 기간 무제한으로 타는 패스예요. 1일 5,000원, 2일 8,000원, 3일 10,000원, 5일 15,000원, 7일 20,000원이고 실물카드는 3,000원이에요. 하루에 지하철을 세 번 이상 탄다면 단기권이 더 저렴할 수 있어요.",
            "en": "The Climate Card short-term pass gives unlimited rides on Seoul subway lines and Seoul-licensed city, village and night buses for a set period: ₩5,000 for 1 day, ₩8,000 for 2 days, ₩10,000 for 3 days, ₩15,000 for 5 days and ₩20,000 for 7 days, plus ₩3,000 for a physical card. If you ride the subway three or more times a day, the pass can cost less.",
            "zh": "气候同行卡短期券可在有效期内无限次乘坐首尔市地铁和首尔市牌照的市内、社区、深夜公交：1日5,000、2日8,000、3日10,000、5日15,000、7日20,000韩元，实体卡另加3,000韩元。每天乘坐地铁三次以上时，短期券可能更划算。",
            "ja": "気候同行カード短期券は、ソウル市の地下鉄とソウル市免許の市内・マウル・深夜バスが期間中乗り放題になるパスです。1日5,000ウォン、2日8,000ウォン、3日10,000ウォン、5日15,000ウォン、7日20,000ウォン（実物カード3,000ウォン）です。1日に地下鉄を3回以上乗るなら短期券の方が安くなる場合があります。"
          },
          {
            "ko": "주의할 점은 적용 범위예요. 신분당선·GTX·서울 밖 지하철·광역버스·공항버스(리무진)에는 쓸 수 없어요. 공항철도는 서울에서 공항으로 가서 내리는 건 되지만, 공항에서 서울 방향 승차는 안 돼요. 범위 밖 역에서 내리면 승차역부터 하차역까지 전액 별도로 부과돼요. 2026년 3월 17일부터 1~8호선 273개 역 발매기에서 해외 Visa·Mastercard로도 구매·충전할 수 있고(평균 3.7% 수수료), 30일권은 2026년 10월 1일 종료됐어요.",
            "en": "Mind the coverage. The pass is not valid on the Shinbundang Line, GTX, subways outside Seoul, intercity buses or airport limousine buses. On AREX you can ride from Seoul to the airport and exit, but you cannot board at the airport toward Seoul. Exiting outside the covered zone charges the full fare from your boarding station separately. Since 17 March 2026, foreign-issued Visa and Mastercard cards can also buy and top up the pass at machines in 273 Line 1–8 stations (about a 3.7% fee); the 30-day pass ended on 1 October 2026.",
            "zh": "要注意适用范围。新盆唐线、GTX、首尔以外地铁、广域公交和机场大巴（豪华巴士）不能使用。机场铁路可以从首尔乘车到机场下车，但不能从机场乘车前往首尔。在范围外车站下车时，需另行支付从上车站到下车站的全额票价。2026年3月17日起，1~8号线273个车站的发售机也可用海外Visa、Mastercard购买和充值（平均3.7%手续费）；30日券已于2026年10月1日结束。",
            "ja": "注意したいのは利用範囲です。新盆唐線・GTX・ソウル市外の地下鉄・広域バス・空港リムジンバスでは使えません。空港鉄道はソウルから空港へ行って降りることはできますが、空港からソウル方面への乗車はできません。範囲外の駅で降りると乗車駅から降車駅までの全額が別途請求されます。2026年3月17日から1～8号線273駅の券売機で海外発行のVisa・Mastercardでも購入・チャージでき（平均3.7%の手数料）、30日券は2026年10月1日に終了しました。"
          }
        ]
      },
      {
        "heading": {
          "ko": "여행자 체크리스트",
          "en": "Traveler checklist",
          "zh": "旅行者核对清单",
          "ja": "旅行者向けチェックリスト"
        },
        "paragraphs": [
          {
            "ko": "① 한 사람당 카드 한 장을 준비하고, 개찰구에 들어갈 때와 나올 때 모두 태그하세요. ② 잔액이 부족하면 개찰구에서 막히니 편의점·역 충전기에서 미리 충전하세요. ③ 지하철→버스 환승은 하차 후 30분(야간 60분) 안에 타고, 버스에서 내릴 때도 태그하세요. ④ 신분당선·공항철도 직통은 별도 요금을 미리 계산하세요. ⑤ 하루 3~4회 이상 서울 안에서만 이동한다면 기후동행카드 단기권과 비교하세요.",
            "en": "① Carry one card per person and tap both on entry and on exit. ② Top up at convenience stores or station machines before your balance runs low. ③ Take a bus within 30 minutes of leaving the subway (60 minutes at night) and tap out when you leave the bus too. ④ Budget separately for Shinbundang Line and AREX express fares. ⑤ If you ride three or four times a day within Seoul, compare the Climate Card short-term pass.",
            "zh": "① 每人准备一张卡，进闸和出闸都要刷卡。② 余额不足会在闸机前被拦，请在便利店或车站充值机提前充值。③ 地铁换公交请在下车后30分钟（夜间60分钟）内上车，下公交时也要刷卡。④ 新盆唐线和机场铁路直达列车需另行预算。⑤ 如果每天在首尔市内乘坐3~4次以上，可比较气候同行卡短期券。",
            "ja": "① 1人1枚カードを用意し、改札に入る時も出る時もタッチしましょう。② 残高不足で改札で止まらないよう、コンビニや駅のチャージ機で早めにチャージを。③ 地下鉄→バスの乗り換えは降車から30分以内（夜間60分）に乗り、バスを降りる時もタッチします。④ 新盆唐線・空港鉄道直通の別運賃は別に計算しておきましょう。⑤ 1日に3～4回以上ソウル市内だけを移動するなら、気候同行カード短期券と比較してみましょう。"
          }
        ]
      },
      {
        "heading": {
          "ko": "자주 묻는 질문",
          "en": "Frequently asked questions",
          "zh": "常见问题",
          "ja": "よくある質問"
        },
        "paragraphs": [
          {
            "ko": "서울 지하철 환승은 무료인가요?",
            "en": "Are Seoul subway transfers free?",
            "zh": "首尔地铁换乘免费吗？",
            "ja": "ソウル地下鉄の乗り換えは無料ですか？"
          },
          {
            "ko": "아니요. 두 번째 교통수단이 공짜가 아니라 기본운임을 한 번만 내고 전체 거리에 따른 추가운임만 내는 구조예요.",
            "en": "No. The second mode is not free; you pay one base fare and a distance charge on the total trip.",
            "zh": "不是。第二段并非免费，而是只付一次基本票价，再按总距离支付加价。",
            "ja": "いいえ。2つ目が無料なのではなく、基本運賃を一度だけ払い、全体の距離に応じた加算運賃を払う仕組みです。"
          },
          {
            "ko": "버스에서 지하철로 갈아탈 때 몇 분 안에 타야 하나요?",
            "en": "How long do I have to transfer from a bus to the subway?",
            "zh": "从公交换地铁要在多少分钟内上车？",
            "ja": "バスから地下鉄に乗り換えるには何分以内に乗ればいいですか？"
          },
          {
            "ko": "하차 태그 후 30분 안(21시~익일 7시는 60분)에 타야 하며, 최대 4회까지 환승 할인이 적용됩니다.",
            "en": "Board within 30 minutes after tapping out (60 minutes from 21:00 to 07:00); up to four transfers are discounted.",
            "zh": "下车刷卡后30分钟内（21:00至次日07:00为60分钟）上车，最多可享受4次换乘优惠。",
            "ja": "降車タッチから30分以内（21時～翌7時は60分）に乗る必要があり、最大4回まで乗継割引が適用されます。"
          },
          {
            "ko": "개찰구를 나갔다가 15분 안에 다시 들어오면 요금이 또 나가나요?",
            "en": "If I leave the gates and re-enter within 15 minutes, am I charged again?",
            "zh": "出闸后15分钟内再进站会再收费吗？",
            "ja": "改札を出て15分以内に再入場すると運賃はまたかかりますか？"
          },
          {
            "ko": "같은 역·같은 호선에서 15분 안에 1회 재입장하면 기본운임은 다시 받지 않습니다. 다만 공항철도·신분당선·김포골드라인 등은 제외됩니다.",
            "en": "Re-entering the same station on the same line within 15 minutes is exempt from the base fare once, but AREX, the Shinbundang Line and Gimpo Goldline are excluded.",
            "zh": "在同一车站同一条线路，15分钟内重新进站一次免收基本票价。但机场铁路、新盆唐线、金浦轻轨等除外。",
            "ja": "同じ駅・同じ路線で15分以内の再入場は1回に限り基本運賃はかかりません。ただし空港鉄道・新盆唐線・金浦軽電鉄などは対象外です。"
          },
          {
            "ko": "신분당선은 왜 더 비싼가요?",
            "en": "Why is the Shinbundang Line more expensive?",
            "zh": "为什么新盆唐线更贵？",
            "ja": "新盆唐線はなぜ高いのですか？"
          },
          {
            "ko": "신분당선은 별도운임 700~2,200원이 붙는 민자 노선입니다. 강남→판교는 2,650원, 신사→강남은 2,250원입니다.",
            "en": "It is a privately financed line with a ₩700–₩2,200 surcharge: Gangnam→Pangyo is ₩2,650 and Sinsa→Gangnam is ₩2,250.",
            "zh": "新盆唐线是民资线路，加收700~2,200韩元附加费：江南→板桥2,650韩元，新沙→江南2,250韩元。",
            "ja": "新盆唐線は700～2,200ウォンの別運賃が付く民活路線です。江南→板橋は2,650ウォン、新沙→江南は2,250ウォンです。"
          },
          {
            "ko": "하차할 때 카드를 안 찍으면 어떻게 되나요?",
            "en": "What happens if I forget to tap out?",
            "zh": "下车忘记刷卡会怎样？",
            "ja": "降りる時にタッチを忘れるとどうなりますか？"
          },
          {
            "ko": "2026년 3월 7일부터 다음 승차 때 기본운임이 추가로 부과됩니다. 어른은 1,550원입니다.",
            "en": "Since 7 March 2026, the base fare is added to your next ride — ₩1,550 for adults.",
            "zh": "自2026年3月7日起，下次乘车时会加收基本票价，成人为1,550韩元。",
            "ja": "2026年3月7日から次回乗車時に基本運賃が追加で課されます。大人は1,550ウォンです。"
          },
          {
            "ko": "기후동행카드 단기권으로 신분당선·GTX를 탈 수 있나요?",
            "en": "Can I use the Climate Card short-term pass on the Shinbundang Line or GTX?",
            "zh": "气候同行卡短期券能坐新盆唐线和GTX吗？",
            "ja": "気候同行カード短期券で新盆唐線・GTXに乗れますか？"
          },
          {
            "ko": "아닙니다. 신분당선·GTX·서울 밖 지하철·광역버스·공항버스는 제외이며, 공항철도도 공항에서 서울 방향 승차는 불가능합니다.",
            "en": "No. The Shinbundang Line, GTX, subways outside Seoul, intercity buses and airport buses are excluded, and AREX cannot be boarded at the airport toward Seoul.",
            "zh": "不能。新盆唐线、GTX、首尔以外地铁、广域公交和机场大巴均除外，机场铁路也不能从机场乘车前往首尔。",
            "ja": "いいえ。新盆唐線・GTX・ソウル市外の地下鉄・広域バス・空港バスは除外され、空港鉄道も空港からソウル方面へは乗車できません。"
          }
        ]
      }
    ],
    "faq": [
      {
        "question": {
          "ko": "서울 지하철 환승은 무료인가요?",
          "en": "Are Seoul subway transfers free?",
          "zh": "首尔地铁换乘免费吗？",
          "ja": "ソウル地下鉄の乗り換えは無料ですか？"
        },
        "answer": {
          "ko": "아니요. 두 번째 교통수단이 공짜가 아니라 기본운임을 한 번만 내고 전체 거리에 따른 추가운임만 내는 구조예요.",
          "en": "No. The second mode is not free; you pay one base fare and a distance charge on the total trip.",
          "zh": "不是。第二段并非免费，而是只付一次基本票价，再按总距离支付加价。",
          "ja": "いいえ。2つ目が無料なのではなく、基本運賃を一度だけ払い、全体の距離に応じた加算運賃を払う仕組みです。"
        }
      },
      {
        "question": {
          "ko": "버스에서 지하철로 갈아탈 때 몇 분 안에 타야 하나요?",
          "en": "How long do I have to transfer from a bus to the subway?",
          "zh": "从公交换地铁要在多少分钟内上车？",
          "ja": "バスから地下鉄に乗り換えるには何分以内に乗ればいいですか？"
        },
        "answer": {
          "ko": "하차 태그 후 30분 안(21시~익일 7시는 60분)에 타야 하며, 최대 4회까지 환승 할인이 적용됩니다.",
          "en": "Board within 30 minutes after tapping out (60 minutes from 21:00 to 07:00); up to four transfers are discounted.",
          "zh": "下车刷卡后30分钟内（21:00至次日07:00为60分钟）上车，最多可享受4次换乘优惠。",
          "ja": "降車タッチから30分以内（21時～翌7時は60分）に乗る必要があり、最大4回まで乗継割引が適用されます。"
        }
      },
      {
        "question": {
          "ko": "개찰구를 나갔다가 15분 안에 다시 들어오면 요금이 또 나가나요?",
          "en": "If I leave the gates and re-enter within 15 minutes, am I charged again?",
          "zh": "出闸后15分钟内再进站会再收费吗？",
          "ja": "改札を出て15分以内に再入場すると運賃はまたかかりますか？"
        },
        "answer": {
          "ko": "같은 역·같은 호선에서 15분 안에 1회 재입장하면 기본운임은 다시 받지 않습니다. 다만 공항철도·신분당선·김포골드라인 등은 제외됩니다.",
          "en": "Re-entering the same station on the same line within 15 minutes is exempt from the base fare once, but AREX, the Shinbundang Line and Gimpo Goldline are excluded.",
          "zh": "在同一车站同一条线路，15分钟内重新进站一次免收基本票价。但机场铁路、新盆唐线、金浦轻轨等除外。",
          "ja": "同じ駅・同じ路線で15分以内の再入場は1回に限り基本運賃はかかりません。ただし空港鉄道・新盆唐線・金浦軽電鉄などは対象外です。"
        }
      },
      {
        "question": {
          "ko": "신분당선은 왜 더 비싼가요?",
          "en": "Why is the Shinbundang Line more expensive?",
          "zh": "为什么新盆唐线更贵？",
          "ja": "新盆唐線はなぜ高いのですか？"
        },
        "answer": {
          "ko": "신분당선은 별도운임 700~2,200원이 붙는 민자 노선입니다. 강남→판교는 2,650원, 신사→강남은 2,250원입니다.",
          "en": "It is a privately financed line with a ₩700–₩2,200 surcharge: Gangnam→Pangyo is ₩2,650 and Sinsa→Gangnam is ₩2,250.",
          "zh": "新盆唐线是民资线路，加收700~2,200韩元附加费：江南→板桥2,650韩元，新沙→江南2,250韩元。",
          "ja": "新盆唐線は700～2,200ウォンの別運賃が付く民活路線です。江南→板橋は2,650ウォン、新沙→江南は2,250ウォンです。"
        }
      },
      {
        "question": {
          "ko": "하차할 때 카드를 안 찍으면 어떻게 되나요?",
          "en": "What happens if I forget to tap out?",
          "zh": "下车忘记刷卡会怎样？",
          "ja": "降りる時にタッチを忘れるとどうなりますか？"
        },
        "answer": {
          "ko": "2026년 3월 7일부터 다음 승차 때 기본운임이 추가로 부과됩니다. 어른은 1,550원입니다.",
          "en": "Since 7 March 2026, the base fare is added to your next ride — ₩1,550 for adults.",
          "zh": "自2026年3月7日起，下次乘车时会加收基本票价，成人为1,550韩元。",
          "ja": "2026年3月7日から次回乗車時に基本運賃が追加で課されます。大人は1,550ウォンです。"
        }
      },
      {
        "question": {
          "ko": "기후동행카드 단기권으로 신분당선·GTX를 탈 수 있나요?",
          "en": "Can I use the Climate Card short-term pass on the Shinbundang Line or GTX?",
          "zh": "气候同行卡短期券能坐新盆唐线和GTX吗？",
          "ja": "気候同行カード短期券で新盆唐線・GTXに乗れますか？"
        },
        "answer": {
          "ko": "아닙니다. 신분당선·GTX·서울 밖 지하철·광역버스·공항버스는 제외이며, 공항철도도 공항에서 서울 방향 승차는 불가능합니다.",
          "en": "No. The Shinbundang Line, GTX, subways outside Seoul, intercity buses and airport buses are excluded, and AREX cannot be boarded at the airport toward Seoul.",
          "zh": "不能。新盆唐线、GTX、首尔以外地铁、广域公交和机场大巴均除外，机场铁路也不能从机场乘车前往首尔。",
          "ja": "いいえ。新盆唐線・GTX・ソウル市外の地下鉄・広域バス・空港バスは除外され、空港鉄道も空港からソウル方面へは乗車できません。"
        }
      }
    ],
    "related": [
      "day-pass-vs-tmoney",
      "t-money-card",
      "smart-transfers",
      "airport-options-compared"
    ],
    "stations": [
      "서울역",
      "강남역",
      "신논현역",
      "판교역",
      "광교역",
      "인천공항1터미널역"
    ],
    "sources": [
      {
        "label": "Seoul Metro",
        "url": "https://www.seoulmetro.co.kr"
      },
      {
        "label": "Seoul Metropolitan Government",
        "url": "https://english.seoul.go.kr"
      },
      {
        "label": "Shinbundang Line",
        "url": "https://www.shinbundang.co.kr"
      },
      {
        "label": "AREX (Airport Railroad)",
        "url": "https://www.arex.or.kr"
      }
    ]
  },
  {
    "slug": "gimpo-airport-links",
    "icon": "plane",
    "title": {
      "ko": "김포공항에서 서울 시내 가는 법: 5호선·9호선·공항철도·김포골드라인·서해선",
      "en": "Gimpo Airport to Seoul: Line 5, Line 9, AREX, Gimpo Goldline & Seohae Line",
      "zh": "金浦机场到首尔市区怎么走：5号线、9号线、机场铁路、金浦轻轨与西海线",
      "ja": "金浦空港からソウル市内への行き方：5号線・9号線・空港鉄道・金浦軽電鉄・西海線"
    },
    "description": {
      "ko": "김포공항역에서 갈아탈 수 있는 5개 노선을 목적지별로 정리했어요. 강남·여의도·홍대·서울역·인천공항 방면과 짐이 있을 때 엘리베이터·환승 팁까지.",
      "en": "How to use Gimpo Airport Station's five rail lines by destination — Gangnam, Yeouido, Hongdae, Seoul Station and Incheon Airport — plus luggage and transfer tips.",
      "zh": "按目的地梳理金浦机场站可换乘的五条线路：江南、汝矣岛、弘大、首尔站、仁川机场方向，以及带行李时的电梯与换乘提示。",
      "ja": "金浦空港駅から乗り換えられる5路線を目的地別に整理。江南・汝矣島・弘大・ソウル駅・仁川空港方面と、荷物があるときのエレベーター・乗り換えのコツも紹介します。"
    },
    "answers": [
      {
        "ko": "김포공항역에는 5호선·9호선·공항철도·김포골드라인·서해선 5개 노선이 모여요.",
        "en": "Gimpo Airport Station brings together five lines: Line 5, Line 9, AREX, Gimpo Goldline and Seohae Line.",
        "zh": "金浦机场站汇集了5号线、9号线、机场铁路、金浦轻轨和西海线五条线路。",
        "ja": "金浦空港駅には5号線・9号線・空港鉄道・金浦軽電鉄・西海線の5路線が集まります。"
      },
      {
        "ko": "강남·신논현 방면은 9호선 급행, 여의도·광화문 방면은 5호선, 홍대·인천공항 방면은 공항철도가 편해요.",
        "en": "For Gangnam and Sinnonhyeon take the Line 9 express; for Yeouido and Gwanghwamun take Line 5; for Hongdae and Incheon Airport take AREX.",
        "zh": "去江南、新论岘方向乘9号线快车，去汝矣岛、光化门方向乘5号线，去弘大、仁川机场方向乘机场铁路更方便。",
        "ja": "江南・新論峴方面は9号線急行、汝矣島・光化門方面は5号線、弘大・仁川空港方面は空港鉄道が便利です。"
      },
      {
        "ko": "캐리어가 있으면 엘리베이터 출구를 먼저 찾고, 9호선은 급행·일반 정차역이 다르니 행선 LED를 확인하세요.",
        "en": "With luggage, look for elevator exits first, and read the Line 9 LED because express and local trains stop at different stations.",
        "zh": "带行李时先找电梯出口；9号线快车与普通车停靠站不同，请看清方向LED。",
        "ja": "キャリーがあるときはエレベーター出口を先に探し、9号線は急行と普通の停車駅が違うので行先LEDを確認しましょう。"
      }
    ],
    "sections": [
      {
        "heading": {
          "ko": "김포공항역 한눈에 보기",
          "en": "Gimpo Airport Station at a glance",
          "zh": "金浦机场站概览",
          "ja": "金浦空港駅の概要"
        },
        "paragraphs": [
          {
            "ko": "김포공항역은 국내선 청사와 국제선 청사 사이에 있는 환승역으로, 5호선·9호선·공항철도·김포골드라인·서해선이 만나요. 공항 도착 후 ‘Train’·‘지하철’ 표지를 따라 이동하면 되고, 국내선·국제선 사이를 오갈 때는 터미널 표지를 확인하세요.",
            "en": "Gimpo Airport Station sits between the domestic and international terminals and connects Line 5, Line 9, AREX, Gimpo Goldline and Seohae Line. From arrivals, follow the Train or subway signs; when moving between the domestic and international terminals, check the terminal signs.",
            "zh": "金浦机场站位于国内线航站楼与国际线航站楼之间，汇集5号线、9号线、机场铁路、金浦轻轨和西海线。到达后跟随“Train”或“地铁”指示牌即可，在国内线与国际线之间移动时请确认航站楼指示。",
            "ja": "金浦空港駅は国内線ターミナルと国際線ターミナルの間にある乗換駅で、5号線・9号線・空港鉄道・金浦軽電鉄・西海線が集まります。到着後は「Train」や「地下鉄」の表示に従い、国内線と国際線を移動する時はターミナルの案内を確認してください。"
          },
          {
            "ko": "목적지별로는 강남·신논현·고속터미널 방면은 9호선 급행, 여의도·종로·광화문 방면은 5호선, 홍대입구·서울역·인천공항 방면은 공항철도가 가장 단순해요. 김포 시내는 김포골드라인, 김포·일산·시흥 방면은 서해선을 이용하세요.",
            "en": "By destination: Line 9 express for Gangnam, Sinnonhyeon and Express Bus Terminal; Line 5 for Yeouido, Jongno and Gwanghwamun; AREX for Hongdae, Seoul Station and Incheon Airport. Use Gimpo Goldline for Gimpo city and Seohae Line for Gimpo, Ilsan and Siheung.",
            "zh": "按目的地选择：江南、新论岘、高速客运站方向乘9号线快车；汝矣岛、钟路、光化门方向乘5号线；弘大入口、首尔站、仁川机场方向乘机场铁路最直接。金浦市区乘金浦轻轨，金浦、一山、始兴方向乘西海线。",
            "ja": "目的地別では、江南・新論峴・高速ターミナル方面は9号線急行、汝矣島・鍾路・光化門方面は5号線、弘大入口・ソウル駅・仁川空港方面は空港鉄道が最も簡単です。金浦市内は金浦軽電鉄、金浦・一山・始興方面は西海線を利用しましょう。"
          }
        ]
      },
      {
        "heading": {
          "ko": "강남·신논현·고속터미널: 9호선 급행",
          "en": "Gangnam, Sinnonhyeon & Express Bus Terminal: Line 9 express",
          "zh": "江南、新论岘、高速客运站：9号线快车",
          "ja": "江南・新論峴・高速ターミナル：9号線急行"
        },
        "paragraphs": [
          {
            "ko": "9호선은 김포공항에서 강남권까지 갈아타지 않고 가는 노선이에요. 급행은 주요 역만 서서 신논현·고속터미널·종합운동장 방면이 빠르고, 일반은 모든 역에 서요. 승강장 행선 LED와 ‘급행’ 표시를 꼭 확인하세요. 급행이 목적 역에 서지 않으면 일반으로 한두 정거장 더 가거나 다른 노선으로 환승하세요.",
            "en": "Line 9 runs from Gimpo Airport toward Gangnam without a transfer. Express trains stop only at major stations and are fast toward Sinnonhyeon, Express Bus Terminal and Sports Complex, while local trains stop everywhere. Check the platform LED and the Express sign: if the express skips your stop, take a local one or two stops further or transfer to another line.",
            "zh": "9号线从金浦机场直达江南圈，无需换乘。快车只停主要车站，前往新论岘、高速客运站、综合运动场方向更快；普通车每站都停。请务必确认站台方向LED和“急行”标志。如果快车不停你的目的站，可坐普通车多坐一两站或换乘其他线路。",
            "ja": "9号線は金浦空港から江南圏まで乗り換えなしで行ける路線です。急行は主要駅だけに停まり、新論峴・高速ターミナル・総合運動場方面が速く、普通は全駅に停まります。ホームの行先LEDと「急行」表示を必ず確認し、急行が目的駅に停まらない場合は普通で1～2駅先へ行くか、別路線に乗り換えてください。"
          },
          {
            "ko": "9호선 급행은 출퇴근 시간대에 사람이 몰리니 캐리어·유모차가 있으면 한 대 기다려 앉아 가거나 5호선·공항철도 조합과 시간을 비교해 보세요.",
            "en": "Line 9 express gets crowded at rush hour, so with a suitcase or stroller consider waiting one train for a seat or comparing travel time with a Line 5 and AREX combination.",
            "zh": "9号线快车在上下班时段较拥挤，带行李箱或婴儿车时可以等下一班坐着走，或比较5号线与机场铁路组合的时间。",
            "ja": "9号線急行はラッシュ時に混むので、キャリーやベビーカーがある場合は1本待って座るか、5号線と空港鉄道の組み合わせと時間を比べてみましょう。"
          }
        ]
      },
      {
        "heading": {
          "ko": "여의도·광화문·종로: 5호선",
          "en": "Yeouido, Gwanghwamun & Jongno: Line 5",
          "zh": "汝矣岛、光化门、钟路：5号线",
          "ja": "汝矣島・光化門・鍾路：5号線"
        },
        "paragraphs": [
          {
            "ko": "5호선은 김포공항에서 여의도·광화문·종로3가·동대문역사문화공원·왕십리 방면으로 갈아타지 않고 갈 수 있어요. 여의도 한강공원이나 광화문광장, 청계천 쪽 숙소라면 5호선이 단순해요. 김포공항역 5호선 승강장은 다른 노선과 떨어져 있어 환승 표지를 따라 이동해야 해요.",
            "en": "Line 5 runs from Gimpo Airport to Yeouido, Gwanghwamun, Jongno 3-ga, Dongdaemun History & Culture Park and Wangsimni without a transfer. If you are staying near Yeouido Hangang Park, Gwanghwamun Square or Cheonggyecheon, Line 5 is the simplest choice. The Line 5 platforms sit apart from the other lines at Gimpo Airport, so follow the transfer signs.",
            "zh": "5号线从金浦机场直达汝矣岛、光化门、钟路3街、东大门历史文化公园、往十里方向，无需换乘。住在汝矣岛汉江公园、光化门广场或清溪川附近，乘5号线最直接。金浦机场站5号线站台与其他线路有一定距离，请跟随换乘指示移动。",
            "ja": "5号線は金浦空港から汝矣島・光化門・鍾路3街・東大門歴史文化公園・往十里方面まで乗り換えなしで行けます。汝矣島漢江公園や光化門広場、清渓川近くの宿なら5号線がシンプルです。金浦空港駅の5号線ホームは他の路線と離れているので、乗換案内に従って移動してください。"
          },
          {
            "ko": "출근 시간대에는 여의도 방면 5호선도 붐비니 캐리어가 있으면 출구 엘리베이터와 칸 위치를 미리 확인하세요.",
            "en": "Line 5 toward Yeouido is also busy at rush hour, so with luggage check the exit elevators and train-car position in advance.",
            "zh": "上班时段开往汝矣岛方向的5号线也比较拥挤，带行李时请提前确认出口电梯和车厢位置。",
            "ja": "通勤時間帯は汝矣島方面の5号線も混むので、キャリーがある時は出口のエレベーターと車両位置を先に確認しましょう。"
          }
        ]
      },
      {
        "heading": {
          "ko": "홍대·서울역·인천공항: 공항철도",
          "en": "Hongdae, Seoul Station & Incheon Airport: AREX",
          "zh": "弘大、首尔站、仁川机场：机场铁路",
          "ja": "弘大・ソウル駅・仁川空港：空港鉄道"
        },
        "paragraphs": [
          {
            "ko": "공항철도(AREX)는 김포공항에서 홍대입구·공덕·서울역 방면과 인천공항 1·2터미널 방면으로 이어져요. 홍대입구·서울역 쪽 숙소라면 일반열차를 타고 디지털미디어시티·홍대입구·공덕을 거쳐 서울역까지 갈 수 있어요. 인천공항으로 갈 때도 김포공항에서 공항철도 일반열차를 타면 환승 없이 갈 수 있어요.",
            "en": "AREX connects Gimpo Airport with Hongdae, Gongdeok and Seoul Station in one direction and Incheon Airport Terminals 1 and 2 in the other. For a hotel near Hongdae or Seoul Station, take an all-stop train via Digital Media City, Hongik University and Gongdeok to Seoul Station. To reach Incheon Airport, board an AREX all-stop train at Gimpo Airport and ride without a transfer.",
            "zh": "机场铁路（AREX）从金浦机场连接弘大入口、孔德、首尔站方向，以及仁川机场第1、第2航站楼方向。住在弘大入口或首尔站附近，可乘普通列车经数码媒体城、弘大入口、孔德到首尔站。前往仁川机场时，在金浦机场乘机场铁路普通列车即可直达，无需换乘。",
            "ja": "空港鉄道（AREX）は金浦空港から弘大入口・孔徳・ソウル駅方面と、仁川空港第1・第2ターミナル方面へつながっています。弘大入口やソウル駅近くの宿なら、一般列車でデジタルメディアシティ・弘大入口・孔徳を経てソウル駅まで行けます。仁川空港へ行く時も金浦空港から空港鉄道の一般列車に乗れば乗り換えなしです。"
          },
          {
            "ko": "서울역에서 하차하면 공항철도 승강장이 깊어 1·4호선 환승에 시간이 걸려요. 짐이 많으면 서울역 환승 대신 숙소 가까운 환승역(홍대입구·공덕 등)에서 내리는 것이 나을 수 있어요.",
            "en": "At Seoul Station the AREX platforms are deep, so transferring to Lines 1 or 4 takes time. With heavy luggage, alighting at a transfer station nearer your hotel — such as Hongik University or Gongdeok — can be easier than changing at Seoul Station.",
            "zh": "在首尔站下车时，机场铁路站台较深，换乘1、4号线需要时间。行李多时，与其在首尔站换乘，不如在离住处更近的换乘站（弘大入口、孔德等）下车。",
            "ja": "ソウル駅で降りると空港鉄道のホームが深く、1・4号線への乗り換えに時間がかかります。荷物が多い時はソウル駅で乗り換えるより、宿に近い乗換駅（弘大入口・孔徳など）で降りる方が楽なことがあります。"
          }
        ]
      },
      {
        "heading": {
          "ko": "김포 시내·일산·시흥: 김포골드라인·서해선",
          "en": "Gimpo city, Ilsan & Siheung: Gimpo Goldline & Seohae Line",
          "zh": "金浦市区、一山、始兴：金浦轻轨与西海线",
          "ja": "金浦市内・一山・始興：金浦軽電鉄・西海線"
        },
        "paragraphs": [
          {
            "ko": "김포골드라인은 김포공항에서 김포 시내(구래·마산 등)로 가는 경전철이고, 서해선은 김포공항에서 능곡·대곡·일산 방면과 김포·시흥 방면을 이어요. 두 노선 모두 공항철도·5·9호선과 환승되니 목적지에 따라 표지판을 확인하세요.",
            "en": "Gimpo Goldline is a light rail from Gimpo Airport into Gimpo city (Gurae, Masan and others), while Seohae Line links Gimpo Airport with Neunggok, Daegok and Ilsan in one direction and Gimpo and Siheung in the other. Both connect with AREX, Line 5 and Line 9, so check the signs for your destination.",
            "zh": "金浦轻轨是从金浦机场开往金浦市区（九来、麻山等）的轻电铁；西海线从金浦机场连接陵谷、大谷、一山方向和金浦、始兴方向。两条线路都与机场铁路、5号线、9号线换乘，请按目的地确认指示牌。",
            "ja": "金浦軽電鉄は金浦空港から金浦市内（九来・麻山など）へ向かう軽電鉄で、西海線は金浦空港から陵谷・大谷・一山方面と金浦・始興方面をつなぎます。どちらも空港鉄道・5号線・9号線と乗り換えられるので、目的地に合わせて案内表示を確認してください。"
          },
          {
            "ko": "환승 통로가 긴 구간이 있으니 큰 캐리어나 유모차는 엘리베이터 위치를 먼저 확인하세요.",
            "en": "Some transfer passages are long, so with a large suitcase or stroller check the elevator location first.",
            "zh": "部分换乘通道较长，带大行李箱或婴儿车时请先确认电梯位置。",
            "ja": "乗換通路が長い区間もあるので、大きなキャリーやベビーカーがある時はエレベーターの位置を先に確認しましょう。"
          }
        ]
      },
      {
        "heading": {
          "ko": "짐이 있을 때 팁",
          "en": "Tips with luggage",
          "zh": "带行李时的提示",
          "ja": "荷物があるときのコツ"
        },
        "paragraphs": [
          {
            "ko": "캐리어·유모차가 있으면 계단보다 엘리베이터 출구를 먼저 찾으세요. 김포공항역에는 T-Locker 보관함도 있으니 잠시 짐을 맡기고 이동할 수 있어요. 개찰구 안 화장실과 환승 칸 정보는 K-SUB 김포공항역 페이지에서 미리 확인하세요.",
            "en": "With a suitcase or stroller, look for elevator exits before stairs. Gimpo Airport Station also has T-Locker banks, so you can leave bags for a while. Check inside-gate restrooms and transfer-car tips on the K-SUB Gimpo Airport page in advance.",
            "zh": "带行李箱或婴儿车时，先找电梯出口而不是楼梯。金浦机场站也有T-Locker储物柜，可以暂存行李后再移动。检票口内洗手间和换乘车厢信息可在K-SUB金浦机场站页面提前查看。",
            "ja": "キャリーやベビーカーがある場合は階段よりエレベーター出口を先に探しましょう。金浦空港駅にはT-Lockerのロッカーもあるので、荷物を一時預けして移動できます。改札内トイレや乗換車両の情報はK-SUB金浦空港駅ページで先に確認してください。"
          },
          {
            "ko": "공항버스나 택시는 국내선·국제선 정류장 위치가 다르니 타기 전에 정류장 번호를 확인하세요.",
            "en": "Airport bus and taxi stops differ between the domestic and international terminals, so check the stop number before you ride.",
            "zh": "机场大巴和出租车的国内线、国际线停靠位置不同，乘车前请确认站台编号。",
            "ja": "空港バスやタクシーは国内線・国際線で停留所の位置が違うので、乗る前にのりば番号を確認してください。"
          }
        ]
      },
      {
        "heading": {
          "ko": "도착 후 바로 쓰는 동선 메모",
          "en": "Quick arrival roadmap",
          "zh": "到达后快速路线备忘",
          "ja": "到着後にすぐ使える動線メモ"
        },
        "paragraphs": [
          {
            "ko": "김포공항 국내선에 도착하면 국제선 쪽으로 이어지는 지하 연결통로와 공항철도·지하철 표지를 따라 이동하세요. 강남권은 9호선 급행, 도심·여의도는 5호선, 홍대·서울역·인천공항은 공항철도로 나뉘어요. 표를 미리 정하지 않았다면 목적지 이름을 확인한 뒤 승강장 입구의 노선 색과 행선 표시를 보고 들어가세요. 짐이 많으면 엘리베이터 표시가 있는 출구를 먼저 찾고, 시간이 급하면 9호선 급행과 공항철도 일반열차 중 어느 쪽이 목적지에 바로 닿는지 비교하세요.",
            "en": "From Gimpo's domestic arrivals, follow the underground link and the AREX/subway signs. Choose Line 9 express for Gangnam, Line 5 for downtown and Yeouido, and AREX for Hongdae, Seoul Station and Incheon Airport. If you have not picked a route yet, check your destination name, then compare the line colour and direction signs at the platform entrance. With heavy bags, look for elevator exits first; in a hurry, compare whether Line 9 express or an AREX all-stop train reaches your stop more directly.",
            "zh": "从金浦机场国内线到达后，沿通往国际线的地下通道及机场铁路、地铁指示牌移动。去江南圈选9号线快车，去市中心、汝矣岛选5号线，去弘大、首尔站、仁川机场选机场铁路。还没定好路线时，先确认目的地名称，再看站台入口的线路颜色和方向标识。行李多时先找有电梯标志的出口；赶时间时比较9号线快车和机场铁路普通列车哪条更直接到目的地。",
            "ja": "金浦空港の国内線に到着したら、国際線へ続く地下連絡通路と空港鉄道・地下鉄の表示に従って移動します。江南圏は9号線急行、都心・汝矣島は5号線、弘大・ソウル駅・仁川空港は空港鉄道です。まだ路線を決めていない時は目的地の名前を確認し、ホーム入口の路線カラーと方面表示を見て入りましょう。荷物が多い時はエレベーター表示のある出口を先に探し、急ぐ時は9号線急行と空港鉄道一般列車のどちらが目的地に直接着くか比べてみてください。"
          }
        ]
      }
    ],
    "related": [
      "airport-options-compared",
      "incheon-airport-to-seoul",
      "line9-express",
      "fare-explained"
    ],
    "stations": [
      "김포공항역",
      "여의도역",
      "당산역",
      "신논현역",
      "디지털미디어시티역",
      "홍대입구역",
      "서울역",
      "인천공항1터미널역"
    ],
    "sources": [
      {
        "label": "Seoul Metro",
        "url": "https://www.seoulmetro.co.kr"
      },
      {
        "label": "AREX (Airport Railroad)",
        "url": "https://www.arex.or.kr"
      },
      {
        "label": "K-SUB",
        "url": "https://www.k-sub.com"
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
    "slug": "airport-options-compared",
    "icon": "plane",
    "title": {
      "ko": "인천공항 공항철도·공항버스·택시 비교: 요금·시간·2026년 매표 규칙",
      "en": "Incheon Airport: AREX vs Airport Bus vs Taxi — Fares, Times & 2026 Ticket Rules",
      "zh": "仁川机场机场铁路、机场大巴与出租车对比：票价、时间与2026年购票规则",
      "ja": "仁川空港 空港鉄道・空港バス・タクシー比較：運賃・時間・2026年の乗車券ルール"
    },
    "description": {
      "ko": "인천공항에서 서울로 가는 공항철도(일반·직통), 공항버스(리무진), 심야버스, 택시를 요금·소요시간·짐·결제 규칙으로 비교합니다. T2 전 노선 승차권 필수, T1 6001·6002·6015 현장 태그 가능 등 2026년 규칙 포함.",
      "en": "Compare AREX all-stop and express trains, airport limousine buses, night buses and taxis from Incheon Airport by fare, travel time, luggage and payment rules, including the 2026 T2 ticket rule.",
      "zh": "按票价、时间、行李和支付规则对比仁川机场到首尔的机场铁路（普通/直达）、机场大巴、夜间巴士和出租车，含2026年T2必须购票等规则。",
      "ja": "仁川空港からソウルへの空港鉄道（一般・直通）、空港リムジンバス、深夜バス、タクシーを運賃・所要時間・荷物・支払いルールで比較。2026年のT2乗車券必須などの規則も解説します。"
    },
    "answers": [
      {
        "ko": "공항철도 일반열차는 1터미널→서울역 4,750원(약 59분), 2터미널 5,350원(약 66분), 직통열차는 13,000원(43~51분)이에요.",
        "en": "AREX all-stop: ₩4,750 from T1 to Seoul Station (~59 min) or ₩5,350 from T2 (~66 min); express: ₩13,000 (43–51 min).",
        "zh": "机场铁路普通列车：T1→首尔站4,750韩元（约59分钟）、T2 5,350韩元（约66分钟）；直达列车13,000韩元（43~51分钟）。",
        "ja": "空港鉄道一般列車はT1→ソウル駅4,750ウォン（約59分）、T2 5,350ウォン（約66分）、直通列車は13,000ウォン（43～51分）です。"
      },
      {
        "ko": "공항버스(리무진)는 17,000~18,000원, 60~80분이에요. 2터미널은 전 노선 승차권 필수, 1터미널은 6001·6002·6015만 현금·T-money로 바로 탈 수 있어요.",
        "en": "Airport limousine buses cost ₩17,000–₩18,000 and take 60–80 minutes. T2 requires a ticket on every route; at T1 only 6001, 6002 and 6015 take cash or T-money at the door.",
        "zh": "机场大巴（豪华巴士）17,000~18,000韩元、约60~80分钟。T2所有线路必须购票，T1只有6001、6002、6015可直接用现金或T-money上车。",
        "ja": "空港リムジンバスは17,000～18,000ウォン、約60～80分。T2は全路線で乗車券が必要、T1は6001・6002・6015のみ現金・T-moneyで直接乗れます。"
      },
      {
        "ko": "공항철도 서울역행 막차(1터미널 23:38·2터미널 23:32) 뒤에는 심야버스 N6000·N6002·N6701·N6703이 새벽 4시대까지 다녀요.",
        "en": "After the last Seoul Station-bound AREX train (T1 23:38, T2 23:32), night buses N6000, N6002, N6701 and N6703 run until around 04:00–04:40.",
        "zh": "机场铁路开往首尔站的末班车（T1 23:38、T2 23:32）之后，夜间巴士N6000、N6002、N6701、N6703运行至凌晨4点多。",
        "ja": "空港鉄道ソウル駅行き終電（T1 23:38・T2 23:32）のあとは、深夜バスN6000・N6002・N6701・N6703が夜明けの4時台まで運行します。"
      }
    ],
    "sections": [
      {
        "heading": {
          "ko": "한눈 비교표",
          "en": "At a glance",
          "zh": "一目了然对比表",
          "ja": "ひと目で比較"
        },
        "paragraphs": [
          {
            "ko": "인천공항에서 서울로 가는 방법은 공항철도(AREX) 일반열차·직통열차, 공항버스(리무진), 심야버스, 택시로 나뉘어요. 아래 표는 성인 1명 기준 요금과 규칙을 정리한 것이고, 실제 요금과 시간표는 운수사 공지에 따라 달라질 수 있어요.",
            "en": "Ways into Seoul from Incheon Airport are the AREX all-stop and express trains, airport limousine buses, night buses and taxis. The table compares adult fares and rules; exact fares and timetables can change with operator notices.",
            "zh": "从仁川机场到首尔可选择机场铁路（AREX）普通列车、直达列车、机场大巴（豪华巴士）、夜间巴士和出租车。下表按成人1人整理票价与规则，实际票价和时间表可能随运营方公告调整。",
            "ja": "仁川空港からソウルへは空港鉄道（AREX）の一般列車・直通列車、空港リムジンバス、深夜バス、タクシーがあります。下表は大人1人あたりの運賃とルールの比較で、実際の運賃や時刻表は各社の案内で変わることがあります。"
          }
        ],
        "table": {
          "head": [
            {
              "ko": "수단",
              "en": "Option",
              "zh": "方式",
              "ja": "手段"
            },
            {
              "ko": "요금(성인)",
              "en": "Fare (adult)",
              "zh": "票价（成人）",
              "ja": "運賃（大人）"
            },
            {
              "ko": "소요 시간",
              "en": "Travel time",
              "zh": "所需时间",
              "ja": "所要時間"
            },
            {
              "ko": "결제·승차 규칙",
              "en": "Payment & boarding rules",
              "zh": "支付与乘车规则",
              "ja": "支払い・乗車ルール"
            },
            {
              "ko": "잘 맞는 경우",
              "en": "Best for",
              "zh": "适合情况",
              "ja": "向いている人"
            }
          ],
          "rows": [
            [
              {
                "ko": "공항철도 일반열차",
                "en": "AREX all-stop",
                "zh": "机场铁路普通列车",
                "ja": "空港鉄道一般列車"
              },
              {
                "ko": "1터미널 4,750원 / 2터미널 5,350원",
                "en": "T1 ₩4,750 / T2 ₩5,350",
                "zh": "T1 4,750韩元 / T2 5,350韩元",
                "ja": "T1 4,750ウォン / T2 5,350ウォン"
              },
              {
                "ko": "1터미널→서울역 약 59분 / 2터미널 약 66분",
                "en": "About 59 min from T1 / 66 min from T2",
                "zh": "T1→首尔站约59分钟 / T2约66分钟",
                "ja": "T1→ソウル駅約59分 / T2約66分"
              },
              {
                "ko": "교통카드 태그, 지하철 환승 가능",
                "en": "Tap a transit card; subway transfer applies",
                "zh": "刷交通卡，可换乘地铁",
                "ja": "交通カードをタッチ、地下鉄乗り継ぎ可"
              },
              {
                "ko": "낮 도착·짐 보통·서울역/홍대/공덕 방면",
                "en": "Daytime arrival, normal bags, Seoul Station/Hongdae/Gongdeok",
                "zh": "白天到达、行李一般、首尔站/弘大/孔德方向",
                "ja": "昼到着・荷物普通・ソウル駅/弘大/孔徳方面"
              }
            ],
            [
              {
                "ko": "공항철도 직통열차",
                "en": "AREX express",
                "zh": "机场铁路直达列车",
                "ja": "空港鉄道直通列車"
              },
              {
                "ko": "13,000원(회원 12,500원·어린이 9,500원)",
                "en": "₩13,000 (₩12,500 members, ₩9,500 children)",
                "zh": "13,000韩元（会员12,500、儿童9,500）",
                "ja": "13,000ウォン（会員12,500・子ども9,500）"
              },
              {
                "ko": "1터미널 43분 / 2터미널 51분",
                "en": "43 min from T1 / 51 min from T2",
                "zh": "T1 43分钟 / T2 51分钟",
                "ja": "T1 43分 / T2 51分"
              },
              {
                "ko": "지정좌석 별도 승차권",
                "en": "Separate ticket with reserved seat",
                "zh": "对号入座，需单独购票",
                "ja": "指定席の別途乗車券"
              },
              {
                "ko": "서울역 근처 숙소·확실한 좌석",
                "en": "Hotels near Seoul Station, guaranteed seat",
                "zh": "首尔站附近住宿、想确保有座位",
                "ja": "ソウル駅近くの宿・確実に座りたい"
              }
            ],
            [
              {
                "ko": "공항버스(리무진)",
                "en": "Airport limousine bus",
                "zh": "机场大巴（豪华巴士）",
                "ja": "空港リムジンバス"
              },
              {
                "ko": "17,000~18,000원(어린이 12,000원, 김포 경유 16,000원)",
                "en": "₩17,000–₩18,000 (children ₩12,000; ₩16,000 via Gimpo)",
                "zh": "17,000~18,000韩元（儿童12,000，经金浦16,000）",
                "ja": "17,000～18,000ウォン（子ども12,000、金浦経由16,000）"
              },
              {
                "ko": "약 60~80분",
                "en": "About 60–80 min",
                "zh": "约60~80分钟",
                "ja": "約60～80分"
              },
              {
                "ko": "T2 전 노선 승차권 필수(2026-03-05~), T1 6001·6002·6015만 현금·T-money",
                "en": "T2 ticket required on all routes (from 2026-03-05); at T1 only 6001/6002/6015 take cash or T-money",
                "zh": "T2所有线路必须购票（2026-03-05起），T1仅6001、6002、6015可用现金/T-money",
                "ja": "T2全路線乗車券必須（2026-03-05～）、T1は6001・6002・6015のみ現金・T-money"
              },
              {
                "ko": "숙소 근처 정류장·캐리어 많음",
                "en": "Stop near hotel, heavy luggage",
                "zh": "住所附近有站、行李多",
                "ja": "宿の近くに停留所・荷物が多い"
              }
            ],
            [
              {
                "ko": "심야버스",
                "en": "Night bus",
                "zh": "夜间巴士",
                "ja": "深夜バス"
              },
              {
                "ko": "N6000·N6002 17,000원 / N6701·N6703 18,000원",
                "en": "N6000/N6002 ₩17,000; N6701/N6703 ₩18,000",
                "zh": "N6000、N6002 17,000韩元 / N6701、N6703 18,000韩元",
                "ja": "N6000・N6002 17,000ウォン / N6701・N6703 18,000ウォン"
              },
              {
                "ko": "밤~새벽 4시대",
                "en": "Night until around 04:00–04:40",
                "zh": "夜间至凌晨4点多",
                "ja": "夜～夜明けの4時台"
              },
              {
                "ko": "공항 출발은 승차권·교통카드 확인",
                "en": "At the airport, check ticket/payment rules for the route",
                "zh": "从机场出发请确认购票与交通卡规则",
                "ja": "空港出発は乗車券・交通カードの可否を確認"
              },
              {
                "ko": "AREX 막차 이후 도착",
                "en": "Arrival after the last AREX train",
                "zh": "错过机场铁路末班车后到达",
                "ja": "空港鉄道の終電後の到着"
              }
            ],
            [
              {
                "ko": "택시",
                "en": "Taxi",
                "zh": "出租车",
                "ja": "タクシー"
              },
              {
                "ko": "거리·정체에 따라 달라요",
                "en": "Varies by distance and traffic",
                "zh": "随距离和路况变化",
                "ja": "距離・渋滞により変動"
              },
              {
                "ko": "숙소까지 문앞",
                "en": "Door to door",
                "zh": "直达住所门口",
                "ja": "宿までドア・ツー・ドア"
              },
              {
                "ko": "현장 호출·카드 결제",
                "en": "Hail on site; card payment",
                "zh": "现场叫车、可刷卡",
                "ja": "現地で乗車・カード払い"
              },
              {
                "ko": "심야·대가족·짐이 매우 많음",
                "en": "Late night, large families, very heavy luggage",
                "zh": "深夜、大家庭、行李非常多",
                "ja": "深夜・大家族・荷物が非常に多い"
              }
            ]
          ]
        }
      },
      {
        "heading": {
          "ko": "공항철도(AREX): 일반열차 vs 직통열차",
          "en": "AREX: all-stop vs express train",
          "zh": "机场铁路（AREX）：普通列车与直达列车",
          "ja": "空港鉄道（AREX）：一般列車と直通列車"
        },
        "paragraphs": [
          {
            "ko": "일반열차는 모든 역에 서고 교통카드로 탈 수 있어요. 인천공항 1터미널에서 서울역까지 4,750원(약 59분), 2터미널에서 5,350원(약 66분)이에요. 서울역~청라국제도시 구간은 통합환승, 청라~인천공항2터미널 구간은 독립운임이에요. 서울역행 막차는 1터미널 23:38, 2터미널 23:32예요.",
            "en": "All-stop trains call at every station and take a transit card. The fare is ₩4,750 from Terminal 1 to Seoul Station (about 59 minutes) and ₩5,350 from Terminal 2 (about 66 minutes). Seoul Station to Cheongna International City is integrated transfer fare; Cheongna to Incheon Airport Terminal 2 is a separate-fare section. The last Seoul Station-bound train leaves T1 at 23:38 and T2 at 23:32.",
            "zh": "普通列车每站都停，可刷交通卡。第1航站楼到首尔站4,750韩元（约59分钟），第2航站楼5,350韩元（约66分钟）。首尔站~青罗国际都市区间纳入综合换乘，青罗~仁川机场第2航站楼区间单独计费。开往首尔站的末班车为T1 23:38、T2 23:32。",
            "ja": "一般列車は全駅に停まり、交通カードで乗れます。第1ターミナルからソウル駅まで4,750ウォン（約59分）、第2ターミナルから5,350ウォン（約66分）です。ソウル駅～青羅国際都市は統合乗継、青羅～仁川空港第2ターミナルは独立運賃区間です。ソウル駅行き終電はT1 23:38、T2 23:32です。"
          },
          {
            "ko": "직통열차는 서울역까지 쉬지 않고 가요(1터미널 약 43분, 2터미널 약 51분). 요금은 13,000원(회원 12,500원·어린이 9,500원)이고 전 좌석 지정제예요. 운행 시간은 1터미널 05:24~22:48, 2터미널 05:16~22:40이고 배차 간격은 30~50분이에요. 서울역행 막차 이후 1터미널 23:56·2터미널 23:50 열차는 디지털미디어시티행이에요.",
            "en": "Express trains run non-stop to Seoul Station (about 43 minutes from T1, 51 from T2). The fare is ₩13,000 (₩12,500 for members, ₩9,500 for children) with reserved seating. They run 05:24–22:48 from T1 and 05:16–22:40 from T2, every 30–50 minutes. After the last Seoul Station-bound train, the 23:56 (T1) and 23:50 (T2) trains go only to Digital Media City.",
            "zh": "直达列车中途不停站，直达首尔站（T1约43分钟，T2约51分钟）。票价13,000韩元（会员12,500韩元、儿童9,500韩元），全车对号入座。T1运行时间为05:24~22:48，T2为05:16~22:40，发车间隔约30~50分钟。开往首尔站的末班车之后，T1 23:56、T2 23:50的列车只到数码媒体城。",
            "ja": "直通列車はソウル駅までノンストップです（T1約43分、T2約51分）。運賃は13,000ウォン（会員12,500・子ども9,500）で全席指定です。運行時間はT1 05:24～22:48、T2 05:16～22:40、間隔は30～50分です。ソウル駅行き終電のあと、T1 23:56・T2 23:50の列車はデジタルメディアシティ行きになります。"
          },
          {
            "ko": "기후동행카드는 공항철도 공항→서울 방향 승차에 쓸 수 없어요. 서울에서 공항으로 가서 내리는 경우에만 사용할 수 있어요.",
            "en": "The Climate Card cannot be used to board AREX at the airport toward Seoul. It is valid only when riding from Seoul toward the airport and exiting there.",
            "zh": "气候同行卡不能用于从机场乘机场铁路前往首尔，只能从首尔乘车到机场下车时使用。",
            "ja": "気候同行カードは空港鉄道の空港→ソウル方面の乗車には使えません。ソウルから空港へ行って降りる場合のみ利用できます。"
          }
        ]
      },
      {
        "heading": {
          "ko": "공항리무진 2026년 승차·결제 규칙",
          "en": "Airport Limousine boarding and payment rules for 2026",
          "zh": "2026年机场豪华巴士乘车与支付规则",
          "ja": "空港リムジンの2026年乗車・支払いルール"
        },
        "paragraphs": [
          {
            "ko": "공항리무진은 서울 시내↔인천공항 직통 17,000원(어린이 12,000원), 김포공항 경유 16,000원이에요. 서울 승차 시 현금 또는 교통카드(T-money·후불 교통카드)만 되고, 일반 신용·체크카드(해외 발급 포함)와 기후동행카드·디스커버서울패스는 차내에서 쓸 수 없어요. 사전 예약은 없고 정류장에 출발 2~3분 전 도착하는 것이 좋아요.",
            "en": "Airport Limousine's downtown-to-Incheon fare is ₩17,000 one way (₩12,000 for children), or ₩16,000 via Gimpo Airport. When boarding in Seoul, only cash or a transit card (T-money or a postpaid transit card) works; regular credit and debit cards, including foreign-issued ones, and the Climate Card or Discover Seoul Pass cannot be used on board. There is no advance reservation, and arriving at the stop 2–3 minutes before departure is recommended.",
            "zh": "机场豪华巴士首尔市区↔仁川机场直达票价为17,000韩元（儿童12,000韩元），经金浦机场为16,000韩元。在首尔上车只接受现金或交通卡（T-money、后付交通卡），一般信用卡、借记卡（含海外发行）以及气候同行卡、Discover Seoul Pass都不能在车内使用。不接受提前预约，建议在发车前2~3分钟到达站台。",
            "ja": "空港リムジンの市内↔仁川空港の直行運賃は17,000ウォン（子ども12,000ウォン）、金浦空港経由は16,000ウォンです。ソウルで乗る時は現金または交通カード（T-money・ポストペイド交通カード）のみで、一般のクレジット・デビットカード（海外発行を含む）や気候同行カード、Discover Seoul Passは車内で使えません。事前予約はなく、発車2～3分前に停留所へ着くのがおすすめです。"
          },
          {
            "ko": "인천공항 2터미널(T2)에서는 2026년 3월 5일 첫차부터 공항리무진 전 노선 승차권을 먼저 사야 해요. 매표소는 지하 1층 서편(단기주차장 방향) 04:00~24:00, 무인발권기는 대합실·버스승차장·공항철도 출입구 주변에서 24시간 운영해요. 1터미널(T1)에서 승차권 없이 현금·교통카드로 바로 탈 수 있는 건 6001·6002·6015 세 노선뿐이고, 그 외 노선은 승차권 소지자 우선이며 출발 약 1분 전 빈자리가 있을 때만 교통카드·현금을 받아요. T1 유인 매표소는 1층 Gate 4·6·9·11 내부에서 05:40~22:20(4번만 01:30~03:30 제외)이고, 무인발권기는 Gate 4·7·8·11과 매표소 주변에서 24시간 운영해요.",
            "en": "At Incheon Airport Terminal 2, since the first bus on 5 March 2026, every Airport Limousine route requires a ticket bought first. The ticket office is on B1 west (toward the short-term parking lot) from 04:00 to 24:00, and kiosks run 24 hours in the concourse, near bus platforms and around the AREX entrances. At Terminal 1, only routes 6001, 6002 and 6015 let you board with cash or a transit card without a ticket; other T1 routes prioritize ticket holders and take cards or cash only for empty seats about a minute before departure. T1's staffed ticket offices are inside 1F Gates 4, 6, 9 and 11 from 05:40 to 22:20 (Gate 4 closes only 01:30–03:30), with 24-hour kiosks at Gates 4, 7, 8 and 11 and near the ticket offices.",
            "zh": "在仁川机场第2航站楼（T2），自2026年3月5日首班车起，机场豪华巴士所有线路都必须先购票。售票处位于地下1层西侧（短期停车场方向），04:00~24:00；自动售票机在大厅、巴士乘车处、机场铁路出入口附近24小时运行。第1航站楼（T1）也只有6001、6002、6015三条线路可不用票直接付现金或刷交通卡，其余线路优先持票者，仅在发车前约1分钟有空座时才接受交通卡或现金。T1人工售票处在1层Gate 4、6、9、11内部，05:40~22:20（4号售票处仅01:30~03:30休息）；自动售票机在Gate 4、7、8、11及售票处附近24小时运行。",
            "ja": "仁川空港第2ターミナル（T2）では、2026年3月5日の始発から空港リムジン全路線で乗車券を先に購入する必要があります。窓口は地下1階西側（短期駐車場方面）04:00～24:00、券売機はコンコース・バス乗り場・空港鉄道出入口付近で24時間稼働しています。第1ターミナル（T1）でも乗車券なしで現金・交通カードのまま乗れるのは6001・6002・6015の3路線のみで、それ以外は乗車券所持者優先、発車約1分前に空席がある時だけ交通カード・現金を受け付けます。T1の有人窓口は1階Gate 4・6・9・11内で05:40～22:20（4番のみ01:30～03:30を除く）、券売機はGate 4・7・8・11と窓口付近で24時間稼働しています。"
          },
          {
            "ko": "같은 공항버스라도 운수사마다 규칙이 달라요. 서울공항리무진(6006·6009·6020·6200·6300·6500·6600)은 T1·T2 모두 매표소나 키오스크에서 승차권을 사야 하고 티머니로 바로 탈 수 없어요(02-577-1343). 한국공항리무진 K-리무진(6701·6702·6703·6705A·N6701·N6703)은 18,000원이고 공항 출발 시 지류 승차권만 받아요. 티머니고·온라인 QR 승차권은 공항 유인 매표소에서 지류로 교환해야 하고 무인발권기에서는 교환할 수 없어요(02-2667-0386). 한국도심공항 6103(코엑스 도심공항 직통)은 18,000원, T1 7A·T2 21번 홈에서 타며 출발 2주 전~2시간 전까지 온라인 예매가 가능해요.",
            "en": "Rules differ by operator even among airport buses. Seoul Airport Limousine (6006, 6009, 6020, 6200, 6300, 6500, 6600) requires a ticket bought at a counter or kiosk at both T1 and T2; you cannot board directly with T-money (02-577-1343). K Airport Limousine (6701, 6702, 6703, 6705A, N6701, N6703) costs ₩18,000 and accepts paper tickets only at airport departures; T-money GO or online QR tickets must be exchanged for a paper ticket at a staffed airport counter and cannot be exchanged at a kiosk (02-2667-0386). City Airport (CALT) route 6103 to COEX City Airport costs ₩18,000, boards at T1 stop 7A and T2 stop 21, and can be booked online from two weeks to two hours before departure.",
            "zh": "同是机场大巴，各运营公司的规则也不同。首尔机场豪华巴士（6006、6009、6020、6200、6300、6500、6600）在T1、T2都需在售票处或自助售票机购票，不能直接刷T-money上车（02-577-1343）。韩国机场豪华巴士K-Limousine（6701、6702、6703、6705A、N6701、N6703）为18,000韩元，从机场出发时只接受纸质票；T-money GO或在线QR票须在机场人工售票处换纸质票，自动售票机不能换（02-2667-0386）。韩国城市机场6103（COEX城市机场直达）18,000韩元，在T1 7A、T2 21号站台乘车，可在出发前2周至2小时在线预订。",
            "ja": "同じ空港バスでも運行会社ごとにルールが異なります。ソウル空港リムジン（6006・6009・6020・6200・6300・6500・6600）はT1・T2とも窓口か券売機で乗車券が必要で、T-moneyで直接乗ることはできません（02-577-1343）。韓国空港リムジンKリムジン（6701・6702・6703・6705A・N6701・N6703）は18,000ウォンで、空港出発時は紙の乗車券のみ有効です。T-money GOやオンラインQR乗車券は空港の有人窓口で紙の券に交換が必要で、券売機では交換できません（02-2667-0386）。韓国都市空港6103（COEX都心空港直通）は18,000ウォン、T1 7A・T2 21番ホームから乗車し、出発2週間前～2時間前までオンライン予約できます。"
          },
          {
            "ko": "서울역에서는 6001이 서던 3번 출구 정류소(02665)가 2026년 11월 23일부터 폐쇄됐어요. 6001은 서울역 환승센터 3번 승강장이나 한국은행 앞 정류소를 이용하세요.",
            "en": "At Seoul Station, the stop for route 6001 at Exit 3 (02665) closed on 23 November 2026. For route 6001, use Seoul Station Bus Transfer Center platform 3 or the stop in front of Bank of Korea.",
            "zh": "首尔站3号出口前原6001停靠站（02665）已于2026年11月23日关闭。乘坐6001请使用首尔站换乘中心3号站台或韩国银行前停靠站。",
            "ja": "ソウル駅では6001が停まっていた3番出口の停留所（02665）が2026年11月23日から閉鎖されました。6001はソウル駅乗換センター3番ホームか韓国銀行前の停留所を利用してください。"
          }
        ],
        "table": {
          "head": [
            {
              "ko": "노선",
              "en": "Route",
              "zh": "线路",
              "ja": "路線"
            },
            {
              "ko": "운수사",
              "en": "Operator",
              "zh": "运营公司",
              "ja": "運行会社"
            },
            {
              "ko": "요금",
              "en": "Fare",
              "zh": "票价",
              "ja": "運賃"
            },
            {
              "ko": "T1 승차 홈",
              "en": "T1 stop",
              "zh": "T1乘车口",
              "ja": "T1乗り場"
            },
            {
              "ko": "T2 승차 홈",
              "en": "T2 stop",
              "zh": "T2乘车口",
              "ja": "T2乗り場"
            },
            {
              "ko": "T1 첫차~막차",
              "en": "T1 first–last",
              "zh": "T1首班~末班",
              "ja": "T1始発～終電"
            },
            {
              "ko": "T2 첫차~막차",
              "en": "T2 first–last",
              "zh": "T2首班~末班",
              "ja": "T2始発～終電"
            }
          ],
          "rows": [
            [
              {
                "ko": "6001 (명동·서울역·동대문)",
                "en": "6001 (Myeongdong, Seoul Stn, Dongdaemun)",
                "zh": "6001（明洞、首尔站、东大门）",
                "ja": "6001（明洞・ソウル駅・東大門）"
              },
              {
                "ko": "공항리무진",
                "en": "Airport Limousine",
                "zh": "机场豪华巴士",
                "ja": "空港リムジン"
              },
              {
                "ko": "17,000원",
                "en": "₩17,000",
                "zh": "17,000韩元",
                "ja": "17,000ウォン"
              },
              {
                "ko": "5B-4",
                "en": "5B-4",
                "zh": "5B-4",
                "ja": "5B-4"
              },
              {
                "ko": "29",
                "en": "29",
                "zh": "29",
                "ja": "29"
              },
              {
                "ko": "05:29~23:09",
                "en": "05:29–23:09",
                "zh": "05:29~23:09",
                "ja": "05:29～23:09"
              },
              {
                "ko": "05:39~22:49",
                "en": "05:39–22:49",
                "zh": "05:39~22:49",
                "ja": "05:39～22:49"
              }
            ],
            [
              {
                "ko": "6015 (명동·공덕·마포)",
                "en": "6015 (Myeongdong, Gongdeok, Mapo)",
                "zh": "6015（明洞、孔德、麻浦）",
                "ja": "6015（明洞・孔徳・麻浦）"
              },
              {
                "ko": "공항리무진",
                "en": "Airport Limousine",
                "zh": "机场豪华巴士",
                "ja": "空港リムジン"
              },
              {
                "ko": "17,000원",
                "en": "₩17,000",
                "zh": "17,000韩元",
                "ja": "17,000ウォン"
              },
              {
                "ko": "5B-2",
                "en": "5B-2",
                "zh": "5B-2",
                "ja": "5B-2"
              },
              {
                "ko": "28",
                "en": "28",
                "zh": "28",
                "ja": "28"
              },
              {
                "ko": "05:39~23:19",
                "en": "05:39–23:19",
                "zh": "05:39~23:19",
                "ja": "05:39～23:19"
              },
              {
                "ko": "05:19~22:59",
                "en": "05:19–22:59",
                "zh": "05:19~22:59",
                "ja": "05:19～22:59"
              }
            ],
            [
              {
                "ko": "6002 (홍대·신촌·광화문)",
                "en": "6002 (Hongdae, Sinchon, Gwanghwamun)",
                "zh": "6002（弘大、新村、光化门）",
                "ja": "6002（弘大・新村・光化門）"
              },
              {
                "ko": "공항리무진",
                "en": "Airport Limousine",
                "zh": "机场豪华巴士",
                "ja": "空港リムジン"
              },
              {
                "ko": "17,000원",
                "en": "₩17,000",
                "zh": "17,000韩元",
                "ja": "17,000ウォン"
              },
              {
                "ko": "6A",
                "en": "6A",
                "zh": "6A",
                "ja": "6A"
              },
              {
                "ko": "30",
                "en": "30",
                "zh": "30",
                "ja": "30"
              },
              {
                "ko": "05:34~23:29",
                "en": "05:34–23:29",
                "zh": "05:34~23:29",
                "ja": "05:34～23:29"
              },
              {
                "ko": "05:14~23:09",
                "en": "05:14–23:09",
                "zh": "05:14~23:09",
                "ja": "05:14～23:09"
              }
            ],
            [
              {
                "ko": "6020 (강남·고속터미널)",
                "en": "6020 (Gangnam, Express Bus Terminal)",
                "zh": "6020（江南、高速客运站）",
                "ja": "6020（江南・高速ターミナル）"
              },
              {
                "ko": "서울공항리무진",
                "en": "Seoul Airport Limousine",
                "zh": "首尔机场豪华巴士",
                "ja": "ソウル空港リムジン"
              },
              {
                "ko": "17,000원",
                "en": "₩17,000",
                "zh": "17,000韩元",
                "ja": "17,000ウォン"
              },
              {
                "ko": "4B",
                "en": "4B",
                "zh": "4B",
                "ja": "4B"
              },
              {
                "ko": "16",
                "en": "16",
                "zh": "16",
                "ja": "16"
              },
              {
                "ko": "06:15~23:02",
                "en": "06:15–23:02",
                "zh": "06:15~23:02",
                "ja": "06:15～23:02"
              },
              {
                "ko": "05:55~22:42",
                "en": "05:55–22:42",
                "zh": "05:55~22:42",
                "ja": "05:55～22:42"
              }
            ],
            [
              {
                "ko": "6703 (신논현·삼성·잠실 방면)",
                "en": "6703 (Sinnonhyeon, Samseong, toward Jamsil)",
                "zh": "6703（新论岘、三成）",
                "ja": "6703（新論峴・三成）"
              },
              {
                "ko": "한국공항리무진",
                "en": "K Airport Limousine",
                "zh": "韩国机场豪华巴士",
                "ja": "韓国空港リムジン"
              },
              {
                "ko": "18,000원",
                "en": "₩18,000",
                "zh": "18,000韩元",
                "ja": "18,000ウォン"
              },
              {
                "ko": "3B",
                "en": "3B",
                "zh": "3B",
                "ja": "3B"
              },
              {
                "ko": "18·19",
                "en": "18·19",
                "zh": "18·19",
                "ja": "18・19"
              },
              {
                "ko": "06:15~22:55",
                "en": "06:15–22:55",
                "zh": "06:15~22:55",
                "ja": "06:15～22:55"
              },
              {
                "ko": "05:55~22:35",
                "en": "05:55–22:35",
                "zh": "05:55~22:35",
                "ja": "05:55～22:35"
              }
            ],
            [
              {
                "ko": "6006 (잠실·삼성·압구정)",
                "en": "6006 (Jamsil, Samseong, Apgujeong)",
                "zh": "6006（蚕室、三成、狎鸥亭）",
                "ja": "6006（蚕室・三成・狎鴎亭）"
              },
              {
                "ko": "서울공항리무진",
                "en": "Seoul Airport Limousine",
                "zh": "首尔机场豪华巴士",
                "ja": "ソウル空港リムジン"
              },
              {
                "ko": "17,000원",
                "en": "₩17,000",
                "zh": "17,000韩元",
                "ja": "17,000ウォン"
              },
              {
                "ko": "4B",
                "en": "4B",
                "zh": "4B",
                "ja": "4B"
              },
              {
                "ko": "14",
                "en": "14",
                "zh": "14",
                "ja": "14"
              },
              {
                "ko": "06:20~23:10",
                "en": "06:20–23:10",
                "zh": "06:20~23:10",
                "ja": "06:20～23:10"
              },
              {
                "ko": "06:00~22:50",
                "en": "06:00–22:50",
                "zh": "06:00~22:50",
                "ja": "06:00～22:50"
              }
            ],
            [
              {
                "ko": "6200 (잠실역)",
                "en": "6200 (Jamsil Station)",
                "zh": "6200（蚕室站）",
                "ja": "6200（蚕室駅）"
              },
              {
                "ko": "서울공항리무진",
                "en": "Seoul Airport Limousine",
                "zh": "首尔机场豪华巴士",
                "ja": "ソウル空港リムジン"
              },
              {
                "ko": "17,000원",
                "en": "₩17,000",
                "zh": "17,000韩元",
                "ja": "17,000ウォン"
              },
              {
                "ko": "4B",
                "en": "4B",
                "zh": "4B",
                "ja": "4B"
              },
              {
                "ko": "14",
                "en": "14",
                "zh": "14",
                "ja": "14"
              },
              {
                "ko": "05:50~23:05",
                "en": "05:50–23:05",
                "zh": "05:50~23:05",
                "ja": "05:50～23:05"
              },
              {
                "ko": "05:30~22:45",
                "en": "05:30–22:45",
                "zh": "05:30~22:45",
                "ja": "05:30～22:45"
              }
            ],
            [
              {
                "ko": "6705A (잠실 롯데호텔·강변역)",
                "en": "6705A (Jamsil Lotte Hotel, Gangbyeon)",
                "zh": "6705A（蚕室乐天酒店、江边站）",
                "ja": "6705A（蚕室ロッテホテル・江辺駅）"
              },
              {
                "ko": "한국공항리무진",
                "en": "K Airport Limousine",
                "zh": "韩国机场豪华巴士",
                "ja": "韓国空港リムジン"
              },
              {
                "ko": "18,000원",
                "en": "₩18,000",
                "zh": "18,000韩元",
                "ja": "18,000ウォン"
              },
              {
                "ko": "4A",
                "en": "4A",
                "zh": "4A",
                "ja": "4A"
              },
              {
                "ko": "19",
                "en": "19",
                "zh": "19",
                "ja": "19"
              },
              {
                "ko": "05:20~23:15",
                "en": "05:20–23:15",
                "zh": "05:20~23:15",
                "ja": "05:20～23:15"
              },
              {
                "ko": "05:00~22:55",
                "en": "05:00–22:55",
                "zh": "05:00~22:55",
                "ja": "05:00～22:55"
              }
            ],
            [
              {
                "ko": "6701 (시청·광화문)",
                "en": "6701 (City Hall, Gwanghwamun)",
                "zh": "6701（市厅、光化门）",
                "ja": "6701（市庁・光化門）"
              },
              {
                "ko": "한국공항리무진",
                "en": "K Airport Limousine",
                "zh": "韩国机场豪华巴士",
                "ja": "韓国空港リムジン"
              },
              {
                "ko": "18,000원",
                "en": "₩18,000",
                "zh": "18,000韩元",
                "ja": "18,000ウォン"
              },
              {
                "ko": "3B",
                "en": "3B",
                "zh": "3B",
                "ja": "3B"
              },
              {
                "ko": "18",
                "en": "18",
                "zh": "18",
                "ja": "18"
              },
              {
                "ko": "05:35~22:25",
                "en": "05:35–22:25",
                "zh": "05:35~22:25",
                "ja": "05:35～22:25"
              },
              {
                "ko": "05:15~22:05",
                "en": "05:15–22:05",
                "zh": "05:15~22:05",
                "ja": "05:15～22:05"
              }
            ],
            [
              {
                "ko": "6103 (코엑스 도심공항)",
                "en": "6103 (COEX City Airport)",
                "zh": "6103（COEX城市机场）",
                "ja": "6103（COEX都心空港）"
              },
              {
                "ko": "한국도심공항",
                "en": "City Airport (CALT)",
                "zh": "韩国城市机场",
                "ja": "韓国都市空港"
              },
              {
                "ko": "18,000원",
                "en": "₩18,000",
                "zh": "18,000韩元",
                "ja": "18,000ウォン"
              },
              {
                "ko": "7A",
                "en": "7A",
                "zh": "7A",
                "ja": "7A"
              },
              {
                "ko": "21",
                "en": "21",
                "zh": "21",
                "ja": "21"
              },
              {
                "ko": "06:00~23:30",
                "en": "06:00–23:30",
                "zh": "06:00~23:30",
                "ja": "06:00～23:30"
              },
              {
                "ko": "05:40~23:10",
                "en": "05:40–23:10",
                "zh": "05:40~23:10",
                "ja": "05:40～23:10"
              }
            ]
          ]
        },
        "warning": {
          "title": {
            "ko": "T2에서 표 없이 승차장으로 가면 못 타요",
            "en": "At T2, no ticket means no boarding",
            "zh": "在T2没票上不了车",
            "ja": "T2では切符がないと乗れません"
          },
          "body": {
            "ko": "2026년 3월 5일부터 인천공항 2터미널에서는 공항리무진 전 노선에 승차권이 필요해요. 지하 1층 매표소(04:00~24:00)나 24시간 무인발권기에서 먼저 표를 사세요. 기후동행카드·디스커버서울패스·일반 신용카드 차내 결제는 공항버스에서 안 돼요.",
            "en": "Since 5 March 2026, every Airport Limousine route at Terminal 2 requires a ticket. Buy one first at the B1 ticket office (04:00–24:00) or a 24-hour kiosk. Climate Card, Discover Seoul Pass and regular credit cards do not work on airport buses.",
            "zh": "自2026年3月5日起，仁川机场第2航站楼的机场豪华巴士所有线路都必须购票。请先在地下1层售票处（04:00~24:00）或24小时自动售票机购票。气候同行卡、Discover Seoul Pass和普通信用卡不能用于机场大巴车内支付。",
            "ja": "2026年3月5日から、仁川空港第2ターミナルの空港リムジン全路線で乗車券が必要です。地下1階の窓口（04:00～24:00）か24時間券売機で先に買ってください。気候同行カード・Discover Seoul Pass・一般クレジットカードは空港バス車内では使えません。"
          }
        }
      },
      {
        "heading": {
          "ko": "심야 도착: AREX 막차 뒤 심야버스 4개 노선",
          "en": "Late arrival: four night bus routes after the last AREX train",
          "zh": "深夜到达：机场铁路末班车后的4条夜间巴士",
          "ja": "深夜到着：AREX終電後の深夜バス4路線"
        },
        "paragraphs": [
          {
            "ko": "공항철도 서울역행 막차(1터미널 23:38, 2터미널 23:32)를 놓쳤다면 심야버스를 이용하세요. 각 노선은 밤 4~6회, 시내 출발 기준 23:00~23:20부터 다음 날 03:15~03:30까지 다니고, 공항 출발편은 새벽 4시대까지 있어요. 짐이 많거나 대가족이면 택시가 단순하지만 요금은 가장 높아요.",
            "en": "If you miss the last Seoul Station-bound AREX train (T1 23:38, T2 23:32), take a night bus. Each route runs 4–6 times a night, from about 23:00–23:20 to 03:15–03:30 when leaving downtown, and until around 04:00–04:40 from the airport. With heavy luggage or a large family a taxi is simpler, but it costs the most.",
            "zh": "如果错过机场铁路开往首尔站的末班车（T1 23:38、T2 23:32），请乘夜间巴士。各线路每晚运行4~6次，市区出发时间约为23:00~23:20至次日03:15~03:30，机场出发班次运行至凌晨4点多。行李多或大家庭出行坐出租车最省事，但费用最高。",
            "ja": "空港鉄道ソウル駅行きの終電（T1 23:38、T2 23:32）を逃したら深夜バスを利用しましょう。各路線は夜間4～6回、市内発は23:00～23:20から翌日03:15～03:30まで、空港発は夜明けの4時台まで運行します。荷物が多い場合や大家族ならタクシーが簡単ですが、運賃は最も高くなります。"
          }
        ],
        "table": {
          "head": [
            {
              "ko": "노선",
              "en": "Route",
              "zh": "线路",
              "ja": "路線"
            },
            {
              "ko": "주요 정차지",
              "en": "Key stops",
              "zh": "主要停靠地",
              "ja": "主な停車地"
            },
            {
              "ko": "요금",
              "en": "Fare",
              "zh": "票价",
              "ja": "運賃"
            },
            {
              "ko": "T1 홈",
              "en": "T1 stop",
              "zh": "T1站台",
              "ja": "T1ホーム"
            },
            {
              "ko": "T2 홈",
              "en": "T2 stop",
              "zh": "T2站台",
              "ja": "T2ホーム"
            }
          ],
          "rows": [
            [
              {
                "ko": "N6000",
                "en": "N6000",
                "zh": "N6000",
                "ja": "N6000"
              },
              {
                "ko": "강남고속터미널·염창·송정(공항→시내 하차만)",
                "en": "Gangnam Express Bus Terminal, Yeomchang, Songjeong (drop-off only toward city)",
                "zh": "江南高速客运站、盐仓、松亭（机场→市区仅下车）",
                "ja": "江南高速ターミナル・塩倉・松亭（空港→市内は降車のみ）"
              },
              {
                "ko": "17,000원",
                "en": "₩17,000",
                "zh": "17,000韩元",
                "ja": "17,000ウォン"
              },
              {
                "ko": "6A",
                "en": "6A",
                "zh": "6A",
                "ja": "6A"
              },
              {
                "ko": "28",
                "en": "28",
                "zh": "28",
                "ja": "28"
              }
            ],
            [
              {
                "ko": "N6002",
                "en": "N6002",
                "zh": "N6002",
                "ja": "N6002"
              },
              {
                "ko": "청량리·동대문·광화문·홍대",
                "en": "Cheongnyangni, Dongdaemun, Gwanghwamun, Hongdae",
                "zh": "清凉里、东大门、光化门、弘大",
                "ja": "清涼里・東大門・光化門・弘大"
              },
              {
                "ko": "17,000원",
                "en": "₩17,000",
                "zh": "17,000韩元",
                "ja": "17,000ウォン"
              },
              {
                "ko": "6A",
                "en": "6A",
                "zh": "6A",
                "ja": "6A"
              },
              {
                "ko": "30",
                "en": "30",
                "zh": "30",
                "ja": "30"
              }
            ],
            [
              {
                "ko": "N6701",
                "en": "N6701",
                "zh": "N6701",
                "ja": "N6701"
              },
              {
                "ko": "DDP·을지로입구·서울역·마포",
                "en": "DDP, Euljiro 1-ga, Seoul Station, Mapo",
                "zh": "DDP、乙支路入口、首尔站、麻浦",
                "ja": "DDP・乙支路入口・ソウル駅・麻浦"
              },
              {
                "ko": "18,000원",
                "en": "₩18,000",
                "zh": "18,000韩元",
                "ja": "18,000ウォン"
              },
              {
                "ko": "3B",
                "en": "3B",
                "zh": "3B",
                "ja": "3B"
              },
              {
                "ko": "18",
                "en": "18",
                "zh": "18",
                "ja": "18"
              }
            ],
            [
              {
                "ko": "N6703",
                "en": "N6703",
                "zh": "N6703",
                "ja": "N6703"
              },
              {
                "ko": "광나루·동서울·잠실 롯데호텔·삼성역·반포",
                "en": "Gwangnaru, Dong Seoul, Jamsil Lotte Hotel, Samseong, Banpo",
                "zh": "广渡口、东首尔、蚕室乐天酒店、三成站、盘浦",
                "ja": "広渡口・東ソウル・蚕室ロッテホテル・三成駅・盤浦"
              },
              {
                "ko": "18,000원",
                "en": "₩18,000",
                "zh": "18,000韩元",
                "ja": "18,000ウォン"
              },
              {
                "ko": "3B",
                "en": "3B",
                "zh": "3B",
                "ja": "3B"
              },
              {
                "ko": "19",
                "en": "19",
                "zh": "19",
                "ja": "19"
              }
            ]
          ]
        }
      },
      {
        "heading": {
          "ko": "수하물·분실물",
          "en": "Luggage and lost items",
          "zh": "行李与失物",
          "ja": "荷物・忘れ物"
        },
        "paragraphs": [
          {
            "ko": "공항리무진 수하물은 1인 2개까지 무료예요. 1개당 28인치 미만, 20kg 미만, 세 변 합 158cm 이하여야 해요. 초과 1개당 8,000원(김포공항 4,000원)이고 자전거는 실을 수 없어요. 차내로 가져가는 작은 가방도 개수에 포함돼요.",
            "en": "Airport Limousine allows two pieces of luggage per person free: each under 28 inches, under 20 kg and no more than 158 cm in total dimensions. Each extra piece costs ₩8,000 (₩4,000 at Gimpo Airport), and bicycles are not allowed. Small bags carried on board count toward the allowance.",
            "zh": "机场豪华巴士每人免费托运2件行李：每件28英寸以下、20公斤以下、三边之和158厘米以下。超出每件8,000韩元（金浦机场4,000韩元），自行车不能上车。随身带上车的小包也计入件数。",
            "ja": "空港リムジンの荷物は1人2個まで無料です。1個28インチ未満、20kg未満、3辺合計158cm以下で、超過は1個8,000ウォン（金浦空港4,000ウォン）、自転車は積めません。車内に持ち込む小さなバッグも個数に含まれます。"
          },
          {
            "ko": "분실물 문의는 공항리무진 032-743-7607~8(주간 02-2664-9898·야간 02-2665-1094), 서울공항리무진 02-577-1343, 한국공항리무진 02-2667-0386이에요.",
            "en": "Lost-item contacts: Airport Limousine 032-743-7607–8 (day 02-2664-9898, night 02-2665-1094), Seoul Airport Limousine 02-577-1343, K Airport Limousine 02-2667-0386.",
            "zh": "失物咨询电话：机场豪华巴士032-743-7607~8（白天02-2664-9898、夜间02-2665-1094），首尔机场豪华巴士02-577-1343，韩国机场豪华巴士02-2667-0386。",
            "ja": "忘れ物の問い合わせは、空港リムジン032-743-7607～8（昼間02-2664-9898・夜間02-2665-1094）、ソウル空港リムジン02-577-1343、韓国空港リムジン02-2667-0386です。"
          }
        ]
      },
      {
        "heading": {
          "ko": "어떤 걸 고를까",
          "en": "How to choose",
          "zh": "该怎么选",
          "ja": "どれを選ぶか"
        },
        "paragraphs": [
          {
            "ko": "낮에 도착하고 짐이 보통이라면 공항철도 일반열차가 가장 저렴하고 시간도 안정적이에요. 서울역 근처 숙소이거나 짐이 많아 확실히 앉고 싶다면 직통열차를 고르세요. 숙소가 공항버스 정류장 가까이 있고 캐리어가 많다면 공항버스가 편하지만, T2는 승차권을 먼저 사야 하고 기후동행카드·일반 신용카드가 안 된다는 점을 기억하세요. 밤늦게 도착하거나 대가족·문앞 하차가 필요하면 심야버스나 택시를 예비로 두세요.",
            "en": "For a daytime arrival with normal luggage, the AREX all-stop train is cheapest and keeps predictable times. If your hotel is near Seoul Station or you want a guaranteed seat with heavy bags, take the express. If your hotel sits near an airport bus stop and you have several suitcases, the bus is convenient, but remember T2 needs a ticket first and Climate Card or regular credit cards do not work. For a late arrival, a large family or door-to-door drop-off, keep a night bus or taxi as backup.",
            "zh": "白天到达、行李不多时，机场铁路普通列车最便宜，时间也稳定。住在首尔站附近或行李多、想确保有座位，可选直达列车。住处靠近机场大巴站且行李箱多时，大巴更方便，但要记住T2必须先购票，且不能用气候同行卡或普通信用卡。深夜到达、大家庭出行或需要送到门口时，把夜间巴士或出租车作为备选。",
            "ja": "昼に到着して荷物が普通なら、空港鉄道の一般列車が最も安く時間も安定しています。ソウル駅近くの宿や荷物が多く確実に座りたいなら直通列車を選びましょう。宿が空港バス停に近く、キャリーが多いならバスが便利ですが、T2は乗車券を先に買う必要があり、気候同行カードや一般クレジットカードが使えない点に注意してください。夜遅い到着、大家族、ドア・ツー・ドアが必要な場合は深夜バスかタクシーを保険に用意しましょう。"
          },
          {
            "ko": "공항철도와 공항버스 모두 서울 시내에서는 T-money 잔액이 넉넉해야 환승이 편해요. 기후동행카드를 쓸 계획이라면 공항버스와 공항→서울 방향 공항철도에는 쓸 수 없다는 점을 먼저 확인하세요.",
            "en": "Both AREX and the airport bus connect best with a healthy T-money balance for onward subway rides. If you plan to use the Climate Card, remember it is not valid on airport buses or on AREX from the airport toward Seoul.",
            "zh": "机场铁路和机场大巴都需要充足的T-money余额，后续换乘地铁才方便。如果打算用气候同行卡，请先确认它不能用于机场大巴，也不能用于从机场前往首尔方向的机场铁路。",
            "ja": "空港鉄道も空港バスも、その後の地下鉄乗り継ぎにはT-moneyの残高が十分あると便利です。気候同行カードを使う予定なら、空港バスと空港→ソウル方面の空港鉄道には使えない点を先に確認しましょう。"
          }
        ]
      },
      {
        "heading": {
          "ko": "자주 묻는 질문",
          "en": "Frequently asked questions",
          "zh": "常见问题",
          "ja": "よくある質問"
        },
        "paragraphs": [
          {
            "ko": "T2에서 티머니만 갖고 공항버스를 탈 수 있나요?",
            "en": "Can I board an airport limousine bus at T2 with just a T-money card?",
            "zh": "在T2只拿T-money能坐机场大巴吗？",
            "ja": "T2でT-moneyだけで空港リムジンバスに乗れますか？"
          },
          {
            "ko": "아니요. 2026년 3월 5일부터 T2의 공항리무진 전 노선은 승차권이 먼저 필요합니다. T1에서도 6001·6002·6015만 현금·T-money로 바로 탈 수 있고, 서울공항리무진은 T1·T2 모두 승차권이 필요합니다.",
            "en": "No. Since 5 March 2026, every Airport Limousine route at T2 requires a ticket first. At T1 only 6001, 6002 and 6015 accept cash or T-money at the door, and Seoul Airport Limousine requires a ticket at both terminals.",
            "zh": "不能。自2026年3月5日起，T2所有机场豪华巴士线路都必须先购票。T1也只有6001、6002、6015可直接用现金或T-money上车，首尔机场豪华巴士在T1、T2都需购票。",
            "ja": "いいえ。2026年3月5日からT2の空港リムジン全路線は乗車券が先に必要です。T1でも6001・6002・6015のみ現金・T-moneyで直接乗れ、ソウル空港リムジンはT1・T2とも乗車券が必要です。"
          },
          {
            "ko": "공항버스에서 기후동행카드를 쓸 수 있나요?",
            "en": "Can I use the Climate Card on the airport bus?",
            "zh": "机场大巴能用气候同行卡吗？",
            "ja": "空港バスで気候同行カードを使えますか？"
          },
          {
            "ko": "아니요. 공항리무진에서는 기후동행카드와 디스커버서울패스를 쓸 수 없고, 공항철도도 공항에서 서울 방향 승차는 불가능합니다.",
            "en": "No. Climate Card and Discover Seoul Pass are not accepted on airport limousine buses, and AREX cannot be boarded at the airport toward Seoul.",
            "zh": "不能。机场豪华巴士不能使用气候同行卡和Discover Seoul Pass，机场铁路也不能从机场乘车前往首尔。",
            "ja": "いいえ。空港リムジンバスでは気候同行カードとDiscover Seoul Passは使えず、空港鉄道も空港からソウル方面への乗車はできません。"
          },
          {
            "ko": "명동·홍대·강남·잠실 공항버스 요금은 얼마인가요?",
            "en": "How much is the airport bus to Myeongdong, Hongdae, Gangnam or Jamsil?",
            "zh": "去明洞、弘大、江南、蚕室的机场大巴票价多少？",
            "ja": "明洞・弘大・江南・蚕室行きの空港バス運賃はいくらですか？"
          },
          {
            "ko": "명동·홍대·강남·잠실 행 공항리무진은 17,000원, 6703·6705A·6701·6103은 18,000원입니다(어린이 12,000원).",
            "en": "Airport Limousine buses to Myeongdong, Hongdae, Gangnam and Jamsil are ₩17,000; routes 6703, 6705A, 6701 and 6103 are ₩18,000 (children ₩12,000).",
            "zh": "去明洞、弘大、江南、蚕室的机场豪华巴士为17,000韩元，6703、6705A、6701、6103为18,000韩元（儿童12,000韩元）。",
            "ja": "明洞・弘大・江南・蚕室行きの空港リムジンは17,000ウォン、6703・6705A・6701・6103は18,000ウォン（子ども12,000ウォン）です。"
          },
          {
            "ko": "서울역에서 6001 버스는 어디서 타나요?",
            "en": "Where do I catch bus 6001 at Seoul Station?",
            "zh": "在首尔站哪里坐6001路？",
            "ja": "ソウル駅で6001はどこから乗りますか？"
          },
          {
            "ko": "서울역 3번 출구 정류소(02665)는 2026년 11월 23일부터 폐쇄됐습니다. 서울역 환승센터 3번 승강장이나 한국은행 앞 정류소에서 타세요.",
            "en": "The Seoul Station Exit 3 stop (02665) closed on 23 November 2026. Catch route 6001 at Seoul Station Bus Transfer Center platform 3 or in front of Bank of Korea.",
            "zh": "首尔站3号出口停靠站（02665）已于2026年11月23日关闭。请在首尔站换乘中心3号站台或韩国银行前停靠站乘坐6001路。",
            "ja": "ソウル駅3番出口の停留所（02665）は2026年11月23日から閉鎖されました。ソウル駅乗換センター3番ホームか韓国銀行前の停留所から乗ってください。"
          },
          {
            "ko": "공항철도 막차를 놓치면 어떻게 가나요?",
            "en": "What if I miss the last AREX train?",
            "zh": "错过机场铁路末班车怎么办？",
            "ja": "空港鉄道の終電を逃したらどう行きますか？"
          },
          {
            "ko": "공항철도 서울역행 막차는 1터미널 23:38·2터미널 23:32이고, 그 뒤에는 심야버스 N6000·N6002·N6701·N6703이 새벽 4시대까지 다닙니다.",
            "en": "The last Seoul Station-bound AREX train leaves T1 at 23:38 and T2 at 23:32; after that, night buses N6000, N6002, N6701 and N6703 run until around 04:00–04:40.",
            "zh": "机场铁路开往首尔站的末班车为T1 23:38、T2 23:32，之后夜间巴士N6000、N6002、N6701、N6703运行至凌晨4点多。",
            "ja": "空港鉄道ソウル駅行きの終電はT1 23:38・T2 23:32で、そのあとは深夜バスN6000・N6002・N6701・N6703が夜明けの4時台まで運行します。"
          },
          {
            "ko": "공항리무진 수하물 한도는 얼마인가요?",
            "en": "How much luggage can I take on the airport limousine?",
            "zh": "机场豪华巴士行李限额是多少？",
            "ja": "空港リムジンバスの荷物制限は？"
          },
          {
            "ko": "1인 2개까지 무료이고, 1개당 28인치 미만·20kg 미만·세 변 합 158cm 이하여야 합니다. 초과 1개당 8,000원(김포공항 4,000원)이며 자전거는 실을 수 없습니다.",
            "en": "Two pieces per person are free, each under 28 inches, under 20 kg and no more than 158 cm in total dimensions. Each extra piece is ₩8,000 (₩4,000 at Gimpo Airport), and bicycles are not allowed.",
            "zh": "每人免费2件，每件28英寸以下、20公斤以下、三边之和158厘米以下。超出每件8,000韩元（金浦机场4,000韩元），自行车不能带上车。",
            "ja": "1人2個まで無料で、1個28インチ未満・20kg未満・3辺合計158cm以下です。超過は1個8,000ウォン（金浦空港4,000ウォン）、自転車は積めません。"
          }
        ]
      }
    ],
    "faq": [
      {
        "question": {
          "ko": "T2에서 티머니만 갖고 공항버스를 탈 수 있나요?",
          "en": "Can I board an airport limousine bus at T2 with just a T-money card?",
          "zh": "在T2只拿T-money能坐机场大巴吗？",
          "ja": "T2でT-moneyだけで空港リムジンバスに乗れますか？"
        },
        "answer": {
          "ko": "아니요. 2026년 3월 5일부터 T2의 공항리무진 전 노선은 승차권이 먼저 필요합니다. T1에서도 6001·6002·6015만 현금·T-money로 바로 탈 수 있고, 서울공항리무진은 T1·T2 모두 승차권이 필요합니다.",
          "en": "No. Since 5 March 2026, every Airport Limousine route at T2 requires a ticket first. At T1 only 6001, 6002 and 6015 accept cash or T-money at the door, and Seoul Airport Limousine requires a ticket at both terminals.",
          "zh": "不能。自2026年3月5日起，T2所有机场豪华巴士线路都必须先购票。T1也只有6001、6002、6015可直接用现金或T-money上车，首尔机场豪华巴士在T1、T2都需购票。",
          "ja": "いいえ。2026年3月5日からT2の空港リムジン全路線は乗車券が先に必要です。T1でも6001・6002・6015のみ現金・T-moneyで直接乗れ、ソウル空港リムジンはT1・T2とも乗車券が必要です。"
        }
      },
      {
        "question": {
          "ko": "공항버스에서 기후동행카드를 쓸 수 있나요?",
          "en": "Can I use the Climate Card on the airport bus?",
          "zh": "机场大巴能用气候同行卡吗？",
          "ja": "空港バスで気候同行カードを使えますか？"
        },
        "answer": {
          "ko": "아니요. 공항리무진에서는 기후동행카드와 디스커버서울패스를 쓸 수 없고, 공항철도도 공항에서 서울 방향 승차는 불가능합니다.",
          "en": "No. Climate Card and Discover Seoul Pass are not accepted on airport limousine buses, and AREX cannot be boarded at the airport toward Seoul.",
          "zh": "不能。机场豪华巴士不能使用气候同行卡和Discover Seoul Pass，机场铁路也不能从机场乘车前往首尔。",
          "ja": "いいえ。空港リムジンバスでは気候同行カードとDiscover Seoul Passは使えず、空港鉄道も空港からソウル方面への乗車はできません。"
        }
      },
      {
        "question": {
          "ko": "명동·홍대·강남·잠실 공항버스 요금은 얼마인가요?",
          "en": "How much is the airport bus to Myeongdong, Hongdae, Gangnam or Jamsil?",
          "zh": "去明洞、弘大、江南、蚕室的机场大巴票价多少？",
          "ja": "明洞・弘大・江南・蚕室行きの空港バス運賃はいくらですか？"
        },
        "answer": {
          "ko": "명동·홍대·강남·잠실 행 공항리무진은 17,000원, 6703·6705A·6701·6103은 18,000원입니다(어린이 12,000원).",
          "en": "Airport Limousine buses to Myeongdong, Hongdae, Gangnam and Jamsil are ₩17,000; routes 6703, 6705A, 6701 and 6103 are ₩18,000 (children ₩12,000).",
          "zh": "去明洞、弘大、江南、蚕室的机场豪华巴士为17,000韩元，6703、6705A、6701、6103为18,000韩元（儿童12,000韩元）。",
          "ja": "明洞・弘大・江南・蚕室行きの空港リムジンは17,000ウォン、6703・6705A・6701・6103は18,000ウォン（子ども12,000ウォン）です。"
        }
      },
      {
        "question": {
          "ko": "서울역에서 6001 버스는 어디서 타나요?",
          "en": "Where do I catch bus 6001 at Seoul Station?",
          "zh": "在首尔站哪里坐6001路？",
          "ja": "ソウル駅で6001はどこから乗りますか？"
        },
        "answer": {
          "ko": "서울역 3번 출구 정류소(02665)는 2026년 11월 23일부터 폐쇄됐습니다. 서울역 환승센터 3번 승강장이나 한국은행 앞 정류소에서 타세요.",
          "en": "The Seoul Station Exit 3 stop (02665) closed on 23 November 2026. Catch route 6001 at Seoul Station Bus Transfer Center platform 3 or in front of Bank of Korea.",
          "zh": "首尔站3号出口停靠站（02665）已于2026年11月23日关闭。请在首尔站换乘中心3号站台或韩国银行前停靠站乘坐6001路。",
          "ja": "ソウル駅3番出口の停留所（02665）は2026年11月23日から閉鎖されました。ソウル駅乗換センター3番ホームか韓国銀行前の停留所から乗ってください。"
        }
      },
      {
        "question": {
          "ko": "공항철도 막차를 놓치면 어떻게 가나요?",
          "en": "What if I miss the last AREX train?",
          "zh": "错过机场铁路末班车怎么办？",
          "ja": "空港鉄道の終電を逃したらどう行きますか？"
        },
        "answer": {
          "ko": "공항철도 서울역행 막차는 1터미널 23:38·2터미널 23:32이고, 그 뒤에는 심야버스 N6000·N6002·N6701·N6703이 새벽 4시대까지 다닙니다.",
          "en": "The last Seoul Station-bound AREX train leaves T1 at 23:38 and T2 at 23:32; after that, night buses N6000, N6002, N6701 and N6703 run until around 04:00–04:40.",
          "zh": "机场铁路开往首尔站的末班车为T1 23:38、T2 23:32，之后夜间巴士N6000、N6002、N6701、N6703运行至凌晨4点多。",
          "ja": "空港鉄道ソウル駅行きの終電はT1 23:38・T2 23:32で、そのあとは深夜バスN6000・N6002・N6701・N6703が夜明けの4時台まで運行します。"
        }
      },
      {
        "question": {
          "ko": "공항리무진 수하물 한도는 얼마인가요?",
          "en": "How much luggage can I take on the airport limousine?",
          "zh": "机场豪华巴士行李限额是多少？",
          "ja": "空港リムジンバスの荷物制限は？"
        },
        "answer": {
          "ko": "1인 2개까지 무료이고, 1개당 28인치 미만·20kg 미만·세 변 합 158cm 이하여야 합니다. 초과 1개당 8,000원(김포공항 4,000원)이며 자전거는 실을 수 없습니다.",
          "en": "Two pieces per person are free, each under 28 inches, under 20 kg and no more than 158 cm in total dimensions. Each extra piece is ₩8,000 (₩4,000 at Gimpo Airport), and bicycles are not allowed.",
          "zh": "每人免费2件，每件28英寸以下、20公斤以下、三边之和158厘米以下。超出每件8,000韩元（金浦机场4,000韩元），自行车不能带上车。",
          "ja": "1人2個まで無料で、1個28インチ未満・20kg未満・3辺合計158cm以下です。超過は1個8,000ウォン（金浦空港4,000ウォン）、自転車は積めません。"
        }
      }
    ],
    "related": [
      "incheon-airport-to-seoul",
      "airport-step-free-luggage",
      "fare-explained",
      "day-pass-vs-tmoney",
      "late-night-last-train"
    ],
    "stations": [
      "인천공항1터미널역",
      "인천공항2터미널역",
      "서울역",
      "홍대입구역",
      "명동역",
      "강남역",
      "잠실역",
      "김포공항역"
    ],
    "sources": [
      {
        "label": "Airport Limousine",
        "url": "https://www.airportlimousine.co.kr"
      },
      {
        "label": "Seoul Airport Limousine",
        "url": "https://www.seoulairbus.com"
      },
      {
        "label": "AREX (Airport Railroad)",
        "url": "https://www.arex.or.kr"
      },
      {
        "label": "Incheon International Airport",
        "url": "https://www.airport.kr"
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
