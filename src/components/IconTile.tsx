/** ไอคอนเส้นในกรอบสี่เหลี่ยม ใช้ร่วมกันทั้งเว็บ (d = path ขนาด 24×24, flush = ไม่เว้นระยะด้านล่าง) */
export function IconTile({ d, large = false, flush = false }: { d: string; large?: boolean; flush?: boolean }) {
  return (
    <span aria-hidden className={large
      ? "grid size-14 shrink-0 place-items-center rounded-lg bg-brand text-white sm:size-18"
      : `${flush ? "" : "mb-4"} grid size-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-accent`}>
      <svg viewBox="0 0 24 24" className={large ? "size-7 sm:size-9" : "size-6"} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}
