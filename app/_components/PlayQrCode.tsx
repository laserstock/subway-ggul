"use client";

import { qrPath } from "../_lib/qrSvg";
import { PLAY_STORE_URL } from "../_lib/site";
import { trackPlayClick } from "./PlayStoreButton";

/** Desktop-only QR that opens the Play Store listing on the phone that scans it. */
export default function PlayQrCode({ caption, locale }: { caption: string; locale: string }) {
  const { d, size } = qrPath(PLAY_STORE_URL);
  return (
    <figure className="hidden shrink-0 flex-col items-center gap-2 md:flex">
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackPlayClick(locale)}
        className="rounded-2xl border border-line bg-white p-2 shadow-[0_4px_14px_rgba(15,23,42,0.06)]"
        aria-label={caption}
      >
        <svg viewBox={`0 0 ${size} ${size}`} width="132" height="132" shapeRendering="crispEdges" role="img" aria-hidden>
          <rect width={size} height={size} fill="#ffffff" />
          <path d={d} fill="#111827" />
        </svg>
      </a>
      <figcaption className="max-w-[168px] text-center text-[12px] font-semibold leading-snug text-balance text-ink-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
