"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import AppHeader from "../../_components/AppHeader";
import BottomNav from "../../_components/BottomNav";
import { NotebookIcon, SeatIcon } from "../../_components/icons";
import LineBadges, { LineIcon } from "../../_components/LineBadges";
import { Toast, useToast } from "../../_components/Toast";
import { elevatorText, floorLabel } from "../../_lib/arrivalTips";
import { trainBound, trainStatus, trainsToward, useArrivals, useElapsed } from "../../_lib/arrivals";
import { useLastStation } from "../../_lib/lastStation";
import { useLocale } from "../../_lib/locale";
import { countLogsForStation, useStationLogs } from "../../_lib/myStationLogs";
import {
  movePlace,
  preferredArrivalStation,
  removePlace,
  removeRoute,
  reorderPlaces,
  reverseRoute,
  useMyStations,
  type MyPlace,
  type MyRoute,
} from "../../_lib/myStations";
import { addRecentStation } from "../../_lib/recentStations";
import { routeSummary, useNearestStarbucks } from "../../_lib/routeTips";
import {
  recordSeatSuccess,
  seatSuccessForRoute,
  topSeatCar,
  useSeatSuccessStore,
} from "../../_lib/seatSuccess";
import { setDestinationStation, useDestinationStation } from "../../_lib/selectedStation";
import { stationAppPath } from "../../_lib/stationAppPath";
import { stationName, stationParams, t, type Locale, type Localized, type StationOption } from "../../_lib/stations";
import type { StationToilet } from "../../_lib/stationToilets";
import { routeHref } from "../route/params";
import FootprintTimeline, { type StationFilter } from "./FootprintTimeline";
import { MY_TITLE } from "./header";
import { placeLabel, PlaceSheet, RouteSheet } from "./MySheets";

