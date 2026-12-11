# eBook Craft 4.3.5

โปรเจกต์ React/TypeScript ที่กู้จากไฟล์ของ EpubCraft เวอร์ชันเว็บที่เผยแพร่แล้ว

## เปิดโปรเจกต์

ใช้ Node.js 22 ขึ้นไป แล้วรันจากโฟลเดอร์ `ePub`

```powershell
npm.cmd ci
npm.cmd run dev
```

เปิด `http://127.0.0.1:4174/` เมื่อบันทึกไฟล์ใน `src/` ตัวบิลด์จะทำงานอีกครั้ง จากนั้นรีเฟรชเบราว์เซอร์เพื่อดูการเปลี่ยนแปลง

## สร้างไฟล์สำหรับนำไปใช้งาน

```powershell
npm.cmd run build
npm.cmd run preview
```

ผลบิลด์อยู่ใน `dist/` และใช้กับ static hosting ที่รากของโดเมนได้ คำสั่ง `preview` ให้ทดสอบผลบิลด์ล่าสุดที่พอร์ต 4174

## ตำแหน่งสำหรับแก้ไข

| ไฟล์ | หน้าที่ |
| --- | --- |
| `src/App.tsx` | สถานะหลักของโปรเจกต์และการประกอบหน้าตัวแก้ไข |
| `src/editorCore.tsx` | ตัวแก้ HTML/Visual, แถบเครื่องมือ, พรีวิว, การนำเข้า และการส่งออก |
| `src/bookState.ts` | ค่าเริ่มต้นของหนังสือ, เมทาดาทา และการคืนสถานะที่บันทึกไว้ |
| `src/projectDatabase.ts` | การอ่านและบันทึกโปรเจกต์ใน IndexedDB |
| `src/MetadataModal.tsx`, `src/StartCenterModal.tsx` | หน้าต่างเมทาดาทาและหน้าเริ่มสร้างหนังสือ |
| `src/app.css` | สไตล์ของเว็บ รวมคลาส Tailwind ที่กู้จาก CSS ที่คอมไพล์แล้ว |

ตัวบิลด์คอมไพล์ไฟล์ `.ts` และ `.tsx` จาก `src/` พร้อมสร้าง source maps และคัดลอกไลบรารี ฟอนต์ และ WebAssembly จาก `assets/`, `fonts/` และ `src/static/`

ไม่พบ source maps สำหรับไฟล์หลักที่เว็บไซต์เผยแพร่ ไฟล์ที่กู้จึงยังมีชื่อตัวแปรแบบย่อและใช้ `@ts-nocheck` ในส่วนที่ยังไม่มีชนิดข้อมูลครบ การแก้สไตล์หรือเพิ่มคลาสใหม่ให้เพิ่มกฎใน `src/app.css` โดยตรง

## ใช้งานโดยไม่ต่ออินเทอร์เน็ต

หลังติดตั้งเครื่องมือบิลด์ครั้งแรกแล้ว ให้รัน `npm.cmd run dev` หรือเปิดผลบิลด์ด้วย `npm.cmd run preview` ได้โดยใช้เพียงเซิร์ฟเวอร์ในเครื่อง ถ้ามีโฟลเดอร์ `dist/` พร้อมแล้ว ใช้ `node serve.cjs 4174` เปิดโดยไม่ต้องติดตั้งแพ็กเกจ npm

โปรเจกต์เก็บใน IndexedDB ภายในเบราว์เซอร์ การตรวจ EPUB และการแปลงเป็น KFX/KEPUB ทำบนเครื่อง การตัดคำไทยใช้ `Intl.Segmenter` ของเบราว์เซอร์ และอาจแบ่งคำได้ต่างจากบริการเดิม ฟอนต์เทมเพลตและ PDF.js โหลดจากไฟล์ในโปรเจกต์

ปุ่ม **Convert PDF to TXT** ดึงข้อความที่เลือกได้จากไฟล์ PDF ในเครื่อง ภาพสแกนยังต้องใช้ OCR ปกที่อ้าง URL ในไฟล์นำเข้าให้ดาวน์โหลดแยกและเลือกจากเครื่อง หรือแนบภาพปกไปกับไฟล์ตั้งแต่ต้น ลิงก์ภายนอกในต้นฉบับยังอยู่ในไฟล์ที่ส่งออก ส่วนตัวแก้ไขไม่เปิดลิงก์ดังกล่าวขณะพรีวิว

## ซิงก์โปรเจกต์กับ Google Drive

> ดูคู่มือแบบละเอียดทีละขั้นตอน (ทั้งรันในเครื่องและ Deploy บน Vercel) ได้ที่ **[GOOGLE_DRIVE_SETUP.md](./GOOGLE_DRIVE_SETUP.md)** และดูตัวอย่างไฟล์ตั้งค่าที่ **[google-drive.env.example](./google-drive.env.example)**

