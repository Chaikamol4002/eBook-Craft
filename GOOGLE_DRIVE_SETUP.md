# คู่มือการเชื่อมต่อ Google Drive สำหรับ eBook Craft

เอกสารนี้อธิบายขั้นตอนการตั้งค่า **Google Cloud OAuth 2.0** เพื่อให้แอป **eBook Craft** ซิงก์โปรเจกต์หนังสือ, เทมเพลต และคลังฟอนต์ร่วมกันข้ามเบราว์เซอร์และข้ามเครื่องได้ ทั้งแบบ **รันในเครื่อง (`127.0.0.1:4174`)** และแบบ **Deploy บน Vercel**

---

## โครงสร้างข้อมูลที่ซิงก์บน Google Drive

เมื่อเชื่อมต่อบัญชี Google Drive สำเร็จ แอปจะสร้างโฟลเดอร์ใน **My Drive** ให้อัตโนมัติ (หากยังไม่มี):

```text
My Drive
└── .eBookCraft_data/
    ├── eBooks/      ← โปรเจกต์หนังสือ (*.ebookcraft.json รวมเนื้อหา ปก รูปภาพ และฟอนต์ในเล่ม)
    ├── templates/   ← Custom Templates (*.ebookcraft-template.json)
    └── fonts/       ← คลังฟอนต์กลาง (*.ebookcraft-font.json ดึงไปใช้ได้ทุกเครื่อง)
```

> **สำคัญ:** แอปขอสิทธิ์เฉพาะ `https://www.googleapis.com/auth/drive.file` เพื่อความปลอดภัย ดังนั้นทุกเครื่องที่จะซิงก์คลังร่วมกัน **ต้องใช้ OAuth Client ID เดียวกัน** และใช้อีเมล Google บัญชีเดียวกัน

---

## ขั้นตอนที่ 1: เปิดใช้งาน Google Drive API

