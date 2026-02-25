"use client";

import { TableOfContents } from "@/components/TableOfContents";
import { CodeBlock } from "@/components/CodeBlock";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from 'framer-motion';
import { TextGenerateEffect } from '@/components/aceternity/ui/text-generate-effect';
import { DotPattern } from '@/components/aceternity/ui/dot-pattern';
import { GridPattern } from '@/components/aceternity/ui/grid-pattern';
import { BorderBeam } from '@/components/aceternity/ui/border-beam';
import { Highlight } from '@/components/aceternity/ui/highlight';
import { Meteors } from '@/components/ui/meteors';
import { ArrowRight, ArrowLeft, Clock, Zap, CheckCircle, XCircle, Radio } from 'lucide-react';

const tocItems = [
  { id: "what-is-uart", title: "UART คืออะไร", level: 2 },
  { id: "uart-working", title: "หลักการทำงานของ UART", level: 2 },
  { id: "frame-structure", title: "โครงสร้างเฟรมข้อมูล UART", level: 2 },
  { id: "baud-rate", title: "Baud Rate", level: 2 },
  { id: "data-transmission", title: "การรับ–ส่งข้อมูล", level: 2 },
  { id: "pros-cons", title: "ข้อดีและข้อจำกัด", level: 2 },
  { id: "uart-commands", title: "คำสั่งการใช้งาน UART", level: 2 },
  { id: "pms7003-example", title: "ตัวอย่างการใช้งาน PMS7003", level: 2 },
];

