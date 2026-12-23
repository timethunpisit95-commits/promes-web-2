import Image from "next/image";

/**
 * กรอบภาพสถาปัตยกรรมในไฟล์ MDX
 * มีภาพแล้ว:  <Diagram src="/images/xxx.png" alt="คำอธิบายภาพ" width="1600" height="900" />
 * ยังไม่มีภาพ: <Diagram>[TODO: ...]</Diagram>
 */
export function Diagram({ src, alt = "", width = "1600", height = "900", children }: {
  src?: string; alt?: string; width?: string; height?: string; children?: React.ReactNode;
}) {
  if (src) {
    return (
      <Image src={src} alt={alt} width={Number(width)} height={Number(height)}
        sizes="(min-width: 1024px) 720px, 100vw" className="not-prose h-auto w-full rounded-2xl border border-line" />
    );
  }
  return (
    <div className="not-prose grid-bg grid aspect-video place-items-center rounded-2xl border border-dashed border-line-strong bg-card p-6 text-center">
      <div>{children}</div>
    </div>
  );
}
