import { getAll } from "@/lib/content";
import { tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { FilterGrid } from "@/components/FilterGrid";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/case-studies", lang === "th" ? "ผลงาน" : "Case studies",
    lang === "th" ? "โครงการที่ส่งมอบแล้ว แยกตามหน่วยงานและประเภทงาน" : "Delivered projects by agency and type of work");

const uniq = (xs: string[]) => [...new Set(xs.filter(Boolean))];

export default function CaseStudies({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const cases = getAll("case-studies", lang);
  const solutions = getAll("solutions", lang);
  const solTitle = (slug: string) => solutions.find((s) => s.slug === slug)?.title ?? slug;
  return (
    <>
      <PageHeader title={t("ผลงาน", "Case studies")}
        intro={t("โครงการที่ส่งมอบแล้ว แยกตามหน่วยงานและประเภทงาน", "Delivered projects by agency and type of work")} />
      <Section>
        <FilterGrid
          allLabel={t("ทั้งหมด", "All")}
          countUnit={t("ผลงาน", "case studies")}
          emptyLabel={t("ไม่พบผลงานตามเงื่อนไข", "No matching case studies")}
          filters={[
            { key: "agencyType", label: t("ประเภทหน่วยงาน", "Agency type"),
              options: uniq(cases.map((c) => c.agencyType ?? "")).map((v) => ({ value: v, label: v })) },
            { key: "solution", label: "Solution",
              options: solutions.map((s) => ({ value: s.slug, label: solTitle(s.slug) })) },
          ]}
          items={cases.map((c) => ({
            id: c.slug,
            values: { agencyType: c.agencyType ?? "", solution: c.solution ?? "" },
            card: <CaseStudyCard lang={lang} item={c} as="h2" />,
          }))}
        />
      </Section>
    </>
  );
}
