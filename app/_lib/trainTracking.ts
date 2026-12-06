"use client";

import { useEffect, useState } from "react";
import type { TrainPosition } from "../api/train-positions/route";
import { bareStationName } from "./arrivalTips";

export type TrainFeed =
  | { status: "idle" | "loading" | "unconfigured" | "failed" }
  | { status: "ok"; trains: TrainPosition[]; fetchedAt: number };

const POLL_MS = 10_000;

async function fetchPositions(line: string): Promise<TrainFeed> {
  try {
    const response = await fetch(`/api/train-positions?line=${encodeURIComponent(line)}`);
    if (!response.ok) return { status: "failed" };
    const data = (await response.json()) as { configured: boolean; trains: TrainPosition[]; fetchedAt: number };
    if (!data.configured) return { status: "unconfigured" };
    return { status: "ok", trains: data.trains, fetchedAt: data.fetchedAt };
  } catch {
    return { status: "failed" };
  }
}

/** Live positions of every train on `line`, refreshed every 10 s while the page is visible. */
export function useTrainPositions(line: string | null): TrainFeed {
  const [state, setState] = useState<{ line: string; feed: TrainFeed } | null>(null);

  useEffect(() => {
    if (!line) return;
    let alive = true;
    const load = () => {
      if (document.visibilityState !== "visible") return;
      fetchPositions(line).then((feed) => {
        if (!alive) return;
        setState((previous) =>
          feed.status === "failed" && previous?.line === line && previous.feed.status === "ok"
            ? previous
            : { line, feed },
        );
      });
    };
    load();
    const timer = window.setInterval(load, POLL_MS);
    document.addEventListener("visibilitychange", load);
    return () => {
      alive = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
      setState(null);
    };
  }, [line]);

  if (!line) return { status: "idle" };
  return state?.line === line ? state.feed : { status: "loading" };
}

/** Seoul writes "안암(고대병원앞)"; the route writes "안암역". */
export function sameStation(a: string, b: string) {
  return bareStationName(a) === bareStationName(b);
}

export type TrainLock = {
  trainNo: string;
  updn: string;
  terminal: string;
  /** Index on the leg's station list where the train was when it was locked. */
  index: number;
};

/**
 * Picks the train the rider is on: same direction as the leg, reported at the rider's current station.
 * When several match, the one whose terminal lies ahead on the leg wins. Express trains are skipped
 * because they pass stations the leg counts.
 */
export function pickTrain(
  trains: TrainPosition[],
  legStations: string[],
  atIndex: number,
  /** Train numbers the destination's arrival board lists for this leg; they all run toward the destination. */
  towardTrainNos: Set<string>,
): TrainLock | null {
  const here = legStations[atIndex];
  if (!here || atIndex >= legStations.length - 1) return null;
  const chosen = trains.find(
    (train) => !train.express && towardTrainNos.has(train.trainNo) && sameStation(train.station, here),
  );
  return chosen ? { trainNo: chosen.trainNo, updn: chosen.updn, terminal: chosen.terminal, index: atIndex } : null;
}

/** The locked train's current index on the leg, or null when it isn't reported or is off the leg. */
export function lockedTrainIndex(trains: TrainPosition[], lock: TrainLock, legStations: string[]): number | null {
  const train = trains.find((row) => row.trainNo === lock.trainNo && row.updn === lock.updn);
  if (!train) return null;
  const index = legStations.findIndex((stop) => sameStation(stop, train.station));
  return index < 0 ? null : index;
}
