import { href, nav, type Lang } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { DesktopNav, MobileNav } from "./NavLinks";

/** แถบเมนู: หน้าแรกอยู่ใต้ภาพเปิด หน้าอื่นอยู่ใต้แถบโปรไฟล์ เลื่อนลงแล้วล็อกไว้บนสุดของจอ */
export function MenuBar({ lang }: { lang: Lang }) {
  const items = nav.map((n) => ({ href: href(lang, n.path), label: n[lang] }));
  const label = lang === "th" ? "เมนูหลัก" : "Main menu";
  return (
    <div className="menu-bar on-dark bg-brand text-white">
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-18">
        <DesktopNav items={items} label={label} />
        <MobileNav items={items} label={label} button={lang === "th" ? "เมนู" : "Menu"} />
        <LanguageSwitcher lang={lang} />
      </div>
    </div>
  );
}
