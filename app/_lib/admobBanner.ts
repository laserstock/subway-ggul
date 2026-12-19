import { Capacitor } from "@capacitor/core";
import { ADMOB_BANNER_UNIT_ID, ADMOB_IS_TESTING } from "../../constants/admob";

/** CSS custom property / attribute read by app/globals.css to keep the bottom tab bar above the banner. */
const BANNER_HEIGHT_VAR = "--admob-banner-height";
const BANNER_ACTIVE_ATTR = "data-admob-banner";

let started = false;

function publishBannerHeight(height: number) {
  const root = document.documentElement;
  if (!Number.isFinite(height) || height <= 0) {
    root.style.setProperty(BANNER_HEIGHT_VAR, "0px");
    root.removeAttribute(BANNER_ACTIVE_ATTR);
    return;
  }
  // AdMob reports dp on Android, which equals CSS px in the WebView.
  root.style.setProperty(BANNER_HEIGHT_VAR, `${Math.round(height)}px`);
  root.setAttribute(BANNER_ACTIVE_ATTR, "1");
}

/**
 * Shows one anchored adaptive banner at the bottom of the Android app.
 *
 * Never runs in a normal browser: the first checks require the Capacitor native runtime, the Android
 * platform, and the AdMob plugin actually being present. That last check matters because the app shell
 * loads the live site — installed builds from before this release reach this code without the plugin and
 * must simply keep working with no ads.
 */
export async function startAdMobBanner(): Promise<void> {
  if (started || typeof window === "undefined") return;
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== "android") return;
  if (!Capacitor.isPluginAvailable("AdMob")) return;
  started = true;

  try {
    // Imported on demand so web visitors never download the AdMob plugin code.
    const { AdMob, BannerAdPluginEvents, BannerAdPosition, BannerAdSize } = await import("@capacitor-community/admob");

    await AdMob.addListener(BannerAdPluginEvents.SizeChanged, (size) => publishBannerHeight(size.height));
    await AdMob.initialize();
    await AdMob.showBanner({
      adId: ADMOB_BANNER_UNIT_ID,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: ADMOB_IS_TESTING,
    });
  } catch (error) {
    // Initialization or load failed (offline, SDK error, missing App ID): leave the layout untouched.
    publishBannerHeight(0);
    started = false;
    console.warn("[admob] banner unavailable", error);
  }
}
