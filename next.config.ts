import type { NextConfig } from "next";

/** 30 days — keep guide HTML on the CDN so Googlebot refills don't fall through to paid ISR Reads. */
const THIRTY_DAYS = 60 * 60 * 24 * 30;
const ONE_YEAR = 60 * 60 * 24 * 365;
/** Guide routes change only on deploy; CDN may keep them for a month, browsers still revalidate. */
const GUIDE_CDN_CACHE = `public, s-maxage=${THIRTY_DAYS}, stale-while-revalidate=${ONE_YEAR}`;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Marks this checkout as the Next.js security agent upgrade path.
    agentUpgrade: "security",
  },
  /**
   * With Cache Components, `export const revalidate` is rejected. Lifetimes come from `cacheLife` inside
   * `'use cache'`. Station/guide data only changes on deploy, so the default and max profiles both use a
   * 30-day revalidate (matches the old `revalidate = 2592000` intent) to cut ISR Reads on Vercel Hobby.
   */
  cacheLife: {
    default: {
      stale: 60 * 60 * 24,
      revalidate: THIRTY_DAYS,
      expire: ONE_YEAR,
    },
    max: {
      stale: 60 * 60 * 24 * 7,
      revalidate: THIRTY_DAYS,
      expire: ONE_YEAR,
    },
  },
  /**
   * Legacy singular `/station/:slug` → canonical Korean guide. Skipped when the Capacitor/TWA shell
   * has set `ksub_platform=app` (BOOT_SCRIPT / proxy). `proxy.ts` also 301s for crawlers without the cookie.
   */
  async redirects() {
    return [
      // Legacy Vercel alias: 308 k-sub.vercel.app to the canonical custom domain so Google indexes one host.
      // Preview hosts (subway-ggul-*.vercel.app) do not match this exact host.
      // Do NOT redirect subway-ggul.vercel.app: Capacitor server.url uses it for the Play app.
      // A redirect to another host makes Capacitor open Chrome, which cuts the native bridge (arrival
      // alerts / background location) and loses html[data-platform="app"]. It is excluded from search
      // with X-Robots-Tag instead (see headers() below).
      {
        source: "/:path*",
        has: [{ type: "host", value: "k-sub.vercel.app" }],
        destination: "https://www.k-sub.com/:path*",
        permanent: true,
      },
      {
        source: "/station/:slug",
        missing: [{ type: "cookie", key: "ksub_platform", value: "app" }],
        destination: "/ko/stations/:slug",
        permanent: true,
      },
      // Singular /guide aliases for the AdSense travel-guide board (canonical is /guides).
      {
        source: "/:lang(en|ko|ja|zh|zh-tw)/guide",
        destination: "/:lang/guides",
        permanent: true,
      },
      {
        source: "/:lang(en|ko|ja|zh|zh-tw)/guide/:slug",
        destination: "/:lang/guides/:slug",
        permanent: true,
      },
      // The earlier lost-and-found guide slug used in links and notes is now published as
      // lost-and-found-centers; send the old four-locale URLs there instead of a 404.
      {
        source: "/:lang(en|ko|ja|zh|zh-tw)/guides/lost-and-found",
        destination: "/:lang/guides/lost-and-found-centers",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      // The Android app shell loads subway-ggul.vercel.app in its WebView (capacitor.config.ts server.url).
      // Keep it reachable (no redirect) and stop Google from indexing this duplicate host.
      {
        source: "/:path*",
        has: [{ type: "host", value: "subway-ggul.vercel.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
      {
        source: "/:dir(station-maps|icons)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
      },
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: GUIDE_CDN_CACHE }],
      },
      {
        source: "/robots.txt",
        headers: [{ key: "Cache-Control", value: GUIDE_CDN_CACHE }],
      },
      {
        source: "/:lang(en|ko|ja|zh|zh-tw)",
        headers: [{ key: "Cache-Control", value: GUIDE_CDN_CACHE }],
      },
      {
        source: "/:lang(en|ko|ja|zh|zh-tw)/:path*",
        headers: [{ key: "Cache-Control", value: GUIDE_CDN_CACHE }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
