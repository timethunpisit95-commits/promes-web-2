import Image from "next/image";
import Link from "next/link";
import promesIcon from "../../public/images/brand/promes-icon.png";
import { href, type Lang } from "@/lib/i18n";

/** รูปเปลวไฟ + Promes กดแล้วไปหน้าแรก ใช้ทั้งแถบโปรไฟล์ด้านบนและท้ายเว็บ */
export function Logo({ lang, className, priority }: { lang: Lang; className: string; priority?: boolean }) {
  return (
    // [TODO: เปลี่ยนเป็นไฟล์โลโก้ต้นฉบับเมื่อได้ brand guideline]
    <Link href={href(lang, "/")} className={`flex min-h-11 w-fit items-center gap-2.5 text-xl font-bold ${className}`}>
      <Image src={promesIcon} alt="" priority={priority} className="h-8 w-auto" sizes="24px" />
      Promes
    </Link>
  );
}
