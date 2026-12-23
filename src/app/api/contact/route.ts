import nodemailer from "nodemailer";
import { contactSchema, CONSENT_VERSION, intentLabels, topicLabels } from "@/lib/contact";

// กัน spam แบบง่าย: จำกัด 5 ครั้งต่อ 10 นาทีต่อ IP (ในหน่วยความจำของ instance)
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  return list.length > LIMIT;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "invalid_input" }, { status: 400 });
  const d = parsed.data;

  // บอทมักกรอก honeypot หรือส่งภายในไม่กี่วินาที: ตอบสำเร็จแต่ไม่ส่งอีเมล
  if (d.website || Date.now() - d.startedAt < 3000) return Response.json({ ok: true });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !CONTACT_TO || !CONTACT_FROM) {
    console.error("contact: SMTP is not configured");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  // บันทึก consent ตาม PDPA: ยินยอมเมื่อใด ฉบับข้อความใด จาก IP ใด
  const consent = {
    given: true,
    at: new Date().toISOString(),
    version: CONSENT_VERSION,
    ip,
    userAgent: req.headers.get("user-agent") ?? "",
  };

  const lines = [
    `ชื่อ: ${d.name}`,
    `หน่วยงาน: ${d.organization}`,
    `ตำแหน่ง: ${d.position}`,
    `อีเมล: ${d.email}`,
    `โทรศัพท์: ${d.phone}`,
    `ประเภทคำขอ: ${intentLabels[d.intent].th}`,
    `เรื่องที่สนใจ: ${topicLabels[d.topic].th}`,
    `ภาษาเว็บ: ${d.lang}`,
    "",
    d.message,
    "",
    "--- PDPA consent ---",
    JSON.stringify(consent, null, 2),
  ];

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 587),
    secure: Number(SMTP_PORT) === 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
  });

  try {
    await transport.sendMail({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: d.email,
      subject: `[promes.co.th] ${intentLabels[d.intent].th}: ${topicLabels[d.topic].th} — ${d.organization}`,
      text: lines.join("\n"),
    });
  } catch (err) {
    console.error("contact: send failed", err);
    return Response.json({ error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