const COPY = {
  edit: { ko: "✏️ 편집", en: "✏️ Edit", zh: "✏️ 编辑", ja: "✏️ 編集" },
  done: { ko: "✅ 완료", en: "✅ Done", zh: "✅ 完成", ja: "✅ 完了" },
  summary: {
    ko: "My 역 {places}곳 · 동선 {routes}개",
    en: "{places} stations · {routes} routes",
    zh: "{places}个车站 · {routes}条路线",
    ja: "駅{places}件 · ルート{routes}件",
  },
  placesTitle: { ko: "내가 즐겨찾는 My 역", en: "My favorite stations", zh: "我收藏的 My 车站", ja: "お気に入りの My 駅" },
  placesHint: {
    ko: "짧게 탭=수정 · 길게 눌러 끌면 순서 변경 · 1순위가 현위치면 2순위가 홈 도착",
    en: "Tap=edit · long-press & drag to reorder · if #1 is here, home uses #2",
    zh: "轻点=编辑 · 长按拖动排序 · 若第1名为当前位置则首页用第2名",
    ja: "タップ=編集 · 長押しドラッグで並べ替え · 1位が現在地ならホームは2位",
  },
  seatWin: {
    ko: "오늘 착석 성공!",
    en: "Seated today!",
    zh: "今天抢到座了！",
    ja: "今日座れた！",
  },
  seatPick: { ko: "칸 선택", en: "Pick car", zh: "选择车厢", ja: "車両を選ぶ" },
  seatStats: {
    ko: "이번 달 착석 성공 {n}회 · 주로 앉은 칸: {car}",
    en: "{n} seats this month · usually car {car}",
    zh: "本月成功入座 {n} 次 · 常坐 {car}",
    ja: "今月着席成功 {n} 回 · よく座る車両: {car}",
  },
  seatStatsEmpty: {
    ko: "이번 달 착석 기록 없음 · 한 번 눌러 남겨 보세요",
    en: "No seats logged this month · tap to start",
    zh: "本月暂无入座记录 · 点一下开始",
    ja: "今月の着席記録なし · タップして残そう",
  },
  seatCarUnit: { ko: "{car}칸", en: "Car {car}", zh: "{car}车厢", ja: "{car}号車" },
  seatDone: {
    ko: "착석 +1 · {car}칸",
    en: "Seated +1 · car {car}",
    zh: "入座 +1 · {car}车厢",
    ja: "着席 +1 · {car}号車",
  },
  noteBadge: { ko: "노트 {n}", en: "{n} notes", zh: "{n}条笔记", ja: "ノート{n}" },
  placesEditHint: {
    ko: "≡을 길게 끌어 순서 변경 · 1순위가 앱 켤 때 도착역 · 칩 탭=수정 · ✕=삭제",
    en: "Drag ≡ to reorder · #1 is home arrival on launch · tap=edit · ✕=delete",
    zh: "长按 ≡ 拖动排序 · 第1名为启动时到达站 · 点标签编辑 · ✕删除",
    ja: "≡を長押しドラッグで並び替え · 1位が起動時の到着駅 · タップ=編集 · ✕=削除",
  },
  arrivalPriority: {
    ko: "홈 도착",
    en: "Home arrival",
    zh: "首页到达",
    ja: "ホーム到着",
  },
  rankFirst: {
    ko: "1순위",
    en: "#1",
    zh: "第1",
    ja: "1位",
  },
  moveUp: { ko: "위로", en: "Move up", zh: "上移", ja: "上へ" },
  moveDown: { ko: "아래로", en: "Move down", zh: "下移", ja: "下へ" },
  reorderHandle: {
    ko: "끌어서 순서 바꾸기",
    en: "Drag to reorder",
    zh: "拖动排序",
    ja: "ドラッグで並べ替え",
  },
  orderUpdated: {
    ko: "순서를 저장했어요 · 홈 도착 우선이 바뀌어요",
    en: "Order saved · home arrival priority updated",
    zh: "已保存顺序 · 首页到达优先已更新",
    ja: "順序を保存 · ホーム到着の優先が変わります",
  },
  placesEmpty: {
    ko: "집·회사처럼 자주 가는 역을 저장해 두면 1초 만에 꿀정보를 볼 수 있어요",
    en: "Save stations like home or work to see their tips in a second",
    zh: "保存家、公司等常去车站，1秒查看信息",
    ja: "自宅や会社などよく行く駅を保存すると、1秒で情報を確認できます",
  },
  addPlace: { ko: "+ 새 역 추가하기", en: "+ Add a station", zh: "+ 添加车站", ja: "+ 駅を追加" },
  viewing: { ko: "보는 중", en: "Viewing", zh: "查看中", ja: "表示中" },
  here: { ko: "현재", en: "Here", zh: "当前", ja: "現在地" },
  routesTitle: { ko: "My 자주 가는 동선", en: "My frequent routes", zh: "My 常用路线", ja: "My よく使うルート" },
  routesHint: {
    ko: "출퇴근·통학 경로의 환승·동선 꿀팁을 한눈에",
    en: "Commute tips for your daily routes at a glance",
    zh: "通勤·上学路线的换乘技巧一目了然",
    ja: "通勤・通学ルートの乗換のコツをひと目で",
  },
  routesEmpty: {
    ko: "출발역 ➔ 도착역을 묶어 두면 탑승 칸·꿀팁을 모아서 보여드려요",
    en: "Pair a From and To station to see boarding cars and tips together",
    zh: "将出发站与到达站组合，即可集中查看乘车位置与技巧",
    ja: "出発駅と到着駅をセットにすると、乗車位置とコツをまとめて表示します",
  },
  addRoute: { ko: "+ 자주 가는 동선 추가", en: "+ Add a frequent route", zh: "+ 添加常用路线", ja: "+ よく使うルートを追加" },
  rideDirect: {
    ko: "약 {min}분 · 환승 없이 {stops}개 역",
    en: "About {min} min · {stops} stops, no transfer",
    zh: "约{min}分钟 · 直达{stops}站",
    ja: "約{min}分 · 乗り換えなし{stops}駅",
  },
  rideTransfer: {
    ko: "약 {min}분 · {stations}에서 환승 {n}회",
    en: "About {min} min · {n} transfer(s) at {stations}",
    zh: "约{min}分钟 · 在{stations}换乘{n}次",
    ja: "約{min}分 · {stations}で乗り換え{n}回",
  },
  noRoute: {
    ko: "노선 정보로 경로를 찾지 못했어요",
    en: "Couldn't find a route on the network",
    zh: "未能根据线路找到路线",
    ja: "路線情報からルートが見つかりませんでした",
  },
  nextTrain: {
    ko: "{station} 다음 열차: {times}",
    en: "Next from {station}: {times}",
    zh: "{station}下一班：{times}",
    ja: "{station}の次の電車：{times}",
  },
  noTrain: {
    ko: "{station}에서 이 방향 도착 정보가 지금은 없어요",
    en: "No live trains this way from {station} right now",
    zh: "{station}此方向暂无到站信息",
    ja: "{station}からこの方向の到着情報は現在ありません",
  },
  routeDetail: { ko: "경로 자세히", en: "Route details", zh: "路线详情", ja: "ルート詳細" },
  toilet: {
    ko: "{station} 화장실: 개찰구 {side} · {floor}{exit}",
    en: "{station} restroom: {side} the gates · {floor}{exit}",
    zh: "{station}洗手间：检票口{side} · {floor}{exit}",
    ja: "{station}のトイレ：改札{side} · {floor}{exit}",
  },
  inside: { ko: "안", en: "inside", zh: "内", ja: "内" },
  outside: { ko: "밖", en: "outside", zh: "外", ja: "外" },
  toiletExit: { ko: " · {n}번 출구 방향", en: " · toward Exit {n}", zh: " · {n}号出口方向", ja: " · {n}番出口方面" },
  starbucks: {
    ko: "{station} 근처 스타벅스: {name} · {from} 도보 {min}분",
    en: "Starbucks near {station}: {name} · {min} min walk from {from}",
    zh: "{station}附近星巴克：{name} · 从{from}步行{min}分钟",
    ja: "{station}近くのスタバ：{name} · {from}から徒歩{min}分",
  },
  fromExit: { ko: "{n}번 출구에서", en: "Exit {n}", zh: "{n}号出口", ja: "{n}番出口" },
  fromStation: { ko: "역에서", en: "the station", zh: "车站", ja: "駅" },
  starbucksLoading: {
    ko: "{station} 근처 스타벅스 찾는 중…",
    en: "Looking for Starbucks near {station}…",
    zh: "正在查找{station}附近的星巴克…",
    ja: "{station}近くのスタバを検索中…",
  },
  starbucksNone: {
    ko: "{station} 500m 안에는 스타벅스가 없어요",
    en: "No Starbucks within 500 m of {station}",
    zh: "{station}500米内没有星巴克",
    ja: "{station}から500m以内にスタバはありません",
  },
  stationInfo: { ko: "{station} 꿀정보", en: "{station} tips", zh: "{station} 信息", ja: "{station}の情報" },
  reverse: { ko: "방향 바꾸기", en: "Reverse", zh: "反向", ja: "逆方向" },
  remove: { ko: "삭제", en: "Delete", zh: "删除", ja: "削除" },
  savedNote: {
    ko: "💾 이 기기에 자동 저장돼요 · 화장실·엘리베이터는 서울교통공사 공공데이터, 매장은 카카오맵 기준이에요",
    en: "💾 Saved on this device · Restrooms and elevators from Seoul Metro open data, stores from Kakao Map",
    zh: "💾 自动保存在本设备 · 洗手间与电梯来自首尔交通公社公开数据，店铺来自Kakao地图",
    ja: "💾 この端末に自動保存 · トイレ・エレベーターはソウル交通公社の公開データ、店舗はカカオマップ基準",
  },
  placeSaved: { ko: "My 역을 저장했어요", en: "My Station saved", zh: "已保存 My 车站", ja: "My 駅を保存しました" },
  placeRemoved: { ko: "My 역을 삭제했어요", en: "My Station removed", zh: "已删除 My 车站", ja: "My 駅を削除しました" },
  routeSaved: { ko: "동선을 저장했어요", en: "Route saved", zh: "已保存路线", ja: "ルートを保存しました" },
  routeRemoved: { ko: "동선을 삭제했어요", en: "Route removed", zh: "已删除路线", ja: "ルートを削除しました" },
} satisfies Record<string, Localized>;

