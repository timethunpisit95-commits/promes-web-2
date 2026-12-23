import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { CONSENT_VERSION } from "@/lib/contact";
import { PageHeader } from "@/components/Section";
import { SectionNav } from "@/components/SectionNav";
import { CookieSettingsButton } from "@/components/CookieBanner";
import { Todo } from "@/components/Todo";

const pages = {
  privacy: { path: "/privacy-policy", th: "นโยบายความเป็นส่วนตัว", en: "Privacy policy" },
  cookie: { path: "/cookie-policy", th: "นโยบายคุกกี้", en: "Cookie policy" },
};
type Kind = keyof typeof pages;
type Part = { id: string; title: string; body: React.ReactNode };

export const meta = (lang: Lang, kind: Kind) => pageMeta(lang, pages[kind].path, pages[kind][lang], pages[kind][lang]);

const list = (items: React.ReactNode[]) => (
  <ul className="list-disc space-y-2 pl-6 marker:text-accent">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
);

/** รายการสิทธิ: ตาราง 2 คอลัมน์มีเครื่องหมายถูก */
const checks = (items: string[]) => (
  <ul className="mt-5 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
    {items.map((x) => (
      <li key={x} className="flex items-start gap-3 bg-card p-4">
        <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        {x}
      </li>
    ))}
  </ul>
);

function privacyParts(lang: Lang): Part[] {
  const t = tr(lang);
  return [
    { id: "controller", title: t("ผู้ควบคุมข้อมูลส่วนบุคคล", "Data controller"),
      body: <p>Promes — <Todo>{t("ชื่อนิติบุคคล ที่อยู่ และช่องทางติดต่อ", "Registered name, address and contact details")}</Todo></p> },
    { id: "data", title: t("ข้อมูลที่เราเก็บ", "Data we collect"),
      body: <>
        <p>{t("เมื่อคุณส่งแบบฟอร์มติดต่อ เราเก็บข้อมูลที่คุณกรอก:", "When you submit the contact form, we collect what you enter:")}</p>
        {list([t("ชื่อ-นามสกุล, หน่วยงาน, ตำแหน่ง", "Full name, organization, position"), t("อีเมล, โทรศัพท์", "Email, phone"),
          t("ประเภทคำขอ, เรื่องที่สนใจ และข้อความ", "Request type, topic and message")])}
        <p className="mt-4">{t("และบันทึกหลักฐานความยินยอม:", "We also record evidence of your consent:")}</p>
        {list([t("วันเวลาที่ยินยอม และฉบับของข้อความยินยอม", "Date and time of consent, and the version of the consent text"),
          t("IP address และข้อมูลเบราว์เซอร์ (user agent)", "IP address and browser information (user agent)")])}
        <p className="mt-4">{t("ข้อมูลจากคุกกี้เป็นไปตาม", "Data from cookies is described in the")}{" "}
          <Link href={href(lang, "/cookie-policy")} className="font-semibold text-accent underline">{t("นโยบายคุกกี้", "cookie policy")}</Link></p>
      </> },
    { id: "purpose", title: t("วัตถุประสงค์และฐานทางกฎหมาย", "Purpose and legal basis"),
      body: <p>{t("เราใช้ข้อมูลเพื่อติดต่อกลับตามคำขอของคุณ เช่น ให้คำปรึกษา นัด demo หรือตอบคำถาม โดยอาศัยความยินยอมที่คุณให้ในแบบฟอร์ม",
        "We use the data to respond to your request, such as a consultation, a demo or a question, based on the consent you give in the form.")}</p> },
    { id: "retention", title: t("ระยะเวลาการเก็บรักษา", "Retention period"),
      body: <p><Todo>{t("ระยะเวลาเก็บข้อมูลจากแบบฟอร์ม และวิธีลบเมื่อครบกำหนด", "How long form data is kept and how it is deleted")}</Todo></p> },
    { id: "disclosure", title: t("การเปิดเผยข้อมูล", "Disclosure"),
      body: <p><Todo>{t("ผู้ที่ได้รับข้อมูล เช่น ผู้ให้บริการอีเมลหรือ hosting และการส่งข้อมูลไปต่างประเทศ (ถ้ามี)", "Who receives the data, such as email or hosting providers, and any transfer abroad")}</Todo></p> },
    { id: "rights", title: t("สิทธิของเจ้าของข้อมูล", "Your rights"),
      body: <>
        <p>{t("ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 คุณมีสิทธิ:", "Under Thailand's Personal Data Protection Act B.E. 2562 (2019), you have the right to:")}</p>
        {checks([
          t("ถอนความยินยอมเมื่อใดก็ได้", "Withdraw consent at any time"),
          t("ขอเข้าถึงและขอรับสำเนาข้อมูล", "Access and obtain a copy of your data"),
          t("ขอให้ส่งหรือโอนข้อมูล", "Request data portability"),
          t("คัดค้านการเก็บ ใช้ หรือเปิดเผยข้อมูล", "Object to collection, use or disclosure"),
          t("ขอให้ลบ ทำลาย หรือทำให้ข้อมูลไม่สามารถระบุตัวตนได้", "Request erasure, destruction or anonymization"),
          t("ขอให้ระงับการใช้ข้อมูล", "Request restriction of use"),
          t("ขอให้แก้ไขข้อมูลให้ถูกต้อง", "Request correction"),
          t("ร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล", "Lodge a complaint with the Personal Data Protection Committee"),
        ])}
      </> },
    { id: "contact", title: t("ติดต่อเรื่องข้อมูลส่วนบุคคล", "Contact about personal data"),
      body: <p><Todo>{t("ช่องทางติดต่อเจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (DPO)", "Contact details of the Data Protection Officer (DPO)")}</Todo></p> },
    { id: "changes", title: t("การแก้ไขนโยบาย", "Changes to this policy"),
      body: <p>{t("ฉบับข้อความยินยอม", "Consent text version")}: <code>{CONSENT_VERSION}</code> · {t("วันที่มีผล", "Effective date")}: <Todo>{t("วันที่", "Date")}</Todo></p> },
  ];
}

