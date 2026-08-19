import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    // Layout คือกรอบหลักของเว็บที่ห่อทุกหน้าไว้
    // ผมใช้ flex-col เพื่อจัดโครงในแนวดิ่ง และ min-h-screen
    // เพื่อให้พื้นหลังสีเทาอ่อนเต็มความสูงของจอเสมอ
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Navbar />

      {/* Outlet คือจุดที่ React Router เอาเนื้อหาของหน้า
          ที่ผู้ใช้เปิดอยู่ (Home/About/...) มาวางตรงนี้
          และจำกัดความกว้างไว้ที่ 4xl ให้อยู่ตรงกลางจอ */}
      <div className="p-6 max-w-4xl mx-auto w-full">
        <Outlet />
      </div>
    </div>
  );
}
