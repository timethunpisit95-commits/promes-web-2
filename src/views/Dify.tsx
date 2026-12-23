import { tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section, SplitRow } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { DifyParts } from "@/components/DifyParts";
import { DifyServices } from "@/components/DifyServices";
import { IconTile } from "@/components/IconTile";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/dify", "Dify Thailand",
    lang === "th" ? "Dify แพลตฟอร์มสร้าง AI application และ Promes ตัวแทนแต่เพียงผู้เดียวในประเทศไทย"
      : "Dify, the platform for building AI applications, and Promes, its exclusive representative in Thailand");

const capabilities = [
  { th: "รองรับ LLM หลายค่าย", en: "Supports multiple LLM providers", d: "M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5" },
  { th: "Agent framework", en: "Agent framework", d: "M5 8h14v11H5zM12 8V4M9 13h.01M15 13h.01M9.5 16h5M2 12v3M22 12v3" },
  { th: "Low-code workflow", en: "Low-code workflow", d: "M3 4h6v5H3zM15 4h6v5h-6zM9 15h6v5H9zM6 9v3h12V9M12 12v3" },
  { th: "RAG engine", en: "RAG engine", d: "M4 6c0-4 14-4 14 0v4M4 6c0 4 14 4 14 0M4 6v12c0 2 3 3 6 3M16 13a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM18.5 19l3 3" },
  { th: "API", en: "API", d: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" },
];

export default function Dify({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const editions = ["Community", "Enterprise", t("การติดตั้ง on-premise", "On-premise deployment")];
  const reasons = [
    {
      title: t("ข้อมูลอยู่ในหน่วยงาน", "Data stays within the agency"),
      text: t("ติดตั้ง Dify แบบ on-premise บนเครื่องของหน่วยงานได้ เอกสารและประวัติการใช้งานจึงเก็บอยู่ในระบบของหน่วยงานเอง และเมื่อใช้คู่กับ LLM ที่ติดตั้งภายใน ข้อมูลที่ส่งให้ AI ประมวลผลก็ไม่ต้องออกไปภายนอก",
        "Dify can be installed on-premise on the agency's own servers, so documents and usage history are stored in the agency's systems. Paired with an LLM hosted in-house, data sent to the AI does not have to leave the agency either."),
    },
    {
      title: t("ตรวจสอบได้", "Auditable"),
      text: t("ดูย้อนหลังได้ว่าผู้ใช้ถามอะไร ระบบตอบอะไร และ workflow ทำงานผ่านขั้นตอนใดบ้าง อีกทั้ง Dify เปิดเผย source code ทีม IT จึงตรวจสอบการทำงานของแพลตฟอร์มได้",
        "Review what users asked, how the system answered and which steps each workflow ran. Dify's source code is also open, so IT teams can inspect how the platform works."),
    },
    {
      title: t("ไม่ผูกกับ LLM ค่ายเดียว", "Not locked in to a single LLM provider"),
      text: t("เลือก LLM ให้เหมาะกับงาน งบประมาณ และระดับความลับของข้อมูลได้ เมื่อต้องการเปลี่ยนรุ่นหรือเปลี่ยนค่าย ก็ปรับที่การตั้งค่าโมเดลโดยไม่ต้องสร้างระบบใหม่ทั้งหมด",
        "Choose an LLM that fits the task, the budget and the sensitivity of the data. To change models or providers, update the model settings instead of rebuilding the whole system."),
    },
  ];

  return (
    <>
      <PageHeader
        title="Dify Thailand"
        intro={t("รู้จัก Dify สิทธิ์ตัวแทนในไทย และบริการรอบ Dify", "About Dify, its representation in Thailand and related services")}
        actions={<a href="#request" className="btn-primary">{t("ขอข้อมูล / ขอ demo", "Request information or a demo")}</a>}
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold text-heading sm:text-4xl">{t("Dify คืออะไร", "What is Dify?")}</h2>
            <p className="mt-4 text-lg font-semibold text-brand">
              {t("แพลตฟอร์ม open-source สำหรับสร้าง AI application", "An open-source platform for building AI applications")}
            </p>
            <p className="mt-5 text-ink">
              {t("หน่วยงานใช้ Dify สร้างแชทบอท ผู้ช่วย AI และระบบงานอัตโนมัติที่ใช้ข้อมูลของหน่วยงานเองได้ โดยวางขั้นตอนการทำงานบนหน้าจอ จึงไม่ต้องเขียนโปรแกรมเองทั้งหมด",
                "Agencies can use Dify to build chatbots, AI assistants and automated workflows that draw on their own data. Steps are laid out on screen, so not everything has to be coded by hand.")}
            </p>
            <p className="mt-4 text-ink">
              {t("เมื่อสร้างเสร็จแล้ว เปิดใช้เป็นเว็บแอป ฝังแชทบอทไว้ในเว็บไซต์ หรือเชื่อมกับระบบเดิมผ่าน API ได้ และเลือกได้ว่าจะใช้งานบน cloud หรือติดตั้งบนเครื่องของหน่วยงานเอง",
                "Finished apps can be published as web apps, embedded in a website as a chatbot, or connected to existing systems through an API. Dify can run in the cloud or on the agency's own servers.")}
            </p>
          </div>
          <DifyParts explain={lang} />
        </div>
      </Section>

      <section aria-labelledby="dify-status" className="bg-brand py-14 sm:py-18">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
          <div>
            <h2 id="dify-status" className="font-semibold text-footer-ink">{t("สถานะตัวแทนในประเทศไทย", "Our status in Thailand")}</h2>
            <p className="mt-3 text-balance text-2xl font-bold leading-snug text-white sm:text-4xl sm:leading-snug">
              {t("Promes เป็นตัวแทน Dify แต่เพียงผู้เดียวในประเทศไทย", "Promes is the exclusive Dify representative in Thailand")}
            </p>
          </div>
          {/* กรอบซ้อนสองชั้นแบบเอกสารรับรอง รอไฟล์จริง */}
          <div className="rounded-lg bg-card p-2.5">
            <div className="grid min-h-52 place-items-center rounded border border-brand p-6 text-center">
              <div><Todo>{t("เอกสารหรือโลโก้ยืนยันสถานะตัวแทน Dify", "Document or logo confirming Dify representation")}</Todo></div>
            </div>
          </div>
        </div>
      </section>

      <Section title={t("ความสามารถหลัก", "Key capabilities")}>
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
          {capabilities.map((c) => (
            <li key={c.en} className="flex items-center gap-4 bg-card p-5 max-lg:*:first:mb-0 lg:block lg:p-6">
              <IconTile d={c.d} />
              <h3 className="text-lg font-semibold text-heading">{c[lang]}</h3>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" title={t("รุ่นและ license", "Editions and licensing")}>
        <ul className="grid gap-5 lg:grid-cols-3">
          {editions.map((e) => (
            <li key={e} className="card overflow-hidden">
              <h3 className="bg-brand px-6 py-4 text-xl font-bold text-white">{e}</h3>
              <p className="p-6 lg:min-h-36"><Todo>{t("รายละเอียดและ license", "Details and licensing")}</Todo></p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SplitRow title={t("บริการรอบ Dify", "Dify services")} intro={t("คลิกแต่ละบริการเพื่อดูรายละเอียด", "Select a service to see details")}>
          <DifyServices lang={lang} />
        </SplitRow>
      </Section>

      <Section tone="soft" title={t("เหตุผลที่เหมาะกับภาครัฐ", "Why it suits the public sector")}>
        <ul className="grid gap-5 lg:grid-cols-3">
          {reasons.map((r) => (
            <li key={r.title} className="border border-t-4 border-line border-t-brand bg-card p-6 sm:p-8">
              <h3 className="text-xl font-bold text-heading sm:text-2xl">{r.title}</h3>
              <p className="mt-3 text-ink">{r.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="divide-y divide-line *:py-10 *:first:pt-0 *:last:pb-0 sm:*:py-14">
          <SplitRow title={t("ตัวอย่างการใช้งานและ template", "Use cases and templates")}>
            <p><Todo>{t("ตัวอย่างการใช้งานและ template", "Use cases and templates")}</Todo></p>
          </SplitRow>
          <SplitRow title="FAQ">
            <p><Todo>{t("คำถามที่พบบ่อย", "Frequently asked questions")}</Todo></p>
          </SplitRow>
        </div>
      </Section>

      <Section id="request" tone="soft" title={t("ขอข้อมูล / ขอ demo", "Request information or a demo")}>
        <div className="card border-t-4 border-t-brand p-6 sm:p-10"><ContactForm lang={lang} defaultTopic="dify" /></div>
      </Section>
    </>
  );
}
