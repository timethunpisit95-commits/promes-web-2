"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { href, tr, type Lang } from "@/lib/i18n";
import { intentLabels, intents, topicLabels, topics } from "@/lib/contact-options";

type Status = "idle" | "sending" | "sent" | "error";
type Intent = (typeof intents)[number];
type Field = "name" | "organization" | "email" | "phone" | "message" | "consent";

export function ContactForm({ lang, defaultTopic }: { lang: Lang; defaultTopic?: (typeof topics)[number] }) {
  const t = tr(lang);
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const [topic, setTopic] = useState<string>(defaultTopic ?? "solution");
  const [intent, setIntent] = useState<Intent>("consult");
  const [invalid, setInvalid] = useState<Partial<Record<Field, string>>>({});
  const startedAt = useRef(Date.now());
  const doneRef = useRef<HTMLDivElement>(null);

  // หลังส่งสำเร็จ เลื่อนไปที่กล่องยืนยันและย้ายโฟกัสไปที่นั่น (ผู้ใช้โปรแกรมอ่านหน้าจอได้ยินด้วย)
  useEffect(() => {
    if (status !== "sent" || !doneRef.current) return;
    doneRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    doneRef.current.focus({ preventScroll: true });
  }, [status]);

  // รองรับลิงก์จากปุ่มต่าง ๆ เช่น /contact?topic=dify และ /contact?intent=demo
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const tp = q.get("topic");
    if (tp && (topics as readonly string[]).includes(tp)) setTopic(tp);
    const it = q.get("intent");
    if (it && (intents as readonly string[]).includes(it)) setIntent(it as Intent);
  }, []);

  const messages: Record<Field, string> = {
    name: t("กรุณากรอกชื่อ-นามสกุล", "Please enter your full name"),
    organization: t("กรุณากรอกชื่อหน่วยงาน", "Please enter your organization"),
    email: t("กรุณากรอกอีเมลให้ถูกต้อง", "Please enter a valid email address"),
    phone: t("เบอร์โทรศัพท์ใช้ได้เฉพาะตัวเลข เว้นวรรค + - ( )", "Phone may contain only digits, spaces, + - ( )"),
    message: t("กรุณากรอกข้อความ", "Please enter a message"),
    consent: t("กรุณายินยอมให้เก็บข้อมูลเพื่อให้เราติดต่อกลับได้", "Please give consent so we can contact you"),
  };

  function validate(form: HTMLFormElement) {
    const next: Partial<Record<Field, string>> = {};
    (Object.keys(messages) as Field[]).forEach((f) => {
      const el = form.elements.namedItem(f) as HTMLInputElement | null;
      if (el && !el.checkValidity()) next[f] = messages[f];
    });
    setInvalid(next);
    const first = Object.keys(next)[0];
    if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
    return !first;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validate(form)) return;
    const fd = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          organization: fd.get("organization"),
          position: fd.get("position"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          topic: fd.get("topic"),
          intent,
          message: fd.get("message"),
          consent: fd.get("consent") === "on",
          website: fd.get("website"),
          lang,
          startedAt: startedAt.current,
        }),
      });
      if (!res.ok) {
        setErrorText(
          res.status === 429
            ? t("ส่งข้อความหลายครั้งเกินไป กรุณารอสักครู่แล้วลองใหม่", "Too many messages. Please wait a few minutes and try again.")
            : res.status === 400
              ? t("ข้อมูลบางช่องไม่ถูกต้อง กรุณาตรวจแล้วลองอีกครั้ง", "Some fields are invalid. Please check and try again.")
              : t("ระบบส่งข้อความขัดข้อง กรุณาลองใหม่ภายหลัง", "We could not send your message. Please try again later."),
        );
        setStatus("error");
        return;
      }
      setStatus("sent");
      form.reset();
    } catch {
      setErrorText(t("เชื่อมต่อไม่ได้ กรุณาตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง", "Connection failed. Please check your internet and try again."));
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-2xl border border-brand bg-brand-soft p-8 outline-none">
        <svg aria-hidden viewBox="0 0 24 24" className="size-10 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" />
        </svg>
        <p className="mt-4 text-xl font-bold text-heading">{t("ได้รับข้อความแล้ว", "Message received")}</p>
        <p className="mt-2 text-muted">{t("ทีมงานจะติดต่อกลับทางอีเมลหรือโทรศัพท์ที่ให้ไว้โดยเร็ว", "Our team will get back to you by email or phone shortly.")}</p>
        <button type="button" onClick={() => { startedAt.current = Date.now(); setStatus("idle"); }} className="btn-ghost mt-6">
          {t("ส่งข้อความอีกครั้ง", "Send another message")}
        </button>
      </div>
    );
  }

  const field = "mt-2 block min-h-12 w-full rounded-lg border bg-bg px-4 py-2.5 text-base font-normal text-ink aria-invalid:border-red-700";
  const err = (f: Field) =>
    invalid[f] ? <span id={`cf-${f}-err`} className="mt-1 block text-sm font-normal text-red-700">{invalid[f]}</span> : null;
  const a11y = (f: Field) => ({
    "aria-invalid": invalid[f] ? true : undefined,
    "aria-describedby": invalid[f] ? `cf-${f}-err` : undefined,
    onInput: () => invalid[f] && setInvalid((s) => ({ ...s, [f]: undefined })),
  });
  const border = (f: Field) => `${field} ${invalid[f] ? "border-red-700" : "border-line-strong"}`;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 text-heading sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="font-semibold">{t("ต้องการ", "I'd like")}</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {intents.map((k) => (
            <label key={k} className="grid min-h-13 cursor-pointer place-items-center rounded-lg border border-line-strong px-4 py-2 text-center font-semibold text-ink transition-colors hover:border-brand hover:text-brand has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
              <input type="radio" name="intent" value={k} checked={intent === k} onChange={() => setIntent(k)} className="sr-only" />
              {intentLabels[k][lang]}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="font-semibold">{t("ชื่อ-นามสกุล", "Full name")} *
        <input id="cf-name" name="name" required maxLength={120} autoComplete="name" className={border("name")} {...a11y("name")} />
        {err("name")}
      </label>
      <label className="font-semibold">{t("หน่วยงาน", "Organization")} *
        <input id="cf-org" name="organization" required maxLength={200} autoComplete="organization" className={border("organization")} {...a11y("organization")} />
        {err("organization")}
      </label>
      <label className="font-semibold">{t("ตำแหน่ง", "Position")}
        <input id="cf-position" name="position" maxLength={120} autoComplete="organization-title" className={`${field} border-line-strong`} />
      </label>
      <label className="font-semibold">{t("อีเมล", "Email")} *
        <input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" className={border("email")} {...a11y("email")} />
        {err("email")}
      </label>
      <label className="font-semibold">{t("โทรศัพท์", "Phone")}
        <input id="cf-phone" name="phone" type="tel" maxLength={40} pattern="[0-9+\-\s()]*" autoComplete="tel" className={border("phone")} {...a11y("phone")} />
        {err("phone")}
      </label>
      <label className="font-semibold">{t("เรื่องที่สนใจ", "Topic")} *
        <select id="cf-topic" name="topic" required value={topic} onChange={(e) => setTopic(e.target.value)} className={`${field} border-line-strong`}>
          {topics.map((k) => <option key={k} value={k}>{topicLabels[k][lang]}</option>)}
        </select>
      </label>
      <label className="font-semibold sm:col-span-2">{t("ข้อความ", "Message")} *
        <textarea id="cf-message" name="message" required maxLength={5000} rows={6} className={border("message")} {...a11y("message")} />
        {err("message")}
      </label>
      {/* honeypot กัน spam: ผู้ใช้จริงมองไม่เห็นช่องนี้ */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="rounded-lg border border-line bg-surface p-5 text-ink sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3">
          <input id="cf-consent" name="consent" type="checkbox" required className="mt-1 size-5 shrink-0 accent-brand" {...a11y("consent")} />
          <span>
            {t("ข้าพเจ้ายินยอมให้ Promes เก็บและใช้ข้อมูลส่วนบุคคลข้างต้นเพื่อติดต่อกลับตาม",
               "I consent to Promes collecting and using the personal data above to contact me, as described in the")}{" "}
            <Link href={href(lang, "/privacy-policy")} className="font-semibold text-accent underline">
              {t("นโยบายความเป็นส่วนตัว", "privacy policy")}
            </Link> *
          </span>
        </label>
        {err("consent")}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-primary min-h-13 px-8 text-lg disabled:opacity-60 max-sm:w-full">
          {status === "sending" ? t("กำลังส่ง…", "Sending…") : t("ส่งข้อความ", "Send message")}
        </button>
        <p className="mt-3 text-sm text-muted">* {t("จำเป็นต้องกรอก", "Required")}</p>
        {status === "error" && <p role="alert" className="mt-3 text-red-700">{errorText}</p>}
      </div>
    </form>
  );
}
