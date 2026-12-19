"use client";

import { useEffect } from "react";
import { startAdMobBanner } from "../_lib/admobBanner";

/**
 * Starts the native AdMob bottom banner (Android app only). Renders nothing in the DOM — the banner is a
 * native view placed under the WebView — and does nothing on the website or in older app builds that
 * don't include the AdMob plugin. See app/_lib/admobBanner.ts and constants/admob.ts.
 */
export default function AdMobBanner() {
  useEffect(() => {
    void startAdMobBanner();
  }, []);

  return null;
}
