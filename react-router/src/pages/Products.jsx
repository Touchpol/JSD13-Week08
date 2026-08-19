import { useNavigate } from "react-router-dom";
import { products } from "../mock-data/products";

export default function Products() {
  // useNavigate ช่วยให้ผมสั่งเปลี่ยนหน้าได้จากในโค้ด
  // แทนที่จะต้องกดลิงก์ เช่น เวลาเจอปุ่มแล้วอยากไปอีกหน้าหนึ่ง
  const navigate = useNavigate();

  // ฟังก์ชันนี้ผมเขียนไว้สำหรับส่งผู้ใช้ไปยังหน้ารายละเอียดของสินค้า
  // โดยรับ productId เข้ามาแล้วต่อเข้าไปที่ URL เช่น /products/3
  const handleViewDetails = (productId) => {
    navigate(`/products/${productId}`);
  };

  return (
    <div className="p-4 bg-white rounded-md shadow-md">
      <h1 className="text-2xl font-bold mb-4 text-emerald-800">Products</h1>
      {/* ผมใช้ grid คอลัมน์เดียวเพื่อให้สินค้าเรียงตัวในแนวดิ่ง
          แต่ละสินค้าจึงอยู่คนละบรรทัด ดูง่ายเหมือนเลื่อนอ่านรายการ */}
      <div className="grid grid-cols-1 gap-4">
        {/* วนลูปแสดงสินค้าทุกตัวจาก mock-data มาเป็น card */}
        {products.map((product) => (
          <div key={product.id}>
            <h2>{product.name}</h2>
            <p>{product.name}</p>
            <p>{product.description}</p>
            {/* ใช้ toFixed(2) เพื่อให้ราคาแสดงทศนิยม 2 ตำแหน่งเสมอ */}
            <p>${product.price.toFixed(2)}</p>
            <div>
              {/* พอกดปุ่มก็เรียก handleViewDetails เพื่อไปดูรายละเอียดสินค้าตัวนั้น */}
              <button
                onClick={() => handleViewDetails(product.id)}
                className="text-white bg-emerald-600 px-4 py-2 rounded-md hover:bg-emerald-800"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
