import { IBM_Plex_Sans_Thai } from "next/font/google";

// next/font ดาวน์โหลดฟอนต์ตอน build แล้ว self-host จากโดเมนของเว็บเอง
export const plex = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-plex",
});
