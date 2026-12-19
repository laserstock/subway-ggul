import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import Footer from "../../_components/Footer";
import RootDocument from "../../_components/RootDocument";
import SmartAppBanner from "../../_components/SmartAppBanner";
import { GUIDE_LANGUAGES, GUIDE_LOCALES, isGuideLocale } from "../../_lib/guideLocale";
import { ROOT_METADATA, ROOT_VIEWPORT } from "../../_lib/rootMeta";
import LocaleSync from "./_guide/LocaleSync";
import { GuideHeader } from "./_guide/parts";
import "../../globals.css";

/** Every localized page is indexable unless it sets its own `robots` (e.g. an empty planner result). */
export const metadata: Metadata = { ...ROOT_METADATA, robots: { index: true, follow: true } };
export const viewport: Viewport = ROOT_VIEWPORT;

export function generateStaticParams() {
  return GUIDE_LOCALES.map((lang) => ({ lang }));
}

/**
 * Root layout for the localized guide pages. Being a root layout (`(guide)` route group) lets it render
 * `<html lang={htmlLang}>` from the route param, so `/en/...` is `lang="en"`, `/ja/...` is `lang="ja"`,
 * `/zh/...` is `lang="zh"` and `/zh-tw/...` is `lang="zh-TW"` in the server HTML — matching the hreflang
 * set and the `inLanguage` values in JSON-LD.
 */
export default async function GuideLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isGuideLocale(lang)) notFound();
  const htmlLang = GUIDE_LANGUAGES[lang].htmlLang;
  return (
    <RootDocument lang={htmlLang}>
      <div className="flex min-h-dvh guide-viewport flex-1 flex-col bg-app text-ink">
        <LocaleSync locale={lang} />
        <GuideHeader locale={lang} />
        <main className="mx-auto w-full max-w-[760px] flex-1 px-4 pb-12 pt-5">{children}</main>
        <Footer locale={lang} />
        <SmartAppBanner locale={lang} />
      </div>
    </RootDocument>
  );
}
