import "../globals.css";
import type { Metadata, Viewport } from "next";
import { plex } from "@/lib/fonts";
import { site } from "@/lib/site";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Promes", template: "%s | Promes" },
  description: "AI Solution สำหรับหน่วยงานภาครัฐไทย ตั้งแต่ที่ปรึกษาจนถึงระบบใช้งานจริง บนแพลตฟอร์ม Dify",
  applicationName: "Promes",
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={plex.variable}>
      <body>
        <Shell lang="th">{children}</Shell>
      </body>
    </html>
  );
}
