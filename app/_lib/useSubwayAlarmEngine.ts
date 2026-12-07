"use client";

import { useEffect, useRef, useState } from "react";
import type { ArrivalAlarm } from "./arrivalAlarm";
import { arrivalRadiusMeters, backupDelayMs, PREVIOUS_STOP_METERS } from "./arrivalRadius";
import { bareStationName } from "./arrivalTips";
import { stationByKoName } from "./meetMidpoint";
import { currentAlarmLeg, remainingRouteProgress, type AlarmLeg } from "./multiLegAlarm";
import { distanceMeters, restoreStation } from "./stations";
import { lockedTrainIndex, pickTrain, useTrainPositions, type TrainLock } from "./trainTracking";
import { useStationTracker } from "./useStationTracker";
/** A locked train that stops being reported for this long is released so GPS/time can take over. */
const LOCK_LOST_MS = 90_000;
/** Time-based progress may run at most this many stops ahead of the last confirmed position. */
const MAX_TIME_LEAD = 1;

export type AlarmEngineEvent =
  | { type: "preArrival"; leg: AlarmLeg; currentStation: string }
  | { type: "arrival"; leg: AlarmLeg }
  | { type: "missedTransfer"; station: string }
  | { type: "boardNextLeg" }
  | { type: "trainLocked"; lock: TrainLock }
  | {
      type: "progress";
      remainingStops: number;
      etaSeconds: number;
      atStation: string | null;
      source: "train" | "gps" | "time";
    };

type Options = {
  alarm: ArrivalAlarm;
  background?: { title: string; message: string };
  onEvent: (event: AlarmEngineEvent) => void;
};

function alarmLog(message: string, data: Record<string, unknown>) {
  if (process.env.NODE_ENV !== "production" || (typeof window !== "undefined" && window.localStorage?.getItem("ksub-alarm-debug"))) {
    console.info(`[alarm] ${message}`, data);
  }
}

/**
 * Hybrid subway alarm tracker.
 * 1. A locked train number from the realtime feed is the primary position source.
 * 2. GPS fills in when the feed has no answer.
 * 3. Riding time only nudges the ETA and may lead the last confirmed stop by one.
 * The one-stop-before alert fires only when exactly one stop remains.
 */
