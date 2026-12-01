import { GUIDE_ARTICLES } from "../app/_lib/guideArticles";
import { sitemapCoreStations } from "../app/_lib/sitemapStations";

let bad = 0;
console.log("articles", GUIDE_ARTICLES.length);
for (const article of GUIDE_ARTICLES) {
  const ko = article.sections.flatMap((s) => [s.heading.ko, ...s.paragraphs.map((p) => p.ko)]).join("").length;
  const en = article.sections.flatMap((s) => [s.heading.en, ...s.paragraphs.map((p) => p.en)]).join("").length;
  const ok = ko >= 1500 && en >= 1500;
  if (!ok) bad += 1;
  console.log(ok ? "ok" : "SHORT", article.slug, "ko", ko, "en", en);
}
console.log("sitemap stations", sitemapCoreStations().length);
process.exit(bad ? 1 : 0);
