# Governance & Risk — Board paper and control register

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Governance & Risk และใช้ visual world เฉพาะของ vertical นี้: folio paper / rule line / amber mark

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง

## Signature artifact

A control register built for review, ownership and repeatability.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ target / P1; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#f4f5f3` | boardroom white (2026-12-11: เดิม `#f2edde` ครีม ซ้ำกับ investment/legal) |
| `--color-surface` | `#e6e9e6` | panel |
| `--color-fg` | `#22292d` | ink 13.5:1 |
| `--color-fg-muted` | `#565d60` | 6.1:1 บนพื้น, 5.5:1 บน panel |
| `--color-accent` / `--color-focus` | `#a96824` | amber mark ใช้เป็นเส้นและ focus ring (3.3–3.8:1 ผ่านเกณฑ์ non-text 3:1) ห้ามใช้เป็นสีตัวอักษรเล็ก |
| `--color-border` | `#c3c8c6` | rule line |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / DejaVu Sans Mono แล้วต่อด้วย Noto Sans Thai | ป้าย mono ที่มีภาษาไทยจะแสดงด้วย Noto ไม่ตกไปใช้ฟอนต์ของ OS |

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี

Display heading เลิกใช้ tracking ติดลบกับข้อความไทยแล้ว และลดขนาดลงราว 7% เพื่อให้ความยาวบรรทัดใกล้ของเดิม

## Page structure

หน้าแรกเป็น board paper (`app/page.tsx`, สไตล์ใน `app/structure.css`)

- คอลัมน์ซ้าย: AGENDA (สารบัญ ลิงก์ไปวาระ 1–5 รวม `#offer` `#flow` `#readiness`), sticky บนจอกว้าง; จอแคบอยู่ใต้หัวเอกสาร
- หัวเอกสาร: `BOARD PAPER / REV`, promise (h1), thesis, ตาราง particulars สำหรับใคร / เริ่มจาก / สถานะ, CTA และลิงก์ service page
- วาระมีเลขใหญ่และเส้นขอบซ้าย: 1 problem, 2 offer (`#offer`: offerDetail, artifact เป็น `EXHIBIT A`, asset และ fit เป็นหมายเหตุ), 3 scope เป็น `RESOLUTION 3.1–3.4`, 4 FlowDiagram (`#flow`), 5 readiness (`#readiness`)
- Footer แบบปิดรายงานการประชุม: เส้นคู่ `END OF PAPER` แล้ว footer เดิม

## Identity (รอบ 2, 2026-12-11)

แยกออกจาก investment และ legal (เดิมกระดาษครีม + serif + เส้นบางเหมือนกัน): เว็บนี้เป็นห้องประชุมบอร์ด ไม่ใช่แฟ้มกระดาษ ไฟล์ `app/identity.css` (โหลดท้ายสุด) และ `components/identity.tsx`

- พื้นขาวอมเทาเย็น `#f4f5f3`, แถบหัวและ footer สีถ่าน `#293035` เต็มความกว้าง, คอลัมน์ AGENDA เป็นแผงสีถ่าน เลขวาระเป็นวงกลมอำพัน
- ตัวอักษร: หัวข้อใช้ Noto Sans Thai แบบแคบ (`font-stretch` 80–82%, ประกาศช่วง width 62.5–100% ใน `layout.tsx`) แทน serif
- โลโก้: โต๊ะประชุมมองจากด้านบน ที่นั่งประธานเป็นสีขาวบนแผ่นอำพัน (SVG)
- เมนู: แท็บมีเส้นแบ่งในแถบสีถ่าน; ปุ่มหลัก: แผ่นสีถ่านมีขอบซ้ายอำพัน (motion slip)
- หัวข้อ section: เลขวาระเป็นชิปสีถ่านขอบล่างอำพัน, h2 แบบแคบตัวหนามีแถบอำพันด้านบน
- EXHIBIT A: บอร์ดอยู่บนสุด รับรายงานจาก three lines of oversight (OPERATE / OVERSEE / ASSURE) ที่ป้อน control register ซึ่งแสดง scope เป็นชิป; ตกแต่งอย่างเดียว (`aria-hidden`) จอแคบซ่อนตัวอักษรใน SVG เพราะจะเล็กกว่า 12px
- OG card ยังใช้สีเดิมจาก `lib/site.ts` (ไม่ได้แก้ copy/metadata)
