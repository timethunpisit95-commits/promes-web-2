import { z } from "zod";
import { intents, topics } from "./contact-options";

export { intentLabels, intents, topicLabels, topics } from "./contact-options";

/** เวอร์ชันของข้อความยินยอม PDPA ที่แสดงในฟอร์ม เก็บไว้คู่กับ consent ทุกครั้ง */
export const CONSENT_VERSION = "2026-12-draft";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  organization: z.string().trim().min(1).max(200),
  position: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).regex(/^[0-9+\-\s()]*$/).optional().default(""),
  topic: z.enum(topics),
  intent: z.enum(intents).optional().default("consult"),
  message: z.string().trim().min(1).max(5000),
  consent: z.literal(true),
  lang: z.enum(["th", "en"]),
  /** honeypot: ต้องว่างเสมอ */
  website: z.string().max(500).optional().default(""),
  /** เวลาที่เปิดฟอร์ม (ms) ใช้กันบอทที่ส่งเร็วผิดปกติ */
  startedAt: z.number().int(),
});

export type ContactInput = z.infer<typeof contactSchema>;