/** "대림" rather than "대림역" when the name sits inside a phrase. */
function bareName(ko: string, locale: Locale) {
  return t(stationName(ko), locale).replace(/(역|駅|站)$/, "");
}

function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

const LONG_PRESS_MS = 380;
const DRAG_SLOP_PX = 10;

function PlaceChip({
  place,
  locale,
  status,
  noteCount,
  rank,
  isArrival,
  dragging,
  onEdit,
  onLongPressDrag,
}: {
  place: MyPlace;
  locale: Locale;
  status: Localized | null;
  noteCount: number;
  rank: number;
  isArrival: boolean;
  dragging: boolean;
  onEdit: () => void;
  onLongPressDrag: (placeId: string, target: HTMLElement, pointerId: number) => void;
}) {
  const timerRef = useRef<number | null>(null);
  const startRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const armedRef = useRef(false);

  function clearTimer() {
    if (timerRef.current != null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function onPointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    armedRef.current = false;
    startRef.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    clearTimer();
    const target = event.currentTarget;
    const pointerId = event.pointerId;
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      armedRef.current = true;
      try {
        navigator.vibrate?.(12);
      } catch {
        /* ignore */
      }
      onLongPressDrag(place.id, target, pointerId);
    }, LONG_PRESS_MS);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const start = startRef.current;
    if (!start || start.pointerId !== event.pointerId || armedRef.current) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (dx * dx + dy * dy > DRAG_SLOP_PX * DRAG_SLOP_PX) clearTimer();
  }

  function onPointerUp(event: ReactPointerEvent<HTMLButtonElement>) {
    const start = startRef.current;
    clearTimer();
    startRef.current = null;
    if (!start || start.pointerId !== event.pointerId) return;
    if (armedRef.current) {
      armedRef.current = false;
      return;
    }
    onEdit();
  }

  function onPointerCancel() {
    clearTimer();
    startRef.current = null;
    armedRef.current = false;
  }

  return (
    <li
      data-place-id={place.id}
      className={`relative transition ${dragging ? "z-10 scale-[1.03] opacity-95" : ""}`}
    >
      <button
        type="button"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        className={`flex min-h-[48px] w-full touch-none items-center gap-1.5 rounded-2xl bg-surface px-3 py-2.5 pr-3.5 text-left transition active:scale-[0.99] ${
          dragging ? "shadow-[0_10px_28px_rgba(15,23,42,0.16)] ring-2 ring-[#fbbf24]" : ""
        }`}
        style={{
          boxShadow: dragging
            ? undefined
            : isArrival
              ? `inset 0 0 0 2px ${place.station.color}`
              : `inset 0 0 0 1px ${place.station.color}40`,
        }}
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[11px] font-extrabold text-neutral-600">
          {rank}
        </span>
        <LineBadges station={place.station} locale={locale} size="md" />
        <span className="text-[12px] font-bold text-ink-muted">{placeLabel(place, locale)}:</span>
        <span className="text-[14px] font-extrabold text-ink">{t(place.station.name, locale)}</span>
        {rank === 1 ? (
          <span className="ml-0.5 rounded-full bg-neutral-100 px-1.5 py-[1px] text-[10px] font-extrabold text-neutral-600">
            {t(COPY.rankFirst, locale)}
          </span>
        ) : null}
        {isArrival ? (
          <span className="ml-0.5 rounded-full bg-[#fff4cc] px-1.5 py-[1px] text-[10px] font-extrabold text-[#a16207]">
            {t(COPY.arrivalPriority, locale)}
          </span>
        ) : null}
        {status ? (
          <span className="ml-0.5 rounded-full bg-white/90 px-1.5 py-[1px] text-[10px] font-bold text-[#2563eb]">
            {t(status, locale)}
          </span>
        ) : null}
      </button>
      {noteCount > 0 ? (
        <span
          className="pointer-events-none absolute -right-1 -top-1.5 inline-flex items-center gap-0.5 rounded-full bg-[#1e3a8a] px-1.5 py-[2px] text-[10px] font-extrabold text-white shadow-sm"
          aria-label={fill(t(COPY.noteBadge, locale), { n: noteCount })}
        >
          <NotebookIcon size={10} />
          {noteCount}
        </span>
      ) : null}
    </li>
  );
}

