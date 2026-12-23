import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/Section";
import { SectionNav } from "@/components/SectionNav";
import { IconTile } from "@/components/IconTile";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/government", lang === "th" ? "สำหรับหน่วยงานรัฐ" : "For government agencies",
    lang === "th" ? "ข้อมูลประกอบการจัดซื้อจัดจ้างและการร่าง TOR" : "Information for procurement and TOR drafting");

/** ปุ่มดาวน์โหลดที่ยังไม่มีไฟล์: แสดงเป็นกรอบเส้นประพร้อม TODO แทนลิงก์เสีย */
function PendingFile({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex min-h-11 items-center gap-3 rounded-lg border border-dashed border-line-strong px-4 py-2 text-sm">
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
      </svg>
      <Todo>{children}</Todo>
    </p>
  );
}

export default function Government({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const sections = [
    { id: "company", title: t("ข้อมูลนิติบุคคลและคุณสมบัติผู้เสนอราคา", "Company registration and bidder qualifications") },
    { id: "standards", title: t("มาตรฐานและใบรับรอง", "Standards and certifications") },
    { id: "security", title: t("แนวทางความปลอดภัย, PDPA, ที่ตั้งข้อมูล", "Security, PDPA and data location") },
    { id: "deployment", title: t("รูปแบบการติดตั้ง", "Deployment options") },
    { id: "tor", title: t("ขอข้อมูลประกอบการร่าง TOR และราคากลาง", "Request information for TOR and reference pricing") },
    { id: "profile", title: "Company profile" },
  ];
  const cells = "grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3";
  const body: Record<string, React.ReactNode> = {
    company: (
      <dl className="card divide-y divide-line overflow-hidden">
        {[
          t("ชื่อนิติบุคคล", "Registered name"),
          t("เลขทะเบียนนิติบุคคล", "Company registration number"),
          t("ที่อยู่ตามทะเบียน", "Registered address"),
          t("คุณสมบัติผู้เสนอราคา", "Bidder qualifications"),
        ].map((k) => (
          <div key={k} className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <dt className="bg-surface px-6 py-4 font-semibold text-heading">{k}</dt>
            <dd className="px-6 py-4"><Todo>{k}</Todo></dd>
          </div>
        ))}
      </dl>
    ),
    standards: (
      <ul className="card divide-y divide-line overflow-hidden">
        {site.iso.map((s) => (
          <li key={s} className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-center gap-4">
              <IconTile d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4" flush />
              <span className="text-xl font-bold text-heading">{s}</span>
            </span>
            <PendingFile>{t("ไฟล์ใบรับรองฉบับปัจจุบัน", "Current certificate file")}</PendingFile>
          </li>
        ))}
      </ul>
    ),
    security: (
      <ul className={cells}>
        {[t("แนวทางความปลอดภัย", "Security practices"), "PDPA", t("ที่ตั้งข้อมูล", "Data location")].map((k) => (
          <li key={k} className="bg-card p-6">
            <h3 className="text-lg font-bold text-heading">{k}</h3>
            <p className="mt-3"><Todo>{k}</Todo></p>
          </li>
        ))}
      </ul>
    ),
    deployment: (
      <ul className={cells}>
        {[
          { k: "On-premise", d: "M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4" },
          { k: t("Cloud ภาครัฐ", "Government cloud"), d: "M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 17.5 18H7z" },
          { k: "Hybrid", d: "M3 13h8v7H3zM6 16.5h.01M14 11a3 3 0 0 1-.3-6 4.5 4.5 0 0 1 8.3 1.5A2.5 2.5 0 0 1 21 11h-7zM7 13V9h7M17 11v5h-6" },
        ].map(({ k, d }) => (
          <li key={k} className="flex flex-col items-start gap-5 bg-card p-6">
            <IconTile d={d} large />
            <h3 className="text-xl font-bold text-heading">{k}</h3>
          </li>
        ))}
      </ul>
    ),
    tor: (
      <div className="on-dark flex flex-col items-start gap-6 rounded-lg bg-brand p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
        <p className="text-balance text-xl font-semibold text-white">{t("ข้อมูลประกอบการร่าง TOR และราคากลาง", "Information for TOR drafting and reference pricing")}</p>
        <Link href={href(lang, "/contact?topic=solution")} className="btn shrink-0 bg-white text-brand hover:bg-brand-soft">{t("ขอข้อมูล", "Request information")}</Link>
      </div>
    ),
    profile: <PendingFile>{t("Company profile ไฟล์ PDF", "Company profile PDF")}</PendingFile>,
  };

  return (
    <>
      <PageHeader title={t("สำหรับหน่วยงานรัฐ", "For government agencies")}
        intro={t("ข้อมูลประกอบการจัดซื้อจัดจ้างและการร่าง TOR", "Information for procurement and TOR drafting")} />
      <div className="container-x grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
        <SectionNav label={t("หัวข้อในหน้านี้", "On this page")} items={sections} onMobile />
        <div className="divide-y divide-line">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="py-10 first:pt-0 last:pb-0 sm:py-12">
              <h2 className="mb-6 text-2xl font-bold text-heading sm:text-3xl">{s.title}</h2>
              {body[s.id]}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
