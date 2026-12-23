import type { MetadataRoute } from "next";
import { getAll } from "@/lib/content";
import { href } from "@/lib/i18n";
import { site } from "@/lib/site";

const pages = ["/", "/solutions", "/dify", "/products", "/services", "/government", "/case-studies",
  "/about", "/news", "/careers", "/contact", "/privacy-policy", "/cookie-policy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pages,
    ...getAll("solutions", "th").map((e) => `/solutions/${e.slug}`),
    ...getAll("case-studies", "th").map((e) => `/case-studies/${e.slug}`),
    ...getAll("news", "th").map((e) => `/news/${e.slug}`),
  ];
  return paths.flatMap((p) =>
    (["th", "en"] as const).map((lang) => ({
      url: site.url + href(lang, p).replace(/^\/$/, ""),
      alternates: { languages: { th: site.url + href("th", p), en: site.url + href("en", p) } },
    })),
  );
}
