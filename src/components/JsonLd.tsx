import { site } from "@/lib/site";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: "AI Solution สำหรับหน่วยงานภาครัฐไทย ตั้งแต่ที่ปรึกษาจนถึงระบบใช้งานจริง บนแพลตฟอร์ม Dify",
    // [TODO: logo, telephone, email, address, sameAs (Facebook/LinkedIn)]
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
