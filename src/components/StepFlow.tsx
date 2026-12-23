"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * สั่งให้แถบขั้นตอนไล่สีหนึ่งรอบเมื่อเลื่อนมาเห็น แล้วค้างสีไว้
 * พอเลื่อนพ้นจอจะตั้งต้นใหม่ เพื่อให้ไล่สีอีกครั้งตอนเลื่อนกลับมา
 * ถ้า JavaScript ไม่ทำงาน แถบจะแสดงสีครบตามปกติ
 */
export function StepFlow({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.dataset.flow = "wait";
      else if (e.intersectionRatio >= 0.6) el.dataset.flow = "play";
    }, { threshold: [0, 0.6], rootMargin: "-72px 0px 0px 0px" }); // 72px = แถบเมนูที่ล็อกอยู่บนจอ
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