function cookieParts(lang: Lang): Part[] {
  const t = tr(lang);
  const rows = [
    { name: "promes-cookie-consent", type: t("จำเป็น", "Necessary"),
      purpose: t("จำว่าคุณยอมรับหรือปฏิเสธคุกกี้ (เก็บใน localStorage ของเบราว์เซอร์)", "Remembers whether you accepted or declined cookies (stored in browser localStorage)"),
      kept: t("จนกว่าคุณจะล้างข้อมูลเบราว์เซอร์", "Until you clear your browser data") },
    { name: "_ga, _ga_*", type: t("วิเคราะห์การใช้งาน", "Analytics"),
      purpose: t("Google Analytics นับผู้เข้าชมและหน้าที่เปิดดู ทำงานเมื่อคุณกดยอมรับเท่านั้น", "Google Analytics counts visitors and pages viewed. Used only after you accept."),
      kept: t("สูงสุด 2 ปี (ค่าเริ่มต้นของ Google)", "Up to 2 years (Google's default)") },
  ];
  return [
    { id: "what", title: t("คุกกี้คืออะไร", "What cookies are"),
      body: <p>{t("คุกกี้และพื้นที่เก็บข้อมูลในเบราว์เซอร์คือไฟล์ข้อมูลขนาดเล็กที่เว็บไซต์บันทึกไว้ในอุปกรณ์ของคุณ เพื่อจำการตั้งค่าหรือวัดการใช้งาน",
        "Cookies and browser storage are small pieces of data a website saves on your device to remember settings or measure usage.")}</p> },
    { id: "used", title: t("คุกกี้ที่เว็บไซต์นี้ใช้", "Cookies we use"),
      body: <ul className="grid gap-5">
        {rows.map((r) => (
          <li key={r.name} className="card overflow-hidden">
            <p className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-5 py-4">
              <code className="font-mono font-semibold break-all text-heading">{r.name}</code>
              <span className="rounded-md border border-line-strong bg-card px-2 py-0.5 text-sm font-semibold text-accent">{r.type}</span>
            </p>
            <dl className="divide-y divide-line">
              {[[t("ใช้ทำอะไร", "Purpose"), r.purpose], [t("ระยะเวลา", "Duration"), r.kept]].map(([k, v]) => (
                <div key={k} className="grid gap-1 px-5 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                  <dt className="font-semibold text-heading">{k}</dt><dd>{v}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul> },
    { id: "consent", title: t("การให้และถอนความยินยอม", "Giving and withdrawing consent"),
      body: <>
        <p>{t("เมื่อเข้าเว็บไซต์ครั้งแรก เราจะถามความยินยอมก่อนใช้คุกกี้วิเคราะห์การใช้งาน หากคุณปฏิเสธ เว็บไซต์ยังใช้งานได้ครบทุกส่วน คุณเปลี่ยนการตั้งค่าได้ทุกเมื่อ เมื่อถอนความยินยอม เราจะลบคุกกี้ของ Google Analytics ออกจากเบราว์เซอร์",
          "On your first visit we ask for consent before using analytics cookies. If you decline, the whole site still works. You can change this at any time; when you withdraw consent we remove the Google Analytics cookies from your browser.")}</p>
        <CookieSettingsButton lang={lang} className="btn-ghost mt-6" />
      </> },
    { id: "more", title: t("ข้อมูลเพิ่มเติม", "More information"),
      body: <p>{t("ดูวิธีที่เราดูแลข้อมูลส่วนบุคคลได้ที่", "See how we handle personal data in our")}{" "}
        <Link href={href(lang, "/privacy-policy")} className="font-semibold text-accent underline">{t("นโยบายความเป็นส่วนตัว", "privacy policy")}</Link></p> },
  ];
}

export default function Policy({ lang, kind }: { lang: Lang; kind: Kind }) {
  const t = tr(lang);
  const p = pages[kind];
  const parts = kind === "privacy" ? privacyParts(lang) : cookieParts(lang);
  return (
    <>
      <PageHeader title={p[lang]} />
      <div className="container-x grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
        <SectionNav label={t("หัวข้อในหน้านี้", "On this page")} items={parts.map(({ id, title }) => ({ id, title }))} onMobile />
        <div>
          <p className="mb-10 rounded-lg border border-dashed border-line-strong p-5">
            <Todo>{t("ให้ฝ่ายกฎหมายตรวจและอนุมัติเนื้อหานโยบายก่อนเผยแพร่", "Legal review and approval before publishing")}</Todo>
          </p>
          <div className="divide-y divide-line">
            {parts.map((s, i) => (
              <section key={s.id} id={s.id} className="py-10 first:pt-0 last:pb-0">
                <h2 className="mb-5 flex gap-3 text-2xl font-bold text-heading sm:text-3xl">
                  <span className="text-accent">{i + 1}.</span>{s.title}
                </h2>
                <div className="text-lg leading-relaxed">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
