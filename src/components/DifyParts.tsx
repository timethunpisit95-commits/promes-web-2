import type { Lang } from "@/lib/i18n";
import { IconTile } from "@/components/IconTile";

// คำอธิบายเรียบเรียงจาก README และเอกสารของ Dify (docs.dify.ai)
const parts = [
  {
    name: "LLMOps", d: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4",
    th: "ดูแลแอป AI หลังเปิดใช้งาน ดูประวัติการทำงาน ปริมาณ token ที่ใช้ และขั้นตอนที่ช้า เพื่อนำไปปรับปรุง",
    en: "Look after AI apps once they are live: review run logs, token usage and slow steps, then improve them.",
  },
  {
    name: "Workflow", d: "M3 4h6v5H3zM15 15h6v5h-6zM9 6.5h6a3 3 0 0 1 3 3V15",
    th: "ต่อขั้นตอนการทำงานของ AI บนหน้าจอ เช่น รับเรื่อง แยกประเภท ร่างคำตอบ แล้วให้เจ้าหน้าที่ตรวจ",
    en: "Connect the steps of an AI task on screen, such as receiving a request, sorting it, drafting a reply and having staff review it.",
  },
  {
    name: "RAG", d: "M5 4h10l4 4v5M5 4v16h6M9 9h5M9 13h2M19.5 19.5L22 22M20 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
    th: "ให้ AI ค้นจากเอกสารที่หน่วยงานใส่ไว้ก่อน แล้วใช้เนื้อหาที่พบมาตอบคำถาม",
    en: "The AI first searches documents your agency has added, then uses what it finds to answer the question.",
  },
  {
    name: "Agent", d: "M8 8h8v8H8zM10 4v4M14 4v4M10 16v4M14 16v4M4 10h4M4 14h4M16 10h4M16 14h4",
    th: "AI ที่เลือกใช้เครื่องมือเองเพื่อทำงานที่ได้รับ เช่น ค้นข้อมูล เรียก API หรือจัดทำรายงาน",
    en: "AI that chooses its own tools to complete a task, such as finding information, calling an API or preparing a report.",
  },
];

/** ตาราง 2×2 ของสิ่งที่ Dify ทำได้ หน้าแรกแสดงแค่ชื่อ หน้า Dify ใส่ explain เพื่อแสดงคำอธิบายด้วย */
export function DifyParts({ explain }: { explain?: Lang }) {
  return (
    <ul className={`grid gap-px overflow-hidden rounded-xl border border-line bg-line ${explain ? "sm:grid-cols-2" : "grid-cols-2"}`}>
      {parts.map((x) => (
        <li key={x.name} className="bg-card p-6 sm:p-8">
          <IconTile d={x.d} />
          <p className="text-lg font-semibold text-heading sm:text-xl">{x.name}</p>
          {explain && <p className="mt-2 text-muted">{x[explain]}</p>}
        </li>
      ))}
    </ul>
  );
}
