import { useParams } from "react-router-dom";
import { products } from "../mock-data/products";

export default function ProdouctDetail() {
  // useParams ใช้ดึงค่าที่อยู่ใน URL เช่น ถ้าเปิด /products/3 จะได้ productId = "3"
  const { productId } = useParams();

  // ผมใช้ find หาสินค้าที่ id ตรงกับที่ผู้ใช้เลือกมาจากหน้ารายการสินค้า
  const product = products.find((p) => p.id === productId);

  // ถ้าหาไม่เจอ (อาจพิมพ์ URL ผิด) ก็ให้โชว์ข้อความบอกว่าไม่พบสินค้าแทนการค้างหน้าว่าง
  if (!product) {
    return <div>Product not found.</div>;
  }

  return (
    <div>
      {/* แสดงข้อมูลสินค้าที่เลือกไว้ เรียงตามแนวตั้ง */}
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>{product.price}</p>
    </div>
  );
}
