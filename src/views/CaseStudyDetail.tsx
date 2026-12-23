import Link from "next/link";
import { notFound } from "next/navigation";
import { getAll, getOne, splitSections } from "@/lib/content";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Mdx } from "@/components/Mdx";
import { SectionNav } from "@/components/SectionNav";
import { MarkTodos } from "@/components/Todo";
import { CTASection } from "@/components/CTASection";

export const params = (lang: Lang) => getAll("case-studies", lang).map((c) => ({ slug: c.slug }));

export function meta(lang: Lang, slug: string) {
  const c = getOne("case-studies", lang, slug);
  return c ? pageMeta(lang, `/case-studies/${slug}`, c.title, c.summary) : {};
}

export default function CaseStudyDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const t = tr(lang);
  const c = getOne("case-studies", lang, slug);
  if (!c) notFound();
  const sol = c.solution ? getOne("solutions", lang, c.solution) : undefined;
  const facts: [string, React.ReactNode][] = [
    [t("หน่วยงาน", "Agency"), c.agency && <MarkTodos>{c.agency}</MarkTodos>],
    [t("ประเภทหน่วยงาน", "Agency type"), c.agencyType && <MarkTodos>{c.agencyType}</MarkTodos>],
    [t("ระยะเวลา", "Duration"), c.duration && <MarkTodos>{c.duration}</MarkTodos>],
    ["Solution", sol && <Link href={href(lang, `/solutions/${sol.slug}`)} className="text-accent hover:underline">{sol.title}</Link>],
  ].filter(([, v]) => v) as [string, React.ReactNode][];
  const { lead, sections } = splitSections(c.body);
  return (
    <>
      <PageHeader
        title={<MarkTodos>{c.title}</MarkTodos>}
        intro={<MarkTodos>{c.summary}</MarkTodos>}
        top={
          <Link href={href(lang, "/case-studies")} className="mb-6 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">
            {t("← ผลงานทั้งหมด", "← All case studies")}
          </Link>
        }
      />
      <div className="container-x py-12 sm:py-16">
        <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
          {facts.map(([k, v]) => (
            <div key={k} className="border-t-4 border-t-brand bg-card p-6">
              <dt className="text-muted">{k}</dt>
              <dd className="mt-1 text-lg font-semibold text-heading">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
          <SectionNav label={t("หัวข้อในหน้านี้", "On this page")} items={sections.map((x, i) => ({ id: `section-${i + 1}`, title: x.title }))} />
          <div className="divide-y divide-line">
            {lead && <div className="pb-10"><Mdx source={lead} /></div>}
            {sections.map((x, i) => (
              <section key={x.title} id={`section-${i + 1}`} className="py-10 first:pt-0 last:pb-0 sm:py-12">
                <h2 className="mb-5 text-2xl font-bold text-heading sm:text-3xl">{x.title}</h2>
                <Mdx source={x.body} />
              </section>
            ))}
          </div>
        </div>
      </div>
      <CTASection lang={lang} />
    </>
  );
}
