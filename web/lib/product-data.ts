// Product data for the order pages
export interface Product {
  id: string;
  name: string;
  nameTh: string;
  price: number;
  description: string;
  descriptionTh: string;
  image: string;
  specifications: Record<string, string>;
  inStock: boolean;
  category: string;
}

export const products: Product[] = [
  {
    id: "k230-board",
    name: "CanMV K230 Development Board",
    nameTh: "บอร์ดพัฒนา CanMV K230",
    price: 1290,
    description: "Powerful AI SoC development board with dual-core RISC-V processor and dedicated AI accelerator.",
    descriptionTh: "บอร์ดพัฒนา AI SoC ที่ทรงพลังพร้อมโปรเซสเซอร์ RISC-V แบบดูอัลคอร์และ AI Accelerator แยกต่างหาก",
    image: "/k230-product.png",
    inStock: true,
    category: "boards",
    specifications: {
      cpu: "Dual-core RISC-V (Big.LITTLE)",
      aiAccelerator: "0.8 TOPS @ 500MHz",
      memory: "1GB / 2GB DDR3",
      storage: "eMMC 5.1, SD 3.0",
    },
  },
  {
    id: "k230-kit",
    name: "CanMV K230 Starter Kit",
    nameTh: "ชุดเริ่มต้น CanMV K230",
    price: 1890,
    description: "Complete starter kit with K230 board, power supply, USB cable, and getting started guide.",
    descriptionTh: "ชุดเริ่มต้นแบบสมบูรณ์พร้อมบอร์ด K230, อะแดปเตอร์, สาย USB และคู่มือเริ่มต้น",
    image: "/k230-k.png",
    inStock: true,
    category: "kits",
    specifications: {
      includes: "K230 Board, Power Adapter, USB-C Cable",
      documentation: "Getting Started Guide (Thai/English)",
      support: "Community Forum Access",
    },
  },
  {
    id: "servo-mg90s",
    name: "Servo Motor MG90S",
    nameTh: "เซอร์โวมอเตอร์ MG90S",
    price: 89,
    description: "High quality metal gear servo motor perfect for robotics projects.",
    descriptionTh: "เซอร์โวมอเตอร์เกียร์โลหะคุณภาพสูงเหมาะสำหรับโปรเจ็กต์หุ่นยนต์",
    image: "/servo.png",
    inStock: true,
    category: "motors",
    specifications: {
      torque: "2.0 kg/cm",
      speed: "0.11 sec/60°",
      voltage: "4.8V - 6V",
      weight: "14g",
    },
  },
  {
    id: "led-rgb-pwm",
    name: "RGB LED Module PWM",
    nameTh: "โมดูล LED RGB PWM",
    price: 49,
    description: "RGB LED module with PWM control support for colorful lighting projects.",
    descriptionTh: "โมดูล LED RGB รองรับการควบคุม PWM สำหรับโปรเจ็กต์แสงสีสัน",
    image: "/led-pwm.png",
    inStock: true,
    category: "leds",
    specifications: {
      type: "RGB 5050",
      voltage: "3.3V - 5V",
      interface: "PWM",
      colors: "16 Million Colors",
    },
  },
  {
    id: "ldr-module",
    name: "LDR Light Sensor Module",
    nameTh: "โมดูลเซนเซอร์แสง LDR",
    price: 35,
    description: "Light sensor module with analog and digital output.",
    descriptionTh: "โมดูลเซนเซอร์แสงพร้อมสัญญาณอนาล็อกและดิจิทัล",
    image: "/LDR-Module.png",
    inStock: true,
    category: "sensors",
    specifications: {
      sensor: "LDR (Light Dependent Resistor)",
      output: "Analog + Digital",
      voltage: "3.3V - 5V",
      sensitivity: "Adjustable",
    },
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category);
}
