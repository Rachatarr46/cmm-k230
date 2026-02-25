import { Suspense } from "react";
import ProductDetail from "./product-detail";

// ข้อมูลสินค้าจำลอง
const products = {
  "1": {
    id: 1,
    name: "CMM-K230 Board - บอร์ดพัฒนา AI SoC K230",
    price: 1590,
    originalPrice: 1990,
    discount: 20,
    rating: 4.8,
    reviews: 156,
    sold: 2340,
    images: ["/k230-k.png", "/k230-k.png", "/k230-k.png", "/k230-k.png"],
    description: `บอร์ดพัฒนา AI SoC รุ่น K230 สำหรับโปรเจกต์ AI และ Computer Vision

📌 คุณสมบัติเด่น:
• ใช้ชิป K230 AI SoC จาก Canaan
• รองรับ AI Model หลากหลาย (YOLO, MobileNet, etc.)
• มีกล้อง built-in ความละเอียดสูง
• รองรับ Python 3 และ MicroPython
• มี GPIO, I2C, SPI, UART, PWM ครบถ้วน
• เหมาะสำหรับโปรเจกต์ Robotics และ AI

📦 ในกล่องประกอบด้วย:
• CMM-K230 Board x1
• USB-C Cable x1
• คู่มือการใช้งาน`,
    specifications: [
      { label: "CPU", value: "K230 Dual-core RISC-V" },
      { label: "AI Performance", value: "1 TOPS NPU" },
      { label: "Memory", value: "512MB DDR3" },
      { label: "Storage", value: "16MB Flash" },
      { label: "Camera", value: "Built-in 2MP" },
      { label: "GPIO", value: "30 pins" },
    ],
  },
  "2": {
    id: 2,
    name: "Servo Motor SG90 90 องศา",
    price: 45,
    originalPrice: 59,
    discount: 24,
    rating: 4.6,
    reviews: 89,
    sold: 5678,
    images: ["/servo.png", "/servo.png", "/servo.png", "/servo.png"],
    description: `เซอร์โวมอเตอร์ SG90 ขนาดเล็ก หมุนได้ 90 องศา เหมาะสำหรับโปรเจกต์ Robotics และ Arduino

📌 คุณสมบัติ:
• หมุนได้ 0-90 องศา
• แรงบิด 1.6 kg-cm
• ใช้แรงดัน 3.3V-5V
• ขนาดเล็กกะทัดรัด
• สายเชื่อมต่อพร้อม`,
    specifications: [
      { label: "องศาการหมุน", value: "0-90 องศา" },
      { label: "แรงบิด", value: "1.6 kg-cm" },
      { label: "แรงดัน", value: "3.3V - 5V" },
      { label: "น้ำหนัก", value: "9g" },
    ],
  },
  "3": {
    id: 3,
    name: "LDR Module เซนเซอร์ตรวจจับแสง",
    price: 15,
    originalPrice: 20,
    discount: 25,
    rating: 4.5,
    reviews: 67,
    sold: 3456,
    images: ["/LDR-Module.png", "/LDR-Module.png", "/LDR-Module.png", "/LDR-Module.png"],
    description: `โมดูลเซนเซอร์ตรวจจับแสง LDR สำหรับโปรเจกต์ Arduino

📌 คุณสมบัติ:
• ตรวจจับความสว่างได้
• มี potentiometer ปรับความไว
• ส่งสัญญาณ Analog/Digital
• ง่ายต่อการใช้งาน`,
    specifications: [
      { label: "Output", value: "Analog + Digital" },
      { label: "แรงดัน", value: "3.3V - 5V" },
      { label: "ขนาด", value: "32mm x 14mm" },
    ],
  },
};

// สำหรับ static export ต้องมี generateStaticParams
export function generateStaticParams() {
  return [
    { id: "1" },
    { id: "2" },
    { id: "3" },
  ];
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products[params.id as keyof typeof products];

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">ไม่พบสินค้า</p>
      </div>
    );
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductDetail product={product} />
    </Suspense>
  );
}
