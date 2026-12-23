import Link from "next/link";
import { notFound } from "next/navigation";
import { getAll, getOne, splitSections } from "@/lib/content";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { SectionNav } from "@/components/SectionNav";
import { Mdx } from "@/components/Mdx";
import { SolutionIcon } from "@/components/SolutionIcon";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CTASection } from "@/components/CTASection";
import { Todo } from "@/components/Todo";

export const params = (lang: Lang) => getAll("solutions", lang).map((s) => ({ slug: s.slug }));

export function meta(lang: Lang, slug: string) {
  const s = getOne("solutions", lang, slug);
  return s ? pageMeta(lang, `/solutions/${slug}`, s.title, s.summary) : {};
}

export default function SolutionDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const t = tr(lang);
  const s = getOne("solutions", lang, slug);
  if (!s) notFound();
  const related = getAll("case-studies", lang).filter((c) => c.solution === slug);
  const { lead, sections } = splitSections(s.body);
  const relatedTitle = t("ผลงานที่เกี่ยวข้อง", "Related work");
  return (
    <>
      <PageHeader
        title={s.title}
        intro={s.summary}
        icon={<SolutionIcon slug={s.slug} large />}
        top={
          <Link href={href(lang, "/solutions")} className="mb-5 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">
            {t("← Solutions ภาครัฐ", "← Government solutions")}
          </Link>
        }
      />
      <div className="container-x grid gap-12 py-12 sm:py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
        <SectionNav
          label={t("หัวข้อในหน้านี้", "On this page")}
          items={[...sections.map((x) => x.title), relatedTitle].map((title, i) => ({ id: `section-${i + 1}`, title }))}
        />
        <div className="divide-y divide-line">
          {lead && <div className="pb-10"><Mdx source={lead} /></div>}
          {sections.map((x, i) => (
            <section key={x.title} id={`section-${i + 1}`} className="py-10 first:pt-0 last:pb-0 sm:py-12">
              <h2 className="mb-5 text-2xl font-bold text-heading sm:text-3xl">{x.title}</h2>
              <Mdx source={x.body} />
            </section>
          ))}
          <section id={`section-${sections.length + 1}`} className="py-10 last:pb-0 sm:py-12">
            <h2 className="mb-5 text-2xl font-bold text-heading sm:text-3xl">{relatedTitle}</h2>
            {related.length ? (
              <ul className="grid gap-5 sm:grid-cols-2">
                {related.map((c) => <li key={c.slug}><CaseStudyCard lang={lang} item={c} /></li>)}
              </ul>
            ) : (
              <p><Todo>{t("ผลงานที่เกี่ยวข้องกับ solution นี้", "Case studies for this solution")}</Todo></p>
            )}
          </section>
        </div>
      </div>
      <CTASection lang={lang} title={t("ขอคำปรึกษาเรื่องนี้", "Discuss this solution with us")} />
    </>
  );
}
