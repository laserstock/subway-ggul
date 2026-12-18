import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { BRAND, gt } from "../../../_lib/guideCopy";
import { isGuideLocale } from "../../../_lib/guideLocale";
import { PRIVACY_SECTIONS, PRIVACY_TITLE } from "../../../_lib/legal";
import { guideAlternates, OG_LOCALES } from "../../../_lib/site";
import LegalGuidePage from "../_guide/LegalGuidePage";

const DESCRIPTION = {
  ko: "K-SUB(지하철꿀정보) 개인정보처리방침: 위치 비저장, Google AdSense·GA4 쿠키, 데이터 삭제 방법을 안내합니다.",
  en: "K-SUB Privacy Policy: no stored location history, Google AdSense and GA4 cookies, and how to delete your data.",
  zh: "K-SUB 隐私政策：不保存位置记录、Google AdSense 与 GA4 Cookie，以及数据删除方式。",
  ja: "K-SUBプライバシーポリシー：位置情報の非保存、Google AdSense・GA4のCookie、データ削除方法。",
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  "use cache";
  cacheLife("max");
  const { lang } = await params;
  if (!isGuideLocale(lang)) return {};
  const title = `${gt(PRIVACY_TITLE, lang)} | ${lang === "en" ? "K-SUB" : gt(BRAND, lang)}`;
  const description = gt(DESCRIPTION, lang);
  return {
    title,
    description,
    alternates: guideAlternates("/privacy", lang),
    openGraph: { type: "website", siteName: gt(BRAND, lang), title, description, locale: OG_LOCALES[lang], url: `/${lang}/privacy` },
  };
}

export default async function PrivacyGuidePage({ params }: PageProps<"/[lang]/privacy">) {
  "use cache";
  cacheLife("max");
  const { lang } = await params;
  if (!isGuideLocale(lang)) notFound();
  return (
    <LegalGuidePage
      locale={lang}
      title={gt(PRIVACY_TITLE, lang)}
      description={gt(DESCRIPTION, lang)}
      path="/privacy"
      sections={PRIVACY_SECTIONS}
    />
  );
}
