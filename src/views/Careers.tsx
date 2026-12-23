import { formatDate, getAll } from "@/lib/content";
import { tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section, SplitRow } from "@/components/Section";
import { Mdx } from "@/components/Mdx";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/careers", lang === "th" ? "ร่วมงานกับเรา" : "Careers",
    lang === "th" ? "วัฒนธรรมทีม ตำแหน่งที่เปิดรับ และวิธีสมัครงานกับ Promes" : "Team culture, open positions and how to apply at Promes");

export default function Careers({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const team = getAll("careers", lang);
  return (
    <>
      <PageHeader title={t("ร่วมงานกับเรา", "Careers")} />
      <Section>
        <SplitRow title={t("วัฒนธรรมทีม", "Our culture")}>
          <p className="card p-6 sm:p-8"><Todo>{t("วัฒนธรรมทีม", "Team culture")}</Todo></p>
        </SplitRow>
      </Section>
      <Section tone="soft" title={t("กิจกรรมภายในบริษัท", "Life at Promes")}>
        <ul className="grid gap-5 md:grid-cols-2">
          {team.map((a) => (
            <li key={a.slug} className="card overflow-hidden">
              <div className="grid-bg grid aspect-video place-items-center border-b border-line p-4 text-center">
                <Todo>{t("ภาพกิจกรรม", "Event photo")}</Todo>
              </div>
              <div className="p-6">
                {a.date && <time dateTime={a.date} className="text-sm text-muted">{formatDate(a.date, lang)}</time>}
                <h3 className="mt-1 text-xl font-bold text-heading">{a.title}</h3>
                <div className="mt-3 text-muted"><Mdx source={a.body} /></div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <div className="grid gap-14">
          <SplitRow title={t("ตำแหน่งที่เปิดรับ", "Open positions")}>
            <p className="card p-6 sm:p-8"><Todo>{t("ตำแหน่งที่เปิดรับ", "Open positions")}</Todo></p>
          </SplitRow>
          <SplitRow title={t("วิธีสมัคร", "How to apply")}>
            <p className="card p-6 sm:p-8"><Todo>{t("วิธีสมัคร และอีเมลรับสมัครงาน", "How to apply and the recruitment email")}</Todo></p>
          </SplitRow>
        </div>
      </Section>
    </>
  );
}
