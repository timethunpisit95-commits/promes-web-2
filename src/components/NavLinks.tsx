"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Item = { href: string; label: string };

function useCurrent() {
  const path = usePathname() || "/";
  return (href: string) => path === href || path.startsWith(`${href}/`);
}

export function DesktopNav({ items, label }: { items: Item[]; label: string }) {
  const current = useCurrent();
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="-ml-4 flex xl:-ml-5 items-center">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              aria-current={current(i.href) ? "page" : undefined}
              className="flex h-18 items-center px-4 text-lg font-semibold xl:px-5 -outline-offset-4! hover:bg-brand-dark aria-[current=page]:bg-bg aria-[current=page]:text-brand aria-[current=page]:outline-accent!"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function MobileNav({ items, label, button }: { items: Item[]; label: string; button: string }) {
  const current = useCurrent();
  const path = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);
  const [up, setUp] = useState(false); // แถบเมนูอยู่ครึ่งล่างของจอ (หน้าแรก) ให้เปิดรายการขึ้นด้านบน

  const close = () => { if (ref.current) ref.current.open = false; };
  useEffect(close, [path]);

  // ปิดเมนูเมื่อกด Escape หรือแตะนอกเมนู
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !ref.current?.open) return;
      close();
      ref.current.querySelector("summary")?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <details ref={ref} className="relative lg:hidden"
      onToggle={(e) => e.currentTarget.open && setUp(e.currentTarget.getBoundingClientRect().top > innerHeight / 2)}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center rounded-md border border-white px-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
        {button}
      </summary>
      <nav aria-label={label}>
        <ul className={`absolute left-0 w-64 rounded-xl border border-line-strong bg-card p-2 text-ink shadow-lg ${up ? "bottom-full mb-2" : "mt-2"}`}>
          {items.map((i) => (
            <li key={i.href}>
              <Link
                href={i.href}
                onClick={close}
                aria-current={current(i.href) ? "page" : undefined}
                className="block rounded-md px-4 py-3 text-lg font-semibold outline-accent! hover:bg-surface aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand"
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
