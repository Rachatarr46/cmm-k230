"use client";

import { TableOfContents } from "@/components/TableOfContents";
import { CodeBlock } from "@/components/CodeBlock";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from 'framer-motion';
import { TextGenerateEffect } from '@/components/aceternity/ui/text-generate-effect';
import { DotPattern } from '@/components/aceternity/ui/dot-pattern';
import { GridPattern } from '@/components/aceternity/ui/grid-pattern';
import { BorderBeam } from '@/components/aceternity/ui/border-beam';
import { Meteors } from '@/components/ui/meteors';
import { CheckCircle, XCircle, Zap, Cpu, ArrowRight, Shield } from 'lucide-react';

const tocItems = [
  { id: "what-is-spi", title: "SPI คืออะไร", level: 2 },
  { id: "spi-signals", title: "สายสัญญาณของ SPI", level: 2 },
  { id: "working-principle", title: "หลักการทำงาน", level: 2 },
  { id: "spi-modes", title: "โหมดการทำงานของ SPI", level: 2 },
  { id: "communication-sequence", title: "ลำดับการสื่อสาร SPI", level: 2 },
  { id: "speed", title: "ความเร็วในการสื่อสาร", level: 2 },
  { id: "pros", title: "ข้อดีของ SPI", level: 2 },
  { id: "cons", title: "ข้อจำกัดของ SPI", level: 2 },
  { id: "applications", title: "การใช้งาน SPI ที่พบบ่อย", level: 2 },
  { id: "comparison", title: "เปรียบเทียบ SPI กับโปรโตคอลอื่น", level: 2 },
  { id: "summary", title: "สรุป", level: 2 },
  { id: "spi-commands", title: "คำสั่งการใช้งาน SPI", level: 2 },
];

