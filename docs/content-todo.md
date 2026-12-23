# รายการข้อมูลที่ยังขาด (content TODO)

บนเว็บ ข้อมูลที่ยังไม่มีแสดงเป็นแถบสีเหลือง `[TODO: ...]` ค้นหาทั้งหมดได้ด้วย:

```bash
grep -rn "TODO" src content
```

## ข้อมูลที่ต้องได้จากทีม Promes (ตาม brief)

- [ ] ชื่อหน่วยงานลูกค้าและโลโก้ที่ได้รับอนุญาตให้เผยแพร่ — `TrustBar`, หน้าผลงาน
- [ ] Case study ภาครัฐอย่างน้อย 3 เรื่อง: โจทย์ สิ่งที่ทำ ผลลัพธ์ — `content/case-studies/{th,en}/case-study-*.mdx` (ใส่ `solution:` เป็น slug ของ solution เพื่อให้ขึ้นใน "ผลงานที่เกี่ยวข้อง" และตัวกรอง)
- [ ] ตัวเลขสรุป: จำนวนโครงการ จำนวนหน่วยงาน ปีที่ก่อตั้ง จำนวนบุคลากร — `src/views/Home.tsx`
- [ ] เอกสารหรือโลโก้ยืนยันสถานะตัวแทน Dify และถ้อยคำที่ Dify อนุญาตให้ใช้ — `src/views/Dify.tsx`, `TrustBar`
- [ ] รายการ product ของ Tree(3) ที่จะแสดง พร้อมคำอธิบายและภาพ — `src/views/Products.tsx`, `Home.tsx`
- [ ] สถานะของ product เดิม 5 ตัวบนเว็บ Promes (Big Data Solution, News Clipping, Conversation Summarizer, Q/A.AI Overdoc, Fuse) — ยังไม่แสดงบนเว็บจนกว่าจะตัดสินใจ
- [ ] ใบรับรอง ISO ฉบับปัจจุบัน และ company profile เป็น PDF — วางไฟล์ใน `public/files/` แล้วลิงก์ใน `src/views/Government.tsx`
- [ ] ประวัติย่อและภาพผู้บริหาร 3 ท่าน — `src/views/About.tsx`
- [ ] เบอร์โทรศัพท์และอีเมลกลางของ Promes — `Footer`, `Contact`, JSON-LD (`src/components/JsonLd.tsx`)
- [ ] โลโก้ สี และฟอนต์ของแบรนด์ (brand guideline) — design token ใน `src/app/globals.css`, โลโก้ใน `Header`

## ข้อมูลอื่นที่หน้าเว็บต้องใช้แต่ brief ยังไม่มี

- [ ] ที่อยู่สำนักงาน แผนที่ Facebook LinkedIn — `Footer`, `About`, `Contact`
- [ ] เนื้อหาแต่ละ solution (ปัญหา, สิ่งที่ระบบทำได้, ภาพสถาปัตยกรรม, ขอบเขตงาน, ความปลอดภัย) — `content/solutions/` ต้องยืนยันกับทีมก่อนเขียน
- [ ] ประวัติและพันธกิจ, พันธมิตรเทคโนโลยีอื่นนอกจาก Dify — `About`
- [ ] ข้อมูลนิติบุคคลและคุณสมบัติผู้เสนอราคา, แนวทางความปลอดภัย/PDPA/ที่ตั้งข้อมูล — `Government`
- [ ] ตัวอย่างการใช้งาน, template, FAQ และรายละเอียด license (Community / Enterprise / on-premise) ของ Dify — `Dify`
- [ ] ให้ทีมยืนยันคำอธิบาย "Dify คืออะไร" และ LLMOps / Workflow / RAG / Agent (Claude เรียบเรียงจากเอกสารทางการของ Dify) — `src/views/Dify.tsx`, `src/components/DifyParts.tsx`
- [ ] ขออนุญาต/ยืนยันกับ Dify เรื่องการใช้โลโก้บนเว็บ (โลโก้จาก GitHub ทางการ langgenius/dify) — `public/images/partners/dify.svg` ใช้ในหน้า `About`
- [ ] ให้ทีมยืนยันรายละเอียดบริการรอบ Dify 5 อย่าง (Claude ร่างให้ brief มีแค่ชื่อบริการ) และเติมช่องทาง/เวลา support, ขอบเขต/ระยะเวลา MA — `src/components/DifyServices.tsx`
- [ ] ให้ทีมยืนยันคำอธิบาย "เหตุผลที่เหมาะกับภาครัฐ" 3 ข้อ (Claude ร่างให้ ไม่ได้มาจาก brief) — `src/views/Dify.tsx`
- [x] กิจกรรม 13 รายการจากหน้า Activity เดิม ย้ายแล้ว: 11 รายการใน `content/news/{th,en}/`, กิจกรรมภายใน 2 รายการใน `content/careers/{th,en}/` (ภาษาไทยแปลจากต้นฉบับภาษาอังกฤษ ควรให้ทีมตรวจ)
- [ ] ภาพกิจกรรมทั้ง 13 รายการ — รอภาพที่ทีมอนุญาตให้ใช้ (ภาพจากเว็บเดิมเอาออกแล้วตามที่แจ้ง) วางไฟล์ใน `public/images/news/` แล้วใส่ `cover:`, `coverAlt:`, `coverRatio:` และ `gallery:` ในแต่ละไฟล์
- [ ] ให้ทีมตรวจรายละเอียดในข่าวทั้ง 11 รายการ: ส่วนเสริม (หัวข้อบรรยาย บูธ ผู้จัด) Claude เรียบเรียงจากสิ่งที่เห็นในภาพบนเว็บเดิม
- [ ] วันที่และสถานที่ของข่าวที่ยังไม่มี — ใส่ใน `date:` (YYYY-MM-DD) และ `place:`
  - AIEAT Meetup #2 = 14 มี.ค. 2568 มาจากโปสเตอร์งาน
  - Intel AI Summit = 28 พ.ค. 2567 มาจากเว็บ Intel และ Gorilla Technology ให้ทีมยืนยัน
  - AI Thailand Forum 2024 แหล่งข่าวขัดกัน (25 หรือ 28 ต.ค. 2567) จึงยังเว้นไว้
  - Jaymart: สไลด์ในภาพลงวันที่ 11 พ.ย. 2566 ให้ทีมยืนยันว่าเป็นวันจัดงานหรือไม่
