import Image from "next/image";
import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Todo } from "@/components/Todo";
import tree3Logo from "../../public/images/group/tree3-logo.png";

/** การ์ดบริษัทในเครือ: โลโก้และข้อมูลบริษัท (ซ้าย) กับรายการ product (ขวา) */
export function GroupCompanyCard({ lang, name = "Tree(3)", showProductsLink = true }: { lang: Lang; name?: string; showProductsLink?: boolean }) {
  const t = tr(lang);
  return (
    <div className="card grid overflow-hidden md:grid-cols-[2fr_3fr]">
      <div className="border-line p-6 max-md:border-b sm:p-10 md:border-r">
        <Image src={tree3Logo} alt="Tree(3) Intelligence" className="h-14 w-auto sm:h-16" sizes="200px" />
        <p className="mt-6 w-fit rounded-md bg-brand-soft px-3 py-1 font-semibold text-brand">
          {t("บริษัทในเครือ Promes", "A Promes group company")}
        </p>
        <h3 className="mt-3 text-2xl font-bold text-heading">{name}</h3>
        <p className="mt-2 text-muted">{t("Product ด้าน AI เช่น Tressence", "AI products such as Tressence")}</p>
        <p className="mt-2"><Todo>{t("คำอธิบายบริษัท Tree(3)", "Tree(3) company description")}</Todo></p>
        <a href={site.tree3Url} rel="noopener" className="mt-4 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">tree3.asia ↗</a>
      </div>
      <div className="p-6 sm:p-10">
        <h4 className="text-lg font-bold text-heading">Products</h4>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          <li className="py-5">
            <p className="text-lg font-semibold text-heading">Tressence</p>
            <p className="mt-1 text-muted">Intelligent Document Extraction (OCR + LLM)</p>
          </li>
          <li className="py-5"><Todo>{t("Product อื่นของ Tree(3)", "Other Tree(3) products")}</Todo></li>
        </ul>
        {showProductsLink && (
          <Link href={href(lang, "/products")} className="mt-5 inline-flex min-h-11 items-center font-semibold text-accent">{t("ดู Products →", "View products →")}</Link>
        )}
      </div>
    </div>
  );
}
