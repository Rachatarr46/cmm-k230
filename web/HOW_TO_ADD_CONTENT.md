# วิธีการเพิ่มข้อมูลในเว็บ K230 Board

## โครงสร้างโฟลเดอร์

```
web/
├── app/
│   ├── components/       # Components ที่ใช้ร่วมกัน (Header, Footer)
│   ├── page.tsx         # หน้าหลัก (/)
│   ├── specs/           # หน้า specifications (/specs)
│   ├── features/        # หน้า features (/features)
│   └── docs/            # หน้า documentation (/docs)
└── public/              # ไฟล์ static (รูปภาพ, PDF, ฯลฯ)
```

## วิธีเริ่มต้นเว็บ

```bash
cd web
npm run dev
```

แล้วเปิด browser ไปที่ http://localhost:3000

## วิธีเพิ่มข้อมูล

### 1. แก้ไขหน้าหลัก
แก้ไขไฟล์ `app/page.tsx` เพื่อเปลี่ยนข้อมูลหน้าแรก

### 2. เพิ่มข้อมูล Specifications
แก้ไขไฟล์ `app/specs/page.tsx` เพิ่ม specs จาก PDF

### 3. เพิ่มข้อมูล Features
แก้ไขไฟล์ `app/features/page.tsx` เพิ่ม features ต่างๆ

### 4. เพิ่มรูปภาพ
วางรูปภาพในโฟลเดอร์ `public/` แล้วเรียกใช้:
```tsx
<Image src="/filename.jpg" alt="Description" width={500} height={300} />
```

## วิธีติดตั้ง shadcn/ui (ถ้าต้องการ)

```bash
cd web
npx shadcn@latest init
npx shadcn@latest add button
npx shadcn@latest add card
# เพิ่ม components อื่นๆ ตามต้องการ
```

## วิธีเพิ่มภาษาไทย/อังกฤษ

ถ้าต้องการระบบ 2 ภาษา แนะนำใช้:
- next-intl
- หรือสร้าง condition เช็คภาษาเอง

## Deploy ไป GitHub Pages

ติดตั้ง dependency:
```bash
npm install --save-dev next-gh-pages
```

แก้ `next.config.ts`:
```ts
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};
```

Deploy:
```bash
npm run deploy
```
