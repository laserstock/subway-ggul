// Live train positions per line from Seoul Open Data (realtimePosition).
// Uses the same server-only SEOUL_SUBWAY_API_KEY as /api/arrivals.

export type TrainPosition = {
  trainNo: string;
  /** Station name as Seoul sends it, e.g. "안암(고대병원앞)". */
  station: string;
  /** "0" up / inner loop, "1" down / outer loop. */
  updn: string;
  /** Terminal the train runs to, e.g. "봉화산", "신내", "응암순환(상선)". */
  terminal: string;
  /** 0 entering, 1 arrived, 2 departed, 3 left the previous stop. */
  status: number;
  express: boolean;
  receivedAt: string;
};

const LINES = new Set([
  "1호선",
  "2호선",
  "3호선",
  "4호선",
  "5호선",
  "6호선",
  "7호선",
  "8호선",
  "9호선",
  "경의중앙선",
  "공항철도",
  "경춘선",
  "수인분당선",
  "신분당선",
  "경강선",
  "우이신설선",
  "서해선",
  "신림선",
  "GTX-A",
]);

type RawPosition = {
  trainNo: string;
  statnNm: string;
  updnLine: string;
  statnTnm: string;
  trainSttus: string;
  directAt: string;
  recptnDt: string;
};

type Payload = { configured: boolean; trains: TrainPosition[]; fetchedAt: number };

/** One upstream call per line per window, shared by every alarm on this instance. */
const TTL_MS = 10_000;
const memo = new Map<string, { at: number; payload: Promise<Payload> }>();
const RETRY_DELAY_MS = 400;

async function upstream(key: string, line: string, retried = false): Promise<TrainPosition[]> {
  const url = `http://swopenapi.seoul.go.kr/api/subway/${encodeURIComponent(key)}/json/realtimePosition/0/300/${encodeURIComponent(line)}`;
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error(`seoul ${response.status}`);
  const data = (await response.json()) as {
    errorMessage?: { code?: string };
    code?: string;
    realtimePositionList?: RawPosition[];
  };
  const code = data.errorMessage?.code ?? data.code;
  if (code === "INFO-200") return [];
  if (code === "ERROR-500" && !retried) {
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    return upstream(key, line, true);
  }
  if (code !== "INFO-000") throw new Error(`seoul ${code}`);
  return (data.realtimePositionList ?? []).map((raw) => ({
    trainNo: String(raw.trainNo),
    station: raw.statnNm,
    updn: String(raw.updnLine),
    terminal: raw.statnTnm ?? "",
    status: Number(raw.trainSttus),
    express: raw.directAt === "1",
    receivedAt: raw.recptnDt,
  }));
}

export async function GET(request: Request) {
  const line = new URL(request.url).searchParams.get("line")?.trim() ?? "";
  if (!LINES.has(line)) return Response.json({ error: "bad_request" }, { status: 400 });

  const key = process.env.SEOUL_SUBWAY_API_KEY;
  if (!key) {
    return Response.json({ configured: false, trains: [], fetchedAt: Date.now() } satisfies Payload, {
      headers: { "Cache-Control": "public, s-maxage=300" },
    });
  }

  const now = Date.now();
  let entry = memo.get(line);
  if (!entry || now - entry.at > TTL_MS) {
    entry = { at: now, payload: upstream(key, line).then((trains) => ({ configured: true, trains, fetchedAt: Date.now() })) };
    memo.set(line, entry);
  }
  try {
    return Response.json(await entry.payload, {
      headers: { "Cache-Control": "public, s-maxage=10, stale-while-revalidate=10" },
    });
  } catch {
    memo.delete(line);
    return Response.json({ error: "upstream_failed" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
