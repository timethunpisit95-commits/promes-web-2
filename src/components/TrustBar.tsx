import { site } from "@/lib/site";
import { tr, type Lang } from "@/lib/i18n";
import { Todo } from "./Todo";

export function TrustBar({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <section aria-label={t("มาตรฐานและความน่าเชื่อถือ", "Standards and credentials")} className="border-b border-line">
      <ul className="container-x grid divide-line max-lg:divide-y sm:max-lg:grid-cols-2 lg:grid-cols-[auto_auto_auto_1fr] lg:divide-x">
        {site.iso.map((s) => (
          <li key={s} className="flex min-h-18 items-center gap-3 py-3 font-semibold text-heading lg:px-7 lg:first:pl-0">
            <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zM9 12l2 2 4-4" />
            </svg>
            {s}
          </li>
        ))}
        <li className="flex min-h-18 items-center py-3 text-sm lg:px-7"><Todo>{t("ตราตัวแทน Dify", "Dify partner badge")}</Todo></li>
        <li className="flex min-h-18 items-center py-3 text-sm lg:pl-7"><Todo>{t("โลโก้หน่วยงานลูกค้าที่ได้รับอนุญาตให้เผยแพร่", "Client logos approved for publication")}</Todo></li>
      </ul>
    </section>
  );
}
