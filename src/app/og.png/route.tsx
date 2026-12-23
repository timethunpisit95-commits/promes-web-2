import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

// ภาพ Open Graph (1200x630) สร้างครั้งเดียวตอน build ใช้เป็นภาพตัวอย่างเวลาแชร์ลิงก์
// ใช้ข้อความอังกฤษเพราะฟอนต์เริ่มต้นของ next/og ไม่มีตัวอักษรไทย
// [TODO: เปลี่ยนเป็นภาพตามแบรนด์เมื่อได้โลโก้ต้นฉบับและ brand guideline]
export const dynamic = "force-static";

export function GET() {
  const icon = fs.readFileSync(path.join(process.cwd(), "public/images/brand/promes-icon.png")).toString("base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff", color: "#0e2e52" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "44px 80px", fontSize: 48, fontWeight: 700 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${icon}`} height={72} alt="" />
          Promes
        </div>
        <div style={{ height: 16, background: "#14406f" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 80px", background: "#eef4f9" }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.12, maxWidth: 980 }}>AI Solutions for Thai Government Agencies</div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#1b5e9b" }}>From consulting to production, built on Dify</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
