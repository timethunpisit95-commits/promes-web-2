# Promes website — รูปแบบที่ 2 (ทางการ สว่าง)

เนื้อหา โครงสร้าง และ framework เหมือน `promes-web` ต่างกันเฉพาะรูปแบบ สีและมุมทั้งหมดอยู่ใน `src/app/globals.css`

Next.js (App Router) + TypeScript + Tailwind CSS, static (SSG), เนื้อหาเป็น MDX ใน `content/`, ไทยที่ `/` และอังกฤษที่ `/en`

```bash
npm install
cp .env.example .env.local
npm run dev
```

- โครงสร้างหน้าและเนื้อหา: `docs/site-brief.md`
- ข้อมูลที่ยังขาด: `docs/content-todo.md`
- หน้าแต่ละหน้าเขียนครั้งเดียวใน `src/views/` แล้ว `src/app/(th)` กับ `src/app/(en)/en` เรียกใช้พร้อมระบุภาษา
