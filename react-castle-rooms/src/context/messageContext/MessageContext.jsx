// ─── จุดเชื่อม Context: สร้าง Context กลางไว้ที่นี่ ───
// ไฟล์นี้แค่ createContext — ค่า state จริงอยู่ใน MessageProvider.jsx
// ผู้ที่ใช้ useContext(MessageContext): App.jsx และ 09_SecretRoom.jsx
import { createContext } from "react";

export const MessageContext = createContext();
