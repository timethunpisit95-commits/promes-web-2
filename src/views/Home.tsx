import Image from "next/image";
import Link from "next/link";
import { getAll } from "@/lib/content";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Hero } from "@/components/Hero";
import { MenuBar } from "@/components/MenuBar";
import { TrustBar } from "@/components/TrustBar";
import { Section } from "@/components/Section";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { NewsRow } from "@/components/NewsCard";
import { StatBlock } from "@/components/StatBlock";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SolutionCard } from "@/components/SolutionCard";
import { CTASection } from "@/components/CTASection";
import { DifyParts } from "@/components/DifyParts";
import { Todo } from "@/components/Todo";
import tree3Logo from "../../public/images/group/tree3-logo.png";

export const meta = (lang: Lang) => {
  const m = pageMeta(lang, "/",
    lang === "th" ? "Promes — AI Solution สำหรับหน่วยงานภาครัฐไทย" : "Promes — AI Solutions for Thai Government Agencies",
    lang === "th"
      ? "AI Solution สำหรับหน่วยงานภาครัฐไทย ตั้งแต่ที่ปรึกษาจนถึงระบบใช้งานจริง บนแพลตฟอร์ม Dify"
      : "AI solutions for Thai government agencies, from consulting to production systems, built on the Dify platform");
  // ชื่อหน้าแรกมีคำว่า Promes อยู่แล้ว ไม่ให้ layout ต่อ "| Promes" ซ้ำ
  return { ...m, title: { absolute: String(m.title) } };
};

function More({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="inline-flex min-h-11 items-center font-semibold text-accent hover:underline">{children} →</Link>;
}

export default function Home({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const solutions = getAll("solutions", lang);
  const cases = getAll("case-studies", lang).slice(0, 3);
  const news = getAll("news", lang).slice(0, 3);

  return (
    <>
      <Hero
        eyebrow={t("ตัวแทน Dify แต่เพียงผู้เดียวในประเทศไทย", "Exclusive Dify representative in Thailand")}
        title={t("AI Solution สำหรับหน่วยงานภาครัฐไทย", "AI Solutions for Thai Government Agencies")}
        subtitle={t("ตั้งแต่ที่ปรึกษาจนถึงระบบใช้งานจริง บนแพลตฟอร์ม Dify", "From consulting to production systems, built on the Dify platform")}
        primary={{ label: t("ปรึกษาโครงการ", "Discuss your project"), href: href(lang, "/contact") }}
        secondary={{ label: t("ดู Solutions", "View solutions"), href: href(lang, "/solutions") }}
      />
      <MenuBar lang={lang} />
      <main id="main">
      <TrustBar lang={lang} />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold text-heading sm:text-4xl">Dify</h2>
            <p className="mt-4 text-lg text-ink">
              {t("แพลตฟอร์ม open-source สำหรับสร้าง AI application โดย Promes เป็นตัวแทน Dify แต่เพียงผู้เดียวในประเทศไทย",
                 "An open-source platform for building AI applications. Promes is the exclusive Dify representative in Thailand.")}
            </p>
            <Link href={href(lang, "/dify")} className="btn-primary mt-7">{t("รู้จัก Dify Thailand", "About Dify Thailand")}</Link>
          </div>
          <DifyParts />
        </div>
      </Section>

      <Section tone="soft" title={t("Solutions ภาครัฐ", "Government solutions")}
        action={<More href={href(lang, "/solutions")}>{t("ดู Solutions ทั้งหมด", "All solutions")}</More>}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((x) => <li key={x.slug}><SolutionCard lang={lang} item={x} /></li>)}
        </ul>
      </Section>

      <Section title={t("ผลงานเด่น", "Featured work")}
        action={<More href={href(lang, "/case-studies")}>{t("ดูผลงานทั้งหมด", "All case studies")}</More>}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => <li key={c.slug}><CaseStudyCard lang={lang} item={c} /></li>)}
        </ul>
      </Section>

      <Section tone="soft" title={t("ขั้นตอนการทำงาน", "How we work")}>
        <ProcessSteps steps={lang === "th"
          ? ["ที่ปรึกษา", "ออกแบบ", "พัฒนา", "ส่งมอบ", "MA"]
          : ["Consult", "Design", "Develop", "Deliver", "MA"]} />
      </Section>

      <Section title={t("Products จากบริษัทในเครือ Tree(3)", "Products from our group company Tree(3)")}
        action={<More href={href(lang, "/products")}>{t("ดู Products", "View products")}</More>}>
        <div className="card grid md:grid-cols-[2fr_3fr]">
          <div className="flex flex-col items-start justify-center gap-3 border-line p-6 max-md:border-b sm:p-8 md:border-r">
            <Image src={tree3Logo} alt="Tree(3) Intelligence" className="h-14 w-auto" sizes="200px" />
            <a href={site.tree3Url} rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-accent hover:underline">tree3.asia ↗</a>
          </div>
          <ul className="divide-y divide-line">
            <li className="p-6 sm:p-8">
              <h3 className="text-xl font-bold text-heading">Tressence</h3>
              <p className="mt-1 text-muted">Intelligent Document Extraction (OCR + LLM)</p>
            </li>
            <li className="p-6 sm:p-8"><Todo>{t("Product อื่นของ Tree(3)", "Other Tree(3) products")}</Todo></li>
          </ul>
        </div>
      </Section>

      <section aria-label={t("ตัวเลขสรุป", "Key figures")} className="on-dark bg-brand py-14 sm:py-16">
        <dl className="container-x grid gap-10 sm:grid-cols-3">
          {[t("โครงการ", "Projects"), t("หน่วยงาน", "Agencies"), t("ปีประสบการณ์", "Years of experience")].map((label) => (
            <StatBlock key={label} label={label} value={<span className="text-xl"><Todo>{t("จำนวน", "Number")}</Todo></span>} />
          ))}
        </dl>
      </section>

      <Section title={t("ข่าวและกิจกรรมล่าสุด", "Latest news and activities")}
        action={<More href={href(lang, "/news")}>{t("ดูข่าวสารทั้งหมด", "All news")}</More>}>
        <ul className="divide-y divide-line border-y border-line">
          {news.map((n) => <li key={n.slug}><NewsRow lang={lang} item={n} /></li>)}
        </ul>
      </Section>

      <CTASection lang={lang} />
      </main>
    </>
  );
}
