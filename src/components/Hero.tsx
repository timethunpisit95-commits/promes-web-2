import { getImageProps } from "next/image";
import Link from "next/link";
import tall from "../../public/images/home/hero-tall.webp";
import wide from "../../public/images/home/hero-wide.webp";

/** ส่วนเปิดหน้าแรก: ภาพเอกสารเข้าเครื่อง AI แล้วออกมาเป็น dashboard และแชทเป็นพื้นหลัง (สร้างด้วย docs/hero-render/ai-machine.cpp) */
export function Hero({
  eyebrow, title, subtitle, primary, secondary,
}: {
  eyebrow?: string; title: string; subtitle: string;
  primary: { label: string; href: string }; secondary: { label: string; href: string };
}) {
  const common = { alt: "", sizes: "100vw", quality: 90 } as const;
  const { props: { srcSet: wideSet } } = getImageProps({ ...common, src: wide });
  const { props: { srcSet: tallSet, ...img } } = getImageProps({ ...common, src: tall, fetchPriority: "high", loading: "eager" });
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-surface">
      <picture>
        <source media="(min-width: 768px)" srcSet={wideSet} sizes="100vw" />
        <source srcSet={tallSet} sizes="100vw" />
        <img {...img} decoding="sync" className="absolute inset-0 -z-10 size-full origin-top object-cover max-md:scale-106 object-bottom md:object-[45%_50%] lg:object-[80%_50%]" />
      </picture>
      {/* สูงเกือบเต็มจอ เหลือที่ให้แถบเมนูใต้ภาพและขอบส่วนถัดไป */}
      <div className="container-x flex min-h-[max(33.5rem,140vw)] flex-col pt-8 md:min-h-[clamp(30rem,100svh-15.5rem,36rem)] lg:min-h-[clamp(30rem,min(100svh-15.5rem,56vw),54rem)] md:justify-center md:py-12">
        <div className="md:max-w-[22rem] xl:max-w-[25rem] 2xl:max-w-[27rem]">
          {eyebrow && <p className="mb-3 font-semibold text-brand">{eyebrow}</p>}
          <h1 id="hero-title" className="text-4xl font-bold leading-tight text-heading xl:text-[2.75rem] xl:leading-[1.25] 2xl:text-5xl 2xl:leading-[1.2]">{title}</h1>
          <p className="mt-4 text-balance text-lg text-ink xl:text-xl">{subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Link href={primary.href} className="btn-primary">{primary.label}</Link>
            <Link href={secondary.href} className="btn-ghost">{secondary.label}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
