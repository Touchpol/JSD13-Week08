import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// ─── จุดเชื่อม: ครอบ App ด้วย MessageProvider ───
// บรรทัดที่ 8: <MessageProvider> จะให้ค่า Context แก่ทุกคอมโพเนนต์ข้างใน
// (App.jsx + 09_SecretRoom.jsx ที่เรียก useContext)
import { MessageProvider } from './context/messageContext/MessageProvider.jsx'

createRoot(document.getElementById('root')).render(
  <MessageProvider>
    <App />
  </MessageProvider>
);
