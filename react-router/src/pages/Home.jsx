import { Link } from "react-router-dom";

export default function Home() {
  return (
    // หน้าแรกผมจัดให้ทุกอย่างอยู่ตรงกลางจอ และใช้ flex-col
    // เพื่อให้หัวข้อกับปุ่มเรียงซ้อนกันในแนวดิ่ง ดูเป็นระเบียบ
    <div className="text-center flex flex-col items-center gap-4">
      <h1 className="text-3xl font-bold text-emerald-800">Welcome to Our App</h1>
      {/* ปุ่มนี้เป็นทางลัดให้ผู้ใช้ไปยังหน้า About */}
      <Link
        to="/about"
        className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-2.5 rounded-lg transition"
      >
        Go to About
      </Link>
      {/* อีกลิงก์หนึ่งพาไปหน้า Contact */}
      <Link to="/contact" className="text-emerald-700 hover:underline font-medium">
        Go to contact
      </Link>
    </div>
  );
}
