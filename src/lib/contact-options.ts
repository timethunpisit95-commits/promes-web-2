// ตัวเลือกของฟอร์มติดต่อ แยกจาก contact.ts เพื่อไม่ให้ zod ถูกส่งไปที่เบราว์เซอร์
export const topics = ["solution", "dify", "product", "training", "other"] as const;

export const topicLabels: Record<(typeof topics)[number], { th: string; en: string }> = {
  solution: { th: "Solution ภาครัฐ", en: "Government solutions" },
  dify: { th: "Dify", en: "Dify" },
  product: { th: "Product", en: "Product" },
  training: { th: "อบรม", en: "Training" },
  other: { th: "อื่น ๆ", en: "Other" },
};

/** ประเภทคำขอ: มาจากปุ่ม "ขอคำปรึกษา" / "ขอ demo" (?intent=demo) */
export const intents = ["consult", "demo"] as const;
export const intentLabels: Record<(typeof intents)[number], { th: string; en: string }> = {
  consult: { th: "ขอคำปรึกษา", en: "Consultation" },
  demo: { th: "ขอ demo", en: "Demo request" },
};
