import Link from "next/link";
import { href, nav, tr, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { Todo } from "./Todo";
import { CookieSettingsButton } from "./CookieBanner";

export function Footer({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const more = [
    { path: "/government", label: t("สำหรับหน่วยงานรัฐ", "For government agencies") },
    { path: "/careers", label: t("ร่วมงานกับเรา", "Careers") },
    { path: "/privacy-policy", label: t("นโยบายความเป็นส่วนตัว", "Privacy policy") },
    { path: "/cookie-policy", label: t("นโยบายคุกกี้", "Cookie policy") },
  ];
  return (
    <footer className="on-dark bg-footer text-footer-ink">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo lang={lang} className="-mt-2.5 text-white" />
          <p className="mt-3 text-sm">
            {t("AI Solution สำหรับหน่วยงานภาครัฐไทย และตัวแทน Dify แต่เพียงผู้เดียวในประเทศไทย",
               "AI solutions for Thai government agencies and the exclusive Dify representative in Thailand")}
          </p>
        </div>
        <nav aria-label={t("เมนูท้ายเว็บ", "Footer menu")}>
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.path}><Link href={href(lang, n.path)} className="hover:text-white hover:underline">{n[lang]}</Link></li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2">
          {more.map((m) => (
            <li key={m.path}><Link href={href(lang, m.path)} className="hover:text-white hover:underline">{m.label}</Link></li>
          ))}
          <li><CookieSettingsButton lang={lang} className="cursor-pointer text-left hover:text-white hover:underline" /></li>
          <li>
            <a href={site.tree3Url} className="hover:text-white hover:underline" rel="noopener">Tree(3) Intelligence ↗</a>
          </li>
        </ul>
        <address className="space-y-2 text-sm not-italic">
          <p><Todo>{t("ที่อยู่", "Address")}</Todo></p>
          <p><Todo>{t("โทรศัพท์", "Phone")}</Todo></p>
          <p><Todo>{t("อีเมล", "Email")}</Todo></p>
          <p><Todo>Facebook</Todo></p>
          <p><Todo>LinkedIn</Todo></p>
        </address>
      </div>
      <div className="container-x"><p className="border-t border-white/20 py-6 text-sm">© {new Date().getFullYear()} Promes</p></div>
    </footer>
  );
}
