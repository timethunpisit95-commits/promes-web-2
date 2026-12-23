import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { IconTile } from "@/components/IconTile";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/services", "Services",
    lang === "th" ? "ที่ปรึกษา พัฒนาระบบ อบรม และ MA" : "Consulting, system development, training and MA");

export default function Services({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const items = [
    {
      title: t("AI และ Data Consulting", "AI and Data Consulting"),
      d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5 5-2z",
      points: lang === "th" ? ["ศึกษาความต้องการ", "จัดทำแผน", "ช่วยร่างขอบเขตงาน"] : ["Requirements study", "Planning", "Help drafting the scope of work"],
      link: { path: "/government", label: t("ข้อมูลสำหรับร่าง TOR →", "Information for TOR drafting →") },
    },
    {
      title: t("พัฒนาและส่งมอบระบบ AI", "AI system development and delivery"),
      d: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
      link: { path: "/solutions", label: t("ดู Solutions ภาครัฐ →", "View government solutions →") },
    },
    {
      title: t("อบรมและ workshop", "Training and workshops"),
      d: "M3 4h18v12H3zM8 20h8M12 16v4M7 12l3-3 2 2 4-4",
      points: ["AI/GPT workshop", "Dify"],
      link: { path: "/contact?topic=training", label: t("สอบถามเรื่องอบรม →", "Ask about training →") },
    },
    {
      title: t("บำรุงรักษาและสนับสนุน (MA)", "Maintenance and support (MA)"),
      d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4",
    },
  ];

  return (
    <>
      <PageHeader title="Services" intro={t("ที่ปรึกษา พัฒนาระบบ อบรม และ MA", "Consulting, system development, training and MA")} />
      <Section>
        <ul className="card divide-y divide-line overflow-hidden">
          {items.map((i) => (
            <li key={i.title} className="grid gap-5 p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-8 sm:p-10 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)]">
              <IconTile d={i.d} large />
              <div className="flex flex-col items-start justify-center">
                <h2 className="text-2xl font-bold text-heading sm:text-3xl">{i.title}</h2>
                {i.link && (
                  <Link href={href(lang, i.link.path)} className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">
                    {i.link.label}
                  </Link>
                )}
              </div>
              <div className="flex flex-col justify-center border-line sm:col-start-2 lg:col-start-3 lg:border-l lg:pl-10">
                {i.points ? (
                  <ul className="grid gap-3">
                    {i.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-lg">
                        <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                        {p}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p><Todo>{t("รายละเอียดบริการ", "Service details")}</Todo></p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <CTASection lang={lang} />
    </>
  );
}
