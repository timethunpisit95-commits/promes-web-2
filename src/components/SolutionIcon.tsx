import { IconTile } from "./IconTile";

/** ไอคอนของแต่ละ solution ผูกกับ slug เพื่อให้แยกการ์ดออกได้เร็ว */
const paths: Record<string, string> = {
  "ai-chatbot-knowledge-management": "M4 5h16v11H9l-5 4V5zM8 9h8M8 12h5",
  "document-ai": "M14 3H6v18h12V7l-4-4zM14 3v4h4M9 12h6M9 16h6",
  "meeting-call-center-analytics": "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  "news-research-intelligence": "M4 5h13v14H6a2 2 0 0 1-2-2V5zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 12h7M7 15h4",
  "data-platform-dashboard": "M4 20h16M7 16v-5M12 16V5M17 16V9",
  "ai-infrastructure": "M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4",
};

export function SolutionIcon({ slug, large }: { slug: string; large?: boolean }) {
  const d = paths[slug];
  return d ? <IconTile d={d} large={large} /> : null;
}
