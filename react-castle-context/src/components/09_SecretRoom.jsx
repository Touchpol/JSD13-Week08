import { useContext } from "react";
// ─── จุดเชื่อม Context: SecretRoom → MessageContext ───
// บรรทัดที่ 5: import MessageContext จาก src/context/messageContext/MessageContext.jsx
// (ขึ้นไป 1 โฟลเดอร์ = src/components -> ต้องใช้ ../context/messageContext/...)
import { MessageContext } from "../context/messageContext/MessageContext";

// คอมโพเนนต์ชั้นในสุดของปราสาท (ถูก render จาก 08_Nook.jsx บรรทัดที่ 10)
export default function SecretRoom() {
  // จุดเชื่อม: บรรทัดที่ 11 — useContext(MessageContext) อ่าน question/answer
  // และ handleAnswer ที่ Provider ส่งให้ (src/context/messageContext/MessageProvider.jsx)
  const { question, answer, handleAnswer } = useContext(MessageContext);

  return (
    <div className="flex flex-col justify-center items-center py-10 gap-y-4 bg-gray-700 w-[90%]">
      <h1>SecretRoom</h1>

      {/* แสดงคำถามที่พิมพ์จาก App (อ่านจาก context.question) */}
      <p className="text-purple-300">
        Message for Secret Room:{" "}
        <span className="text-yellow-300">
          {question ? `✅ ${question}` : "⏳ Waiting for a message..."}
        </span>
      </p>

      {/* textarea นี้เก็บคำตอบผ่าน handleAnswer -> setAnswer (อยู่ใน Provider) */}
      <textarea
        value={answer}
        onChange={handleAnswer}
        className="bg-white text-black rounded px-2 py-1"
        placeholder="Type your message here..."
      />

      {/* แสดงคำตอบให้ App เห็น (อ่านจาก context.answer) */}
      <p className="text-green-300">
        Reply to the outside:{" "}
        <span className="text-sky-300">
          {answer ? `✅ ${answer}` : "⏳ Waiting for a reply..."}
        </span>
      </p>
    </div>
  );
}
