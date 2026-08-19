// ─── จุดเชื่อม 5: Hall → Corridor ───
// import Corridor จากไฟล์ src/components/06_Corridor.jsx
import Corridor from "./06_Corridor";

// "การรับเข้า": () ว่าง = ไม่รับ props (ไม่ต้องส่งค่าลงลึก เพราะ SecretRoom อ่านจาก Context)
// "การส่งออก": แค่ render component ย่อยด้วย <Corridor /> แล้ว React จะไปเรียกฟังก์ชัน Corridor() ต่อไป
export default function Hall() {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-emerald-500 w-[90%]">
      <h1>Hall</h1>
      {/* จุดเชื่อม: render <Corridor /> (ดึงจาก 06_Corridor.jsx) */}
      <Corridor />
    </div>
  );
}
