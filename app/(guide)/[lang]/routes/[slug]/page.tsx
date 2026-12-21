import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import StationFaqSchema from "../../../../_components/StationFaqSchema";
import { BRAND, gt, listJoin, stationTitle, tc } from "../../../../_lib/guideCopy";
import { contentLocale, GUIDE_LANGUAGES, isGuideLocale } from "../../../../_lib/guideLocale";
import {
  routeFaq,
  routeGuideParagraphs,
  routeH1,
  routeMetaDescription,
  routeMetaTitle,
} from "../../../../_lib/routeGuideCopy";
import {
  buildRouteGuide,
  formatFare,
  isIndexableRoute,
  parseRouteSlug,
  routePath,
  routeStaticSlugs,
} from "../../../../_lib/seoRoutes";
import { guideAlternates, OG_LOCALES, SITE_URL } from "../../../../_lib/site";
import StationFaq from "../../_guide/StationFaq";
import { AppPromo, JsonLd, LineChip, StationLink } from "../../_guide/parts";

export function generateStaticParams() {
  return routeStaticSlugs().map((slug) => ({ slug }));
}

async function resolve(params: PageProps<"/[lang]/routes/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!isGuideLocale(lang)) return null;
  const parsed = parseRouteSlug(slug);
  if (!parsed) return null;
  const guide = buildRouteGuide(parsed.fromSlug, parsed.toSlug, lang);
  if (!guide || guide.slug !== slug) return null;
  return { lang, guide };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/routes/[slug]">): Promise<Metadata> {
  "use cache";
  cacheLife("max");
  const found = await resolve(params);
  if (!found) return {};
  const { lang, guide } = found;
  const title = routeMetaTitle(guide, lang);
  const description = routeMetaDescription(guide, lang);
  const path = routePath(guide.from.slug, guide.to.slug);
  return {
    title,
    description,
    alternates: guideAlternates(path, lang),
    // Only the best-scoring pairs are indexed; the rest of the programmatic route pages stay crawlable.
    robots: isIndexableRoute(guide.slug) ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      siteName: gt(BRAND, lang),
      title,
      description,
      locale: OG_LOCALES[lang],
      url: `${SITE_URL}/${lang}${path}`,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

function Fact({ label }: { label: string }) {
  return (
    <li className="rounded-2xl border border-line bg-surface px-3.5 py-3 text-[13px] font-extrabold text-ink lg:px-4 lg:text-[14px]">
      {label}
    </li>
  );
}

export default async function RouteGuidePage({ params }: PageProps<"/[lang]/routes/[slug]">) {
  "use cache";
  cacheLife("max");
  const found = await resolve(params);
  if (!found) notFound();
  const { lang, guide } = found;
  const path = routePath(guide.from.slug, guide.to.slug);
  const url = `${SITE_URL}/${lang}${path}`;
  const title = routeH1(guide, lang);
  const paragraphs = routeGuideParagraphs(guide, lang);
  const faq = routeFaq(guide, lang);
  const fromName = stationTitle(guide.from, lang);
  const toName = stationTitle(guide.to, lang);
  const fare = formatFare(lang, guide.fareWon);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: gt(BRAND, lang), item: `${SITE_URL}/${lang}` },
              {
                "@type": "ListItem",
                position: 2,
                name: tc("breadcrumbStations", lang),
                item: `${SITE_URL}/${lang}/stations`,
              },
              { "@type": "ListItem", position: 3, name: title, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name: title,
            description: routeMetaDescription(guide, lang),
            url,
            inLanguage: GUIDE_LANGUAGES[lang].htmlLang,
            itinerary: {
              "@type": "ItemList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: fromName,
                  url: `${SITE_URL}/${lang}/stations/${guide.from.slug}`,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: toName,
                  url: `${SITE_URL}/${lang}/stations/${guide.to.slug}`,
                },
              ],
            },
          },
        ]}
      />
      <StationFaqSchema url={url} lang={lang} faq={faq} />

      <nav aria-label="Breadcrumb" className="text-[12px] font-semibold text-ink-muted lg:pt-2 lg:text-[14px]">
        <ol className="flex flex-wrap items-center gap-1 lg:gap-1.5">
          <li>
            <Link href={`/${lang}`} className="hover:text-ink">
              {gt(BRAND, lang)}
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li>
            <Link href={`/${lang}/stations`} className="hover:text-ink">
              {tc("breadcrumbStations", lang)}
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li aria-current="page" className="text-ink">
            {fromName} → {toName}
          </li>
        </ol>
      </nav>

      <header className="mt-3 lg:mt-5">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-honey-strong lg:text-[13px]">
          {tc("routeGuideLabel", lang)}
        </p>
        <h1 className="mt-1.5 break-words text-[26px] font-extrabold leading-tight tracking-tight text-ink lg:text-[38px] lg:leading-[1.15]">
          {title}
        </h1>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:mt-6 lg:gap-3">
          <Fact label={tc("routeFactsMinutes", lang, { n: guide.minutes })} />
          <Fact label={tc("routeFactsStops", lang, { n: guide.stops })} />
          <Fact
            label={
              guide.direct
                ? tc("routeFactsDirect", lang)
                : tc("routeFactsTransfers", lang, { n: guide.transfers })
            }
          />
          <Fact label={tc("routeFactsFare", lang, { fare })} />
        </ul>
        <div className="mt-3 flex flex-wrap gap-1.5 lg:mt-4">
          {guide.lineKeys.map((line) => (
            <LineChip key={line} line={line} locale={lang} />
          ))}
        </div>
        {!guide.direct && guide.transferNames.length ? (
          <p className="mt-3 text-[14px] font-semibold text-ink-muted lg:text-[15px]">
            {tc("routeTransferAt", lang, { stations: listJoin(guide.transferNames, contentLocale(lang)) })}
          </p>
        ) : null}
      </header>

      <section aria-labelledby="route-guide-body" className="mt-8 lg:mt-12">
        <h2 id="route-guide-body" className="sr-only">
          {title}
        </h2>
        <div className="max-w-3xl space-y-4 text-[15px] leading-relaxed text-ink-muted lg:space-y-5 lg:text-[16px]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 56)}>{paragraph}</p>
          ))}
          <p className="text-[13px] text-ink-muted lg:text-[14px]">{tc("routeFareNote", lang)}</p>
        </div>
      </section>

      <section aria-labelledby="route-stations" className="mt-8 lg:mt-12">
        <h2 id="route-stations" className="text-[18px] font-extrabold tracking-tight text-ink lg:text-[22px]">
          {tc("routeOpenStations", lang)}
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2 lg:mt-4 lg:gap-3">
          <li>
            <StationLink station={guide.from} locale={lang} large />
          </li>
          <li>
            <StationLink station={guide.to} locale={lang} large />
          </li>
        </ul>
      </section>

      {faq.length ? (
        <section aria-labelledby="route-faq" className="mt-8 lg:mt-12">
          <h2 id="route-faq" className="text-[18px] font-extrabold tracking-tight text-ink lg:text-[22px]">
            {tc("faq", lang)}
          </h2>
          <div className="mt-3 lg:mt-4">
            <StationFaq items={faq} sectionLabel={tc("faq", lang)} />
          </div>
        </section>
      ) : null}

      <div className="mt-10 lg:mt-14">
        <AppPromo locale={lang} />
      </div>
    </>
  );
}
