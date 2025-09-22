# Formspree Configuration Guide (ฟรี!)

## 🆓 วิธีตั้งค่า Formspree สำหรับฟอร์มติดต่อ (ฟรี 50 ครั้ง/เดือน)

### ✅ ข้อดีของ Formspree:
- **ฟรี** 50 submissions ต่อเดือน (พอสำหรับเว็บเริ่มต้น)
- **ง่ายมาก** แค่สมัครและใส่ Form ID
- **ไม่ต้องตั้งค่า Backend**
- **ส่งอีเมลไปยัง** sarun.mono@gmail.com ได้ทันที
- **มี Spam Protection** ในตัว

---

## 📝 ขั้นตอนการตั้งค่า (แค่ 3 ขั้นตอน!)

### ขั้นตอนที่ 1: สมัครบัญชี Formspree
1. ไปที่ https://formspree.io
2. คลิก "Get Started" หรือ "Sign Up"
3. สมัครด้วยอีเมล sarun.mono@gmail.com (หรืออีเมลที่ต้องการรับ)
4. ยืนยันอีเมล

### ขั้นตอนที่ 2: สร้าง Form
1. เข้าสู่ระบบ Formspree Dashboard
2. คลิก "New Form"
3. ตั้งชื่อฟอร์ม: "Fello Trial Requests"
4. ใส่อีเมลที่ต้องการรับ: **sarun.mono@gmail.com**
5. คลิก "Create Form"
6. คัดลอก Form ID (จะอยู่ในรูปแบบ: `xyzabcde`)

### ขั้นตอนที่ 3: ใส่ Form ID ในโค้ด
เปิดไฟล์ `src/ContactFormModal.js` บรรทัดที่ 87 และแทนที่:

```javascript
// เปลี่ยนจาก:
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {

// เป็น (ใส่ Form ID ของคุณ):
const response = await fetch('https://formspree.io/f/xyzabcde', {
```

---

## ✨ เสร็จแล้ว! ใช้งานได้เลย

### การทำงาน:
1. ผู้ใช้กรอกฟอร์ม
2. ข้อมูลส่งไปยัง Formspree
3. Formspree ส่งอีเมลไปที่ sarun.mono@gmail.com
4. คุณจะได้รับอีเมลแบบนี้:

```
Subject: [Fello Trial] คำขอทดลองใช้งานจาก สมชาย ใจดี

ชื่อ-นามสกุล: สมชาย ใจดี
อีเมล: somchai@example.com
เบอร์โทร: 0891234567
บริษัท: บริษัท ABC จำกัด
ข้อความ: สนใจใช้ระบบจัดการสมาชิก
ภาษา: ไทย
```

---

## 📊 Quota และการอัพเกรด

### แพ็คเกจฟรี:
- ✅ **50 submissions/เดือน**
- ✅ ประวัติการส่ง
- ✅ Email notifications
- ✅ Spam filtering
- ✅ Custom redirect

### ถ้าต้องการมากกว่า 50 ครั้ง:
- Hobby: $8/เดือน (250 submissions)
- Professional: $16/เดือน (1,000 submissions)
- Business: $40/เดือน (5,000 submissions)

---

## 🔧 ตั้งค่าเพิ่มเติม (Optional)

### 1. เปลี่ยนอีเมลปลายทาง:
ในหน้า Formspree Dashboard > Settings > Email Notifications

### 2. เพิ่ม CC/BCC:
สามารถเพิ่มอีเมลสำรองได้ในหน้า Settings

### 3. Custom Reply-To:
โค้ดเราตั้งไว้แล้ว (`_replyto: formData.email`) - ตอบกลับได้เลย

### 4. Webhook Integration:
ถ้าอยากส่งข้อมูลไป Slack, Discord, หรือ API อื่นๆ

---

## 🚀 ข้อดีเพิ่มเติม:
1. **ไม่ต้องเขียน Backend** - ประหยัดเวลา
2. **มี Anti-spam** ในตัว - ป้องกัน bot
3. **ดู Analytics** - รู้ว่ามีคนกรอกเมื่อไหร่
4. **Export CSV** - ดาวน์โหลดข้อมูลได้
5. **GDPR Compliant** - ปลอดภัย

---

## ❓ FAQ

**Q: ถ้าเกิน 50 ครั้งจะเป็นอย่างไร?**
A: ฟอร์มจะหยุดรับข้อมูลจนกว่าจะถึงเดือนใหม่ หรืออัพเกรด

**Q: เปลี่ยนอีเมลได้ไหม?**
A: ได้ ไปที่ Dashboard > Settings

**Q: ดูประวัติการส่งได้ไหม?**
A: ได้ ดูได้ใน Dashboard

**Q: ต้องใส่ Credit Card ไหม?**
A: ไม่ต้อง ฟรีจริง 50 ครั้ง/เดือน

---

## 📞 ติดต่อ Support:
- Email: support@formspree.io
- Documentation: https://help.formspree.io