function EditablePlaceRow({
  place,
  locale,
  index,
  total,
  dragging,
  onEdit,
  onRemove,
  onMove,
  onDragStart,
}: {
  place: MyPlace;
  locale: Locale;
  index: number;
  total: number;
  dragging: boolean;
  onEdit: () => void;
  onRemove: () => void;
  onMove: (direction: -1 | 1) => void;
  onDragStart: (event: ReactPointerEvent<HTMLButtonElement>) => void;
}) {
  return (
    <li
      data-place-id={place.id}
      className={`flex items-center gap-2 rounded-2xl bg-surface px-2 py-2 transition ${
        dragging ? "scale-[1.02] opacity-90 shadow-[0_8px_24px_rgba(15,23,42,0.14)] ring-2 ring-[#fbbf24]" : ""
      }`}
      style={{ boxShadow: `inset 0 0 0 1px ${place.station.color}40` }}
    >
      <button
        type="button"
        aria-label={t(COPY.reorderHandle, locale)}
        onPointerDown={onDragStart}
        className="flex h-11 w-9 shrink-0 touch-none items-center justify-center rounded-xl text-[18px] font-bold text-neutral-400 active:bg-neutral-100"
      >
        ≡
      </button>
      <button type="button" onClick={onEdit} className="flex min-w-0 flex-1 items-center gap-1.5 text-left">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[11px] font-extrabold text-neutral-600">
          {index + 1}
        </span>
        <LineBadges station={place.station} locale={locale} size="md" />
        <span className="min-w-0 truncate text-[13px] font-bold text-ink-muted">{placeLabel(place, locale)}:</span>
        <span className="min-w-0 truncate text-[14px] font-extrabold text-ink">{t(place.station.name, locale)}</span>
        {index === 0 ? (
          <span className="shrink-0 rounded-full bg-neutral-100 px-1.5 py-[1px] text-[10px] font-extrabold text-neutral-600">
            {t(COPY.rankFirst, locale)}
          </span>
        ) : null}
      </button>
      <div className="flex shrink-0 flex-col gap-0.5">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => onMove(-1)}
          aria-label={t(COPY.moveUp, locale)}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-[12px] font-bold text-neutral-600 disabled:opacity-30 active:bg-neutral-100"
        >
          ▲
        </button>
        <button
          type="button"
          disabled={index >= total - 1}
          onClick={() => onMove(1)}
          aria-label={t(COPY.moveDown, locale)}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-[12px] font-bold text-neutral-600 disabled:opacity-30 active:bg-neutral-100"
        >
          ▼
        </button>
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`${t(COPY.remove, locale)}: ${placeLabel(place, locale)}`}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-[12px] font-bold text-white active:scale-90"
      >
        ✕
      </button>
    </li>
  );
}