export function useSubwayAlarmEngine({ alarm, background, onEvent }: Options) {
  const leg = currentAlarmLeg(alarm.legs, alarm.legIndex);
  const target = restoreStation(alarm.station);
  const seedAt = alarm.from ? bareStationName(alarm.from) : null;
  const [remainingStops, setRemainingStops] = useState(() => remainingRouteProgress(alarm.legs, alarm.legIndex, seedAt).remainingStops);
  const [etaSeconds, setEtaSeconds] = useState(() => remainingRouteProgress(alarm.legs, alarm.legIndex, seedAt).etaSeconds);
  const [atStation, setAtStation] = useState<string | null>(seedAt);
  const [backupRunning, setBackupRunning] = useState(false);

  /** Last confirmed stop index on the leg (-1 = unknown). Train and GPS both write it. */
  const confirmedRef = useRef(-1);
  /** Time-based index; never more than MAX_TIME_LEAD past `confirmedRef`. */
  const progressRef = useRef(0);
  const lastHopAtRef = useRef(0);
  const preAlertFiredRef = useRef(false);
  const finalAlertFiredRef = useRef(false);
  /** Arrival already sent. Blocks a second alert from the radius check or the backup timer. */
  const hasNotifiedRef = useRef(false);
  const previousSeenRef = useRef(false);
  const backupTimerRef = useRef<number | null>(null);
  const backupEndsAtRef = useRef(0);
  const firedMissedRef = useRef(false);
  const lockRef = useRef<TrainLock | null>(null);
  const lockSeenAtRef = useRef(0);
  const towardRef = useRef<{ at: number; trainNos: Set<string> } | null>(null);
  const towardPendingRef = useRef(false);
  // Seconds clock for hop timing; set on mount so render stays pure.
  useEffect(() => {
    lastHopAtRef.current = Date.now();
  }, []);
  const legKeyRef = useRef(`${alarm.legIndex}:${alarm.station.key}`);
  const stageRef = useRef(alarm.stage);
  const legRef = useRef(leg);
  const legsRef = useRef(alarm.legs);
  const legIndexRef = useRef(alarm.legIndex);

  const onEventRef = useRef(onEvent);
  useEffect(() => {
    onEventRef.current = onEvent;
  });
  const emit = (event: AlarmEngineEvent) => onEventRef.current(event);
  const feed = useTrainPositions(alarm.stage === "arrived" ? null : (leg?.line ?? null));
  const feedRef = useRef(feed);
  useEffect(() => {
    feedRef.current = feed;
  }, [feed]);

  useEffect(() => {
    stageRef.current = alarm.stage;
  }, [alarm.stage]);

  useEffect(() => {
    legRef.current = leg;
    legsRef.current = alarm.legs;
    legIndexRef.current = alarm.legIndex;
  }, [leg, alarm.legs, alarm.legIndex]);

  useEffect(() => {
    const key = `${alarm.legIndex}:${alarm.station.key}`;
    if (legKeyRef.current === key) return;
    legKeyRef.current = key;
    confirmedRef.current = -1;
    progressRef.current = 0;
    lastHopAtRef.current = 0;
    preAlertFiredRef.current = false;
    finalAlertFiredRef.current = false;
    hasNotifiedRef.current = false;
    previousSeenRef.current = false;
    if (backupTimerRef.current !== null) window.clearTimeout(backupTimerRef.current);
    backupTimerRef.current = null;
    backupEndsAtRef.current = 0;
    setBackupRunning(false);
    firedMissedRef.current = false;
    lockRef.current = null;
    towardRef.current = null;
    const from = alarm.from ? bareStationName(alarm.from) : null;
    setAtStation(from);
    const seeded = remainingRouteProgress(alarm.legs, alarm.legIndex, from);
    setRemainingStops(seeded.remainingStops);
    setEtaSeconds(seeded.etaSeconds);
  }, [alarm.legIndex, alarm.station.key, alarm.legs, alarm.from, leg]);

  function publishProgress(nextAt: string | null, source: "train" | "gps" | "time") {
    const { remainingStops: stops, etaSeconds: eta } = remainingRouteProgress(legsRef.current, legIndexRef.current, nextAt);
    setRemainingStops(stops);
    setEtaSeconds(eta);
    setAtStation(nextAt);
    emit({ type: "progress", remainingStops: stops, etaSeconds: eta, atStation: nextAt, source });
  }

  /**
   * Fires alerts for a confirmed stop index. The one-stop alert needs exactly one stop left;
   * if the app slept through that stop and wakes at the destination, the one-stop alert is skipped
   * on purpose and only the arrival alert fires (a stale "next stop" warning would mislead).
   */
  function evaluate(index: number, active: AlarmLeg, source: "train" | "gps" | "time") {
    const last = active.stations.length - 1;
    const remaining = last - index;
    const here = bareStationName(active.stations[index] ?? "");
    publishProgress(here, source);
    alarmLog("evaluate", {
      source,
        station: here,
      remainingStops: remaining,
      preAlertFired: preAlertFiredRef.current,
      finalAlertFired: finalAlertFiredRef.current,
    });
    if (remaining <= 0) {
      notifyArrival(active, "stop");
      return;
    }
    if (remaining === 1 && !preAlertFiredRef.current) {
      preAlertFiredRef.current = true;
      emit({ type: "preArrival", leg: active, currentStation: here });
    }
  }

  /** Shared by train and GPS updates: forward-only, with missed-transfer and leg-change checks. */
  function applyIndex(index: number, bare: string, active: AlarmLeg, source: "train" | "gps") {
    const stage = stageRef.current;
    if (stage === "arrived" || stage === "missed_transfer") return;
    const last = active.stations.length - 1;

    if (active.kind === "transfer" && index < 0 && (active.beyondStations ?? []).includes(bare) && !firedMissedRef.current) {
      firedMissedRef.current = true;
      publishProgress(bare, source);
      emit({ type: "missedTransfer", station: bare });
      return;
    }
    if (index < 0) return;

    if (stage === "transferring") {
      const following = legsRef.current[legIndexRef.current + 1];
      if (following && index > 0) emit({ type: "boardNextLeg" });
      return;
    }

    // Never move backwards on the leg: a stale or opposite-direction reading can't undo progress.
    if (index < confirmedRef.current) {
      alarmLog("ignored backward reading", { source, station: bare, index, confirmed: confirmedRef.current });
      return;
    }
    confirmedRef.current = index;
    progressRef.current = Math.max(progressRef.current, index);
    lastHopAtRef.current = Date.now();
    if (index <= last) evaluate(index, active, source);
  }

  // Train feed: lock onto one train, then follow only that train number and direction.
  useEffect(() => {
    const active = legRef.current;
    if (!active || feed.status !== "ok" || active.stations.length < 2) return;
    const lock = lockRef.current;
    if (lock) {
      const index = lockedTrainIndex(feed.trains, lock, active.stations);
      if (index === null) {
        if (Date.now() - lockSeenAtRef.current > LOCK_LOST_MS) {
          alarmLog("train lock released", { trainNo: lock.trainNo });
          lockRef.current = null;
        }
        return;
      }
      lockSeenAtRef.current = Date.now();
      applyIndex(index, bareStationName(active.stations[index]), active, "train");
      return;
    }
    const hereIndex = confirmedRef.current >= 0 ? confirmedRef.current : active.stations.findIndex((s) => bareStationName(s) === atStation);
    if (hereIndex < 0 || hereIndex >= active.stations.length - 1) return;
    // Direction comes from the destination's arrival board: every train listed there for this leg runs toward it.
    const toward = towardRef.current;
    if (!toward || Date.now() - toward.at > 20_000) {
      if (!towardPendingRef.current) {
        towardPendingRef.current = true;
        const destination = bareStationName(active.station.name.ko);
        fetch(`/api/arrivals?station=${encodeURIComponent(destination)}`)
          .then((response) => (response.ok ? response.json() : null))
          .then((data: { trains?: { trainNo?: string; line: string; heading: string }[] } | null) => {
            if (!data?.trains) return;
            // A train heading toward the destination reports the stop before it as its "heading" at that stop? No:
            // heading is the next stop, so trains going the rider's way show the stop AFTER the destination.
            const before = bareStationName(active.stations[active.stations.length - 2] ?? "");
            towardRef.current = {
              at: Date.now(),
              trainNos: new Set(
                data.trains
                  .filter((t) => t.line === active.line && t.trainNo && bareStationName(t.heading) !== before)
                  .map((t) => t.trainNo!),
              ),
            };
          })
          .catch(() => {})
          .finally(() => {
            towardPendingRef.current = false;
          });
      }
      return;
    }
    const picked = pickTrain(feed.trains, active.stations, hereIndex, toward.trainNos);
    if (!picked) {
      alarmLog("no train to lock yet", { station: active.stations[hereIndex], towardCount: toward.trainNos.size });
      return;
    }
    lockRef.current = picked;
    lockSeenAtRef.current = Date.now();
    alarmLog("train locked", { ...picked, station: active.stations[hereIndex] });
    emit({ type: "trainLocked", lock: picked });
  }, [feed, atStation]);

  function clearBackupTimer() {
    if (backupTimerRef.current !== null) window.clearTimeout(backupTimerRef.current);
    backupTimerRef.current = null;
    backupEndsAtRef.current = 0;
    setBackupRunning(false);
  }

  /** One arrival alert only. The backup timer is cleared so it cannot fire afterwards. */
  function notifyArrival(active: AlarmLeg, reason: string) {
    if (hasNotifiedRef.current) return;
    hasNotifiedRef.current = true;
    finalAlertFiredRef.current = true;
    clearBackupTimer();
    alarmLog("arrival notified", { reason });
    emit({ type: "arrival", leg: active });
  }

  function handleStation(bare: string, active: AlarmLeg, distanceToTarget: number) {
    // While a train is locked, the feed is authoritative; GPS only confirms arrival at the destination.
    if (lockRef.current && Date.now() - lockSeenAtRef.current < LOCK_LOST_MS) {
      const last = active.stations.length - 1;
      const radius = arrivalRadiusMeters(trackerAccuracyRef.current);
      if ((distanceToTarget <= radius || bare === bareStationName(active.station.name.ko)) && confirmedRef.current >= last - 1) {
        applyIndex(last, bare, active, "gps");
      }
      return;
    }
    const index = active.stations.findIndex((name) => bareStationName(name) === bare);
    if (index < 0 && (active.beyondStations ?? []).includes(bare)) {
      applyIndex(-1, bare, active, "gps");
      return;
    }
    if (index < 0) return;
    applyIndex(index, bare, active, "gps");
  }

  const trackerAccuracyRef = useRef<number | null>(null);
  const tracker = useStationTracker({
    autoStart: alarm.stage !== "arrived",
    background,
    onNearest: ({ station: here, position }) => {
      const active = legRef.current;
      if (!active) return;
      handleStation(bareStationName(here.name.ko), active, distanceMeters(position, target.center));
    },
  });
  trackerAccuracyRef.current = tracker.accuracy;

  // Dynamic radius and previous-stop backup. Runs on every fix, including vague tunnel/cell fixes
  // whose nearest-station name may land a block away from the real stop.
  useEffect(() => {
    const active = legRef.current;
    const here = tracker.position;
    if (!active || !here || hasNotifiedRef.current) return;
    if (alarm.stage === "arrived" || alarm.stage === "transferring" || alarm.stage === "missed_transfer") return;

    const accuracy = tracker.accuracy;
    const radius = arrivalRadiusMeters(accuracy);
    const targetCenter = restoreStation(active.station).center;
    const toTarget = distanceMeters(here, targetCenter);
    const previousName = active.stations.length >= 2 ? active.stations[active.stations.length - 2] : null;
    const previous = previousName ? stationByKoName(previousName) : null;
    const toPrevious = previous ? distanceMeters(here, previous.center) : Number.POSITIVE_INFINITY;
    if (toPrevious <= PREVIOUS_STOP_METERS) previousSeenRef.current = true;
    const backupLeftSeconds = backupEndsAtRef.current
      ? Math.max(0, Math.round((backupEndsAtRef.current - Date.now()) / 1000))
      : null;
    alarmLog("arrival fix", {
      accuracy,
      radius,
      toTarget: Math.round(toTarget),
      previousSeen: previousSeenRef.current,
      backupLeftSeconds,
    });

    const lockFresh = Boolean(lockRef.current) && Date.now() - lockSeenAtRef.current < LOCK_LOST_MS;
    const trainAllowsArrival = !lockFresh || confirmedRef.current >= active.stations.length - 2;
    // A vague fix can sit inside the widened radius while the rider is still at the previous stop.
    const closerToTarget = !previous || toTarget <= toPrevious;
    if (toTarget <= radius && closerToTarget && trainAllowsArrival) {
      notifyArrival(active, "radius");
      return;
    }

    if (!previousSeenRef.current || !previous || backupTimerRef.current !== null) return;
    const span = distanceMeters(previous.center, targetCenter);
    const delay = backupDelayMs(span);
    backupEndsAtRef.current = Date.now() + delay;
    alarmLog("previous stop backup started", {
      previous: previousName,
      span: Math.round(span),
      delaySeconds: delay / 1000,
      accuracy,
      radius,
    });
    if (!preAlertFiredRef.current && previousName) {
      applyIndex(active.stations.length - 2, bareStationName(previousName), active, "gps");
    }
    backupTimerRef.current = window.setTimeout(() => {
      backupTimerRef.current = null;
      const current = legRef.current;
      alarmLog("backup timer elapsed", { previousSeen: previousSeenRef.current });
      if (current) notifyArrival(current, "backup");
    }, delay);
    setBackupRunning(true);
  }, [tracker.position, tracker.accuracy, alarm.stage, leg]);

  useEffect(() => {
    if (alarm.stage !== "arrived") return;
    hasNotifiedRef.current = true;
    clearBackupTimer();
    tracker.stop();
  }, [alarm.stage]);

  useEffect(() => () => clearBackupTimer(), []);

  // While the backup timer runs, log the seconds left so test mode can see the countdown.
  useEffect(() => {
    if (!backupEndsAtRef.current || hasNotifiedRef.current) return;
    const id = window.setInterval(() => {
      if (!backupEndsAtRef.current || hasNotifiedRef.current) return;
      alarmLog("backup timer", {
        accuracy: trackerAccuracyRef.current,
        radius: arrivalRadiusMeters(trackerAccuracyRef.current),
        previousSeen: previousSeenRef.current,
        backupLeftSeconds: Math.max(0, Math.round((backupEndsAtRef.current - Date.now()) / 1000)),
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [backupRunning, alarm.stage]);

  // Time-based nudge: keeps the ETA moving, but can't run ahead of the confirmed position by more than one stop,
  // and never fires the one-stop or arrival alert by itself.
  useEffect(() => {
    if (!leg || alarm.stage === "arrived" || alarm.stage === "transferring" || alarm.stage === "missed_transfer") return;
    const hops = leg.hopSeconds;
    if (!hops.length) return;
    const id = window.setInterval(() => {
      const active = legRef.current;
      if (!active) return;
      if (!lastHopAtRef.current) lastHopAtRef.current = Date.now();
      const elapsed = (Date.now() - lastHopAtRef.current) / 1000;
      const idx = progressRef.current;
      const due = hops[idx] ?? hops[hops.length - 1] ?? 90;
      const base = remainingRouteProgress(legsRef.current, legIndexRef.current, atStation);
      if (elapsed < due) {
        const eta = Math.max(0, Math.round(base.etaSeconds - elapsed));
        setEtaSeconds(eta);
        return;
      }
      const ceiling = Math.min(active.stations.length - 2, Math.max(0, confirmedRef.current) + MAX_TIME_LEAD);
      if (idx >= ceiling) return;
      progressRef.current = idx + 1;
      lastHopAtRef.current = Date.now();
      const name = bareStationName(active.stations[idx + 1] ?? "");
      publishProgress(name, "time");
    }, 1000);
    return () => window.clearInterval(id);
  }, [leg, alarm.stage, atStation]);

  // Catch-up after the page was hidden: re-check the feed and the last known position right away.
  useEffect(() => {
    function onVisible() {
      if (document.visibilityState !== "visible") return;
      const active = legRef.current;
      const lock = lockRef.current;
      const current = feedRef.current;
      if (!active || !lock || current.status !== "ok") return;
      const index = lockedTrainIndex(current.trains, lock, active.stations);
      if (index !== null) applyIndex(index, bareStationName(active.stations[index]), active, "train");
    }
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  return {
    remainingStops,
    etaSeconds,
    atStation,
    issue: tracker.issue,
    nearest: tracker.nearest,
    accuracy: tracker.accuracy,
    stop: tracker.stop,
  };
}
