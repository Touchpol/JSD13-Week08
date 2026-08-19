import { useContext } from "react";
// ─── จุดเชื่อม Context: App → MessageContext ───
// บรรทัดที่ 4: import MessageContext จาก src/context/messageContext/MessageContext.jsx
import { MessageContext } from "./context/messageContext/MessageContext";

export default function App() {
  // จุดเชื่อม: บรรทัดที่ 9 — useContext(MessageContext) อ่าน state ที่
  // MessageProvider ส่งให้ผ่าน Provider (src/context/messageContext/MessageProvider.jsx)
  const { question, answer, handleQuestion } = useContext(MessageContext);

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-800 text-white pb-80 py-10 gap-y-4">
      <p className="text-purple-300">
        Message for Secret Room:{" "}
        <span className="text-yellow-300">
          {question ? `✅ ${question}` : "⏳ Waiting for a message..."}
        </span>
      </p>

      {/* textarea นี้เก็บคำถามผ่าน handleQuestion -> setQuestion (อยู่ใน Provider) */}
      <textarea
        value={question}
        onChange={handleQuestion}
        className="bg-white text-black rounded px-2 py-1"
        placeholder="Type your message here..."
      />
      <p className="text-green-300">
        Reply from the Secret Room:{" "}
        <span className="text-sky-300">
          {answer ? `✅ ${answer}` : "⏳ Waiting for a message..."}
        </span>
      </p>
      {/* ─── จุดเชื่อม: Castle → components ───
          บรรทัดที่ 36 — render <Castle /> (จาก src/components/01_Castle.jsx)
          ไม่ต้องส่ง props เพราะ SecretRoom อ่านค่าเองผ่าน Context */}
      <Castle />
    </div>
  );
}
