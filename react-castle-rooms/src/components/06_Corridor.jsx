// ─── จุดเชื่อม 6: Corridor → Gallery ───
// import Gallery จากไฟล์ src/components/07_Gallery.jsx
import Gallery from "./07_Gallery";

// "การรับเข้า": () ว่าง = ไม่รับ props (ใช้ Context แทน prop drilling)
// "การส่งออก": แค่ render component ย่อยด้วย <Gallery /> แล้ว React จะไปเรียกฟังก์ชัน Gallery() ต่อไป
export default function Corridor() {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-blue-500 w-[90%]">
      <h1>Corridor</h1>
      {/* จุดเชื่อม: render <Gallery /> (ดึงจาก 07_Gallery.jsx) */}
      <Gallery />
    </div>
  );
}
