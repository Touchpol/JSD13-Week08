import { MessageContext } from "./MessageContext";
import { useState } from "react";

// MessageProvider = ศูนย์กลาง state ของทั้งแอป
// ถูกใช้ครอบ App ทั้งหมดใน src/main.jsx บรรทัดที่ 8
export const MessageProvider = ({ children }) => {
      // state เก็บคำถาม (พิมพ์จาก App)
      const [question, setQuestion] = useState("");

      // state เก็บคำตอบ (พิมพ์จาก SecretRoom)
      const [answer, setAnswer] = useState("");

      // ─── จุดเชื่อม: ฟังก์ชันนี้ถูกเรียกจาก App.jsx (textarea onChange) ───
      const handleQuestion = (e) => {
        console.log(e);
        setQuestion(e.target.value);
      };

      // ─── จุดเชื่อม: ฟังก์ชันนี้ถูกเรียกจาก 09_SecretRoom.jsx (textarea onChange) ───
      const handleAnswer = (e) => {
        console.log(e);
        setAnswer(e.target.value);
      };

    // ─── จุดเชื่อม: ส่งค่าให้ Provider เพื่อให้ทุกคอมโพเนนต์ที่ useContext ได้ใช้ ───
    // (App.jsx กับ 09_SecretRoom.jsx อ่านค่าจากตรงนี้)
    return (<MessageContext.Provider
        value={{ question, answer, handleQuestion, handleAnswer }}
        >
        {children}
        </MessageContext.Provider>
    );
};
