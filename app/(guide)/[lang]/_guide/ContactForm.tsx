"use client";

import { useMemo, useState, type FormEvent } from "react";
import { contentLocale, type GuideLocale } from "../../../_lib/guideLocale";
import { CONTACT_EMAIL } from "../../../_lib/legal";
import { t, type Localized } from "../../../_lib/i18n";

const COPY = {
  heading: {
    ko: "문의 보내기",
    en: "Send a message",
    zh: "发送咨询",
    ja: "お問い合わせを送る",
  },
  lead: {
    ko: "데이터 오류 제보, 제휴 문의, 버그 제보를 남겨 주세요. 아래 내용을 이메일 앱으로 열어 보내 드립니다. 개인 실명·전화번호는 적지 않아도 됩니다.",
    en: "Report data errors, partnership ideas, or bugs. We open your mail app with the details below. You do not need to share a legal name or phone number.",
    zh: "请提交数据纠错、合作咨询或错误反馈。我们会用下方内容打开邮件应用。无需填写真实姓名或电话。",
    ja: "データ誤りの報告、提携相談、不具合報告をどうぞ。下の内容でメールアプリを開きます。本名や電話番号は不要です。",
  },
  category: { ko: "문의 유형", en: "Topic", zh: "咨询类型", ja: "お問い合わせ種別" },
  name: { ko: "호칭 (선택)", en: "Name or nickname (optional)", zh: "称呼（可选）", ja: "お名前・ニックネーム（任意）" },
  email: { ko: "회신 이메일 (선택)", en: "Reply email (optional)", zh: "回信邮箱（可选）", ja: "返信用メール（任意）" },
  message: { ko: "내용", en: "Message", zh: "内容", ja: "内容" },
  submit: { ko: "이메일로 보내기", en: "Open email app", zh: "用邮件发送", ja: "メールで送る" },
  required: { ko: "내용을 입력해 주세요.", en: "Please enter a message.", zh: "请填写内容。", ja: "内容を入力してください。" },
  unavailable: {
    ko: "문의 이메일이 아직 설정되지 않았어요.",
    en: "A contact email is not configured yet.",
    zh: "尚未配置联系邮箱。",
    ja: "連絡先メールがまだ設定されていません。",
  },
} satisfies Record<string, Localized>;

const CATEGORIES: { value: string; label: Localized }[] = [
  {
    value: "data",
    label: { ko: "역 정보·데이터 오류", en: "Station data error", zh: "车站信息或数据错误", ja: "駅情報・データの誤り" },
  },
  {
    value: "bug",
    label: { ko: "버그·장애 제보", en: "Bug report", zh: "错误或故障反馈", ja: "不具合報告" },
  },
  {
    value: "partner",
    label: { ko: "제휴·협업 문의", en: "Partnership", zh: "合作咨询", ja: "提携・協業" },
  },
  {
    value: "other",
    label: { ko: "기타 문의", en: "Other", zh: "其他", ja: "その他" },
  },
];

const SUBJECTS: Record<string, Localized> = {
  data: { ko: "[K-SUB] 데이터 오류 제보", en: "[K-SUB] Data error", zh: "[K-SUB] 数据纠错", ja: "[K-SUB] データ誤り報告" },
  bug: { ko: "[K-SUB] 버그 제보", en: "[K-SUB] Bug report", zh: "[K-SUB] 错误反馈", ja: "[K-SUB] 不具合報告" },
  partner: { ko: "[K-SUB] 제휴 문의", en: "[K-SUB] Partnership", zh: "[K-SUB] 合作咨询", ja: "[K-SUB] 提携相談" },
  other: { ko: "[K-SUB] 문의", en: "[K-SUB] Inquiry", zh: "[K-SUB] 咨询", ja: "[K-SUB] お問い合わせ" },
};

/** Client-only contact form that composes a mailto: link — no server storage of messages. */
export default function ContactForm({ locale }: { locale: GuideLocale }) {
  const app = contentLocale(locale);
  const [category, setCategory] = useState("data");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const categoryOptions = useMemo(
    () => CATEGORIES.map((item) => ({ value: item.value, label: t(item.label, app) })),
    [app],
  );

  if (!CONTACT_EMAIL) {
    return <p className="mt-6 text-[14px] font-semibold text-ink-muted">{t(COPY.unavailable, app)}</p>;
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const body = message.trim();
    if (!body) {
      setError(t(COPY.required, app));
      return;
    }
    setError(null);
    const subject = t(SUBJECTS[category] ?? SUBJECTS.other, app);
    const lines = [
      `${t(COPY.category, app)}: ${categoryOptions.find((item) => item.value === category)?.label ?? category}`,
      name.trim() ? `${t(COPY.name, app)}: ${name.trim()}` : null,
      email.trim() ? `${t(COPY.email, app)}: ${email.trim()}` : null,
      "",
      body,
      "",
      `page: /${locale}/contact`,
    ].filter((line): line is string => line !== null);
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
  }

  return (
    <section aria-labelledby="contact-form" className="mt-6 rounded-2xl border border-line bg-surface p-4 lg:mt-8 lg:p-6">
      <h2 id="contact-form" className="text-[18px] font-extrabold tracking-tight text-ink lg:text-[20px]">
        {t(COPY.heading, app)}
      </h2>
      <p className="mt-2 text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">{t(COPY.lead, app)}</p>
      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
        <label className="flex flex-col gap-1.5 text-[13px] font-bold text-ink">
          {t(COPY.category, app)}
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="min-h-11 rounded-xl border border-line bg-app px-3 text-[14px] font-semibold text-ink"
          >
            {categoryOptions.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-bold text-ink">
          {t(COPY.name, app)}
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="nickname"
            className="min-h-11 rounded-xl border border-line bg-app px-3 text-[14px] font-semibold text-ink"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-bold text-ink">
          {t(COPY.email, app)}
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            className="min-h-11 rounded-xl border border-line bg-app px-3 text-[14px] font-semibold text-ink"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-bold text-ink">
          {t(COPY.message, app)}
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
            rows={6}
            className="rounded-xl border border-line bg-app px-3 py-2.5 text-[14px] font-semibold leading-relaxed text-ink"
          />
        </label>
        {error ? <p className="text-[13px] font-bold text-red-600">{error}</p> : null}
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-honey px-4 py-2.5 text-[14px] font-extrabold text-white transition hover:brightness-105 active:scale-[0.98] lg:text-[15px]"
        >
          ✉ {t(COPY.submit, app)}
        </button>
        <p className="select-all text-[13px] font-bold text-honey-strong">{CONTACT_EMAIL}</p>
      </form>
    </section>
  );
}
