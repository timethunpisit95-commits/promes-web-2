import Image from "next/image";
import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHeader, Section, SplitRow } from "@/components/Section";
import { GroupWeb } from "@/components/GroupWeb";
import { IconTile } from "@/components/IconTile";
import { Todo } from "@/components/Todo";
import difyLogo from "../../public/images/partners/dify.svg";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/about", lang === "th" ? "เกี่ยวกับเรา" : "About us",
    lang === "th" ? "ประวัติ ผู้บริหาร มาตรฐาน และโครงสร้างกลุ่มบริษัท Promes" : "History, leadership, standards and group structure of Promes");

export default function About({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <>
      <PageHeader title={t("เกี่ยวกับเรา", "About us")} />

      <Section>
        <SplitRow title={t("ประวัติและพันธกิจ", "History and mission")}>
          <div className="card grid divide-line overflow-hidden max-sm:divide-y sm:grid-cols-2 sm:divide-x">
            <div className="p-6 sm:min-h-48 sm:p-8">
              <h3 className="text-xl font-bold text-heading">{t("ประวัติ", "History")}</h3>
              <p className="mt-3"><Todo>{t("ประวัติบริษัท", "Company history")}</Todo></p>
            </div>
            <div className="p-6 sm:min-h-48 sm:p-8">
              <h3 className="text-xl font-bold text-heading">{t("พันธกิจ", "Mission")}</h3>
              <p className="mt-3"><Todo>{t("พันธกิจ", "Mission")}</Todo></p>
            </div>
          </div>
        </SplitRow>
      </Section>

      <Section tone="soft" title={t("ผู้บริหาร", "Leadership")}>
        <ul className="grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li key={n} className="card overflow-hidden border-t-4 border-t-brand">
              <div className="grid aspect-[4/3] place-items-center border-b border-line bg-brand-soft p-4 text-center">
                <Todo>{t("ภาพผู้บริหาร", "Photo")}</Todo>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-heading"><Todo>{t("ชื่อ-นามสกุล", "Name")}</Todo></h3>
                <p className="mt-2"><Todo>{t("ตำแหน่ง", "Position")}</Todo></p>
                <p className="mt-4"><Todo>{t("ประวัติย่อ", "Short bio")}</Todo></p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("มาตรฐาน ISO", "ISO standards")}>
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {site.iso.map((s) => (
            <li key={s} className="flex items-center gap-5 bg-card p-6 sm:p-8">
              <IconTile d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4" large />
              <span className="text-xl font-bold text-heading sm:text-2xl">{s}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" title={t("โครงสร้างกลุ่มบริษัท", "Group structure")}>
        <GroupWeb lang={lang} />
        <p className="mt-6 text-center"><a href={site.tree3Url} rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-accent hover:underline">tree3.asia ↗</a></p>
      </Section>

      <Section title={t("พันธมิตรเทคโนโลยี", "Technology partners")}>
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <li className="grid bg-card sm:grid-cols-[13rem_minmax(0,1fr)]">
            <div className="grid place-items-center border-line bg-surface p-8 max-sm:border-b sm:border-r">
              <Image src={difyLogo} alt="Dify" className="h-14 w-auto" />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-heading">Dify</h3>
              <p className="mt-2 text-ink">{t("แพลตฟอร์ม open-source สำหรับสร้าง AI application", "An open-source platform for building AI applications")}</p>
              <p className="mt-2 text-ink">{t("Promes เป็นตัวแทน Dify แต่เพียงผู้เดียวในประเทศไทย", "Promes is the exclusive Dify representative in Thailand")}</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                <Link href={href(lang, "/dify")} className="inline-flex min-h-11 items-center font-semibold text-accent hover:underline">{t("รู้จัก Dify Thailand →", "About Dify Thailand →")}</Link>
                <a href="https://dify.ai" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-accent hover:underline">dify.ai ↗</a>
              </div>
            </div>
          </li>
          <li className="grid min-h-32 place-items-center bg-card p-6 text-center">
            <Todo>{t("พันธมิตรเทคโนโลยีอื่น", "Other technology partners")}</Todo>
          </li>
        </ul>
      </Section>

      <Section tone="soft" title={t("ที่ตั้งสำนักงาน", "Office location")}>
        <div className="card grid overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <address className="border-line p-6 not-italic max-lg:border-b sm:p-8 lg:border-r">
            <h3 className="text-xl font-bold text-heading">{t("ที่อยู่", "Address")}</h3>
            <p className="mt-3"><Todo>{t("ที่อยู่", "Address")}</Todo></p>
          </address>
          <div className="grid aspect-[16/9] place-items-center bg-brand-soft p-6">
            <Todo>{t("แผนที่", "Map")}</Todo>
          </div>
        </div>
      </Section>
    </>
  );
}
