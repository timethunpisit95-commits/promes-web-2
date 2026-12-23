import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Lang } from "./i18n";

export type Collection = "solutions" | "case-studies" | "news" | "careers";

export type Entry = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  cover?: string;
  order?: number;
  body: string;
  /** case studies */
  agency?: string;
  agencyType?: string;
  solution?: string;
  duration?: string;
  /** news: activity | article | press */
  category?: string;
  /** news: คำบรรยายภาพหน้าปก สถานที่ ผู้จัด และภาพเพิ่มเติม */
  coverAlt?: string;
  /** สัดส่วนภาพหน้าปก กว้าง / สูง (ไม่ใส่ = 4 / 3) */
  coverRatio?: string;
  place?: string;
  host?: string;
  gallery?: { src: string; alt: string }[];
};

const root = path.join(process.cwd(), "content");

export function getAll(col: Collection, lang: Lang): Entry[] {
  const dir = path.join(root, col, lang);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return {
        ...data,
        slug: f.replace(/\.mdx$/, ""),
        title: String(data.title ?? ""),
        summary: String(data.summary ?? ""),
        date: data.date ? String(data.date) : "",
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        body: content,
      } as Entry;
    })
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || b.date.localeCompare(a.date));
}

export function getOne(col: Collection, lang: Lang, slug: string): Entry | undefined {
  return getAll(col, lang).find((e) => e.slug === slug);
}

/** แสดงวันที่ตามภาษา เช่น 5 ก.พ. 2568 / 5 Feb 2025 (ว่างถ้าไม่มีวันที่) */
export function formatDate(date: string, lang: Lang, month: "short" | "long" = "short") {
  if (!date) return "";
  const d = new Date(`${date}T00:00:00`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString(lang === "th" ? "th-TH" : "en-GB", { day: "numeric", month, year: "numeric" });
}

/** แยกเนื้อหา MDX เป็นหัวข้อตาม "## " เพื่อจัดเป็นแถว หัวข้ออยู่ซ้าย เนื้อหาอยู่ขวา */
export function splitSections(body: string) {
  const [lead, ...rest] = body.split(/^## +/m);
  return {
    lead: lead.trim(),
    sections: rest.map((part) => {
      const [title, ...lines] = part.split("\n");
      return { title: title.trim(), body: lines.join("\n").trim() };
    }),
  };
}
