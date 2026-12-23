import Image from "next/image";
import Link from "next/link";
import { formatDate, type Entry } from "@/lib/content";
import { href, type Lang } from "@/lib/i18n";
import { Todo } from "@/components/Todo";

export const newsCategories = {
  activity: { th: "กิจกรรม", en: "Activities" },
  article: { th: "บทความ", en: "Articles" },
  press: { th: "ข่าวประชาสัมพันธ์", en: "Press releases" },
} as const;

/** ข่าวแบบการ์ด: ภาพอยู่บนสุด ตามด้วยหมวด วันที่ หัวข้อ และสรุป */
export function NewsCard({ lang, item, as: H = "h3" }: { lang: Lang; item: Entry; as?: "h2" | "h3" }) {
  const cat = newsCategories[item.category as keyof typeof newsCategories];
  const date = formatDate(item.date, lang);
  return (
    <Link href={href(lang, `/news/${item.slug}`)} className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-accent">
      <div className="relative aspect-4/3 border-b border-line bg-surface">
        {item.cover ? (
          <Image src={item.cover} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
        ) : (
          <span className="absolute inset-0 grid place-items-center p-4"><Todo>{lang === "th" ? "ภาพกิจกรรม" : "Event photo"}</Todo></span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
          {cat && <span className="rounded-md border border-line-strong px-2 py-0.5 font-semibold text-accent">{cat[lang]}</span>}
          {date ? <time dateTime={item.date}>{date}</time> : <Todo>{lang === "th" ? "วันที่" : "Date"}</Todo>}
        </p>
        <H className="mt-4 text-lg font-bold text-heading group-hover:text-accent sm:text-xl">{item.title}</H>
        <p className="mt-2 text-muted">{item.summary}</p>
      </div>
    </Link>
  );
}

/** ข่าวแบบแถว (หน้าแรก): วันที่ | หัวข้อและสรุป | หมวด */
export function NewsRow({ lang, item, as: H = "h3" }: { lang: Lang; item: Entry; as?: "h2" | "h3" }) {
  const cat = newsCategories[item.category as keyof typeof newsCategories];
  const date = formatDate(item.date, lang);
  return (
    <Link href={href(lang, `/news/${item.slug}`)} className="group grid gap-x-8 gap-y-2 py-6 transition-colors hover:bg-card-hover md:grid-cols-[10rem_1fr_auto]">
      <p className="text-sm text-muted md:pt-1">
        {date ? <time dateTime={item.date}>{date}</time> : <Todo>{lang === "th" ? "วันที่" : "Date"}</Todo>}
      </p>
      <div>
        <H className="text-lg font-bold text-heading group-hover:text-accent sm:text-xl">{item.title}</H>
        <p className="mt-1 text-muted">{item.summary}</p>
      </div>
      {cat && <p className="text-sm font-semibold text-accent max-md:order-first md:pt-1">{cat[lang]}</p>}
    </Link>
  );
}