- [ ] วัฒนธรรมทีม ตำแหน่งที่เปิดรับ วิธีสมัคร — `Careers`
- [ ] เนื้อหานโยบายความเป็นส่วนตัว (PDPA) และนโยบายคุกกี้ — `Policy`
- [ ] ตั้งค่า SMTP และอีเมลทีมขายใน `.env` (ดู `.env.example`)

## ประเด็นที่ผู้บริหารต้องตัดสินใจ (จาก brief)

- [ ] ถ้อยคำสิทธิ์ตัวแทน Dify: Promes (ไทย) หรือ Tree(3) (Southeast Asia) — เว็บตอนนี้ใช้ "Promes เป็นตัวแทน Dify แต่เพียงผู้เดียวในประเทศไทย" ตาม brief
- [ ] หน้า Dify หลักอยู่ที่ promes.co.th หรือลิงก์ไป tree3.asia
- [ ] Product เดิม 5 ตัว: คงไว้ ย้ายไป Tree(3) หรือเลิกแสดง
- [ ] หน่วยงานรัฐใดอนุญาตให้ใช้ชื่อ โลโก้ และรายละเอียดโครงการ
- [ ] เปิดตัวสองภาษาพร้อมกัน หรือไทยก่อน
- [ ] ใช้โลโก้และสีเดิม หรือปรับใหม่

## ขั้นที่ 7: ฟอร์มติดต่อ นโยบาย และคุกกี้
- [ ] ให้ฝ่ายกฎหมายตรวจและอนุมัตินโยบายความเป็นส่วนตัวและนโยบายคุกกี้ (Claude เขียนเฉพาะสิ่งที่เว็บทำจริงและสิทธิตาม PDPA) — `src/views/Policy.tsx`
- [ ] ข้อมูลผู้ควบคุมข้อมูล, ระยะเวลาเก็บข้อมูล, ผู้รับข้อมูล/การส่งไปต่างประเทศ, ช่องทางติดต่อ DPO, วันที่นโยบายมีผล
- [ ] เมื่ออนุมัติข้อความยินยอมแล้ว เปลี่ยน `CONSENT_VERSION` ใน `src/lib/contact.ts` จาก `2026-12-draft` เป็นวันที่ฉบับจริง
- [ ] ค่า SMTP และอีเมลทีมขาย (`SMTP_*`, `CONTACT_FROM`, `CONTACT_TO` ใน `.env`) — ถ้ายังไม่ตั้ง ฟอร์มจะแจ้งว่าส่งไม่สำเร็จ
- [ ] Google Analytics ID (`NEXT_PUBLIC_GA_ID`) ถ้าต้องการเก็บสถิติ

## ขั้นที่ 8: SEO, accessibility, performance
- [ ] ภาพ Open Graph (`src/app/og.png/route.tsx`) และไอคอนแท็บ (`src/app/icon.png`, `apple-icon.png`) ใช้รูปเปลวไฟที่ตัดจากเว็บเดิม — เปลี่ยนเมื่อได้ไฟล์โลโก้ต้นฉบับ/brand guideline
- [ ] ยืนยันสิทธิ์ใช้โลโก้ Promes (จากเว็บเดิม) และ Tree(3) (จาก tree3.asia) ก่อนเผยแพร่
- [ ] JSON-LD Organization (`src/components/JsonLd.tsx`): logo, telephone, email, address, sameAs (Facebook/LinkedIn)
- [ ] เมื่อได้ภาพกิจกรรม ให้ใช้ `next/image` พร้อมข้อความ alt ที่บรรยายภาพ
- [ ] วัดคะแนน Lighthouse (มือถือ) บนเว็บจริงหลัง deploy — ยังไม่ได้รันเพราะต้องติดตั้งเครื่องมือเพิ่ม (วัดเองแล้วบนเครื่อง: JS ~150 KB, ฟอนต์ 63 KB, CLS 0)

## ภาพเปิดหน้าแรก
- [ ] ภาพเครื่องประมวลผล AI (`public/images/home/hero-wide.webp`, `hero-tall.webp`) สร้างขึ้นเองด้วย `docs/hero-render/ai-machine.cpp` — เปลี่ยนได้เมื่อมีภาพของบริษัท
