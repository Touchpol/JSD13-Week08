// ─── จุดเชื่อม 3: Chamber → Room ───
//: import Room จากไฟล์ src/components/04_Room.jsx
import Room from "./04_Room";

// "การรับเข้า": () ว่าง = ไม่รับ props (ไม่มีการ prop drilling — ใช้ Context แทน)
// "การส่งออก": แค่ render component ย่อยด้วย <Room /> แล้ว React จะไปเรียกฟังก์ชัน Room() ต่อไป
export default function Chamber() {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-yellow-400 w-[90%]">
      <h1>Chamber</h1>
      {/* จุดเชื่อม: render <Room /> (ดึงจาก 04_Room.jsx) */}
      <Room />
    </div>
  );
}
