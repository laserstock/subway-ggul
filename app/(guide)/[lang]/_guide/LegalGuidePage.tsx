import Link from "next/link";
import type { ReactNode } from "react";
import { BRAND, fill, gt } from "../../../_lib/guideCopy";
import { GUIDE_LANGUAGES, type GuideLocale } from "../../../_lib/guideLocale";
import { LEGAL_UPDATED, type LegalSection } from "../../../_lib/legal";
import { SITE_URL } from "../../../_lib/site";
import { TRUST_COPY } from "../../../_lib/trustPages";
import { JsonLd } from "./parts";
import { breadcrumbs, TrustRelated } from "./trust";

/** Server-rendered legal/policy article for AdSense and search bots (not the app LegalScreen shell). */
export default function LegalGuidePage({
  locale,
  title,
  description,
  path,
  sections,
  children,
}: {
  locale: GuideLocale;
  title: string;
  description: string;
  path: "/privacy" | "/terms" | "/contact";
  sections: LegalSection[];
  children?: ReactNode;
}) {
  const url = `${SITE_URL}/${locale}${path}`;
  const updated = new Intl.DateTimeFormat(GUIDE_LANGUAGES[locale].htmlLang, {
    dateStyle: "long",
    timeZone: "Asia/Seoul",
  }).format(new Date(`${LEGAL_UPDATED}T00:00:00+09:00`));

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: title,
            description,
            url,
            inLanguage: GUIDE_LANGUAGES[locale].htmlLang,
            dateModified: LEGAL_UPDATED,
            isPartOf: { "@type": "WebSite", name: "K-SUB", url: SITE_URL },
          },
          breadcrumbs(locale, title, url),
        ]}
      />
      <article>
        <nav aria-label="Breadcrumb" className="text-[12px] font-semibold text-ink-muted lg:pt-4 lg:text-[14px]">
          <ol className="flex flex-wrap items-center gap-1 lg:gap-1.5">
            <li>
              <Link href={`/${locale}`} className="hover:text-ink">
                {gt(BRAND, locale)}
              </Link>
            </li>
            <li aria-hidden>›</li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <h1 className="mt-3 break-words text-[26px] font-extrabold leading-tight tracking-tight text-ink lg:mt-6 lg:text-[38px] lg:leading-[1.2]">
          {title}
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink lg:mt-4 lg:text-[19px] lg:leading-relaxed">{description}</p>
        <p className="mt-2 text-[12px] font-semibold text-ink-muted lg:text-[13px]">
          {fill(gt(TRUST_COPY.updated, locale), { date: updated })}
        </p>
        {children}
        {sections.map((section) => (
          <section key={section.title.ko} className="mt-8 lg:mt-12">
            <h2 className="text-[19px] font-extrabold tracking-tight text-ink lg:text-[24px]">{gt(section.title, locale)}</h2>
            <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-ink lg:mt-4 lg:space-y-5 lg:text-lg lg:leading-8">
              {section.body.map((paragraph) => (
                <p key={paragraph.en}>{gt(paragraph, locale)}</p>
              ))}
            </div>
          </section>
        ))}
        <TrustRelated locale={locale} current="about" />
      </article>
    </>
  );
}
