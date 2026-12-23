import { getAll } from "@/lib/content";
import { tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { SolutionCell } from "@/components/SolutionCard";
import { CTASection } from "@/components/CTASection";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/solutions", lang === "th" ? "Solutions ภาครัฐ" : "Government solutions",
    lang === "th" ? "รวม AI Solution ตามโจทย์ของหน่วยงานภาครัฐ" : "AI solutions organized by government agency needs");

export default function Solutions({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <>
      <PageHeader title={t("Solutions ภาครัฐ", "Government solutions")}
        intro={t("รวม solution ตามโจทย์หน่วยงาน", "Solutions organized by agency needs")} />
      <Section>
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
          {getAll("solutions", lang).map((s) => <li key={s.slug}><SolutionCell lang={lang} item={s} /></li>)}
        </ul>
      </Section>
      <CTASection lang={lang} />
    </>
  );
}