เปิด Google Drive API ใน Google Cloud ตั้งค่า OAuth consent screen แล้วสร้าง OAuth client ประเภท **Web application** เพิ่ม `http://127.0.0.1:4174/api/drive/callback` ใน **Authorized redirect URIs** ใช้ client เดียวกันบนทุกเครื่องที่จะซิงก์โปรเจกต์ร่วมกัน [คู่มือ OAuth](https://developers.google.com/identity/protocols/oauth2/web-server)

สร้างไฟล์ `google-drive.env` ที่รากของโปรเจกต์ แล้วใส่ค่าจาก Google Cloud ลงในไฟล์บนเครื่อง

```ini
EBOOK_DRIVE_CLIENT_ID=your-client-id.apps.googleusercontent.com
EBOOK_DRIVE_CLIENT_SECRET=your-client-secret
```

เริ่มเซิร์ฟเวอร์ใหม่ เปิดเว็บผ่าน `http://127.0.0.1:4174/` แล้วกด **Connect Google Drive** ใน **Project Library** การเชื่อมบัญชีจะเปิดการซิงก์อัตโนมัติสำหรับโปรเจกต์ทั้งคลัง รวมถึงโปรเจกต์ที่มีอยู่ก่อนแล้ว บัญชี Google อนุญาตเฉพาะไฟล์ของแอปผ่าน `drive.file` บน Windows โทเค็นสำหรับเชื่อมต่อใหม่ถูกเข้ารหัสด้วยบัญชี Windows ปัจจุบัน [ขอบเขตสิทธิ์ Google Drive](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)

แอปบันทึกไฟล์โปรเจกต์ `.ebookcraft.json` ใน **My Drive → .eBookCraft_data → eBooks**, ไฟล์ Custom Templates (`.ebookcraft-template.json`) ใน **My Drive → .eBookCraft_data → templates**, และคลังฟอนต์กลาง (`.ebookcraft-font.json`) ใน **My Drive → .eBookCraft_data → fonts** โดยสร้างโฟลเดอร์หลักและโฟลเดอร์ย่อยทั้ง 3 โฟลเดอร์ให้อัตโนมัติเมื่อยังไม่มี ครั้งแรกที่ตั้งค่าโฟลเดอร์ แอปจะย้ายไฟล์หนังสือซิงก์รุ่นเดิมที่อยู่ตรงราก My Drive หรือราก `.eBookCraft_data` เข้ามาใน `eBooks` โดยคงไฟล์เดิม จากนั้นจะดึงข้อมูลจากโฟลเดอร์ย่อยเหล่านี้เท่านั้น

กด **Connect Google Drive** ครั้งแรกในแต่ละเบราว์เซอร์หรือโปรไฟล์ และเลือกบัญชี Google เดียวกันเพื่อใช้คลังร่วมกัน เบราว์เซอร์จะจำการเชื่อมต่อไว้เมื่อรีเฟรชหรือเริ่มเซิร์ฟเวอร์ใหม่ การกด **Disconnect** จะหยุดซิงก์เฉพาะเบราว์เซอร์นั้น หากอัปเดตจากรุ่นที่ใช้การเชื่อมต่อร่วมกัน ให้เชื่อมบัญชีใหม่หนึ่งครั้งต่อเบราว์เซอร์

แอปตรวจการเปลี่ยนแปลงทุก 15 วินาทีขณะเปิดหน้าเว็บ หรือกด **Sync now** เพื่อเช็กทันที การเปลี่ยนชื่อ แก้ข้อมูล ย้ายลงถังขยะ และกู้คืนจะส่งไปยังคลังร่วม งานออฟไลน์จะเข้าคิวในเครื่อง หากแก้เล่มเดียวกันก่อนซิงก์จากหลายเครื่อง แอปจะแจ้งว่ามีเวอร์ชันขัดกันและเก็บงานในเครื่องไว้

## Deploy ขึ้น Vercel (พร้อม Google Drive Sync)

โปรเจกต์มีไฟล์ `vercel.json` และ Serverless Function `api/drive.js` สำหรับใช้งานบน Vercel โดยไม่ต้องตั้งฐานข้อมูลเพิ่ม (เก็บ OAuth state และ refresh token แบบเข้ารหัส AES-256-GCM ใน `HttpOnly; Secure` cookie และแบ่งส่งไฟล์ขนาดใหญ่เกิน 3 MB แบบ Chunked Resumable Upload อัตโนมัติ)

1. อัปโหลดโค้ดขึ้น GitHub (ไฟล์ `google-drive.env` และ `client_secret/` ถูก ignore ไว้แล้วใน `.gitignore`) แล้ว Import โปรเจกต์เข้า **Vercel**
2. ไปที่ **Vercel Dashboard → Project → Settings → Environment Variables** แล้วตั้งค่า:
   - `EBOOK_DRIVE_CLIENT_ID` = OAuth Client ID จาก Google Cloud
   - `EBOOK_DRIVE_CLIENT_SECRET` = OAuth Client Secret จาก Google Cloud
   - `EBOOK_DRIVE_SESSION_SECRET` = ข้อความสุ่มยาวอย่างน้อย 32 ตัวอักษรสำหรับเข้ารหัสคุกกี้ (เช่น สร้างด้วย `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
   - *(ทางเลือก)* `EBOOK_DRIVE_PUBLIC_ORIGIN` = โดเมนหลักของเว็บ เช่น `https://your-app.vercel.app` หากต้องการล็อก origin ตายตัว
3. ไปที่ **Google Cloud Console → APIs & Services → Credentials → OAuth 2.0 Client IDs** แล้วเพิ่ม `https://<โดเมนของคุณ>/api/drive/callback` ใน **Authorized redirect URIs** (ใช้ Client ID เดียวกันกับบนเครื่องเพื่อให้เห็นไฟล์ใน `.eBookCraft_data` ร่วมกันได้)
4. **หมายเหตุ OAuth Consent Screen:** หากแอปใน Google Cloud ยังอยู่ในสถานะ **Testing** จะล็อกอินได้เฉพาะอีเมลที่เพิ่มไว้ใน **Test users** และโทเค็นจะหมดอายุทุก 7 วัน (ต้องกดเชื่อมใหม่) หากต้องการให้โทเค็นอยู่ถาวรให้เปลี่ยนสถานะเป็น **In production**
