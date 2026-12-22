import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideByKo, type GuideStation } from "../../../../_lib/guide";
import { ARTICLES_CHECKED, GUIDE_ARTICLES, guideArticle, guideHasLocale, guideIndexableLocales, guideIsIndexable, type GuideArticle } from "../../../../_lib/guideArticles";
import { BRAND, gt, tc } from "../../../../_lib/guideCopy";
import { contentLocale, GUIDE_HREFLANGS, GUIDE_LANGUAGES, isGuideLocale, type GuideLocale } from "../../../../_lib/guideLocale";
import {
  formatWon,
  LOCKER_HOURS,
  LOCKER_MAX_DAYS,
  LOCKER_SIZES,
  LUGGAGE_DESKS,
  LUGGAGE_HOURS,
  type LockerSize,
} from "../../../../_lib/luggage";
import { guideAlternates, OG_LOCALES, SITE_URL } from "../../../../_lib/site";
import { IconTile } from "../../_guide/icons";
import { AppPromo, JsonLd, StationLink } from "../../_guide/parts";

export function generateStaticParams() {
  return GUIDE_ARTICLES.map((article) => ({ slug: article.slug }));
}

async function resolve(params: PageProps<"/[lang]/guides/[slug]">["params"]) {
  const { lang, slug } = await params;
  const article = guideArticle(slug);
  if (!isGuideLocale(lang) || !article) return null;
  return { lang, article };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/guides/[slug]">): Promise<Metadata> {
  "use cache";
  cacheLife("max");
  const found = await resolve(params);
  if (!found) return {};
  const { lang, article } = found;
  const title = `${gt(article.title, lang)} | ${lang === "en" ? "K-SUB" : gt(BRAND, lang)}`;
  const description = gt(article.description, lang);
  const indexable = guideIsIndexable(article, lang);
  const baseAlternates = guideAlternates(`/guides/${article.slug}`, lang) ?? {};
  // Only list hreflang targets whose locale actually has a translated, indexable guide.
  const available = new Set(guideIndexableLocales(article).flatMap((code) => GUIDE_HREFLANGS[code]));
  // An indexable locale lists only the hreflang targets that are indexable too; a noindex guide page
  // keeps its self-canonical and drops the hreflang set so it never points search engines at noindex URLs.
  const alternates = indexable
    ? {
        ...baseAlternates,
        languages: Object.fromEntries(
          Object.entries(baseAlternates.languages ?? {}).filter(([hreflang]) => hreflang === "x-default" || available.has(hreflang)),
        ),
      }
    : { canonical: baseAlternates.canonical };
  return {
    title,
    description,
    alternates,
    // Untranslated zh/ja pages show the English fallback, and guides too thin to stand on their own
    // stay reachable but out of the index (and out of the sitemap and hreflang set).
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      siteName: gt(BRAND, lang),
      title,
      description,
      locale: OG_LOCALES[lang],
      url: `/${lang}/guides/${article.slug}`,
      modifiedTime: ARTICLES_CHECKED,
    },
  };
}

