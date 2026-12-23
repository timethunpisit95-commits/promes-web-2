import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";

export function CTASection({ lang, title }: { lang: Lang; title?: string }) {
  const t = tr(lang);
  return (
    <section className="border-t border-line bg-brand-soft py-16 sm:py-20">
      <div className="container-x">
        <div className="flex flex-col items-start gap-7 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-2xl font-bold text-heading sm:text-4xl">
            {title ?? t("พร้อมเริ่มโครงการ AI ของหน่วยงานคุณ", "Ready to start your agency's AI project?")}
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href={href(lang, "/contact?topic=solution")} className="btn-primary">{t("ขอคำปรึกษา", "Request a consultation")}</Link>
            <Link href={href(lang, "/contact?intent=demo")} className="btn-ghost">{t("ขอ demo", "Request a demo")}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
