import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAll, getOne } from "@/lib/content";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { Mdx } from "@/components/Mdx";
import { NewsCard, newsCategories } from "@/components/NewsCard";
import { Todo } from "@/components/Todo";

export const params = (lang: Lang) => getAll("news", lang).map((n) => ({ slug: n.slug }));

export function meta(lang: Lang, slug: string) {
  const n = getOne("news", lang, slug);
  return n ? pageMeta(lang, `/news/${slug}`, n.title, n.summary, { publishedTime: n.date }) : {};
}

export default function NewsDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const t = tr(lang);
  const all = getAll("news", lang);
  const n = all.find((x) => x.slug === slug);
  if (!n) notFound();
  const cat = newsCategories[n.category as keyof typeof newsCategories];
  const more = all.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <PageHeader
        title={n.title}
        intro={[cat?.[lang], formatDate(n.date, lang)].filter(Boolean).join(" · ")}
        top={
          <Link href={href(lang, "/news")} className="mb-6 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">
            {t("← ข่าวสารทั้งหมด", "← All news")}
          </Link>
        }
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div>
            <div className="relative mb-10 overflow-hidden rounded-2xl border border-line bg-surface" style={{ aspectRatio: n.coverRatio ?? "4 / 3" }}>
              {n.cover ? (
                <Image src={n.cover} alt={n.coverAlt || n.title} fill priority sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
              ) : (
                <span className="absolute inset-0 grid place-items-center p-4"><Todo>{t("ภาพกิจกรรม", "Event photo")}</Todo></span>
              )}
            </div>
            <Mdx source={n.body} large />
            {n.gallery && n.gallery.length > 0 && (
              <>
                <h2 className="mt-14 text-3xl font-bold sm:text-4xl text-heading">{t("ภาพจากงาน", "Photos")}</h2>
                <ul className="mt-5 grid gap-5 sm:grid-cols-2">
                  {n.gallery.map((g) => (
                    <li key={g.src} className="relative aspect-4/3 overflow-hidden rounded-2xl border border-line bg-surface">
                      <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <aside className="lg:sticky lg:top-40 lg:self-start">
            <dl className="card divide-y divide-line border-t-4 border-t-brand">
              <div className="p-5">
                <dt className="text-muted">{t("หมวด", "Category")}</dt>
                <dd className="mt-1 text-lg font-semibold text-heading">{cat?.[lang] ?? "-"}</dd>
              </div>
              <div className="p-5">
                <dt className="text-muted">{t("วันที่จัดกิจกรรม", "Event date")}</dt>
                <dd className="mt-1 text-lg font-semibold text-heading">
                  {n.date ? <time dateTime={n.date}>{formatDate(n.date, lang, "long")}</time> : <Todo>{t("วันที่", "Date")}</Todo>}
                </dd>
              </div>
              <div className="p-5">
                <dt className="text-muted">{t("สถานที่", "Venue")}</dt>
                <dd className="mt-1 text-lg font-semibold text-heading">{n.place ?? <Todo>{t("สถานที่", "Venue")}</Todo>}</dd>
              </div>
              {n.host && (
                <div className="p-5">
                  <dt className="text-muted">{t("ผู้จัด", "Host")}</dt>
                  <dd className="mt-1 text-lg font-semibold text-heading">{n.host}</dd>
                </div>
              )}
            </dl>
          </aside>
        </div>
      </Section>
      {more.length > 0 && (
        <Section tone="soft" title={t("ข่าวสารอื่น", "More news")}>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => <li key={m.slug}><NewsCard lang={lang} item={m} /></li>)}
          </ul>
        </Section>
      )}
    </>
  );
}
