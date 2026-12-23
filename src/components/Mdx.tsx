import { MDXRemote } from "next-mdx-remote/rsc";
import { Diagram } from "./Diagram";
import { Todo } from "./Todo";

// แปลง [TODO: ...] ในไฟล์ MDX ให้แสดงเป็นแถบสีเหลืองเหมือนส่วนอื่นของเว็บ
const markTodos = (s: string) => s.replace(/\[TODO:\s*([^\]]+)\]/g, (_, x: string) => `<Todo>${x}</Todo>`);

export function Mdx({ source, large = false }: { source: string; large?: boolean }) {
  return (
    <div className={`prose max-w-3xl prose-headings:font-bold prose-a:text-accent ${large ? "prose-lg sm:prose-xl" : ""}`}>
      <MDXRemote source={markTodos(source)} components={{ Todo, Diagram }} />
    </div>
  );
}
