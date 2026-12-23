import type { Lang } from "@/lib/i18n";
import { IconTile } from "@/components/IconTile";
import { Todo } from "@/components/Todo";

type Text = { th: string; en: string };
type Service = { name: Text; short: Text; d: string; points: Text[]; todo?: Text };

// ชื่อบริการมาจาก brief ส่วนรายละเอียดเป็นร่าง รอทีมยืนยัน (ดู docs/content-todo.md)
const services: Service[] = [
  {
    name: { th: "ติดตั้ง", en: "Installation" },
    short: { th: "ติดตั้ง Dify ให้พร้อมใช้งานในระบบของหน่วยงาน", en: "Get Dify up and running in your agency's environment" },
    d: "M12 4v11M7 10l5 5 5-5M5 20h14",
    points: [
      { th: "เลือกรูปแบบการติดตั้งที่เหมาะกับหน่วยงาน แบบ on-premise หรือบน cloud", en: "Choose the setup that suits the agency: on-premise or in the cloud" },
      { th: "เตรียมเครื่องและติดตั้ง Dify", en: "Prepare the servers and install Dify" },
      { th: "เชื่อมต่อ LLM ที่เลือกใช้ และทดสอบก่อนเปิดใช้งาน", en: "Connect the chosen LLM and test before going live" },
    ],
  },
  {
    name: { th: "ปรับแต่ง", en: "Customization" },
    short: { th: "ปรับ Dify ให้เข้ากับงานและระบบเดิม", en: "Fit Dify to your work and existing systems" },
    d: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4",
    points: [
      { th: "สร้างแชทบอทและ workflow ตามขั้นตอนงานจริงของหน่วยงาน", en: "Build chatbots and workflows around how the agency actually works" },
      { th: "นำเอกสารของหน่วยงานเข้าระบบ เพื่อให้ AI ใช้ตอบคำถาม", en: "Add the agency's documents so the AI can use them to answer questions" },
      { th: "เชื่อมกับระบบเดิมผ่าน API", en: "Connect to existing systems through APIs" },
    ],
  },
  {
    name: { th: "อบรม", en: "Training" },
    short: { th: "สอนให้เจ้าหน้าที่ใช้และดูแล Dify ได้เอง", en: "Teach staff to use and manage Dify themselves" },
    d: "M3 4h18v12H3zM8 20h8M12 16v4M7 12l3-3 2 2 4-4",
    points: [
      { th: "พื้นฐานการสร้างแอป AI บน Dify", en: "The basics of building AI apps on Dify" },
      { th: "ฝึกสร้างแชทบอทและ workflow จากงานของผู้เข้าอบรม", en: "Hands-on practice building chatbots and workflows from participants' own work" },
      { th: "การดูแลระบบสำหรับทีม IT", en: "System administration for IT teams" },
    ],
  },
  {
    name: { th: "Support ภาษาไทย", en: "Thai-language support" },
    short: { th: "สอบถามและแจ้งปัญหาเป็นภาษาไทยได้", en: "Ask questions and report problems in Thai" },
    d: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    points: [
      { th: "ตอบคำถามเรื่องการใช้งานและการตั้งค่า", en: "Answers to questions about usage and settings" },
      { th: "ช่วยหาสาเหตุเมื่อแชทบอทหรือ workflow ทำงานผิดพลาด", en: "Help finding the cause when a chatbot or workflow goes wrong" },
    ],
    todo: { th: "ช่องทางและเวลาให้บริการ", en: "Support channels and hours" },
  },
  {
    name: { th: "MA", en: "MA" },
    short: { th: "ดูแลระบบต่อเนื่องหลังส่งมอบ", en: "Ongoing care after delivery" },
    d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4",
    points: [
      { th: "อัปเดต Dify เป็นรุ่นใหม่", en: "Updates to newer Dify versions" },
      { th: "ตรวจสถานะระบบและสำรองข้อมูล", en: "System health checks and data backups" },
      { th: "แก้ไขปัญหาที่พบระหว่างใช้งาน", en: "Fixes for problems found during use" },
    ],
    todo: { th: "ขอบเขตและระยะเวลา MA", en: "MA scope and term" },
  },
];

/** บริการรอบ Dify: คลิกแต่ละแถวเพื่อขยายรายละเอียด (ใช้ <details> จึงทำงานได้แม้ปิด JavaScript) */
export function DifyServices({ lang }: { lang: Lang }) {
  return (
    <div className="card divide-y divide-line overflow-hidden">
      {services.map((s, i) => (
        <details key={s.name.en} open={i === 0} className="accordion group">
          <summary className="flex cursor-pointer items-center gap-4 p-5 transition-colors hover:bg-card-hover group-open:bg-brand-soft group-open:[&>span:first-child]:bg-brand group-open:[&>span:first-child]:text-white sm:gap-5 sm:px-7">
            <IconTile d={s.d} flush />
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-semibold text-heading sm:text-xl">{s.name[lang]}</span>
              <span className="mt-0.5 block text-muted">{s.short[lang]}</span>
            </span>
            <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0 text-accent transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
          </summary>
          <ul className="grid gap-3 px-5 py-6 sm:pl-23 sm:pr-7">
            {s.points.map((p) => (
              <li key={p.en} className="flex items-start gap-3">
                <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                {p[lang]}
              </li>
            ))}
            {s.todo && <li className="sm:pl-8"><Todo>{s.todo[lang]}</Todo></li>}
          </ul>
        </details>
      ))}
    </div>
  );
}
