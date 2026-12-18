import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { BRAND, gt } from "../../../_lib/guideCopy";
import { isGuideLocale } from "../../../_lib/guideLocale";
import { TERMS_SECTIONS, TERMS_TITLE } from "../../../_lib/legal";
import { guideAlternates, OG_LOCALES } from "../../../_lib/site";
import LegalGuidePage from "../_guide/LegalGuidePage";

const DESCRIPTION = {
  ko: "K-SUB(지하철꿀정보) 서비스 이용약관과 커뮤니티 가이드라인입니다.",
  en: "Terms of use and community guidelines for the K-SUB Seoul subway guide.",
  zh: "K-SUB 首尔地铁指南的服务条款与社区准则。",
  ja: "K-SUBソウル地下鉄ガイドの利用規約とコミュニティガイドラインです。",
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  "use cache";
  cacheLife("max");
  const { lang } = await params;
  if (!isGuideLocale(lang)) return {};
  const title = `${gt(TERMS_TITLE, lang)} | ${lang === "en" ? "K-SUB" : gt(BRAND, lang)}`;
  const description = gt(DESCRIPTION, lang);
  return {
    title,
    description,
    alternates: guideAlternates("/terms", lang),
    openGraph: { type: "website", siteName: gt(BRAND, lang), title, description, locale: OG_LOCALES[lang], url: `/${lang}/terms` },
  };
}

export default async function TermsGuidePage({ params }: PageProps<"/[lang]/terms">) {
  "use cache";
  cacheLife("max");
  const { lang } = await params;
  if (!isGuideLocale(lang)) notFound();
  return (
    <LegalGuidePage
      locale={lang}
      title={gt(TERMS_TITLE, lang)}
      description={gt(DESCRIPTION, lang)}
      path="/terms"
      sections={TERMS_SECTIONS}
    />
  );
}
