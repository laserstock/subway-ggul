import type { Metadata, Viewport } from "next";
import { THEME_COLORS } from "./bootScript";
import {
  ADSENSE_CLIENT_ID,
  SITE_BRAND_DESCRIPTION,
  SITE_BRAND_DISPLAY,
  SITE_BRAND_TITLE,
  SITE_URL,
} from "./site";

/** Shared metadata for both root layouts (`app/(app)` and `app/(guide)/[lang]`). */
export const ROOT_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_BRAND_TITLE,
  description: SITE_BRAND_DESCRIPTION,
  applicationName: SITE_BRAND_DISPLAY,
  openGraph: {
    type: "website",
    siteName: SITE_BRAND_DISPLAY,
    title: SITE_BRAND_TITLE,
    description: SITE_BRAND_DESCRIPTION,
    locale: "ko_KR",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_BRAND_TITLE,
    description: SITE_BRAND_DESCRIPTION,
    site: SITE_BRAND_DISPLAY,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  other: { "google-adsense-account": ADSENSE_CLIENT_ID },
};

export const ROOT_VIEWPORT: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: THEME_COLORS.light,
  colorScheme: "light",
};
