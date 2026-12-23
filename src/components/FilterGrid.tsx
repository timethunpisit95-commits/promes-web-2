"use client";
import { useState } from "react";

export type FilterItem = { id: string; values: Record<string, string>; card: React.ReactNode };
export type FilterDef = { key: string; label: string; options: { value: string; label: string }[] };

/**
 * กรองรายการตามเงื่อนไข
 * control "select" = ช่องเลือก (ใช้หลายเงื่อนไขพร้อมกันได้) / "buttons" = ปุ่มหมวด
 */
export function FilterGrid({ items, filters, allLabel, emptyLabel, countUnit, control = "select" }: {
  items: FilterItem[]; filters: FilterDef[]; allLabel: string; emptyLabel: string; countUnit: string; control?: "select" | "buttons";
}) {
  const [sel, setSel] = useState<Record<string, string>>({});
  const shown = items.filter((i) => filters.every((f) => !sel[f.key] || i.values[f.key] === sel[f.key]));
  const buttons = control === "buttons";
  return (
    <div>
      <div className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-5 ${buttons ? "" : "rounded-lg border border-line bg-surface p-5 sm:p-6"}`}>
        <div className="flex min-w-0 flex-wrap gap-4 max-sm:w-full">
          {filters.map((f) => buttons ? (
            <div key={f.key} role="group" aria-label={f.label} className="flex flex-wrap gap-2">
              {[{ value: "", label: allLabel }, ...f.options].map((o) => (
                <button key={o.value} type="button" aria-pressed={(sel[f.key] ?? "") === o.value} onClick={() => setSel({ ...sel, [f.key]: o.value })}
                  className="min-h-11 rounded-lg border border-line-strong bg-card px-4 font-semibold text-ink transition-colors hover:border-brand hover:text-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white">
                  {o.label}
                </button>
              ))}
            </div>
          ) : (
            <label key={f.key} className="flex w-full min-w-0 flex-col gap-1.5 font-semibold text-heading sm:w-auto">
              {f.label}
              <select
                className="min-h-12 w-full max-w-full rounded-lg border border-line-strong bg-card px-3 text-base font-normal text-ink sm:w-auto sm:min-w-56 sm:max-w-xs"
                value={sel[f.key] ?? ""}
                onChange={(e) => setSel({ ...sel, [f.key]: e.target.value })}
              >
                <option value="">{allLabel}</option>
                {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          ))}
        </div>
        <p role="status" className="text-muted">{shown.length} {countUnit}</p>
      </div>
      {shown.length > 0 && (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((i) => <li key={i.id}>{i.card}</li>)}
        </ul>
      )}
      {shown.length === 0 && <p className="mt-6 rounded-lg border border-line bg-surface p-8 text-center text-ink">{emptyLabel}</p>}
    </div>
  );
}
