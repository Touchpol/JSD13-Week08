// ─── จุดเชื่อม 4: Room → Hall ───
// import Hall จากไฟล์ src/components/05_Hall.jsx
import Hall from "./05_Hall";

// "การรับเข้า": () ว่าง = ไม่รับ props เพราะ data ไหลผ่าน Context ไม่ใช่ props
// "การส่งออก": แค่ render component ย่อยด้วย <Hall /> แล้ว React จะไปเรียกฟังก์ชัน Hall() ต่อไป
export default function Room() {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-green-500 w-[90%]">
      <h1>Room</h1>
      {/* จุดเชื่อม: render <Hall /> (ดึงจาก 05_Hall.jsx) */}
      <Hall />
    </div>
  );
}
