// ─── จุดเชื่อม 1: Castle → Tower ───
// import Tower จากไฟล์ src/components/02_Tower.jsx
import Tower from "./02_Tower";

// "การรับเข้า": วงเล็บ () ว่าง = ไม่รับ props เพราะข้อมูล (question/answer) ถูกส่งผ่าน Context (MessageProvider) ไม่ได้ส่งผ่าน props แบบไล่ลงทีละชั้น
// "การส่งออก": แค่ render component ย่อยด้วย JSX <Tower /> แล้ว React จะไปเรียกฟังก์ชัน Tower() ต่อเป็นลูกโซ่ (composition / nesting)
export default function Castle() {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-red-500 w-full">
      <h1>Castle</h1>
      {/* จุดเชื่อม: render <Tower /> (ดึงจาก 02_Tower.jsx) */}
      <Tower />
    </div>
  );
}
