import { StepFlow } from "@/components/StepFlow";

/** สีของแต่ละขั้น ไล่จากอ่อนไปเข้ม และสีตัวหนังสือเมื่อสีมาถึงช่องนั้นแล้ว */
const tones = [
  { bg: "bg-brand-soft", text: "text-heading" },
  { bg: "bg-[#b9d0e6]", text: "text-heading" },
  { bg: "bg-[#2f6ea8]", text: "step-text-3 text-white" },
  { bg: "bg-brand", text: "step-text-4 text-white" },
  { bg: "bg-brand-dark", text: "step-text-5 text-white" },
];

/** แถบขั้นตอนทำงาน: พื้นขาว แล้วสีค่อยๆ เผยจากขั้นแรกไปขั้นสุดท้าย (.step-flow ใน globals.css) */
export function ProcessSteps({ steps }: { steps: string[] }) {
  return (
    <StepFlow className="step-flow relative overflow-hidden rounded-xl bg-white">
      <div aria-hidden className="step-flow-color absolute inset-0 flex flex-col md:flex-row">
        {steps.map((s, i) => <div key={s} className={`flex-1 ${tones[Math.min(i, tones.length - 1)].bg}`} />)}
      </div>
      <ol className="relative flex flex-col md:flex-row">
        {steps.map((s, i) => (
          <li key={s} className={`flex items-center gap-5 px-6 py-5 md:flex-1 md:flex-col md:items-start md:gap-8 md:py-7 ${tones[Math.min(i, tones.length - 1)].text}`}>
            <span aria-hidden className="w-8 text-3xl font-bold tabular-nums md:text-4xl">{i + 1}</span>
            <span className="text-xl font-semibold">{s}</span>
          </li>
        ))}
      </ol>
    </StepFlow>
  );
}
