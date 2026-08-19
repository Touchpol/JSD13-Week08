// ─── จุดเชื่อม 8: Nook → SecretRoom ───
// บรรทัดที่ 3: import SecretRoom จากไฟล์ src/components/09_SecretRoom.jsx
import SecretRoom from "./09_SecretRoom";

// "การรับเข้า": () ว่าง = ไม่รับ props — SecretRoom ชั้นลึกสุดเป็นคน useContext เอง
// "การส่งออก": แค่ render component ย่อยด้วย <SecretRoom /> แล้ว React จะไปเรียกฟังก์ชัน SecretRoom() ต่อไป
export default function Nook() {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-violet-500 w-[90%]">
      <h1>Nook</h1>
      {/* จุดเชื่อม: render <SecretRoom /> (ดึงจาก 09_SecretRoom.jsx) */}
      <SecretRoom />
    </div>
  );
}
