/** ตัวเลขสรุป ใช้บนแถบสีกรมท่า */
export function StatBlock({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="order-2 text-lg text-footer-ink">{label}</dt>
      <dd className="text-4xl font-bold text-white sm:text-5xl">{value}</dd>
    </div>
  );
}