export default function SPIPage() {
  return (
    <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-12 relative">
      {/* Subtle background pattern */}
      <DotPattern className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 lg:gap-8">
        {/* Table of Contents - Left side (hidden on mobile) */}
        <TableOfContents items={tocItems} />

        {/* Main Content */}
        <div className="min-w-0 w-full">
          {/* Hero Section */}
          <div className="relative mb-6 sm:mb-12 overflow-hidden rounded-xl sm:rounded-2xl border border-[#362b4d] bg-[#1F1A3D]">
            <Meteors number={25} className="absolute inset-0" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative p-4 sm:p-6 md:p-8 lg:p-12 text-center z-30"
            >
              <TextGenerateEffect
                words="SPI"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug"
              />
              <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
                Serial Peripheral Interface สำหรับ K230
              </p>
            </motion.div>
          </div>

          {/* SPI คืออะไร */}
          <section id="what-is-spi" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12 relative">
            <div className="absolute inset-0 -z-10">
              <GridPattern className="w-full h-full [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <TextGenerateEffect
                words="SPI คืออะไร"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-300 dark:border-gray-700">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
                    <strong className="text-black dark:text-white">SPI (Serial Peripheral Interface)</strong> คือโปรโตคอลการสื่อสารแบบอนุกรมความเร็วสูง ใช้กันอย่างแพร่หลายในระบบฝังตัว (Embedded Systems) สำหรับการเชื่อมต่อระหว่างไมโครคอนโทรลเลอร์กับอุปกรณ์ต่อพ่วง เช่น หน่วยความจำ แสดงผล หรือเซนเซอร์ความเร็วสูง
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
                    <Card className="bg-gray-100 dark:bg-gray-900 border-gray-400 dark:border-gray-600">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          <strong>พัฒนาโดย:</strong> Motorola
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gray-100 dark:bg-gray-900 border-gray-400 dark:border-gray-600">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          <strong>ประเภท:</strong> Synchronous
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gray-100 dark:bg-gray-900 border-gray-400 dark:border-gray-600">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          <strong>โครงสร้าง:</strong> Master–Slave
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gray-100 dark:bg-gray-900 border-gray-400 dark:border-gray-600">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          <strong>การสื่อสาร:</strong> Full-Duplex
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* สายสัญญาณของ SPI */}
          <section id="spi-signals" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <TextGenerateEffect
                words="สายสัญญาณของ SPI"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-300 dark:border-gray-700">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    SPI ใช้สายอย่างน้อย 4 เส้น ดังนี้
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b-2 border-gray-900 dark:border-gray-100">
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            สายสัญญาณ
                          </th>
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            ชื่ออื่น
                          </th>
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            หน้าที่
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3">
                            <Badge className="bg-black text-white dark:bg-white dark:text-black">SCLK</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            SCK
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            สัญญาณนาฬิกาจาก Master
                          </td>
                        </tr>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3">
                            <Badge className="bg-gray-800 text-white dark:bg-gray-200 dark:text-black">MOSI</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            SDI
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            ข้อมูลจาก Master ไป Slave
                          </td>
                        </tr>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3">
                            <Badge className="bg-gray-700 text-white dark:bg-gray-300 dark:text-black">MISO</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            SDO
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            ข้อมูลจาก Slave ไป Master
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3">
                            <Badge className="bg-gray-600 text-white dark:bg-gray-400 dark:text-black">CS / SS</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            Chip Select
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            เลือก Slave (Active Low)
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-900 border-l-4 border-gray-900 dark:border-gray-100 rounded">
                    <p className="text-gray-900 dark:text-gray-100 font-semibold">
                       หากมีหลาย Slave จะต้องใช้สาย CS แยกสำหรับแต่ละอุปกรณ์
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* หลักการทำงาน */}
          <section id="working-principle" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <TextGenerateEffect
                words="หลักการทำงาน"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <Card className="border-l-4 border-l-white-500 dark:border-l-gray-100">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <Cpu className="w-8 h-8 mb-3 text-gray-900 dark:text-white" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      Master Control
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      Master เป็นผู้ควบคุม Clock
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-white-500 dark:border-l-gray-200">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <Shield className="w-8 h-8 mb-3 text-gray-800 dark:text-gray-200" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      CS Activation
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      การสื่อสารเกิดขึ้นเมื่อ CS ถูกดึงลง LOW
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-white-500 dark:border-l-gray-300">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <Zap className="w-8 h-8 mb-3 text-gray-700 dark:text-gray-300" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      Bit Transfer
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      ทุกหนึ่งจังหวะ Clock จะมีการส่งและรับข้อมูล 1 บิต
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-white-500 dark:border-l-gray-400">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <ArrowRight className="w-8 h-8 mb-3 text-gray-600 dark:text-gray-400" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      MSB / LSB
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      ข้อมูลถูกส่งแบบ MSB หรือ LSB ก่อน ขึ้นอยู่กับการตั้งค่า
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          {/* โหมดการทำงานของ SPI */}
          <section id="spi-modes" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <TextGenerateEffect
                words="โหมดการทำงานของ SPI"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-300 dark:border-gray-700">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    SPI มีโหมดการทำงาน 4 โหมด ขึ้นอยู่กับค่า Clock Polarity (CPOL) และ Clock Phase (CPHA)
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b-2 border-gray-900 dark:border-gray-100">
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            SPI Mode
                          </th>
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            CPOL
                          </th>
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            CPHA
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3">
                            <Badge className="bg-black text-white dark:bg-white dark:text-black">Mode 0</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">0</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">0</td>
                        </tr>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3">
                            <Badge className="bg-gray-800 text-white dark:bg-gray-200 dark:text-black">Mode 1</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">0</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">1</td>
                        </tr>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3">
                            <Badge className="bg-gray-700 text-white dark:bg-gray-300 dark:text-black">Mode 2</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">1</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">0</td>
                        </tr>
                        <tr>
                          <td className="p-3">
                            <Badge className="bg-gray-600 text-white dark:bg-gray-400 dark:text-black">Mode 3</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">1</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">1</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-900 border-l-4 border-gray-900 dark:border-gray-100 rounded">
                    <p className="text-gray-900 dark:text-gray-100 font-semibold">
                       Master และ Slave ต้องตั้งค่าโหมดให้ตรงกัน มิฉะนั้นข้อมูลจะผิดพลาด
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* ลำดับการสื่อสาร SPI */}
          <section id="communication-sequence" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <TextGenerateEffect
                words="ลำดับการสื่อสาร SPI"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-300 dark:border-gray-700">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <div className="space-y-3">
                    {[
                      { step: "1", text: "Master ดึง CS = LOW" },
                      { step: "2", text: "ส่ง Clock และข้อมูลผ่าน MOSI" },
                      { step: "3", text: "Slave ส่งข้อมูลกลับผ่าน MISO พร้อมกัน" },
                      { step: "4", text: "Master ดัน CS = HIGH เพื่อจบการสื่อสาร" },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                        className="flex items-center gap-4 p-3 bg-gray-100 dark:bg-gray-900 rounded-lg border border-gray-300 dark:border-gray-700"
                      >
                        <div className="w-12 h-12 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center text-2xl font-bold">
                          {item.step}
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 font-medium">
                          {item.text}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* ความเร็วในการสื่อสาร */}
          <section id="speed" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <TextGenerateEffect
                words="ความเร็วในการสื่อสาร"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <Card className="bg-gray-100 dark:bg-black border border-gray-300 dark:border-gray-700">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="text-3xl mb-3"></div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      ความเร็วกว้างขวาง
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                      ความเร็วตั้งแต่ระดับ kHz จนถึงหลายสิบ MHz
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-gray-200 dark:bg-gray-900 border border-gray-400 dark:border-gray-600">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="text-3xl mb-3"></div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      ไม่มีมาตรฐานตายตัว
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                      ขึ้นอยู่กับความสามารถของ Master และ Slave
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-gray-300 dark:bg-gray-800 border border-gray-500 dark:border-gray-500">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="text-3xl mb-3"></div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      เร็วกว่า
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                      ความเร็วสูงกว่า UART และ I2C อย่างมาก
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          {/* ข้อดีของ SPI */}
          <section id="pros" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <TextGenerateEffect
                words="ข้อดีของ SPI"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="border-t-4 border-t-gray-900 dark:border-t-gray-100 bg-gray-50 dark:bg-gray-900">
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <CheckCircle className="w-6 h-6 text-gray-900 dark:text-white flex-shrink-0 mt-0.5" />
                      <span>ความเร็วสูง</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <CheckCircle className="w-6 h-6 text-gray-900 dark:text-white flex-shrink-0 mt-0.5" />
                      <span>Full-Duplex Communication</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <CheckCircle className="w-6 h-6 text-gray-900 dark:text-white flex-shrink-0 mt-0.5" />
                      <span>Protocol เรียบง่าย ไม่มี Address Overhead</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <CheckCircle className="w-6 h-6 text-gray-900 dark:text-white flex-shrink-0 mt-0.5" />
                      <span>เหมาะกับอุปกรณ์ที่ต้องการ Bandwidth สูง</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* ข้อจำกัดของ SPI */}
          <section id="cons" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <TextGenerateEffect
                words="ข้อจำกัดของ SPI"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="border-t-4 border-t-gray-400 dark:border-t-gray-600 bg-gray-100 dark:bg-gray-800">
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <XCircle className="w-6 h-6 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                      <span>ใช้จำนวนสายสัญญาณมาก</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <XCircle className="w-6 h-6 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                      <span>ไม่มีมาตรฐาน Frame กลาง</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <XCircle className="w-6 h-6 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                      <span>ไม่เหมาะกับระยะทางไกล</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <XCircle className="w-6 h-6 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                      <span>ต้องจัดการ Chip Select เอง</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* การใช้งาน SPI ที่พบบ่อย */}
          <section id="applications" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <TextGenerateEffect
                words="การใช้งาน SPI ที่พบบ่อย"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { icon: "", text: "หน่วยความจำ Flash (เช่น W25Qxx)" },
                  { icon: "", text: "SD Card" },
                  { icon: "", text: "TFT / OLED Display" },
                  { icon: "", text: "ADC / DAC ความเร็วสูง" },
                  { icon: "", text: "RF Module (เช่น nRF24L01)" },
                ].map((item, index) => (
                  <Card key={index} className="border-l-4 border-l-gray-800 dark:border-l-gray-200 bg-gray-50 dark:bg-gray-900">
                    <CardContent className="p-4">
                      <div className="text-3xl mb-2">{item.icon}</div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm">
                        {item.text}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </section>

          {/* เปรียบเทียบ SPI กับโปรโตคอลอื่น */}
          <section id="comparison" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.15 }}
            >
              <TextGenerateEffect
                words="เปรียบเทียบ SPI กับโปรโตคอลอื่น"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-300 dark:border-gray-700">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b-2 border-gray-900 dark:border-gray-100">
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            โปรโตคอล
                          </th>
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            จำนวนสาย
                          </th>
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            ความเร็ว
                          </th>
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            Duplex
                          </th>
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            Multi-Device
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3">
                            <Badge variant="outline" className="border-gray-900 dark:border-gray-100">UART</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">2</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">ปานกลาง</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">Half</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">ไม่รองรับ</td>
                        </tr>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3">
                            <Badge variant="outline" className="border-gray-700 dark:border-gray-200">I2C</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">2</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">ปานกลาง</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">Half</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">รองรับ</td>
                        </tr>
                        <tr>
                          <td className="p-3">
                            <Badge className="bg-black text-white dark:bg-white dark:text-black">SPI</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">4+</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">สูง</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">Full</td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">รองรับ</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* สรุป */}
          <section id="summary" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <TextGenerateEffect
                words="สรุป"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="bg-gray-100 dark:bg-gray-900 border border-gray-400 dark:border-gray-600">
                <CardContent className="p-6">
                  <p className="text-gray-700 dark:text-gray-300 text-lg">
                    SPI เป็นโปรโตคอลที่เหมาะสำหรับงานที่ต้องการความเร็วสูงและการตอบสนองต่ำ โดยแลกกับจำนวนสายสัญญาณที่เพิ่มขึ้น ผู้พัฒนาจำเป็นต้องเลือกใช้ให้เหมาะสมกับลักษณะงานและข้อจำกัดของระบบ
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* คำสั่งการใช้งาน SPI */}
          <section id="spi-commands" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
            >
              <TextGenerateEffect
                words="คำสั่งการใช้งาน SPI"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-300 dark:border-gray-700">
                <BorderBeam />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <CodeBlock
                    code={`from machine import FPIOA, Pin, SPI
เรียกใช้ lib FPIOA Pin และ SPI
fpioa = FPIOA()

ตั้งค่า pin ต่างๆ
fpioa.set_function(14, FPIOA.GPIO14)
fpioa.set_function(15, FPIOA.QSPI0_CLK)
fpioa.set_function(16, FPIOA.QSPI0_D0)
fpioa.set_function(17, FPIOA.QSPI0_D1)

กำหนดให้ cs เป็น  ลอจิก HIGH
cs = Pin(14, Pin.OUT, pull=Pin.PULL_NONE, drive=15)
cs.value(1)

ตั้งค่า SPI ความเร็วในการสื่อสาร 1Mhz
spi = SPI(1, baudrate=1000 * 1000, polarity=0, phase=0, bits=8)

คำสั่งส่งข้อมูล โดนส่งเป็น bytearray ตัวอย่าส่ง 0x06 หรือจะส่ง แบบหลายๆตัวก็ได้ ดังนี้ bytearray([0x06,0x05,0x04])
spi.write(bytearray([0x06]))

คำสั่งโปรแกรมในการรับ เลข 1 คือจำนวนที่จะรับ  1 byte ถ้าใส่ 10 ก็จะได้ bytearray 10ตัว
busy = spi.read(1)
write_buf = bytearray([0x9F,0xff, 0xff, 0xff])
read_buf = bytearray(4)
spi.write_readinto(write_buf, read_buf)`}
                    language="python"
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
