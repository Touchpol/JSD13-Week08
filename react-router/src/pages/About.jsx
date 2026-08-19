
export default function About() {
  return (
    // หน้า About เป็นกล่องข้อความแนะนำแอป ผมให้อยู่กลางจอ
    // และจำกัดความกว้างไว้ที่ 2xl เพื่อไม่ให้กล่องกว้างเกินไป
    <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-2 text-emerald-800">About Us</h2>
      {/* บรรทัดนี้คือรายละเอียดสั้นๆ ว่าแอปนี้คืออะไร */}
      <p>This is a simple example app demonstrating React Router 7.4.0.</p>
    </div>
  );
}
