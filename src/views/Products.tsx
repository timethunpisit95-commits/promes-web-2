import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHeader, Section, SplitRow } from "@/components/Section";
import { Diagram } from "@/components/Diagram";
import { GroupCompanyCard } from "@/components/GroupCompanyCard";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/products", "Products",
    lang === "th" ? "Product ด้าน AI ของ Tree(3) Intelligence บริษัทในเครือ Promes" : "AI products from Tree(3) Intelligence, a Promes group company");

export default function Products({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <>
      <PageHeader title="Products" intro={t("Product ของบริษัทในเครือ Tree(3) Intelligence", "Products from our group company Tree(3) Intelligence")} />

      <Section title={t("บริษัทในเครือ", "Group company")}>
        <GroupCompanyCard lang={lang} name="Tree(3) Intelligence" showProductsLink={false} />
      </Section>

      <Section tone="soft">
        <div className="card grid overflow-hidden lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="border-line p-6 max-lg:border-b sm:p-10 lg:border-r">
            <h2 className="text-3xl font-bold text-heading sm:text-4xl">Tressence</h2>
            <p className="mt-4 text-lg text-ink">Intelligent Document Extraction</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["OCR", "LLM"].map((x) => <li key={x} className="rounded-md bg-brand-soft px-3 py-1 font-semibold text-brand">{x}</li>)}
            </ul>
            <Link href={href(lang, "/contact?topic=product")} className="btn-primary mt-8">{t("ขอทดลอง", "Request a trial")}</Link>
          </div>
          <div className="p-6 sm:p-10">
            <Diagram><Todo>{t("ภาพ Tressence", "Tressence image")}</Todo></Diagram>
          </div>
        </div>
      </Section>

      <Section>
        <SplitRow title={t("Product อื่นของ Tree(3)", "Other Tree(3) products")}>
          <p><Todo>{t("รายการ product ของ Tree(3) ที่จะแสดง พร้อมคำอธิบายและภาพ", "Tree(3) products to list, with descriptions and images")}</Todo></p>
          <a href={site.tree3Url} rel="noopener" className="btn-ghost mt-8">{t("ไปที่ tree3.asia ↗", "Visit tree3.asia ↗")}</a>
        </SplitRow>
      </Section>
    </>
  );
}
