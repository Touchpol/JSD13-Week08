export default function Contact() {
  return (
    // หน้า Contact เก็บฟอร์มไว้ในกล่องขาว มีเงาให้ดูมีมิติ
    // และจัดให้อยู่กลางจอไม่กว้างเกินไป
    <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-emerald-800 mb-4">Contact Us</h1>

      {/* label บอกผู้ใช้ว่าช่องนี้เอาไว้พิมพ์ข้อความ */}
      <label className="block mb-2 text-gray-700">Message:</label>
      {/* ช่องกรอกข้อความ กว้างเต็มกล่อง */}
      <input
        type="text"
        className="w-full border border-gray-300 rounded-md p-2 mb-4"
      />

      {/* ปุ่มส่งข้อความ สีจะเข้มขึ้นเมื่อเอาเมาส์ไปชี้ */}
      <button className="bg-emerald-600 text-white px-5 py-2 rounded-md hover:bg-emerald-700">
        Send Message
      </button>
    </div>
  );
}
