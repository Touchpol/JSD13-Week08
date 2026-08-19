// ─── จุดเชื่อม 2: Tower → Chamber ───
// import Chamber จากไฟล์ src/components/03_Chamber.jsx
import Chamber from "./03_Chamber";

// "การรับเข้า": () ว่าง = ไม่รับ props เพราะไม่ต้องส่งข้อมูลข้ามชั้น (อ่านค่าเองจาก Context ที่ SecretRoom ชั้นลึกสุด)
// "การส่งออก": แค่ render component ย่อยด้วย <Chamber /> แล้ว React จะไปเรียกฟังก์ชัน Chamber() ต่อไป
export default function Tower() {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-orange-500 w-[90%]">
      <h1>Tower</h1>
      {/* จุดเชื่อม: render <Chamber /> (ดึงจาก 03_Chamber.jsx) */}
      <Chamber />
    </div>
  );
}
