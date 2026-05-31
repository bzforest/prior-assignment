# Prior Solution - Backend Developer Assignment

โปรเจกต์นี้เป็นการแก้ปัญหาโจทย์ Take-home ของ Prior Solution ในตำแหน่ง Backend Developer โดยมีเป้าหมายเพื่อนำข้อมูลดิบในรูปแบบโครงสร้างกราฟจาก URL มาแปลงให้อยู่ในรูปแบบของ Parallel Arrays (`Nodes`, `addressIn`, `addressOut`) ที่มี Index สัมพันธ์กัน

## เครื่องมือที่ใช้ (Tech Stack)
- **Environment:** Node.js
- **Language:** TypeScript
- **HTTP Client:** Axios (สำหรับดึงข้อมูลจาก URL)
- **Testing:** Jest & ts-jest

## วิธีติดตั้งและรันโปรแกรม

### การติดตั้ง
1. Clone โปรเจกต์นี้ลงมาที่เครื่องของคุณ:
```bash
   git clone https://github.com/bzforest/prior-assignment
   cd prior-assignment
```
2. ติดตั้ง Dependencies ที่จำเป็น:
```bash
    npm install
```
3. การรันโปรแกรมหลัก:
```bash
    npx ts-node src/index.ts
```
4. การรัน Unit Test:
```bash
    npm run test
```

# แนวคิดการแก้ปัญหา
ในการเขียนโค้ดชุดนี้ ผมได้พยายามนำ Best Practices พื้นฐานมาปรับใช้ เพื่อให้โค้ดมีประสิทธิภาพและอ่านง่ายขึ้นครับ:

### 1. การจัดการ Performance (Time Complexity)
เพื่อหลีกเลี่ยงการใช้ลูปซ้อนลูป (Nested Loops) ซึ่งจะทำให้คอมพิวเตอร์ทำงานหนักขึ้นหากข้อมูลมีขนาดใหญ่ ผมได้เลือกใช้เทคนิค Hash Map เข้ามาช่วย:
- วนลูปที่ edges เพียง 1 รอบ เพื่อสร้างสารบัญ (Dictionary) เก็บเส้นทางเข้าและออก
- จากนั้นวนลูปที่ nodes 1 รอบ แล้วดึงค่าจากสารบัญมาใช้ทันที $O(1)$
- ทำให้ลดเวลาการประมวลผล (Time Complexity) จาก $O(N \times E)$ ลงมาเหลือแค่ $O(N + E)$ ครับ

### 2. การจัดการโค้ดให้เป็นระเบียบ (Separation of Concerns & DRY)
- **แยกส่วนการทำงาน:** ผมแยกไฟล์ลอจิกหลักสำหรับการแปลงข้อมูล (transformer.ts) ออกจากการดึง API และการสร้างไฟล์ (index.ts) เพื่อให้โค้ดอ่านง่ายและง่ายต่อการทำ Unit Test
- **ลดโค้ดซ้ำซ้อน:** สร้าง Helper Function ชื่อ formatAddress สำหรับจัดการเงื่อนไขการจัด Format ของข้อมูล เช่น การเช็ค Array ว่าง เพื่อให้ไม่ต้องเขียน If-Else ซ้ำกันหลายรอบ

### 3. การรองรับ Edge Cases
ผมได้ออกแบบให้ระบบสามารถจัดการ Node ที่มีการส่งต่อข้อมูลหลายทาง ได้อย่างถูกต้อง เช่น to-publish-verticle-node-10 ที่ชี้ออกไป 4 ทาง โค้ดจะนำค่าทั้งหมดจัดเก็บในรูปแบบ Array ซ้อนเข้าไป เพื่อป้องกันไม่ให้ข้อมูลเก่าถูกทับหรือสูญหายครับ

### 4. ความปลอดภัยของชนิดข้อมูล
เนื่องจากเลือกใช้ TypeScript จึงได้ทำการประกาศ Interface (RawData, Node, Edge) ไว้อย่างชัดเจน เพื่อป้องกันความผิดพลาดระหว่างการรันโปรแกรมครับ
