"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * วางแถบเมนูให้ถูกที่: หน้าแรกวางเองใต้ภาพเปิด (ดู views/Home) หน้าอื่นวางก่อนเนื้อหา
 * และจำทิศการเลื่อนไว้ที่ <html data-profile> เพื่อซ่อน/แสดงแถบโปรไฟล์
 */
export function PageFrame({ menu, children }: { menu: React.ReactNode; children: React.ReactNode }) {
  const path = usePathname();
  const home = path === "/" || path === "/en";

  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    const show = (v: boolean) => { root.dataset.profile = v ? "shown" : "hidden"; };
    show(true);
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 64) show(true);
      else if (Math.abs(y - last) < 6) return; // กันกระพริบจากการเลื่อนนิดเดียว
      else show(y < last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  if (home) return children;
  return <>{menu}<main id="main">{children}</main></>;
}
