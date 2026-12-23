import type { Lang } from "@/lib/i18n";
import { Logo } from "./Logo";

/** แถบบน: โลโก้บริษัทอย่างเดียว กดแล้วไปหน้าแรก (ซ่อนเมื่อเลื่อนลง แสดงเมื่อเลื่อนขึ้น ดู globals.css) */
export function ProfileBar({ lang }: { lang: Lang }) {
  return (
    <header className="profile-bar border-b border-line bg-bg">
      <div className="container-x flex h-16 items-center">
        <Logo lang={lang} className="text-heading" priority />
      </div>
    </header>
  );
}
