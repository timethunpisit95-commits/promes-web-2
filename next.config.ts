import type { NextConfig } from "next";

// 301 จาก URL เว็บเดิม (ตาม brief)
const legacy: [string, string][] = [
  ["/about-us", "/about"],
  ["/product", "/products"],
  ["/service-1", "/services"],
  ["/activity", "/news"],
  ["/contact-us", "/contact"],
  ["/join-us", "/careers"],
];

const config: NextConfig = {
  images: { qualities: [75, 90] },
  agentRules: false, // ไม่ให้ Next สร้าง AGENTS.md เอง
  experimental: { agentUpgrade: false },
  async redirects() {
    return legacy.map(([source, destination]) => ({ source, destination, statusCode: 301 as const }));
  },
};

export default config;
