import { getAll } from "@/lib/content";
import { tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { NewsCard, newsCategories } from "@/components/NewsCard";
import { FilterGrid } from "@/components/FilterGrid";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/news", lang === "th" ? "ข่าวสารและบทความ" : "News and articles",
    lang === "th" ? "กิจกรรม บทความ และข่าวประชาสัมพันธ์จาก Promes" : "Activities, articles and press releases from Promes");

export default function News({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const news = getAll("news", lang);
  return (
    <>
      <PageHeader title={t("ข่าวสารและบทความ", "News and articles")} />
      <Section>
        <FilterGrid
          control="buttons"
          countUnit={t("รายการ", "items")}
          allLabel={t("ทั้งหมด", "All")}
          emptyLabel={t("ยังไม่มีรายการในหมวดนี้", "Nothing in this category yet")}
          filters={[{ key: "category", label: t("หมวด", "Category"),
            options: Object.entries(newsCategories).map(([value, l]) => ({ value, label: l[lang] })) }]}
          items={news.map((n) => ({ id: n.slug, values: { category: n.category ?? "" }, card: <NewsCard lang={lang} item={n} as="h2" /> }))}
        />
      </Section>
    </>
  );
}
