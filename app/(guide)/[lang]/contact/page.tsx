import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { BRAND, gt } from "../../../_lib/guideCopy";
import { contentLocale, isGuideLocale } from "../../../_lib/guideLocale";
import { CONTACT_EMAIL, CONTACT_SECTIONS, CONTACT_TITLE } from "../../../_lib/legal";
import { guideAlternates, OG_LOCALES } from "../../../_lib/site";
import ContactForm from "../_guide/ContactForm";
import LegalGuidePage from "../_guide/LegalGuidePage";

const DESCRIPTION = {
  ko: "K-SUB(지하철꿀정보) 이용 문의, 역 정보 오류 제보, 피드백은 운영자 이메일로 보내 주세요.",
  en: "Contact the K-SUB team for questions, station data corrections, or feedback.",
  zh: "如需咨询、纠错或反馈，请通过电子邮件联系 K-SUB 运营方。",
  ja: "ご質問・駅情報の誤り報告・フィードバックは運営メールまでお送りください。",
} as const;

const EMAIL_CTA = {
  ko: "이메일 보내기",
  en: "Send an email",
  zh: "发送邮件",
  ja: "メールを送る",
} as const;

const EMAIL_LEAD = {
  ko: "궁금한 점이나 잘못된 역 정보가 있으면 아래 주소로 언제든 알려 주세요. 보통 영업일 기준 수일 내에 답변드려요.",
  en: "Questions or wrong station facts? Email us anytime — we usually reply within a few business days.",
  zh: "如有疑问或发现车站信息有误，请随时发信。我们通常会在几个工作日内回复。",
  ja: "ご質問や駅情報の誤りがあれば、下記アドレスまでいつでもご連絡ください。通常、数営業日以内に返信します。",
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  "use cache";
  cacheLife("max");
  const { lang } = await params;
  if (!isGuideLocale(lang)) return {};
  const title = `${gt(CONTACT_TITLE, lang)} | ${lang === "en" ? "K-SUB" : gt(BRAND, lang)}`;
  const description = gt(DESCRIPTION, lang);
  return {
    title,
    description,
    alternates: guideAlternates("/contact", lang),
    openGraph: { type: "website", siteName: gt(BRAND, lang), title, description, locale: OG_LOCALES[lang], url: `/${lang}/contact` },
  };
}

export default async function ContactGuidePage({ params }: PageProps<"/[lang]/contact">) {
  "use cache";
  cacheLife("max");
  const { lang } = await params;
  if (!isGuideLocale(lang)) notFound();
  const app = contentLocale(lang);
  const subject =
    app === "en" ? "[K-SUB] Inquiry" : app === "ja" ? "[K-SUB] お問い合わせ" : app === "zh" ? "[K-SUB] 咨询" : "[K-SUB] 문의";
  return (
    <LegalGuidePage
      locale={lang}
      title={gt(CONTACT_TITLE, lang)}
      description={gt(DESCRIPTION, lang)}
      path="/contact"
      sections={CONTACT_SECTIONS}
    >
      {CONTACT_EMAIL ? (
        <div className="mt-6 rounded-2xl border border-honey/35 bg-honey-soft px-4 py-4 lg:mt-8 lg:px-6 lg:py-5">
          <p className="text-[15px] font-semibold leading-relaxed text-ink lg:text-[16px]">{gt(EMAIL_LEAD, lang)}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`}
            className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-honey px-4 py-2.5 text-[14px] font-extrabold text-white transition hover:brightness-105 active:scale-[0.98] lg:text-[15px]"
          >
            ✉ {gt(EMAIL_CTA, lang)}
          </a>
          <p className="mt-2 select-all text-[14px] font-bold text-honey-strong lg:text-[15px]">{CONTACT_EMAIL}</p>
        </div>
      ) : null}
      <ContactForm locale={lang} />
    </LegalGuidePage>
  );
}