1. เข้าไปที่ [Google Cloud Console](https://console.cloud.google.com/) แล้วสร้างโปรเจกต์ใหม่ (หรือเลือกโปรเจกต์ที่ต้องการ)
2. ไปที่เมนู **APIs & Services → Library**
3. ค้นหา **Google Drive API** แล้วกด **Enable**

---

## ขั้นตอนที่ 2: ตั้งค่า OAuth Consent Screen

1. ไปที่ **APIs & Services → OAuth consent screen** (หรือ **Google Auth Platform → Overview / Audience / Data Access**)
2. เลือกประเภทผู้ใช้เป็น **External** (หรือ **Internal** หากใช้ Google Workspace ภายในองค์กร) แล้วกรอกชื่อแอป เช่น `eBook Craft` และอีเมลติดต่อ
3. ในส่วน **Scopes (Data Access)** กด **Add or remove scopes** แล้วเพิ่ม:
   - `https://www.googleapis.com/auth/drive.file` *(See, edit, create, and delete only the specific Google Drive files you use with this app)*
4. ในส่วน **Audience / Publishing status**:
   - หากอยู่ในโหมด **Testing**: ต้องกด **Add users** เพื่อเพิ่มอีเมล Gmail ที่จะใช้ล็อกอินไว้ในรายการ **Test users** *(หมายเหตุ: โหมด Testing โทเค็นจะหมดอายุทุก 7 วัน ต้องกดเชื่อมต่อใหม่)*
   - หากต้องการให้การเชื่อมต่ออยู่ถาวรโดยไม่ต้องเชื่อมใหม่ทุก 7 วัน ให้กด **Publish App** เปลี่ยนเป็นสถานะ **In production**

---

## ขั้นตอนที่ 3: สร้าง OAuth 2.0 Client ID

1. ไปที่ **APIs & Services → Credentials**
2. กด **+ Create Credentials → OAuth client ID**
3. เลือก **Application type** เป็น **Web application**
4. ตั้งชื่อ เช่น `eBook Craft Web`
5. ในหัวข้อ **Authorized redirect URIs** กด **+ Add URI** ตามสภาพแวดล้อมที่ใช้งาน:
   - สำหรับรันในเครื่อง (Local):
     ```text
     http://127.0.0.1:4174/api/drive/callback
     ```
   - สำหรับ Deploy บน Vercel (เพิ่มต่อเข้าไปได้เลยเมื่อทราบโดเมน):
     ```text
     https://<ชื่อโปรเจกต์ของคุณ>.vercel.app/api/drive/callback
     ```
     *(หากมี Custom Domain ให้เพิ่ม `https://<โดเมนของคุณ>/api/drive/callback` ด้วย)*
6. กด **Create** แล้วคัดลอก **Client ID** และ **Client secret** เก็บไว้

---

## ขั้นตอนที่ 4: ตั้งค่าคีย์ในแอป

### กรณีที่ 1 — รันในเครื่อง (`npm run dev` / `npm run preview`)

1. คัดลอกไฟล์ `google-drive.env.example` ไปสร้างเป็นไฟล์ชื่อ `google-drive.env` ที่รากของโฟลเดอร์โปรเจกต์ *(ไฟล์นี้อยู่ใน `.gitignore` แล้ว จะไม่ถูกอัปโหลดขึ้น GitHub)*
2. ใส่ค่าที่ได้จากขั้นตอนที่ 3 ลงใน `google-drive.env`:

```ini
EBOOK_DRIVE_CLIENT_ID=your-client-id.apps.googleusercontent.com
EBOOK_DRIVE_CLIENT_SECRET=your-client-secret
EBOOK_DRIVE_SESSION_SECRET=สุ่มข้อความยาวอย่างน้อย32ตัวอักษร
```

*(สร้างค่าสุ่มสำหรับ `EBOOK_DRIVE_SESSION_SECRET` ได้ด้วยคำสั่ง `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)*

3. รันเซิร์ฟเวอร์:
   ```bash
   npm ci
   npm run dev
   ```
4. เปิดเบราว์เซอร์ที่ **`http://127.0.0.1:4174/`** *(ต้องเปิดผ่าน `127.0.0.1` ให้ตรงกับ Redirect URI ไม่ใช่ `localhost`)*
5. ในหน้า **Project Library** กดปุ่ม **Connect Google Drive** แล้วเลือกบัญชี Google และกดอนุญาตสิทธิ์

---

### กรณีที่ 2 — Deploy บน Vercel

1. อัปโหลดโปรเจกต์ขึ้น GitHub แล้ว Import เข้า [Vercel](https://vercel.com/)
2. ไปที่ **Vercel Dashboard → Project → Settings → Environment Variables** แล้วเพิ่มตัวแปรทั้ง 3 ตัว:
   | Name | Value |
   | --- | --- |
   | `EBOOK_DRIVE_CLIENT_ID` | Client ID จาก Google Cloud |
   | `EBOOK_DRIVE_CLIENT_SECRET` | Client Secret จาก Google Cloud |
   | `EBOOK_DRIVE_SESSION_SECRET` | ค่าสุ่ม 32+ ตัวอักษร (เช่น hex 64 ตัวจาก `crypto.randomBytes(32)`) |
   | `EBOOK_DRIVE_PUBLIC_ORIGIN` *(ทางเลือก)* | ระบุเมื่อต้องการล็อกโดเมนเดียว เช่น `https://your-app.vercel.app` |
3. ตรวจสอบว่าได้เพิ่ม `https://<โดเมน-vercel>/api/drive/callback` ใน **Authorized redirect URIs** บน Google Cloud Console แล้ว (ขั้นตอนที่ 3)
4. กด **Redeploy** บน Vercel (หากเพิ่งเพิ่ม Environment Variables หลัง Deploy ครั้งแรก) จากนั้นเปิดเว็บแล้วกด **Connect Google Drive** ใน **Project Library** ได้ทันที

---

## การแก้ไขปัญหาที่พบบ่อย

- **ปุ่ม Connect Google Drive ไม่แสดง / ขึ้นว่า `Google Drive OAuth setup is required.`**
  - ตรวจสอบว่าตั้งค่า `EBOOK_DRIVE_CLIENT_ID` และ `EBOOK_DRIVE_CLIENT_SECRET` ครบถ้วน และรีสตาร์ตเซิร์ฟเวอร์ (หรือ Redeploy บน Vercel) แล้ว
- **ขึ้น `redirect_uri_mismatch` บนหน้า Google**
  - URL ที่เปิดใช้งานต้องตรงกับที่ลงทะเบียนใน **Authorized redirect URIs** ทุกตัวอักษร (เช่น ในเครื่องต้องเป็น `http://127.0.0.1:4174/api/drive/callback` ไม่ใช่ `http://localhost:4174/...`)
- **ขึ้น `Access blocked: ... has not completed the Google verification process` (Error 403: access_denied)**
  - แอปยังอยู่ในโหมด **Testing** บน Google Cloud แต่ยังไม่ได้เพิ่มอีเมลของคุณในรายการ **Test users**
- **ขึ้น `Google authorization expired. Start again from Project Library.`**
  - คุกกี้ยืนยันตัวตนถูกบล็อกหรือไม่ตรงกับเบราว์เซอร์ที่เริ่มกดปุ่ม (เช่น กดจาก embedded browser ในโปรแกรมที่เด้งออกไปเปิดเบราว์เซอร์ภายนอก) ให้เปิด URL ในเบราว์เซอร์หลักอย่าง Chrome / Safari / Edge โดยตรงแล้วกด **Connect Google Drive** ใหม่
