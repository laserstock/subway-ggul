import type { ReactNode } from "react";
import { Noto_Sans_KR } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import AndroidBackHandler from "./AndroidBackHandler";
import AdMobBanner from "./AdMobBanner";
import ArrivalAlarmRunner from "./ArrivalAlarmRunner";
import BadgeCelebration from "./BadgeCelebration";
import PreloadResources from "./PreloadResources";
import ServerErrorToast from "./ServerErrorToast";
import SplashScreen from "./SplashScreen";
import { ADSENSE_LOADER, BOOT_SCRIPT } from "../_lib/bootScript";
import {
  APP_RELEASED,
  PLAY_STORE_URL,
  SITE_BRAND_ALTERNATE_NAMES,
  SITE_BRAND_DESCRIPTION,
  SITE_BRAND_NAME,
  SITE_LOGO_URL,
  SITE_ORGANIZATION_ID,
  SITE_URL,
  SITE_WEBSITE_ID,
} from "../_lib/site";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/**
 * One site-wide graph for the brand: the WebSite node answers “k-sub com” / “지하철꿀정보” navigational
 * queries, and the Organization node gives AI answer engines a single publisher entity to cite.
 * Pages reference these ids (`GoogleSeoSchema`, station schema) instead of repeating the entities.
 */
const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": SITE_WEBSITE_ID,
      name: SITE_BRAND_NAME,
      alternateName: [...SITE_BRAND_ALTERNATE_NAMES],
      url: `${SITE_URL}/`,
      description: SITE_BRAND_DESCRIPTION,
      inLanguage: "ko-KR",
      publisher: { "@id": SITE_ORGANIZATION_ID },
    },
    {
      "@type": "Organization",
      "@id": SITE_ORGANIZATION_ID,
      name: SITE_BRAND_NAME,
      alternateName: [...SITE_BRAND_ALTERNATE_NAMES],
      url: `${SITE_URL}/`,
      logo: { "@type": "ImageObject", url: SITE_LOGO_URL },
      description: SITE_BRAND_DESCRIPTION,
      areaServed: { "@type": "Country", name: "South Korea" },
      knowsLanguage: ["ko", "en", "ja", "zh"],
      ...(APP_RELEASED ? { sameAs: [PLAY_STORE_URL] } : {}),
    },
  ],
};

/**
 * The shared `<html>` shell for both root layouts. The guide layout passes the page's own BCP 47
 * language (`ko`, `en`, `ja`, `zh`, `zh-TW`) so `<html lang>` matches the content and its hreflang set,
 * while the in-app screens keep the Korean app shell.
 */
export default function RootDocument({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html
      lang={lang}
      data-theme="light"
      suppressHydrationWarning
      className={`${notoSansKr.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: ADSENSE_LOADER }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD).replace(/</g, "\\u003c") }}
        />
      </head>
      <GoogleTagManager gtmId="GTM-5RW9WQZH" />
      <body className={`${notoSansKr.className} min-h-full flex flex-col`}>
        <PreloadResources />
        {children}
        <AdMobBanner />
        <AndroidBackHandler />
        <ArrivalAlarmRunner />
        <ServerErrorToast />
        <BadgeCelebration />
        <SplashScreen />
      </body>
    </html>
  );
}
