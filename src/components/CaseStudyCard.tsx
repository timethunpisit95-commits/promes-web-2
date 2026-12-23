import Link from "next/link";
import type { Entry } from "@/lib/content";
import { href, type Lang } from "@/lib/i18n";
import { MarkTodos } from "@/components/Todo";

export function CaseStudyCard({ lang, item, as: H = "h3" }: { lang: Lang; item: Entry; as?: "h2" | "h3" }) {
  return (
    <Link href={href(lang, `/case-studies/${item.slug}`)} className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-accent">
      {item.agencyType && <p className="border-b border-line bg-brand-soft px-6 py-3 font-semibold text-brand"><MarkTodos>{item.agencyType}</MarkTodos></p>}
      <div className="flex flex-1 flex-col p-6">
        {item.agency && <p className="text-sm text-muted"><MarkTodos>{item.agency}</MarkTodos></p>}
        <H className="mt-1 text-lg font-bold text-heading group-hover:text-accent"><MarkTodos>{item.title}</MarkTodos></H>
        <p className="mt-2 text-muted"><MarkTodos>{item.summary}</MarkTodos></p>
        <span aria-hidden className="mt-auto pt-5 font-semibold text-accent">→</span>
      </div>
    </Link>
  );
}
