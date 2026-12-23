import { tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { IconTile } from "@/components/IconTile";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/contact", lang === "th" ? "ติดต่อ" : "Contact",
    lang === "th" ? "ขอคำปรึกษา ขอ demo และข้อมูลติดต่อ Promes" : "Request a consultation or demo, and contact details for Promes");

export default function Contact({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const info: { k: string; d: string }[] = [
    { k: t("ที่อยู่", "Address"), d: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" },
    { k: t("โทรศัพท์", "Phone"), d: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" },
    { k: t("อีเมล", "Email"), d: "M3 6h18v12H3zM3 7l9 6 9-6" },
    { k: "Facebook", d: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z" },
    { k: "LinkedIn", d: "M4 9h4v11H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v1.5a4 4 0 0 1 6 3.5v6h-4v-5.5a2 2 0 0 0-4 0V20h-2z" },
  ];
  return (
    <>
      <PageHeader title={t("ติดต่อ", "Contact")} intro={t("ขอคำปรึกษา ขอ demo หรือสอบถามข้อมูล", "Request a consultation, a demo or more information")} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
          <div className="card border-t-4 border-t-brand p-6 sm:p-9">
            <h2 className="mb-7 text-2xl font-bold text-heading sm:text-3xl">{t("ส่งข้อความถึงเรา", "Send us a message")}</h2>
            <ContactForm lang={lang} />
          </div>
          <div>
            <h2 className="mb-5 text-2xl font-bold text-heading">{t("ช่องทางติดต่อ", "Contact details")}</h2>
            <ul className="card divide-y divide-line overflow-hidden">
              {info.map(({ k, d }) => (
                <li key={k} className="flex items-center gap-4 p-5">
                  <IconTile d={d} flush />
                  <div>
                    <p className="font-semibold text-heading">{k}</p>
                    <p className="mt-1"><Todo>{k}</Todo></p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section tone="soft" title={t("แผนที่สำนักงาน", "Office map")}>
        <div className="grid aspect-4/3 place-items-center rounded-2xl border border-dashed border-line-strong bg-card sm:aspect-[21/9]">
          <Todo>{t("แผนที่", "Map")}</Todo>
        </div>
      </Section>
    </>
  );
}
