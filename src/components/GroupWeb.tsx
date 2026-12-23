import Image from "next/image";
import { tr, type Lang } from "@/lib/i18n";
import promesIcon from "../../public/images/brand/promes-icon.png";
import tree3Logo from "../../public/images/group/tree3-logo.png";

/**
 * โครงสร้างกลุ่มบริษัท: Promes อยู่บน มีเส้นเดียวลากลงไปหา Tree(3) Intelligence
 * บนเส้นมีป้าย "บริษัทในเครือ" และจุดแสงเล็กหนึ่งจุดวิ่งช้าๆ จากบนลงล่าง (ปิดเมื่อผู้ใช้ตั้งค่าลดการเคลื่อนไหว)
 */
export function GroupWeb({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const box = "relative z-10 w-full rounded-lg p-6 text-center sm:p-8";
  const node = "absolute left-1/2 size-3 -translate-x-1/2 rounded-full border-2 border-accent bg-card z-20";
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center">
      <div className={`${box} bg-brand`}>
        <h3 className="flex items-center justify-center gap-3 text-2xl font-bold text-white sm:text-3xl">
          <span className="grid size-12 place-items-center rounded-md bg-white"><Image src={promesIcon} alt="" className="h-9 w-auto" sizes="40px" /></span>
          Promes
        </h3>
        <p className="mt-4 text-footer-ink">{t("Solution, ที่ปรึกษา, พัฒนาและส่งมอบระบบให้หน่วยงานรัฐ, ตัวแทน Dify ในไทย",
          "Solutions, consulting, system development and delivery for government agencies; Dify representative in Thailand")}</p>
      </div>

      <div className="relative h-28 w-full">
        <span aria-hidden className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-accent" />
        <span aria-hidden className={`${node} -top-1.5`} />
        <span aria-hidden className={`${node} -bottom-1.5`} />
        <span aria-hidden className="group-flow absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_0_4px_rgb(27_94_155/0.25)] motion-reduce:hidden" />
        <span className="absolute left-1/2 top-1/2 ml-4 -translate-y-1/2 whitespace-nowrap rounded-md border border-line-strong bg-card px-3 py-1 font-semibold text-brand">
          {t("บริษัทในเครือ", "Group company")}
        </span>
      </div>

      <div className={`${box} border-2 border-brand bg-card`}>
        <h3><Image src={tree3Logo} alt="Tree(3) Intelligence" className="mx-auto h-14 w-auto" sizes="200px" /></h3>
        <p className="mt-4 text-ink">{t("Product ด้าน AI เช่น Tressence", "AI products such as Tressence")}</p>
      </div>
    </div>
  );
}
