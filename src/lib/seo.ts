import type { Metadata } from "next";
import { href, type Lang } from "./i18n";
import { site } from "./site";

const ogImage = { url: "/og.png", width: 1200, height: 630, alt: "Promes — AI Solutions for Thai Government Agencies" };

export function pageMeta(lang: Lang, path: string, title: string, description: string,
  article?: { publishedTime?: string }): Metadata {
  const url = href(lang, path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { th: href("th", path), en: href("en", path), "x-default": href("th", path) },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: lang === "th" ? "th_TH" : "en_US",
      images: [ogImage],
      ...(article ? { type: "article" as const, publishedTime: article.publishedTime || undefined } : { type: "website" as const }),
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
