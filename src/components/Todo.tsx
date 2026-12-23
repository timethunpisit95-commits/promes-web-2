/** ข้อมูลที่ยังไม่มี — ใส่ [TODO: ...] ตาม brief ห้ามแต่งข้อมูลเอง */
export function Todo({ children }: { children: React.ReactNode }) {
  return <span className="todo">[TODO: {children}]</span>;
}

/** ข้อความจากไฟล์ MDX ที่อาจมี [TODO: ...] ให้แสดงเป็นแถบสีเหลืองเหมือนส่วนอื่น */
export function MarkTodos({ children }: { children?: string }) {
  return (children ?? "").split(/\[TODO:\s*([^\]]+)\]/g).map((x, i) => (i % 2 ? <Todo key={i}>{x}</Todo> : x));
}