export default function UARTPage() {
  return (
    <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-12 relative">
      {/* Subtle background pattern */}
      <DotPattern className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 lg:gap-8">
        {/* Table of Contents - Left side */}
        <TableOfContents items={tocItems} />

        {/* Main Content */}
        <div className="min-w-0 w-full">
          {/* Hero Section */}
          <div className="relative mb-4 sm:mb-6 md:mb-8 lg:mb-12 overflow-hidden rounded-xl sm:rounded-2xl border border-[#362b4d] bg-[#1F1A3D]">
            <Meteors number={25} className="absolute inset-0" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative p-4 sm:p-6 md:p-8 lg:p-12 text-center z-30"
            >
              <TextGenerateEffect
                words="UART"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug"
              />
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
                Universal Asynchronous Receiver/Transmitter สำหรับ k230
              </p>
            </motion.div>
          </div>

          {/* What is UART */}
          <section id="what-is-uart" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12 relative">
            <div className="absolute inset-0 -z-10">
              <GridPattern className="w-full h-full [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <TextGenerateEffect
                words="UART คืออะไร"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    <strong className="text-black dark:text-white">UART (Universal Asynchronous Receiver/Transmitter)</strong> คือโปรโตคอลการสื่อสารแบบอนุกรม (Serial Communication) ที่ใช้รับ–ส่งข้อมูลระหว่างอุปกรณ์ดิจิทัล เช่น
                  </p>

                  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 mb-8 border border-gray-200 dark:border-gray-700">
                    <p className="text-gray-900 dark:text-gray-100 text-center text-lg">
                      ไมโครคอนโทรลเลอร์ ↔ คอมพิวเตอร์ ↔ โมดูลต่าง ๆ
                    </p>
                  </div>

                  <div className="relative p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                    <BorderBeam className="" />
                    <p className="text-gray-900 dark:text-gray-100 flex items-center gap-3">
                      <Radio className="w-6 h-6 text-gray-500 flex-shrink-0" />
                      <span>
                        <strong>จุดเด่น:</strong> ไม่ต้องใช้สัญญาณนาฬิการ่วมกัน (Asynchronous)
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* UART Working Principle */}
          <section id="uart-working" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                หลักการทำงานของ UART
              </h2>

              <Card>
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    UART ใช้สายสื่อสารหลัก 2 เส้น
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8">
                    <Card className="border-l-4 border-l-white-500 bg-gray-50 dark:bg-gray-900">
                      <CardContent className="p-3 sm:p-4 md:p-6">
                        <div className="flex items-center gap-3 mb-3">
                       
                          <h4 className="font-semibold text-gray-900 dark:text-white text-lg">TX (Transmit)</h4>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">ส่งข้อมูล</p>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-white-500 bg-gray-50 dark:bg-gray-900">
                      <CardContent className="p-3 sm:p-4 md:p-6">
                        <div className="flex items-center gap-3 mb-3">
                       
                          <h4 className="font-semibold text-gray-900 dark:text-white text-lg">RX (Receive)</h4>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">รับข้อมูล</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                    <p className="text-gray-900 dark:text-gray-100 text-center">
                      (และมักมี GND ร่วมกัน)
                    </p>
                  </div>

                  <div className="mt-8 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                    <p className="text-gray-900 dark:text-gray-100 text-lg">
                      ข้อมูลจะถูกส่งทีละบิต เรียงตามเวลา
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Frame Structure */}
          <section id="frame-structure" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                โครงสร้างเฟรมข้อมูล UART
              </h2>

              <Card>
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    ข้อมูล 1 เฟรม ประกอบด้วย
                  </p>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-100 dark:bg-gray-800">
                          <th className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-left text-gray-900 dark:text-white font-semibold">ส่วน</th>
                          <th className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-left text-gray-900 dark:text-white font-semibold">รายละเอียด</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-900 dark:text-gray-100 font-semibold">Start Bit</td>
                          <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-700 dark:text-gray-300">1 บิต (ค่า 0)</td>
                        </tr>
                        <tr className="bg-gray-50 dark:bg-gray-900">
                          <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-900 dark:text-gray-100 font-semibold">Data Bits</td>
                          <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-700 dark:text-gray-300">5–9 บิต (นิยม 8 บิต)</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-900 dark:text-gray-100 font-semibold">Parity Bit</td>
                          <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-700 dark:text-gray-300">ใช้ตรวจสอบความผิดพลาด (Optional)</td>
                        </tr>
                        <tr className="bg-gray-50 dark:bg-gray-900">
                          <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-900 dark:text-gray-100 font-semibold">Stop Bit</td>
                          <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-gray-700 dark:text-gray-300">1 หรือ 2 บิต (ค่า 1)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                    <p className="text-gray-900 dark:text-gray-100 text-lg text-center">
                      <strong>ตัวอย่างที่นิยม:</strong> 8N1 → 8 Data bits, No parity, 1 Stop bit
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Baud Rate */}
          <section id="baud-rate" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                Baud Rate
              </h2>

              <Card>
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
                    Baud Rate คืออัตราความเร็วในการส่งข้อมูล (บิต/วินาที)
                  </p>

                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">ตัวอย่างที่ใช้บ่อย</h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <Card className="bg-white dark:bg-black border-gray-200 dark:border-gray-700">
                      <CardContent className="p-6 text-center">
                        <div className="text-3xl font-bold text-gray-600 dark:text-gray-400 mb-2">9600</div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">bps</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-6 text-center">
                        <div className="text-3xl font-bold text-gray-600 dark:text-gray-400 mb-2">19200</div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">bps</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-6 text-center">
                        <div className="text-3xl font-bold text-gray-600 dark:text-gray-400 mb-2">115200</div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">bps</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                    <p className="text-gray-900 dark:text-gray-100 flex items-center gap-3">
                      <Clock className="w-6 h-6 flex-shrink-0" />
                      <span>
                        <strong>หมายเหตุ:</strong> อุปกรณ์ทั้งสองฝั่งต้องตั้งค่า Baud Rate ตรงกัน
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Data Transmission */}
          <section id="data-transmission" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                การรับ–ส่งข้อมูล
              </h2>

              <Card>
                <CardContent className="p-8">
                  <div className="space-y-4">
                    <Card className="bg-gray-50 dark:bg-gray-900">
                      <CardContent className="p-4">
                        <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                          <Badge className="bg-black dark:bg-white text-white dark:text-black">1</Badge>
                          ส่งข้อมูลเป็นลำดับบิต (LSB → MSB)
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-50 dark:bg-gray-900">
                      <CardContent className="p-4">
                        <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                          <Badge className="bg-black dark:bg-white text-white dark:text-black">2</Badge>
                          ฝั่งรับใช้ Baud Rate เป็นตัวอ้างอิงเวลา
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-100 dark:bg-gray-800">
                      <CardContent className="p-4">
                        <p className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
                          <Badge className="bg-black dark:bg-white text-white dark:text-black">3</Badge>
                          ถ้า Baud Rate ไม่ตรง → ข้อมูลผิดพลาด
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Pros and Cons */}
          <section id="pros-cons" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                ข้อดีและข้อจำกัดของ UART
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Pros */}
                <Card className="relative overflow-hidden border-gray-200 dark:border-gray-700">
                  <BorderBeam className="" />
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 dark:text-gray-600 dark:text-gray-400 mb-6 flex items-center gap-2">
                      <CheckCircle className="w-6 h-6" />
                      ข้อดี
                    </h3>
                    <div className="space-y-3">
                      <Card className="bg-white dark:bg-gray-900">
                        <CardContent className="p-4">
                          <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                            
                            วงจรง่าย
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-white dark:bg-gray-900">
                        <CardContent className="p-4">
                          <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                            
                            ใช้สายสัญญาณน้อย
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-white dark:bg-gray-900">
                        <CardContent className="p-4">
                          <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                            
                            เหมาะกับงาน Debug และสื่อสารทั่วไป
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>

                {/* Cons */}
                <Card className="relative overflow-hidden border-gray-200 dark:border-gray-700">
                  <BorderBeam className="" />
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-6 flex items-center gap-2">
                      <XCircle className="w-6 h-6" />
                      ข้อจำกัด
                    </h3>
                    <div className="space-y-3">
                      <Card className="bg-white dark:bg-gray-900">
                        <CardContent className="p-4">
                          <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                             ระยะทางสั้น
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-white dark:bg-gray-900">
                        <CardContent className="p-4">
                          <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                             สื่อสารได้แค่ 2 อุปกรณ์ (Point-to-Point)
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-white dark:bg-gray-900">
                        <CardContent className="p-4">
                          <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                             ความเร็วต่ำกว่า SPI
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* UART Commands */}
          <section id="uart-commands" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                คำสั่งการใช้งาน UART
              </h2>

              <div className="space-y-6">
                <CodeBlock
                  code={`from machine import UART
# เรียกใช้งาน lib UART

from machine import FPIOA
# เรียกใช้งาน FPIOA เอาใว้ตั้งค่า pin TXD และ RXD กับขา gpio

fpioa = FPIOA()
fpioa.set_function(3, fpioa.UART1_TXD)
fpioa.set_function(4, fpioa.UART1_RXD)
# คำสั่งเช็ต pin

uart = UART(UART.UART1, baudrate=115200, bits=UART.EIGHTBITS, parity=UART.PARITY_NONE, stop=UART.STOPBITS_ONE)
# คำสั้งกำหนด ค่าเริ่มต้น ที่สำคัญ baudrate ตั้งใส่ให้ตรงกับโมดูลที่เราจะเอาไปใช้

r = uart.write("UART test wwwwwwwwwwwww")
# คำสั่งในการส่งข้อมูลออก จะส่งข้อความ UART test wwwwwwwwwwwww ออก

r = uart.read()
# คำสั่งในการรับข้อมูล

r = uart.readline()
# คำสั่งในการรับข้อมูลแบบเป็นบรรทัด

b = bytearray(8)
r = uart.readinto(b)
# คำสั่งอ่านจนครบตามจำนวนแล้วเก็บใว้ใน bytearray เลย`}
                  language="python"
                  filename="uart_basic_commands.py"
                />
              </div>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* PMS7003 Example */}
          <section id="pms7003-example" className="scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                ตัวอย่างการใช้งาน PMS7003
              </h2>

              <Card className="mb-6">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">โค้ดตัวอย่าง</h3>
                  <CodeBlock
                    code={`from machine import UART, FPIOA
import time

# FPIOA mapping
fpioa = FPIOA()
fpioa.set_function(3, fpioa.UART1_TXD)
fpioa.set_function(4, fpioa.UART1_RXD)

# UART for PMS7003
uart = UART(
    UART.UART1,
    baudrate=9600,
    bits=UART.EIGHTBITS,
    parity=UART.PARITY_NONE,
    stop=UART.STOPBITS_ONE,
    timeout=1000
)

def read_pms7003():
    if uart.any() >= 32:
        data = uart.read(32)
        if data[0] == 0x42 and data[1] == 0x4D:
            pm1  = data[16] << 8 | data[17]
            pm25 = data[18] << 8 | data[19]
            pm10 = data[20] << 8 | data[21]
            return pm1, pm25, pm10
    return None

while True:
    result = read_pms7003()
    if result:
        pm1, pm25, pm10 = result
        print("PM1.0:", pm1, "ug/m3")
        print("PM2.5:", pm25, "ug/m3")
        print("PM10 :", pm10, "ug/m3")
        print("--------------------")
    time.sleep(1)`}
                    language="python"
                    filename="pms7003_example.py"
                  />
                </CardContent>
              </Card>
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
}
