export const langs = ["th", "en"] as const;
export type Lang = (typeof langs)[number];

/** path ภาษาไทยอยู่ที่ / และภาษาอังกฤษอยู่ที่ /en */
export function href(lang: Lang, path: string): string {
  if (lang === "th") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** เลือกข้อความตามภาษา: t("ไทย", "English") */
export function tr(lang: Lang) {
  return (th: string, en: string) => (lang === "th" ? th : en);
}

export const nav = [
  { path: "/solutions", th: "Solutions", en: "Solutions" },
  { path: "/dify", th: "Dify", en: "Dify" },
  { path: "/products", th: "Products", en: "Products" },
  { path: "/services", th: "Services", en: "Services" },
  { path: "/case-studies", th: "ผลงาน", en: "Case Studies" },
  { path: "/about", th: "เกี่ยวกับเรา", en: "About" },
  { path: "/news", th: "ข่าวสาร", en: "News" },
  { path: "/contact", th: "ติดต่อ", en: "Contact" },
] as const;
