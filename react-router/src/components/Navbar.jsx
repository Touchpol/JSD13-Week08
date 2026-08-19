import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    // แถบเมนูนี้เป็นส่วนหัวของเว็บที่ทุกหน้าใช้ร่วมกัน
    // ผมตั้งสีพื้นเป็นเขียวอ่อนอมฟ้า แล้วให้เมนูทั้งหมดจัดอยู่ตรงกลาง
    <nav className="bg-emerald-600 text-white py-4 px-6 flex justify-center gap-6 font-medium">
      <div>
        <ul className="flex gap-6">
          {/* ใช้ Link แทน <a> ปกติ เพราะจะเปลี่ยนหน้าได้โดยที่เว็บไม่รีโหลดใหม่ */}
          {/* เมนูแรกพาไปหน้าแรก */}
          <li className="hover:opacity-80">
            <Link to="/"> Home </Link>
          </li>
          {/* เมนูที่สองพาไปหน้าแนะนำแอป */}
          <li className="hover:opacity-80">
            <Link to="about"> About </Link>
          </li>
          {/* เมนูที่สามพาไปหน้าติดต่อเรา */}
          <li className="hover:opacity-80">
            <Link to="contact"> Contact </Link>
          </li>
          {/* เมนูสุดท้ายพาไปหน้ารายการสินค้า */}
          <li className="hover:opacity-80">
            <Link to="products"> Products </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
