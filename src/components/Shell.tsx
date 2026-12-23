import type { Lang } from "@/lib/i18n";
import { MenuBar } from "./MenuBar";
import { PageFrame } from "./PageFrame";
import { ProfileBar } from "./ProfileBar";
import { Footer } from "./Footer";
import { CookieBanner } from "./CookieBanner";
import { Analytics } from "./Analytics";
import { OrganizationJsonLd } from "./JsonLd";

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-card focus:p-3 focus:text-heading">
        {lang === "th" ? "ข้ามไปเนื้อหาหลัก" : "Skip to content"}
      </a>
      <ProfileBar lang={lang} />
      <PageFrame menu={<MenuBar lang={lang} />}>{children}</PageFrame>
      <Footer lang={lang} />
      <CookieBanner lang={lang} />
      <Analytics />
      <OrganizationJsonLd />
    </>
  );
}
