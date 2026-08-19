// ─── จุดเชื่อม 7: Gallery → Nook ───
// import Nook จากไฟล์ src/components/08_Nook.jsx
import Nook from "./08_Nook";

// "การรับเข้า": () ว่าง = ไม่รับ props — ข้อมูลไหลผ่าน Context (ดู 09_SecretRoom.jsx)
// "การส่งออก": แค่ render component ย่อยด้วย <Nook /> แล้ว React จะไปเรียกฟังก์ชัน Nook() ต่อไป
export default function Gallery() {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-indigo-500 w-[90%]">
      <h1>Gallery</h1>
      {/* จุดเชื่อม: render <Nook /> (ดึงจาก 08_Nook.jsx) */}
      <Nook />
    </div>
  );
}
