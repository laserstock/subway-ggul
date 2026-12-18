import Link from "next/link";
import { gt } from "../../../_lib/hant";
import type { GuideLocale } from "../../../_lib/guideLocale";
import type { StationGateFlow } from "../../../_lib/stationGateFlows";

/** "AREX Express arrival" card shown first in Tips for Travelers on stations with a two-gate transfer. */
export default function GateFlowCard({ flow, locale }: { flow: StationGateFlow; locale: GuideLocale }) {
  return (
    <div className="mb-4 rounded-2xl border border-honey/35 bg-honey-soft px-4 py-4 lg:mb-6 lg:max-w-3xl lg:px-6 lg:py-5">
      <h3 className="text-[16px] font-extrabold tracking-tight text-ink lg:text-[19px]">{gt(flow.title, locale)}</h3>
      <ol className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink lg:mt-3 lg:space-y-2 lg:text-[17px]">
        {flow.body.map((line, index) => (
          <li key={line.en} className="flex gap-2">
            <span aria-hidden className="font-extrabold text-honey-strong">
              {index + 1}
            </span>
            <span className="min-w-0">{gt(line, locale)}</span>
          </li>
        ))}
      </ol>
      <Link
        href={`/${locale}/guides/${flow.guideSlug}`}
        className="mt-3 inline-block text-[14px] font-bold text-honey-strong underline-offset-2 hover:underline lg:text-[15px]"
      >
        {gt(flow.linkLabel, locale)} →
      </Link>
    </div>
  );
}
