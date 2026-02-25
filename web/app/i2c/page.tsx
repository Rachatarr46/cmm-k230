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
import { Zap, CheckCircle, XCircle, Clock } from 'lucide-react';
import Image from "next/image";

const tocItems = [
  { id: "what-is-i2c", title: "I2C คืออะไร", level: 2 },
  { id: "i2c-signals", title: "สายสัญญาณของ I2C", level: 2 },
  { id: "working-principle", title: "หลักการทำงาน", level: 2 },
  { id: "communication-structure", title: "โครงสร้างการสื่อสาร I2C", level: 2 },
  { id: "i2c-address", title: "Address ของ I2C", level: 2 },
  { id: "clock-speed", title: "ความเร็ว (Clock Speed)", level: 2 },
  { id: "data-transfer", title: "การส่งข้อมูล (Data Transfer)", level: 2 },
  { id: "ack-nack", title: "ACK / NACK", level: 2 },
  { id: "pros-cons", title: "ข้อดีและข้อจำกัด", level: 2 },
  { id: "i2c-commands", title: "คำสั่งการใช้งาน I2C", level: 2 },
  { id: "scan-example", title: "ตัวอย่าง I2C i2c.scan()", level: 2 },
];

export default function I2CPage() {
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
                words="I2C"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug"
              />
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
                Inter-Integrated Circuit สำหรับ K230
              </p>
            </motion.div>
          </div>

          {/* I2C คืออะไร */}
          <section id="what-is-i2c" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12 relative">
            <div className="absolute inset-0 -z-10">
              <GridPattern className="w-full h-full [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <TextGenerateEffect
                words="I2C คืออะไร"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
                    <strong className="text-black-600 dark:text-gray-600 dark:text-gray-400">I2C (Inter-Integrated Circuit)</strong> คือโปรโตคอลการสื่อสารแบบอนุกรม ที่ใช้สายเพียง 2 เส้น สำหรับสื่อสารระหว่างอุปกรณ์ดิจิทัลหลายตัวบนบัสเดียวกัน
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <Card className="bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          <strong>พัฒนาโดย:</strong> Philips (ปัจจุบันคือ NXP)
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          <strong>ประเภท:</strong> Synchronous (มีสัญญาณนาฬิการ่วม)
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          <strong>โครงสร้าง:</strong> Master–Slave
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* สายสัญญาณของ I2C */}
          <section id="i2c-signals" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <TextGenerateEffect
                words="สายสัญญาณของ I2C"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    I2C ใช้สายหลัก 2 เส้น + กราวด์
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b-2 border-gray-300 dark:border-gray-700">
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            สาย
                          </th>
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            หน้าที่
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3">
                            <Badge className="bg-black dark:bg-white text-white dark:text-black">SDA</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            ส่ง/รับข้อมูล
                          </td>
                        </tr>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3">
                            <Badge className="bg-black dark:bg-white text-white dark:text-black">SCL</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            สัญญาณนาฬิกา
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3">
                            <Badge variant="outline">GND</Badge>
                          </td>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            กราวด์ร่วม
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-800 border-l-4 border-gray-500 rounded">
                    <p className="text-gray-900 dark:text-gray-100 font-semibold">
                       SDA และ SCL ต้องมี Pull-up resistor (เช่น 4.7kΩ)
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

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <Card className="border-l-4 border-l-white-500">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="text-4xl mb-3"></div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      Master Control
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      Master เป็นผู้ควบคุม Clock
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-white-500">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="text-4xl mb-3"></div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      Slave Response
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      Slave ตอบสนองตาม Address
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-white-500">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="text-4xl mb-3"></div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      8-bit + ACK
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      การรับ–ส่งข้อมูลเป็นแบบ 8 บิต + ACK/NACK
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          {/* โครงสร้างการสื่อสาร I2C */}
          <section id="communication-structure" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <TextGenerateEffect
                words="โครงสร้างการสื่อสาร I2C"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    ลำดับการสื่อสารทั่วไป
                  </h3>
                  <div className="space-y-3">
                    {[
                      { step: "1️⃣", text: "START condition" },
                      { step: "2️⃣", text: "Address (7 หรือ 10 บิต) + R/W bit" },
                      { step: "3️⃣", text: "ACK จาก Slave" },
                      { step: "4️⃣", text: "Data Byte" },
                      { step: "5️⃣", text: "ACK / NACK" },
                      { step: "6️⃣", text: "STOP condition" },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                        className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg"
                      >
                        <div className="text-2xl">{item.step}</div>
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

          {/* Address ของ I2C */}
          <section id="i2c-address" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <TextGenerateEffect
                words="Address ของ I2C"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <Card className="relative overflow-hidden">
                  <BorderBeam />
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <h3 className="text-xl font-bold text-black dark:text-gray-600 dark:text-gray-400 mb-3">
                      แบบ 7-bit
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      รองรับ 127 อุปกรณ์ (ใช้งานจริง ~112)
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                      แบบ 10-bit
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      ใช้ในงานเฉพาะ
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          {/* ความเร็ว (Clock Speed) */}
          <section id="clock-speed" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <TextGenerateEffect
                words="ความเร็ว (Clock Speed)"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b-2 border-gray-300 dark:border-gray-700">
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            Mode
                          </th>
                          <th className="text-left p-3 text-gray-900 dark:text-white font-bold">
                            ความเร็ว
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            Standard
                          </td>
                          <td className="p-3">
                            <Badge className="bg-black dark:bg-white">100 kHz</Badge>
                          </td>
                        </tr>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3 text-gray-700 dark:text-gray-300">Fast</td>
                          <td className="p-3">
                            <Badge className="bg-black dark:bg-white">400 kHz</Badge>
                          </td>
                        </tr>
                        <tr className="border-b border-gray-200 dark:border-gray-800">
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            Fast+
                          </td>
                          <td className="p-3">
                            <Badge className="bg-black dark:bg-white text-white dark:text-black">1 MHz</Badge>
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3 text-gray-700 dark:text-gray-300">
                            High Speed
                          </td>
                          <td className="p-3">
                            <Badge className="bg-black dark:bg-white">3.4 MHz</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* การส่งข้อมูล (Data Transfer) */}
          <section id="data-transfer" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <TextGenerateEffect
                words="การส่งข้อมูล (Data Transfer)"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <Card className="bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="text-3xl mb-3"></div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      MSB → LSB
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                      ส่งข้อมูลแบบ MSB → LSB
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="text-3xl mb-3"></div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      SCL = LOW
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                      SDA เปลี่ยนค่าได้เมื่อ SCL = LOW
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="text-3xl mb-3"></div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      SCL = HIGH
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                      SDA คงที่เมื่อ SCL = HIGH
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          {/* ACK / NACK */}
          <section id="ack-nack" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <TextGenerateEffect
                words="ACK / NACK"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <Card className="border-l-4 border-l-white-500 bg-gray-100 dark:bg-gray-800">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className="bg-black text-white text-lg px-3 py-1">
                        ACK (0)
                      </Badge>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">
                      รับข้อมูลเรียบร้อย
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-whtie- bg-gray-100 dark:bg-gray-800">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className="bg-black text-white text-lg px-3 py-1">
                        NACK (1)
                      </Badge>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">
                      ไม่รับข้อมูล / จบการสื่อสาร
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          {/* ข้อดีและข้อจำกัด */}
          <section id="pros-cons" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <TextGenerateEffect
                words="ข้อดีและข้อจำกัด"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <Card className="border-t-4 border-t-white-500">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <h3 className="text-xl font-bold text-gray-600 dark:text-gray-400 dark:text-gray-600 dark:text-gray-400 mb-4">
                       ข้อดีของ I2C
                    </h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                        <CheckCircle className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                        <span>ใช้สายสัญญาณน้อย</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                        <CheckCircle className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                        <span>ต่ออุปกรณ์หลายตัวบนบัสเดียว</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                        <CheckCircle className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                        <span>เหมาะกับ Sensor / EEPROM / RTC</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                <Card className="border-t-4 border-t-white-500">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <h3 className="text-xl font-bold text-gray-600 dark:text-gray-400 mb-4">
                       ข้อจำกัดของ I2C
                    </h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                        <XCircle className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                        <span>ความเร็วต่ำกว่า SPI</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                        <XCircle className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                        <span>ระยะทางสั้น</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                        <XCircle className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                        <span>ต้องระวัง Address ชนกัน</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          {/* คำสั่งการใช้งาน I2C */}
          <section id="i2c-commands" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <TextGenerateEffect
                words="คำสั่งการใช้งาน I2C"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden">
                <BorderBeam />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                    

                  <CodeBlock
                    code={`from machine import FPIOA, I2C
คำสั่งเรียกใช้ lib FPIOA และ I2C
fpioa = FPIOA()

คำสั่งคอนฟิก PIN  โดยบอร์ดของเรา ใช้ I2C2 sda ขา 12 scl ขา 11 
fpioa.set_function(11, FPIOA.IIC2_SCL)
fpioa.set_function(12, FPIOA.IIC2_SDA)

คำสั่ง ตั้งค่า i2c เท่ากับ i2c ช่องที่ 2 ความถี่ 400kHz
i2c=I2C(2, freq = 400000)

คำสั่งนี้ scan address ทั้งหมด ที่ต่อขาอยู่
print(i2c.scan())

คำสั่งนี้เป็นคำสั่งส่ง I2C_ADDR คือ address โมดูลที่ต่อใช่งาน แล้วข้อมูลที่จะส่ง เป็น bytearray ในตัวอย่าง ส่ง 0x00 และ 0x01
I2C_ADDR  = 0x55
i2c.writeto(I2C_ADDR, bytearray([0x00, 0x01]))

คำสั่งนี้เป็นคำสั่งส่ง อีกแบบ โดย I2C_ADDR เหมือนเดิม ตัวต่อไป 0x6B เป็น register และ b'\x00' คือ bytearray ที่จะส่งไปใน register โดยส่ง 0x00
i2c.writeto_mem(I2C_ADDR , 0x6B, b'\x00')

คำสั่งนี้เป็นคำสั่งอ่านค่าใน register  โดย I2C_ADDR เหมือนเดิม 0x75 เป็น register ที่จะอ่าน ส่วน 1 คืออ่าน 1 byte
out= i2c.readfrom_mem(I2C_ADDR, 0x75, 1)`}
                    language="python"
                  />
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* ตัวอย่าง I2C i2c.scan() */}
          <section id="scan-example" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
            >
              <TextGenerateEffect
                words="ตัวอย่าง I2C i2c.scan()"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              {/* I2C Image */}
              <Card className="mb-6">
                <CardContent className="p-3 sm:p-4 md:p-6">
                  <div className="relative w-full h-64 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                    <Image
                      src="/i2c.png"
                      alt="I2C Connection Diagram"
                      fill
                      className="object-contain"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden mb-6">
                <BorderBeam />
                <CardContent className="p-6 relative z-10">
                  <CodeBlock
                    code={`from machine import FPIOA, I2C

fpioa = FPIOA()
fpioa.set_function(11, FPIOA.IIC2_SCL)
fpioa.set_function(12, FPIOA.IIC2_SDA)

i2c = I2C(2, freq=400000)
print(i2c.scan())`}
                    language="python"
                  />
                </CardContent>
              </Card>

              <Card className="mt-6 bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <CardContent className="p-3 sm:p-4 md:p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    สรุป
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    โปรแกรมจะแสดง address ของอุปกรณ์ที่ต่ออยู่ทั้งหมด
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
}