function LuggageBlock({ locale }: { locale: GuideLocale }) {
  const app = contentLocale(locale);
  const desks = LUGGAGE_DESKS.map((desk) => ({ desk, station: guideByKo(desk.station) }));
  return (
    <section aria-labelledby="locker-prices" className="mt-8">
      <h2 id="locker-prices" className="text-[18px] font-extrabold tracking-tight text-ink">
        {tc("lockerPrices", locale)}
      </h2>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-[13px]">
          <thead className="bg-surface-muted text-ink-muted">
            <tr>
              <th className="px-3 py-2 font-bold">{tc("lockerSize", locale)}</th>
              <th className="px-3 py-2 font-bold">{tc("weekday", locale)}</th>
              <th className="px-3 py-2 font-bold">{tc("weekend", locale)}</th>
            </tr>
          </thead>
          <tbody>
            {(Object.keys(LOCKER_SIZES) as LockerSize[]).map((size) => {
              const row = LOCKER_SIZES[size];
              return (
                <tr key={size} className="border-t border-line text-ink">
                  <td className="px-3 py-2 font-bold">
                    {gt(row.label, locale)} <span className="font-normal text-ink-muted">{row.dims}</span>
                  </td>
                  <td className="px-3 py-2">{formatWon(row.base[0], app)}</td>
                  <td className="px-3 py-2">{formatWon(row.base[1], app)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[12px] text-ink-muted">
        {tc("lockerExtra", locale, { open: LOCKER_HOURS.open, close: LOCKER_HOURS.close, days: LOCKER_MAX_DAYS })}{" "}
        {tc("pricesMayChange", locale)}
      </p>

      <h3 className="mt-6 text-[16px] font-extrabold text-ink">
        {tc("deskList", locale, { open: LUGGAGE_HOURS.open, close: LUGGAGE_HOURS.close })}
      </h3>
      <ul className="mt-2 flex flex-col gap-2">
        {desks.map(({ desk, station }) => (
          <li key={desk.station} className="rounded-2xl border border-line bg-surface px-4 py-3 text-[14px]">
            {station ? (
              <Link href={`/${locale}/stations/${station.slug}`} className="font-bold text-ink underline-offset-2 hover:underline">
                {gt(station.name, locale)}
              </Link>
            ) : (
              <span className="font-bold text-ink">{desk.station}</span>
            )}
            <span className="ml-2 text-ink-muted">{gt(desk.where, locale)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function GuideArticlePage({ params }: PageProps<"/[lang]/guides/[slug]">) {
  "use cache";
  cacheLife("max");
  const found = await resolve(params);
  if (!found) notFound();
  const { lang, article } = found;
  const title = gt(article.title, lang);
  const url = `${SITE_URL}/${lang}/guides/${article.slug}`;
  const checked = new Intl.DateTimeFormat(GUIDE_LANGUAGES[lang].htmlLang, {
    dateStyle: "long",
    timeZone: "Asia/Seoul",
  }).format(new Date(`${ARTICLES_CHECKED}T00:00:00+09:00`));
  const stations = article.stations
    .map((ko) => guideByKo(ko))
    .filter((station): station is GuideStation => station !== null);
  const others = GUIDE_ARTICLES.filter((other) => other.slug !== article.slug && guideHasLocale(other, lang));
  const related = (article.related ?? [])
    .map((relatedSlug) => GUIDE_ARTICLES.find((other) => other.slug === relatedSlug))
    .filter((other): other is GuideArticle => other !== undefined && guideHasLocale(other, lang));

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title,
            description: gt(article.description, lang),
            inLanguage: GUIDE_LANGUAGES[lang].htmlLang,
            dateModified: ARTICLES_CHECKED,
            mainEntityOfPage: url,
            author: { "@type": "Organization", name: "K-Sub", url: SITE_URL },
            publisher: { "@type": "Organization", name: "K-Sub", logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` } },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: tc("breadcrumbHome", lang), item: `${SITE_URL}/${lang}` },
              { "@type": "ListItem", position: 2, name: tc("guidesHeading", lang), item: `${SITE_URL}/${lang}/guides` },
              { "@type": "ListItem", position: 3, name: title, item: url },
            ],
          },
          ...(article.faq
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: article.faq.map((item) => ({
                    "@type": "Question",
                    name: gt(item.question, lang),
                    acceptedAnswer: { "@type": "Answer", text: gt(item.answer, lang) },
                  })),
                },
              ]
            : []),
        ]}
      />

      <nav aria-label="Breadcrumb" className="text-[12px] font-semibold text-ink-muted lg:pt-4 lg:text-[14px]">
        <ol className="flex flex-wrap items-center gap-1 lg:gap-1.5">
          <li>
            <Link href={`/${lang}`} className="hover:text-ink lg:transition-colors lg:duration-200">
              {gt(BRAND, lang)}
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li>
            <Link href={`/${lang}/guides`} className="hover:text-ink lg:transition-colors lg:duration-200">
              {tc("guidesHeading", lang)}
            </Link>
          </li>
        </ol>
      </nav>

      <article className="mt-3 lg:mt-8">
        <IconTile name={article.icon} size="lg" />
        <h1 className={`mt-3 break-words ${lang === "ko" ? "break-keep" : ""} text-[26px] font-extrabold leading-tight tracking-tight text-ink lg:mt-5 lg:text-[38px] lg:leading-[1.2]`}>
          {title}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-muted lg:mt-4 lg:text-[19px] lg:leading-relaxed">
          {gt(article.description, lang)}
        </p>

        {article.answers?.length ? (
          <aside
            aria-labelledby="guide-quick"
            className="mt-4 rounded-2xl border border-honey/35 bg-honey-soft px-4 py-3 lg:mt-6 lg:px-6 lg:py-4"
          >
            <h2 id="guide-quick" className="text-[13px] font-extrabold text-honey-strong lg:text-[15px]">
              {tc("guideQuick", lang)}
            </h2>
            <ol className="mt-1.5 space-y-1.5 lg:space-y-2">
              {article.answers.slice(0, 3).map((answer, index) => (
                <li
                  key={answer.en}
                  className={`flex gap-2 text-[14px] font-bold leading-snug text-ink lg:text-[17px] ${lang === "ko" ? "break-keep" : ""}`}
                >
                  <span aria-hidden className="text-honey-strong">
                    {index + 1}
                  </span>
                  <span className="min-w-0">{gt(answer, lang)}</span>
                </li>
              ))}
            </ol>
          </aside>
        ) : null}

        {article.sections.map((section) => (
          <section key={section.heading.en} className="mt-7 lg:mt-12">
            <h2 className="text-[18px] font-extrabold tracking-tight text-ink lg:text-[24px]">{gt(section.heading, lang)}</h2>
            <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-ink lg:mt-4 lg:space-y-5 lg:text-lg lg:leading-8">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.en}>{gt(paragraph, lang)}</p>
              ))}
            </div>

            {section.table ? (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[480px] text-left text-[13px] lg:text-[15px]">
                  <thead className="bg-surface-muted text-ink-muted">
                    <tr>
                      {section.table.head.map((cell, index) => (
                        <th key={index} scope="col" className="px-3 py-2 font-bold lg:px-4 lg:py-3">
                          {gt(cell, lang)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-t border-line align-top text-ink">
                        {row.map((cell, index) =>
                          index === 0 ? (
                            <th key={index} scope="row" className="px-3 py-2 font-bold lg:px-4 lg:py-3">
                              {gt(cell, lang)}
                            </th>
                          ) : (
                            <td key={index} className="px-3 py-2 lg:px-4 lg:py-3">
                              {gt(cell, lang)}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {section.steps ? (
              <div className="mt-4 rounded-2xl border border-line bg-surface px-4 py-4 lg:px-6 lg:py-5">
                <h3 className="text-[15px] font-extrabold text-ink lg:text-[18px]">{gt(section.steps.title, lang)}</h3>
                <ol className="mt-3 space-y-3 lg:space-y-4">
                  {section.steps.items.map((item, index) => (
                    <li key={item.en} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink lg:text-[17px]">
                      <span
                        aria-label={`${tc("guideStepsLabel", lang)} ${index + 1}`}
                        className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-honey text-[12px] font-extrabold text-white lg:size-7 lg:text-[14px]"
                      >
                        {index + 1}
                      </span>
                      <span className="min-w-0">{gt(item, lang)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            {section.warning ? (
              <div role="note" className="mt-4 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-red-950 lg:px-6 lg:py-4">
                <p className="text-[15px] font-extrabold lg:text-[17px]">⚠ {gt(section.warning.title, lang)}</p>
                <p className="mt-1 text-[14px] leading-relaxed lg:text-[16px]">{gt(section.warning.body, lang)}</p>
              </div>
            ) : null}
          </section>
        ))}

        {article.extra === "luggage" ? <LuggageBlock locale={lang} /> : null}
      </article>

      {related.length ? (
        <section aria-labelledby="guide-related" className="mt-8 lg:mt-14">
          <h2 id="guide-related" className="text-[17px] font-extrabold text-ink lg:text-[22px]">
            {tc("guideRelated", lang)}
          </h2>
          <ul className="mt-3 flex flex-col gap-2 lg:mt-4 lg:grid lg:grid-cols-2 lg:gap-3">
            {related.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/${lang}/guides/${other.slug}`}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-3 py-2.5 text-[14px] font-bold text-ink hover:border-honey/40 lg:h-full lg:px-4 lg:py-3.5 lg:text-[15px]"
                >
                  <IconTile name={other.icon} size="sm" />
                  <span className="min-w-0 break-words">{gt(other.title, lang)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {stations.length ? (
        <section aria-labelledby="guide-stations" className="mt-8 lg:mt-14">
          <h2 id="guide-stations" className="text-[17px] font-extrabold text-ink lg:text-[22px]">
            {tc("guideStations", lang)}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {stations.map((station) => (
              <StationLink key={station.slug} station={station} locale={lang} />
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="guide-sources" className="mt-8 rounded-2xl bg-surface-muted px-4 py-3 lg:mt-12 lg:px-6 lg:py-5">
        <h2 id="guide-sources" className="text-[14px] font-extrabold text-ink">
          {tc("guideSources", lang)}
        </h2>
        <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-semibold">
          {article.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener" className="text-honey-strong underline-offset-2 hover:underline">
                {source.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[12px] leading-relaxed text-ink-muted">{tc("guideChecked", lang, { date: checked })}</p>
      </section>

      <section aria-labelledby="more-guides" className="mt-8 lg:mt-14">
        <h2 id="more-guides" className="text-[17px] font-extrabold text-ink lg:text-[22px]">
          {tc("guidesMore", lang)}
        </h2>
        <ul className="mt-3 flex flex-col gap-2 lg:mt-4 lg:grid lg:grid-cols-2 lg:gap-3">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/${lang}/guides/${other.slug}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-3 py-2.5 text-[14px] font-bold text-ink hover:-translate-y-0.5 hover:border-honey/40 hover:shadow-[0_8px_20px_rgba(15,23,42,0.07)] lg:h-full lg:px-4 lg:py-3.5 lg:text-[15px] lg:transition-all lg:duration-200"
              >
                <IconTile name={other.icon} size="sm" />
                <span className="min-w-0 break-words">{gt(other.title, lang)}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={`/${lang}/map`}
              className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-3 py-2.5 text-[14px] font-bold text-ink hover:-translate-y-0.5 hover:border-honey/40 hover:shadow-[0_8px_20px_rgba(15,23,42,0.07)] lg:h-full lg:px-4 lg:py-3.5 lg:text-[15px] lg:transition-all lg:duration-200"
            >
              <IconTile name="map" size="sm" />
              <span>{tc("navMap", lang)}</span>
            </Link>
          </li>
        </ul>
      </section>

      <div className="mt-8 lg:mt-14">
        <AppPromo locale={lang} />
      </div>
    </>
  );
}