function SeatSuccessBar({
  routeId,
  locale,
  onLogged,
}: {
  routeId: string;
  locale: Locale;
  onLogged: (car: string) => void;
}) {
  const store = useSeatSuccessStore();
  const entry = seatSuccessForRoute(store, routeId);
  const top = topSeatCar(entry);
  const [picker, setPicker] = useState(false);
  const cars = useMemo(() => {
    const list: string[] = [];
    for (let car = 1; car <= 10; car += 1) {
      for (const door of [1, 2, 3, 4]) list.push(`${car}-${door}`);
    }
    return list;
  }, []);

  function log(car: string | null) {
    const chosen = recordSeatSuccess(routeId, car);
    setPicker(false);
    onLogged(chosen);
  }

  return (
    <div className="border-t border-neutral-100 bg-[#F8FAFC] px-4 py-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => log(entry.lastCar)}
          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[#1e3a8a] px-3 py-2 text-[13px] font-extrabold text-white shadow-[0_4px_12px_rgba(30,58,138,0.22)] active:scale-[0.98]"
        >
          <SeatIcon size={15} />
          {t(COPY.seatWin, locale)}
        </button>
        <button
          type="button"
          onClick={() => setPicker((value) => !value)}
          aria-expanded={picker}
          className="shrink-0 rounded-2xl bg-white px-2.5 py-2 text-[11px] font-bold text-neutral-600 ring-1 ring-neutral-200 active:scale-95"
        >
          {t(COPY.seatPick, locale)}
        </button>
      </div>
      <p className="mt-2 text-[11px] font-semibold leading-snug text-neutral-500">
        {entry.count > 0 && top
          ? fill(t(COPY.seatStats, locale), {
              n: entry.count,
              car: fill(t(COPY.seatCarUnit, locale), { car: top }),
            })
          : t(COPY.seatStatsEmpty, locale)}
      </p>
      {picker ? (
        <div className="no-scrollbar mt-2 flex max-h-28 flex-wrap gap-1.5 overflow-y-auto rounded-2xl bg-white p-2 ring-1 ring-neutral-200">
          {cars.map((car) => (
            <button
              key={car}
              type="button"
              onClick={() => log(car)}
              className={`rounded-full px-2 py-1 text-[11px] font-bold active:scale-95 ${
                car === entry.lastCar ? "bg-[#1e3a8a] text-white" : "bg-neutral-100 text-neutral-700"
              }`}
            >
              {car}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function RouteCard({
  route,
  locale,
  editing,
  onOpenStation,
  onReverse,
  onRemove,
  onSeatLogged,
}: {
  route: MyRoute;
  locale: Locale;
  editing: boolean;
  onOpenStation: (station: StationOption) => void;
  onReverse: () => void;
  onRemove: () => void;
  onSeatLogged: (car: string) => void;
}) {
  const { from, to } = route;
  const summary = useMemo(() => routeSummary(from.station, to.station), [from.station, to.station]);
  const starbucks = useNearestStarbucks(to.station);
  const { route: path } = summary;
  const { board: arrivals } = useArrivals(from.station.name.ko);
  const elapsed = useElapsed(arrivals);

  let rideLine = t(COPY.noRoute, locale);
  if (path) {
    const minutes = Math.max(1, Math.round(path.seconds / 60));
    rideLine =
      path.transfers.length === 0
        ? fill(t(COPY.rideDirect, locale), {
            min: minutes,
            stops: path.legs.reduce((sum, leg) => sum + leg.stations.length - 1, 0),
          })
        : fill(t(COPY.rideTransfer, locale), {
            min: minutes,
            n: path.transfers.length,
            stations: path.transfers.map((transfer) => bareName(transfer.station, locale)).join(", "),
          });
  }

  const toiletLine = (station: StationOption, toilet: StationToilet) =>
    fill(t(COPY.toilet, locale), {
      station: t(station.name, locale),
      side: t(toilet.gate === "inside" ? COPY.inside : COPY.outside, locale),
      floor: floorLabel(toilet.floor, locale),
      exit: toilet.exit ? fill(t(COPY.toiletExit, locale), { n: toilet.exit }) : "",
    });
  const toName = t(to.station.name, locale);

  const firstLeg = path?.legs[0] ?? null;
  const nextStop = firstLeg?.stations[1] ?? null;
  const nextTrains =
    arrivals.status === "ok" && firstLeg && nextStop
      ? trainsToward(arrivals.trains, firstLeg.line, nextStop).slice(0, 2)
      : null;
  const fromName = t(from.station.name, locale);

  return (
    <li className="overflow-hidden rounded-3xl bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] ring-1 ring-neutral-200/70">
      <div
        className="flex items-start gap-2 px-4 pb-3 pt-3.5"
        style={{ backgroundImage: `linear-gradient(120deg, ${from.station.color}1f, ${to.station.color}1f)` }}
      >
        <h3 className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-1 text-[16px] font-extrabold leading-snug tracking-tight text-neutral-900">
          <span className="inline-flex items-center gap-1">
            <LineBadges station={from.station} locale={locale} size="sm" />
            {t(from.station.name, locale)}
          </span>
          <span className="text-neutral-400" aria-hidden>
            ➔
          </span>
          <span className="inline-flex items-center gap-1">
            <LineBadges station={to.station} locale={locale} size="sm" />
            {t(to.station.name, locale)}
          </span>
        </h3>
        {editing ? (
          <button
            type="button"
            onClick={onRemove}
            className="shrink-0 rounded-full bg-[#fdecec] px-2.5 py-1 text-[12px] font-bold text-[#dc2626] active:scale-95"
          >
            🗑 {t(COPY.remove, locale)}
          </button>
        ) : (
          <button
            type="button"
            onClick={onReverse}
            aria-label={t(COPY.reverse, locale)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/80 text-[14px] text-neutral-600 shadow-sm active:scale-90"
          >
            ⇄
          </button>
        )}
      </div>
      <ul className="flex flex-col gap-1.5 px-4 py-3 text-[13px] leading-snug text-neutral-700">
        <li>
          <Link
            href={routeHref(from.station, to.station)}
            className="flex items-start gap-1.5 rounded-lg active:opacity-70"
          >
            {path ? (
              <span className="mt-px flex shrink-0 items-center gap-0.5">
                {path.legs.map((leg, index) => (
                  <Fragment key={index}>
                    {index > 0 ? (
                      <span className="text-[10px] text-neutral-400" aria-hidden>
                        ›
                      </span>
                    ) : null}
                    <LineIcon line={leg.line} locale={locale} size="xs" />
                  </Fragment>
                ))}
              </span>
            ) : (
              <span aria-hidden>🚇</span>
            )}
            <span className="min-w-0 flex-1 font-bold text-neutral-900">{rideLine}</span>
            <span className="shrink-0 text-[12px] font-bold text-[#2563eb]">{t(COPY.routeDetail, locale)} ›</span>
          </Link>
        </li>
        {nextTrains ? (
          <li className="flex gap-1.5">
            <span aria-hidden>⏱</span>
            {nextTrains.length > 0 ? (
              <span className="font-bold text-[#2563eb]">
                {fill(t(COPY.nextTrain, locale), {
                  station: fromName,
                  times: nextTrains
                    .map((train) => `${trainStatus(train, elapsed, locale)} (${trainBound(train, locale)})`)
                    .join(" · "),
                })}
              </span>
            ) : (
              <span className="text-neutral-400">{fill(t(COPY.noTrain, locale), { station: fromName })}</span>
            )}
          </li>
        ) : null}
        {summary.elevator ? (
          <li className="flex gap-1.5">
            <span aria-hidden>🛗</span>
            <span>
              {toName}: {elevatorText(summary.elevator, locale)}
            </span>
          </li>
        ) : null}
        {(
          [
            [from.station, summary.fromToilet],
            [to.station, summary.toToilet],
          ] as const
        ).map(([station, toilet], index) =>
          toilet ? (
            <li key={index} className="flex gap-1.5">
              <span aria-hidden>🚽</span>
              <span>{toiletLine(station, toilet)}</span>
            </li>
          ) : null,
        )}
        {starbucks.status === "failed" ? null : (
          <li className="flex gap-1.5">
            <span aria-hidden>☕</span>
            {starbucks.status === "loading" ? (
              <span className="text-neutral-400">{fill(t(COPY.starbucksLoading, locale), { station: toName })}</span>
            ) : starbucks.store ? (
              <a href={starbucks.store.url} target="_blank" rel="noreferrer" className="underline-offset-2 active:underline">
                {fill(t(COPY.starbucks, locale), {
                  station: toName,
                  name: starbucks.store.name,
                  from: starbucks.store.exit
                    ? fill(t(COPY.fromExit, locale), { n: starbucks.store.exit })
                    : t(COPY.fromStation, locale),
                  min: starbucks.store.minutes,
                })}
              </a>
            ) : (
              <span className="text-neutral-400">{fill(t(COPY.starbucksNone, locale), { station: toName })}</span>
            )}
          </li>
        )}
      </ul>
      <div className="grid grid-cols-2 gap-2 border-t border-neutral-100 px-4 py-3">
        {[from, to].map((endpoint, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onOpenStation(endpoint.station)}
            className="flex min-w-0 items-center justify-center gap-1 rounded-xl bg-surface-muted px-2 py-2 text-[12px] font-bold text-neutral-700 active:scale-95"
          >
            <LineBadges station={endpoint.station} locale={locale} size="xs" />
            <span className="min-w-0 break-words text-center leading-snug">
              {fill(t(COPY.stationInfo, locale), { station: t(endpoint.station.name, locale) })} ›
            </span>
          </button>
        ))}
      </div>
      {!editing ? <SeatSuccessBar routeId={route.id} locale={locale} onLogged={onSeatLogged} /> : null}
    </li>
  );
}

export default function MyScreen() {
  const locale = useLocale();
  const router = useRouter();
  const { places, routes } = useMyStations();
  const logs = useStationLogs();
  const destination = useDestinationStation();
  const lastStation = useLastStation();
  const { toast, showToast } = useToast();
  const mainRef = useRef<HTMLElement>(null);
  const footprintRef = useRef<HTMLElement>(null);
  const [editing, setEditing] = useState(false);
  const [placeSheet, setPlaceSheet] = useState<{ place: MyPlace | null } | null>(null);
  const [routeSheetOpen, setRouteSheetOpen] = useState(false);
  const [stationFilter, setStationFilter] = useState<StationFilter>({ key: null, nameKo: null });
  const [dragId, setDragId] = useState<string | null>(null);
  const [draftOrder, setDraftOrder] = useState<string[] | null>(null);
  const dragIdRef = useRef<string | null>(null);
  const draftOrderRef = useRef<string[] | null>(null);
  const closePlaceSheet = useCallback(() => setPlaceSheet(null), []);
  const closeRouteSheet = useCallback(() => setRouteSheetOpen(false), []);

  useEffect(() => {
    router.prefetch("/station");
  }, [router]);

  const visiblePlaces = useMemo(() => {
    if (!draftOrder) return places;
    const byId = new Map(places.map((place) => [place.id, place]));
    return draftOrder.map((id) => byId.get(id)).filter((place): place is MyPlace => Boolean(place));
  }, [draftOrder, places]);

  const arrivalStation = preferredArrivalStation(visiblePlaces, lastStation?.key);

  function openDashboard(station: StationOption) {
    setDestinationStation(station);
    addRecentStation(station);
    router.push(stationAppPath(station));
  }

  function placeStatus(place: MyPlace): Localized | null {
    if (place.station.key === destination?.key) return COPY.viewing;
    if (place.station.key === lastStation?.key) return COPY.here;
    return null;
  }

  function commitReorder(nextIds: string[]) {
    const same = nextIds.length === places.length && nextIds.every((id, index) => id === places[index]?.id);
    reorderPlaces(nextIds);
    setDraftOrder(null);
    draftOrderRef.current = null;
    if (same) return;
    const byId = new Map(places.map((place) => [place.id, place]));
    const ordered = nextIds.map((id) => byId.get(id)).filter((place): place is MyPlace => Boolean(place));
    const arrival = preferredArrivalStation(ordered, lastStation?.key);
    if (arrival) setDestinationStation(arrival);
    showToast(t(COPY.orderUpdated, locale));
  }

  function beginPlaceDrag(placeId: string, target: HTMLElement, pointerId: number) {
    try {
      target.setPointerCapture(pointerId);
    } catch {
      /* already captured / unsupported */
    }
    const order = places.map((place) => place.id);
    dragIdRef.current = placeId;
    draftOrderRef.current = order;
    setDragId(placeId);
    setDraftOrder(order);

    function moveOver(clientX: number, clientY: number) {
      const el = document.elementFromPoint(clientX, clientY);
      const row = el?.closest("[data-place-id]") as HTMLElement | null;
      const targetId = row?.dataset.placeId;
      const activeId = dragIdRef.current;
      const current = draftOrderRef.current;
      if (!targetId || !activeId || !current || activeId === targetId) return;
      const from = current.indexOf(activeId);
      const to = current.indexOf(targetId);
      if (from < 0 || to < 0 || from === to) return;
      const next = current.slice();
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      draftOrderRef.current = next;
      setDraftOrder(next);
    }

    function onMove(moveEvent: PointerEvent) {
      if (moveEvent.pointerId !== pointerId) return;
      moveOver(moveEvent.clientX, moveEvent.clientY);
    }

    function onUp(upEvent: PointerEvent) {
      if (upEvent.pointerId !== pointerId) return;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      const next = draftOrderRef.current;
      dragIdRef.current = null;
      setDragId(null);
      if (next) commitReorder(next);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }

  function onPlaceDragStart(placeId: string, event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    beginPlaceDrag(placeId, event.currentTarget, event.pointerId);
  }

  const summary = fill(t(COPY.summary, locale), { places: places.length, routes: routes.length });

  return (
    <div className="flex min-h-dvh justify-center bg-frame">
      <div className="relative flex h-dvh app-viewport w-full max-w-[393px] flex-col overflow-hidden bg-app shadow-[0_0_40px_rgba(15,23,42,0.12)]">
        <AppHeader
          title={MY_TITLE}
          subtitle={summary}
          action={
            <button
              type="button"
              onClick={() => setEditing((value) => !value)}
              aria-pressed={editing}
              className={`shrink-0 rounded-full px-2.5 py-1.5 text-[12px] font-bold transition active:scale-95 ${
                editing ? "bg-[#2563eb] text-white" : "border border-neutral-200 bg-white text-neutral-700"
              }`}
            >
              {t(editing ? COPY.done : COPY.edit, locale)}
            </button>
          }
        />

        <main ref={mainRef} className="no-scrollbar flex-1 overflow-y-auto px-4 pb-6">
          <section className="rounded-3xl bg-surface px-4 py-4 shadow-[0_2px_10px_rgba(15,23,42,0.05)] ring-1 ring-line">
            <div className="flex items-center gap-2">
              <h2 className="text-[16px] font-extrabold tracking-tight text-neutral-900">
                ⭐ {t(COPY.placesTitle, locale)}
              </h2>
              <span className="rounded-full bg-[#fff8d6] px-2 py-[1px] text-[11px] font-bold text-[#a16207]">
                {places.length}
              </span>
            </div>
            <p className="mt-0.5 text-[12px] text-neutral-500">
              {t(editing ? COPY.placesEditHint : COPY.placesHint, locale)}
            </p>
            {places.length === 0 ? (
              <p className="mt-3 rounded-2xl bg-[#f7f8fa] px-4 py-4 text-center text-[12px] leading-relaxed text-neutral-500">
                {t(COPY.placesEmpty, locale)}
              </p>
            ) : null}
            {editing ? (
              <ul className="mt-3 space-y-2">
                {visiblePlaces.map((place, index) => (
                  <EditablePlaceRow
                    key={place.id}
                    place={place}
                    locale={locale}
                    index={index}
                    total={visiblePlaces.length}
                    dragging={dragId === place.id}
                    onEdit={() => setPlaceSheet({ place })}
                    onRemove={() => {
                      removePlace(place.id);
                      showToast(t(COPY.placeRemoved, locale));
                    }}
                    onMove={(direction) => {
                      const index = places.findIndex((item) => item.id === place.id);
                      const target = index + direction;
                      if (index < 0 || target < 0 || target >= places.length) return;
                      const next = places.slice();
                      const [item] = next.splice(index, 1);
                      next.splice(target, 0, item);
                      movePlace(place.id, direction);
                      const arrival = preferredArrivalStation(next, lastStation?.key);
                      if (arrival) setDestinationStation(arrival);
                      showToast(t(COPY.orderUpdated, locale));
                    }}
                    onDragStart={(event) => onPlaceDragStart(place.id, event)}
                  />
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => setPlaceSheet({ place: null })}
                    className="flex min-h-[48px] w-full items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 px-4 py-2.5 text-[13px] font-bold text-neutral-500 transition active:scale-[0.96] active:bg-neutral-50"
                  >
                    {t(COPY.addPlace, locale)}
                  </button>
                </li>
              </ul>
            ) : (
              <ul className="mt-3 space-y-2">
                {visiblePlaces.map((place, index) => (
                  <PlaceChip
                    key={place.id}
                    place={place}
                    locale={locale}
                    status={placeStatus(place)}
                    noteCount={countLogsForStation(logs, place.station.key, place.station.name.ko)}
                    rank={index + 1}
                    isArrival={arrivalStation?.key === place.station.key}
                    dragging={dragId === place.id}
                    onEdit={() => setPlaceSheet({ place })}
                    onLongPressDrag={beginPlaceDrag}
                  />
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => setPlaceSheet({ place: null })}
                    className="flex min-h-[48px] w-full items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 px-4 py-2.5 text-[13px] font-bold text-neutral-500 transition active:scale-[0.96] active:bg-neutral-50"
                  >
                    {t(COPY.addPlace, locale)}
                  </button>
                </li>
              </ul>
            )}
          </section>

          <section className="mt-4">
            <div className="px-1">
              <h2 className="text-[16px] font-extrabold tracking-tight text-neutral-900">
                🧭 {t(COPY.routesTitle, locale)}
              </h2>
              <p className="mt-0.5 text-[12px] text-neutral-500">{t(COPY.routesHint, locale)}</p>
            </div>
            {routes.length === 0 ? (
              <p className="mt-3 rounded-3xl bg-surface-muted px-4 py-5 text-center text-[12px] leading-relaxed text-neutral-500">
                {t(COPY.routesEmpty, locale)}
              </p>
            ) : (
              <ul className="mt-3 flex flex-col gap-3">
                {routes.map((route) => (
                  <RouteCard
                    key={route.id}
                    route={route}
                    locale={locale}
                    editing={editing}
                    onOpenStation={openDashboard}
                    onReverse={() => reverseRoute(route.id)}
                    onRemove={() => {
                      removeRoute(route.id);
                      showToast(t(COPY.routeRemoved, locale));
                    }}
                    onSeatLogged={(car) =>
                      showToast(fill(t(COPY.seatDone, locale), { car }))
                    }
                  />
                ))}
              </ul>
            )}
            <button
              type="button"
              onClick={() => setRouteSheetOpen(true)}
              className="mt-3 w-full rounded-3xl border-2 border-dashed border-neutral-300 bg-white/60 py-3.5 text-[14px] font-bold text-neutral-500 transition active:scale-[0.98] active:bg-white"
            >
              {t(COPY.addRoute, locale)}
            </button>
          </section>

          <FootprintTimeline
            places={places}
            filter={stationFilter}
            onFilterChange={setStationFilter}
            suggested={lastStation ?? destination}
            sectionRef={footprintRef}
          />

          <p className="mt-4 px-1 text-[11px] leading-relaxed text-neutral-400">{t(COPY.savedNote, locale)}</p>
        </main>

        <BottomNav active="station" onReselect={() => mainRef.current?.scrollTo({ top: 0, behavior: "smooth" })} />

        <Toast message={toast} />

        {placeSheet ? (
          <PlaceSheet
            place={placeSheet.place}
            suggested={destination ?? lastStation}
            onClose={closePlaceSheet}
            onDone={(result) => {
              setPlaceSheet(null);
              showToast(t(result === "removed" ? COPY.placeRemoved : COPY.placeSaved, locale));
            }}
          />
        ) : null}

        {routeSheetOpen ? (
          <RouteSheet
            places={places}
            onClose={closeRouteSheet}
            onSaved={() => {
              setRouteSheetOpen(false);
              showToast(t(COPY.routeSaved, locale));
            }}
          />
        ) : null}

      </div>
    </div>
  );
}

