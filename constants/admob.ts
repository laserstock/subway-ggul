/**
 * Google AdMob settings for the Android app (com.ksub.app).
 *
 * The website uses AdSense (see ADSENSE_CLIENT_ID in app/_lib/site.ts), which Google does not allow
 * inside app WebViews. The Play app therefore shows one anchored adaptive banner through the native
 * AdMob SDK (@capacitor-community/admob), and only inside the Capacitor shell — never in a browser.
 *
 * Where each ID comes from
 * - Android App ID (ca-app-pub-…~…): NOT read here. It is the AndroidManifest meta-data
 *   `com.google.android.gms.ads.APPLICATION_ID`, filled by the `admobAppId` manifest placeholder from
 *   android/app/build.gradle. Set ADMOB_APP_ID in android/gradle.properties or the build environment
 *   when the real AdMob app is created.
 * - Banner Ad Unit ID (ca-app-pub-…/…): NEXT_PUBLIC_ADMOB_BANNER_UNIT_ID, set in the Vercel project
 *   (the app loads the live site) or in .env.local for local testing.
 *
 * Safe defaults: until a real banner unit ID is configured the app requests Google's official Android
 * test banner with isTesting=true, so the integration can be verified end to end without generating
 * impressions, clicks or policy risk. While test mode is on, the real production unit ID is never
 * requested even if it is present.
 */

/** Google's official Android test App ID (fallback in android/app/build.gradle). */
export const ADMOB_TEST_ANDROID_APP_ID = "ca-app-pub-3940256099942544~3347511713";

/** Google's official Android adaptive banner test unit ID. */
export const ADMOB_TEST_BANNER_UNIT_ID = "ca-app-pub-3940256099942544/9214589741";

function trim(value: string | undefined): string {
  return (value ?? "").trim();
}

/** Real banner unit ID from the AdMob console; empty until ads go live. */
const PRODUCTION_BANNER_UNIT_ID = trim(process.env.NEXT_PUBLIC_ADMOB_BANNER_UNIT_ID);

/** NEXT_PUBLIC_ADMOB_TEST_MODE=1 forces test ads even after the production unit ID is filled in. */
const FORCE_TEST_MODE = /^(1|true|yes|on)$/i.test(trim(process.env.NEXT_PUBLIC_ADMOB_TEST_MODE));

/** True while the app must request test ads only: no real unit ID yet, or test mode is forced. */
export const ADMOB_IS_TESTING = FORCE_TEST_MODE || PRODUCTION_BANNER_UNIT_ID.length === 0;

/** Banner unit ID the app actually requests (Google's test unit until a real one is configured). */
export const ADMOB_BANNER_UNIT_ID = ADMOB_IS_TESTING ? ADMOB_TEST_BANNER_UNIT_ID : PRODUCTION_BANNER_UNIT_ID;
