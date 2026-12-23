export function Section({
  id, title, intro, action, children, tone = "base",
}: {
  id?: string; title?: React.ReactNode; intro?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode; tone?: "base" | "soft";
}) {
  return (
    <section id={id} className={tone === "soft" ? "border-y border-line bg-surface py-16 sm:py-20" : "py-16 sm:py-20"}>
      <div className="container-x">
        {title && (
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <h2 className="text-2xl font-bold text-heading sm:text-4xl">{title}</h2>
            {action}
          </div>
        )}
        {intro && <p className="mt-3 max-w-3xl text-lg text-muted">{intro}</p>}
        <div className={title || intro ? "mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}

/** หัวข้ออยู่ซ้าย เนื้อหาอยู่ขวา (มือถือเรียงบนลงล่าง) วางใน <Section> */
export function SplitRow({ title, intro, children }: { title: React.ReactNode; intro?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
      <div>
        <h2 className="text-2xl font-bold text-heading sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 text-lg text-muted">{intro}</p>}
      </div>
      <div>{children}</div>
    </div>
  );
}

export function PageHeader({ title, intro, top, icon, actions }: {
  title: React.ReactNode; intro?: React.ReactNode; top?: React.ReactNode; icon?: React.ReactNode; actions?: React.ReactNode;
}) {
  return (
    <header className="grid-bg border-b border-line py-12 sm:py-16">
      <div className="container-x">
        {top}
        <div className="flex items-start gap-5 sm:gap-7">
          {icon}
          <div className="min-w-0">
            <h1 className="text-3xl font-bold leading-tight text-heading sm:text-5xl">{title}</h1>
            {intro && <p className="mt-4 max-w-3xl text-lg text-ink sm:text-xl">{intro}</p>}
          </div>
        </div>
        {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </header>
  );
}
