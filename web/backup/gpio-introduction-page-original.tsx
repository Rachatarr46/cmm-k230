"use client";

import { TableOfContents } from "@/components/TableOfContents";
import { CodeBlock } from "@/components/CodeBlock";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

const tocItems = [
  { id: "what-is-gpio", title: "GPIO คืออะไร", level: 2 },
  { id: "gpio-modes", title: "โหมดของ GPIO", level: 2 },
  { id: "gpio-input", title: "GPIO Input", level: 2 },
  { id: "switch-input", title: "การรับสัญญาณจากสวิตช์", level: 2 },
  { id: "basic-circuit", title: "วงจรพื้นฐาน", level: 2 },
  { id: "summary", title: "สรุป", level: 2 },
  { id: "external-pullup", title: "ตัวอย่าง Pull-up ภายนอก", level: 2 },
  { id: "external-pulldown", title: "ตัวอย่าง Pull-down ภายนอก", level: 2 },
  { id: "internal-pullup", title: "ตัวอย่าง Pull-up ภายใน", level: 2 },
  { id: "internal-pulldown", title: "ตัวอย่าง Pull-down ภายใน", level: 2 },
  { id: "usage-summary", title: "สรุปการใช้งาน", level: 2 },
  { id: "gpio-output", title: "GPIO Output + LED", level: 2 },
  { id: "pwm", title: "PWM (Pulse Width Modulation)", level: 2 },
];

export default function GPIOIntroductionPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
        {/* Table of Contents - Left side */}
        <TableOfContents items={tocItems} />

        {/* Main Content */}
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              GPIO Introduction
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              พื้นฐาน GPIO (General Purpose Input/Output)
            </p>

            <Card className="overflow-hidden border-gray-200 dark:border-gray-700">
              <CardContent className="p-0">
                <img
                  src="/GPIO-k230.png"
                  alt="GPIO K230 Pinout"
                  className="w-full max-w-3xl h-auto"
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* What is GPIO */}
          <section id="what-is-gpio" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                GPIO คืออะไร
              </h2>

              <Card className="border-gray-200 dark:border-gray-700 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                <CardContent className="p-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                    <strong className="text-blue-600 dark:text-blue-400">GPIO (General Purpose Input / Output)</strong> คือขาพินที่ใช้รับสัญญาณ (Input) หรือส่งสัญญาณ (Output) ระหว่างบอร์ดไมโครคอนโทรลเลอร์กับอุปกรณ์ภายนอก <span className="text-black dark:text-white">เช่น LED, ปุ่มกด, เซนเซอร์, รีเลย์ เป็นต้น</span>
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* GPIO Modes */}
          <section id="gpio-modes" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                โหมดของ GPIO
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className="bg-blue-500">INPUT</Badge>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        โหมด Input
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      ใช้รับสัญญาณจากภายนอก เช่น ปุ่มกด, เซนเซอร์
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className="bg-green-500">OUTPUT</Badge>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        โหมด Output
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      ใช้ส่งสัญญาณออก เช่น เปิด/ปิด LED, ขับมอเตอร์
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* GPIO Input */}
          <section id="gpio-input" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                GPIO Input (การรับข้อมูลแบบดิจิทัล)
              </h2>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    Input คือการทำงานของขา GPIO ในโหมดรับข้อมูลจากอุปกรณ์ภายนอกเข้าสู่บอร์ดไมโครคอนโทรลเลอร์ โดยข้อมูลที่รับเข้ามาจะอยู่ในรูปแบบ <span className="font-semibold text-purple-600 dark:text-purple-400">สัญญาณดิจิทัล (Digital Signal)</span> ซึ่งสามารถมีค่าได้เพียง 2 สถานะเท่านั้น
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border-gray-300 dark:border-gray-600">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="border-gray-500 text-gray-700 dark:text-gray-400">HIGH</Badge>
                          <span className="text-sm text-gray-500 dark:text-gray-400">ลอจิก 1</span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          มีแรงดันไฟฟ้าอยู่ที่ขา GPIO
                          <br />
                          <span className="text-sm text-gray-500 dark:text-gray-400">(โดยทั่วไปประมาณ 3.3V)</span>
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border-gray-300 dark:border-gray-600">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="border-gray-500 text-gray-700 dark:text-gray-400">LOW</Badge>
                          <span className="text-sm text-gray-500 dark:text-gray-400">ลอจิก 0</span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          ไม่มีแรงดันไฟฟ้า
                          <br />
                          <span className="text-sm text-gray-500 dark:text-gray-400">หรือแรงดันใกล้เคียง 0V</span>
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="text-sm text-blue-900 dark:text-blue-300">
                      💡 <strong>หมายเหตุ:</strong> เมื่อกำหนด GPIO ให้เป็นโหมด Input ขานั้นจะ <strong>ไม่จ่ายไฟออกไปยังภายนอก</strong> แต่จะทำหน้าที่ตรวจสอบและอ่านสถานะของแรงดันไฟฟ้าที่ถูกป้อนเข้ามาเท่านั้น
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* Switch Input */}
          <section id="switch-input" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                การรับสัญญาณ Input จากสวิตช์ (Switch)
              </h2>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    หนึ่งในอุปกรณ์ที่นิยมใช้กับ GPIO Input มากที่สุดคือ <strong>สวิตช์หรือปุ่มกด (Push Button)</strong> ซึ่งทำหน้าที่เปิด–ปิดวงจรไฟฟ้า
                  </p>

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    หลักการทำงานของสวิตช์
                  </h3>

                  <div className="space-y-4">
                    <Card className="border-l-4 border-l-gray-400">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                            <span className="text-2xl">⭕</span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">ไม่กดสวิตช์ (Open Circuit)</h4>
                            <p className="text-gray-600 dark:text-gray-400">
                              วงจรจะอยู่ในสถานะเปิด ทำให้ขา GPIO อ่านค่าเป็น <Badge variant="outline">LOW</Badge>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border-gray-300 dark:border-gray-600">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                            <span className="text-2xl">🟢</span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">กดสวิตช์ (Closed Circuit)</h4>
                            <p className="text-gray-600 dark:text-gray-400">
                              วงจรถูกปิด แรงดันไฟฟ้าจะถูกส่งเข้าสู่ขา GPIO ทำให้อ่านค่าเป็น <Badge className="bg-green-500">HIGH</Badge>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* Basic Circuit */}
          <section id="basic-circuit" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                วงจรพื้นฐานของ GPIO Input + สวิตช์
              </h2>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    การต่อสวิตช์เข้ากับ GPIO จะต้องคำนึงถึงความเสถียรของสัญญาณ เนื่องจากหากไม่มีการกำหนดแรงดันอ้างอิง ขา GPIO อาจเกิดสถานะลอย (Floating) ทำให้ค่าที่อ่านได้ไม่แน่นอน
                  </p>

                  <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800 mb-6">
                    <p className="text-amber-900 dark:text-amber-300">
                      ⚠️ ดังนั้นจึงนิยมใช้ <strong>ตัวต้านทาน Pull-up หรือ Pull-down</strong> ร่วมกับสวิตช์
                    </p>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    ตัวอย่างแนวคิด (Pull-up)
                  </h3>

                  <div className="space-y-4">
                    <Card className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-gray-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">1</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">
                            ขา GPIO จะถูกดึงให้เป็น <Badge className="bg-green-500">HIGH</Badge> ตลอดเวลา
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-gray-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">2</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">
                            เมื่อกดสวิตช์ ขา GPIO จะถูกดึงลงเป็น <Badge variant="outline">LOW</Badge>
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="overflow-hidden border-gray-200 dark:border-gray-700">
                    <CardContent className="p-0">
                      <img
                        src="/pullup-k230.png"
                        alt="Pull-up Resistor Circuit"
                        className="w-full max-w-lg h-auto mx-auto"
                      />
                    </CardContent>
                  </Card>

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 mt-8">
                    ตัวอย่างแนวคิด (Pull-down)
                  </h3>

                  <div className="space-y-4">
                    <Card className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-gray-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">1</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">
                            ขา GPIO จะถูกดึงให้เป็น <Badge variant="outline">LOW</Badge> ตลอดเวลา
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">2</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">
                            เมื่อกดสวิตช์ ขา GPIO จะถูกดึงขึ้นเป็น <Badge className="bg-green-500">HIGH</Badge>
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="overflow-hidden border-gray-200 dark:border-gray-700">
                    <CardContent className="p-0">
                      <img
                        src="/pulldown-k230.png"
                        alt="Pull-down Resistor Circuit"
                        className="w-full max-w-lg h-auto mx-auto"
                      />
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* Summary */}
          <section id="summary" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                สรุป
              </h2>

              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
                <CardContent className="p-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    GPIO Input คือการรับข้อมูลแบบดิจิทัลจากอุปกรณ์ภายนอกเข้าสู่บอร์ด โดยสามารถรับค่าได้เพียง <Badge className="bg-green-500 mx-1">HIGH</Badge> หรือ <Badge variant="outline" className="mx-1">LOW</Badge> เท่านั้น การใช้งานร่วมกับสวิตช์จำเป็นต้องออกแบบวงจรให้เหมาะสม เพื่อหลีกเลี่ยงปัญหาสัญญาณลอยและทำให้การอ่านค่าสถานะมีความแม่นยำ
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* External Pull-up Example */}
          <section id="external-pullup" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                ตัวอย่าง Pull-up ภายนอกสวิตซ์
              </h2>

              <Card className="overflow-hidden border-gray-200 dark:border-gray-700">
                <CardContent className="p-0">
                  <img
                    src="/pullup-circuit-k230.png"
                    alt="External Pull-up Circuit"
                    className="w-full max-w-lg h-auto mx-auto"
                  />
                </CardContent>
              </Card>

              <div className="mt-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  ตัวอย่างโค้ด GPIO Input
                </h3>
                <CodeBlock
                  code={`# Source: https://github.com/apinuntong/CMM-K230/blob/main/gpio_input.py
from machine import Pin
from machine import FPIOA

fpioa = FPIOA()
fpioa.set_function(3, FPIOA.GPIO3)

pin = Pin(3, Pin.IN, pull=Pin.PULL_NONE, drive=7)
print("out = ", pin.value())`}
                  language="python"
                  filename="gpio_input.py"
                />
              </div>

              {/* Results Section */}
              <div className="mt-12">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  ผลลัพธ์การรันโปรแกรม
                </h3>

                <Card className="overflow-hidden border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">ขนาดยังไม่ได้กดปุ่ม</p>
                        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img
                            src="/ขนาดกดปุ่ม.png"
                            alt="ขนาดกดปุ่ม"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">ขนาดกดปุ่ม</p>
                        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img
                            src="/ขนาดยังไม่ได้กดปุ่ม.png"
                            alt="ขนาดยังไม่ได้กดปุ่ม"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* External Pull-down Example */}
          <section id="external-pulldown" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                ตัวอย่าง Pull-down ภายนอกสวิตช์
              </h2>

              <Card className="overflow-hidden border-gray-200 dark:border-gray-700">
                <CardContent className="p-0">
                  <img
                    src="/pulldown-circuit-k230.png"
                    alt="External Pull-down Circuit"
                    className="w-full max-w-lg h-auto mx-auto"
                  />
                </CardContent>
              </Card>

              <div className="mt-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  ตัวอย่างโค้ด GPIO Input
                </h3>
                <CodeBlock
                  code={`# Source: https://github.com/apinuntong/CMM-K230/blob/main/gpio_input.py
from machine import Pin
from machine import FPIOA
fpioa = FPIOA()
fpioa.set_function(3, FPIOA.GPIO3)
pin = Pin(3, Pin.IN, pull=Pin.PULL_NONE, drive=7)
print("out = ",pin.value())`}
                  language="python"
                  filename="gpio_input.py"
                />
              </div>

              {/* Results Section */}
              <div className="mt-12">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  ผลลัพธ์การรันโปรแกรม
                </h3>

                <Card className="overflow-hidden border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">ขนาดยังไม่ได้กดปุ่ม</p>
                        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img
                            src="/ขนาดยังไม่กดปุ่ม-pulldown.png"
                            alt="ขนาดยังไม่ได้กดปุ่ม pulldown"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">ขนาดกดปุ่ม</p>
                        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img
                            src="/ขนาดกดปุ่ม-pulldown.png"
                            alt="ขนาดกดปุ่ม pulldown"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* Internal Pull-up Example */}
          <section id="internal-pullup" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                ตัวอย่าง Pull-up ภายในสวิตช์
              </h2>

              <Card className="overflow-hidden border-gray-200 dark:border-gray-700">
                <CardContent className="p-0">
                  <img
                    src="/pullup-in-circuit-k230.png"
                    alt="Internal Pull-up Circuit"
                    className="w-full max-w-lg h-auto mx-auto"
                  />
                </CardContent>
              </Card>

              <div className="mt-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  ตัวอย่างโค้ด GPIO Input
                </h3>
                <CodeBlock
                  code={`# https://github.com/apinuntong/CMM-K230/blob/main/gpio_internal_pull-up_input.py
from machine import Pin
from machine import FPIOA
fpioa = FPIOA()
fpioa.set_function(3, FPIOA.GPIO3)
pin = Pin(3, Pin.IN, pull=Pin.PULL_UP, drive=7)
print("out = ",pin.value())`}
                  language="python"
                  filename="gpio_internal_pull-up_input.py"
                />
              </div>

              {/* Results Section */}
              <div className="mt-12">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  ผลลัพธ์การรันโปรแกรม
                </h3>

                <Card className="overflow-hidden border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">ขนาดยังไม่ได้กดปุ่ม</p>
                        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img
                            src="/ขนาดยังไม่กดปุ่ม-pullup-in.png"
                            alt="ขนาดยังไม่ได้กดปุ่ม pullup in"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">ขนาดกดปุ่ม</p>
                        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img
                            src="/ขนาดกดปุ่ม-pullup-in.png"
                            alt="ขนาดกดปุ่ม pullup in"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* Internal Pull-down Example */}
          <section id="internal-pulldown" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                ตัวอย่าง Pull-down ภายในสวิตช์
              </h2>

              <Card className="overflow-hidden border-gray-200 dark:border-gray-700">
                <CardContent className="p-0">
                  <img
                    src="/pulldown-in-circuit.png"
                    alt="Internal Pull-down Circuit"
                    className="w-full max-w-lg h-auto mx-auto"
                  />
                </CardContent>
              </Card>

              <div className="mt-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  ตัวอย่างโค้ด GPIO Input
                </h3>
                <CodeBlock
                  code={`# https://github.com/apinuntong/CMM-K230/blob/main/gpio_internal_pull-down_input.py
from machine import Pin
from machine import FPIOA
fpioa = FPIOA()
fpioa.set_function(3, FPIOA.GPIO3)
pin = Pin(3, Pin.IN, pull=Pin.PULL_DOWN, drive=7)
print("out = ",pin.value())`}
                  language="python"
                  filename="gpio_internal_pull-down_input.py"
                />
              </div>

              {/* Results Section */}
              <div className="mt-12">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  ผลลัพธ์การรันโปรแกรม
                </h3>

                <Card className="overflow-hidden border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">ขนาดยังไม่ได้กดปุ่ม</p>
                        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img
                            src="/ขนาดยังไม่กดปุ่ม-pulldown-in.png"
                            alt="ขนาดยังไม่ได้กดปุ่ม pulldown in"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">ขนาดกดปุ่ม</p>
                        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img
                            src="/ขนาดกดปุ่ม-pulldown-in.png"
                            alt="ขนาดกดปุ่ม pulldown in"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* Usage Summary */}
          <section id="usage-summary" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                สรุปการใช้งาน
              </h2>

              <Card className="border-gray-200 dark:border-gray-700 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                <CardContent className="p-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    การใช้งาน input สามารถใช้ขา <span className="font-semibold text-blue-600 dark:text-blue-400">3, 4, 42, 43, 46, 47, 12, 11, 14, 15, 16, 17</span> ได้ การ UP หรือ DOWN มีการใช้งานแบบภายนอกและภายใน ข้อดีของภายนอกคือ สัญญาณรบกวนน้อย
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* GPIO Output + LED */}
          <section id="gpio-output" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                วงจรพื้นฐานของ GPIO Output + LED
              </h2>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    GPIO Output คือโหมดการทำงานของขา GPIO ที่ใช้สำหรับ ส่งสัญญาณออกจากบอร์ด ไปควบคุมอุปกรณ์ภายนอก โดยสัญญาณที่ส่งออกเป็นแบบ ดิจิทัล (Digital) ซึ่งมีได้เพียง 2 สถานะ คือ
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-500">HIGH</Badge>
                          <span className="text-sm text-gray-500 dark:text-gray-400">ลอจิก 1</span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          มีแรงดันไฟฟ้าออกจากขา GPIO
                          <br />
                          <span className="text-sm text-gray-500 dark:text-gray-400">(โดยทั่วไปประมาณ 3.3V)</span>
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border-gray-300 dark:border-gray-600">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">LOW</Badge>
                          <span className="text-sm text-gray-500 dark:text-gray-400">ลอจิก 0</span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          ไม่มีแรงดันไฟฟ้าออกจากขา GPIO
                          <br />
                          <span className="text-sm text-gray-500 dark:text-gray-400">หรือแรงดันใกล้เคียง 0V</span>
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="text-sm text-blue-900 dark:text-blue-300">
                      💡 <strong>หมายเหตุ:</strong> หนึ่งในอุปกรณ์พื้นฐานที่นิยมใช้ทดสอบ GPIO Output คือ <strong className="text-green-600 dark:text-green-400">LED (Light Emitting Diode)</strong>
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    หลักการทำงานของ LED กับ GPIO Output
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    LED เป็นอุปกรณ์ที่ ยอมให้กระแสไฟไหลได้เพียงทิศทางเดียว และจะเปล่งแสงเมื่อมีกระแสไฟฟ้าไหลผ่านในทิศทางที่ถูกต้อง
                  </p>

                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    เมื่อเชื่อมต่อ LED เข้ากับ GPIO Output:
                  </h4>

                  <div className="space-y-4">
                    <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                            <span className="text-2xl">🟢</span>
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-900 dark:text-white mb-2">หาก GPIO ส่งค่า HIGH</h5>
                            <p className="text-gray-600 dark:text-gray-400">
                              มีกระแสไฟไหล → LED <Badge className="bg-green-500">ติด</Badge>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border-gray-300 dark:border-gray-600">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                            <span className="text-2xl">⭕</span>
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-900 dark:text-white mb-2">หาก GPIO ส่งค่า LOW</h5>
                            <p className="text-gray-600 dark:text-gray-400">
                              ไม่มีกระแสไฟไหล → LED <Badge variant="outline">ดับ</Badge>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    องค์ประกอบของวงจร
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    วงจร GPIO Output + LED พื้นฐานจะประกอบด้วย:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <Card className="border-l-4 border-l-blue-500">
                      <CardContent className="p-5">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">ขา GPIO ของบอร์ด</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          ทำหน้าที่จ่ายสัญญาณ HIGH / LOW
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-green-500">
                      <CardContent className="p-5">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">LED</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          อุปกรณ์แสดงผลที่ทำงานเมื่อมีกระแสไฟ
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-purple-500">
                      <CardContent className="p-5">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">ตัวต้านทาน (Resistor)</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          จำกัดกระแสไฟฟ้าที่ไหลผ่าน
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-gray-500">
                      <CardContent className="p-5">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">GND (กราวด์)</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          จุดวงจรไฟฟ้าภาคพื้นดิน
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                    <p className="text-sm text-red-900 dark:text-red-300">
                      ⚠️ <strong>ข้อควรระวัง:</strong> ตัวต้านทานเป็นอุปกรณ์ที่ จำเป็นต้องใช้เสมอ เพื่อจำกัดกระแสไฟ ไม่ให้ LED และขา GPIO เสียหาย
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    แนวคิดการต่อวงจร (เชิงอธิบาย)
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    ลำดับการต่อโดยทั่วไปคือ:
                  </p>

                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6 border border-blue-200 dark:border-blue-800">
                    <p className="text-blue-900 dark:text-blue-300 font-mono font-semibold text-center">
                      GPIO Output → ตัวต้านทาน → LED → GND
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">1</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">
                            เมื่อ GPIO เป็น HIGH: แรงดันไฟฟ้าจะไหลจาก GPIO ผ่านตัวต้านทาน ผ่าน LED ลงสู่ GND ทำให้ LED <Badge className="bg-green-500">ติด</Badge>
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-gray-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">2</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">
                            เมื่อ GPIO เป็น LOW: จะไม่มีแรงดันไฟฟ้าไหลในวงจร ทำให้ LED <Badge variant="outline">ดับ</Badge>
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    บทบาทของตัวต้านทาน
                  </h3>

                  <div className="space-y-4">
                    <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">1</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">
                            จำกัดกระแสไฟฟ้าที่ไหลผ่าน LED
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold">2</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">
                            ป้องกันไม่ให้ GPIO จ่ายกระแสมากเกินไป
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 mt-8">
                    ค่าที่นิยมใช้:
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
                      <CardContent className="p-5">
                        <h5 className="font-semibold text-gray-900 dark:text-white mb-2">220Ω – 330Ω</h5>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          LED สว่าง
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 border-amber-200 dark:border-amber-800">
                      <CardContent className="p-5">
                        <h5 className="font-semibold text-gray-900 dark:text-white mb-2">470Ω – 1kΩ</h5>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          LED สว่างน้อยลง แต่ปลอดภัยสูง
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    ข้อควรระวังในการใช้ GPIO Output กับ LED
                  </h3>

                  <div className="space-y-3">
                    <Card className="border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20">
                      <CardContent className="p-4">
                        <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                          <span className="text-red-600 dark:text-red-400 text-xl">⚠️</span>
                          GPIO ของบอร์ดส่วนใหญ่ใช้แรงดัน 3.3V
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20">
                      <CardContent className="p-4">
                        <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                          <span className="text-red-600 dark:text-red-400 text-xl">⚠️</span>
                          GPIO ไม่เหมาะสำหรับจ่ายกระแสสูง
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20">
                      <CardContent className="p-4">
                        <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                          <span className="text-red-600 dark:text-red-400 text-xl">⚠️</span>
                          ห้ามต่อ LED เข้ากับ GPIO โดยไม่มีตัวต้านทาน
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20">
                      <CardContent className="p-4">
                        <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                          <span className="text-red-600 dark:text-red-400 text-xl">⚠️</span>
                          หากต้องการควบคุมอุปกรณ์ที่กินไฟมาก ควรใช้ ทรานซิสเตอร์หรือรีเลย์
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    สรุป
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    วงจร GPIO Output + LED เป็นวงจรพื้นฐานที่ใช้แสดงผลสถานะการทำงานของบอร์ด โดย GPIO จะส่งสัญญาณแบบดิจิทัล (HIGH / LOW) เพื่อควบคุมการติด–ดับของ LED ผ่านตัวต้านทานและกราวด์ การเข้าใจวงจรนี้เป็นพื้นฐานสำคัญก่อนต่อยอดไปสู่งานควบคุมอุปกรณ์และระบบ Embedded ที่ซับซ้อนมากขึ้น
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    การควบคุม LED ด้วยขา GPIO สามารถต่อวงจรได้ 2 รูปแบบหลัก ตามทิศทางการไหลของกระแสไฟฟ้า คือ
                  </h3>

                  <div className="mt-6">
                    <h4 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                      1️⃣ แบบ Active HIGH (Source Current)
                    </h4>

                    <Card className="border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
                      <CardContent className="p-6">
                        <h5 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">หลักการ</h5>

                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-sm font-bold">1</span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300">
                              ขา GPIO ทำหน้าที่ จ่ายไฟออก (Source Current)
                            </p>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-sm font-bold">2</span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300">
                              LED จะ <Badge className="bg-green-500">ติด</Badge> เมื่อ GPIO เป็น HIGH
                            </p>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-sm font-bold">3</span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300">
                              LED จะ <Badge variant="outline">ดับ</Badge> เมื่อ GPIO เป็น LOW
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Circuit Image */}
                    <Card className="overflow-hidden border-gray-200 dark:border-gray-700 mt-6">
                      <CardContent className="p-0">
                        <img
                          src="/led-Active HIGH.png"
                          alt="Active HIGH LED Circuit"
                          className="w-full max-w-lg h-auto mx-auto"
                        />
                      </CardContent>
                    </Card>

                    {/* Code Example */}
                    <div className="mt-6">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                        ตัวอย่างโค้ด GPIO Output
                      </h3>
                      <CodeBlock
                        code={`from machine import Pin
from machine import FPIOA
import time
fpioa = FPIOA()
fpioa.set_function(3, FPIOA.GPIO3)
pin = Pin(3, Pin.OUT, pull=Pin.PULL_NONE, drive=7)
while 1 :
    pin.value(1)
    print("LED ON")
    time.sleep(1)
    pin.value(0)
    print("LED OFF")
    time.sleep(1)`}
                        language="python"
                        filename="gpio_output.py"
                      />
                    </div>

                    {/* Results Section */}
                    <div className="mt-12">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                        ผลลัพธ์การรันโปรแกรม
                      </h3>

                      <Card className="overflow-hidden border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 max-w-md mx-auto">
                            <img
                              src="/led-AH.png"
                              alt="LED Active HIGH Result"
                              className="w-full h-auto"
                            />
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Active LOW Section */}
                    <div className="mt-12">
                      <h4 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                        2️⃣ แบบ Active LOW (Sink Current)
                      </h4>

                      <Card className="border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20">
                        <CardContent className="p-6">
                          <h5 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">หลักการ</h5>

                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-white text-sm font-bold">1</span>
                              </div>
                              <p className="text-gray-700 dark:text-gray-300">
                                ขา GPIO ทำหน้าที่ ดึงกระแสลงกราวด์ (Sink Current)
                              </p>
                            </div>

                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-white text-sm font-bold">2</span>
                              </div>
                              <p className="text-gray-700 dark:text-gray-300">
                                LED จะ <Badge className="bg-green-500">ติด</Badge> เมื่อ GPIO เป็น LOW
                              </p>
                            </div>

                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-white text-sm font-bold">3</span>
                              </div>
                              <p className="text-gray-700 dark:text-gray-300">
                                LED จะ <Badge variant="outline">ดับ</Badge> เมื่อ GPIO เป็น HIGH
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Circuit Image */}
                      <Card className="overflow-hidden border-gray-200 dark:border-gray-700 mt-6">
                        <CardContent className="p-0">
                          <img
                            src="/led-Active LOW.png"
                            alt="Active LOW LED Circuit"
                            className="w-full max-w-lg h-auto mx-auto"
                          />
                        </CardContent>
                      </Card>

                      {/* Code Example */}
                      <div className="mt-6">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                          ตัวอย่างโค้ด GPIO Output (Active LOW)
                        </h3>
                        <CodeBlock
                          code={`from machine import Pin
from machine import FPIOA
import time
fpioa = FPIOA()
fpioa.set_function(3, FPIOA.GPIO3)
pin = Pin(3, Pin.OUT, pull=Pin.PULL_NONE, drive=7)
while 1 :
    pin.value(1)
    print("LED ON")
    time.sleep(1)
    pin.value(0)
    print("LED OFF")
    time.sleep(1)`}
                          language="python"
                          filename="gpio_output_active_low.py"
                        />
                      </div>

                      {/* Results Section */}
                      <div className="mt-12">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                          ผลลัพธ์การรันโปรแกรม
                        </h3>

                        <Card className="overflow-hidden border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                          <CardContent className="p-6">
                            <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 max-w-md mx-auto">
                              <img
                                src="/led-AL.png"
                                alt="LED Active LOW Result"
                                className="w-full h-auto"
                              />
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Summary */}
                      <Card className="mt-12 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                        <CardContent className="p-6">
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                            สรุป
                          </h3>
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                            GPIO Output นั้นสามารถต่อวงจรได้ 2 แบบ แต่ละแบบมีการใช้งานที่ไม่เหมือนกันแล้วแต่งาน สามารถใช้ขา <span className="font-semibold text-blue-600 dark:text-blue-400">3, 4, 42, 43, 46, 47, 12, 11, 14, 15, 16, 17</span> ได้
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="mb-12" />

          {/* PWM Section */}
          <section id="pwm" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                PWM (Pulse Width Modulation) คืออะไร
              </h2>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    <strong className="text-purple-600 dark:text-purple-400">PWM (Pulse Width Modulation)</strong> คือเทคนิคการควบคุมสัญญาณไฟฟ้าแบบดิจิทัล โดยใช้การ <span className="font-semibold">เปิด–ปิดสัญญาณอย่างรวดเร็ว</span> เพื่อควบคุมค่าเฉลี่ยของแรงดันไฟฟ้า หรือกำลังไฟฟ้าที่ส่งไปยังอุปกรณ์
                  </p>

                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    แม้ GPIO จะสามารถให้ค่าได้เพียง
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-500">HIGH</Badge>
                          <span className="text-sm text-gray-500 dark:text-gray-400">ลอจิก 1</span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          แรงดันไฟฟ้า (โดยทั่วไป 3.3V)
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border-gray-300 dark:border-gray-600">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">LOW</Badge>
                          <span className="text-sm text-gray-500 dark:text-gray-400">ลอจิก 0</span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          ไม่มีแรงดันไฟฟ้า (0V)
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                    <p className="text-sm text-purple-900 dark:text-purple-300">
                      💡 <strong>แต่ PWM สามารถทำให้ดูเหมือนว่าแรงดันไฟฟ้า</strong> เปลี่ยนค่าได้หลายระดับ เช่น <strong className="text-green-600 dark:text-green-400">หรี่ไฟ LED</strong> หรือ<strong className="text-blue-600 dark:text-blue-400">ควบคุมความเร็วรอบมอเตอร์</strong>
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    หลักการทำงานของ PWM
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    PWM ทำงานโดยอาศัย 2 แนวคิดหลัก คือ
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <Card className="border-l-4 border-l-purple-500">
                      <CardContent className="p-5">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">ความถี่ (Frequency)</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          จำนวนรอบของสัญญาณต่อวินาที
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-blue-500">
                      <CardContent className="p-5">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Duty Cycle</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          สัดส่วนของช่วงเวลาที่สัญญาณเป็น HIGH
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="text-sm text-blue-900 dark:text-blue-300">
                      📊 <strong>สัญญาณ PWM</strong> จะเป็นสัญญาณรูปคลื่นสี่เหลี่ยม (Square Wave) ที่สลับระหว่าง HIGH และ LOW อย่างต่อเนื่อง
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Duty Cycle คืออะไร
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    Duty Cycle คือ <span className="font-semibold text-purple-600 dark:text-purple-400">สัดส่วนของช่วงเวลาที่สัญญาณอยู่ในสถานะ HIGH</span> เมื่อเทียบกับเวลาทั้งหมดใน 1 รอบ
                  </p>

                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800 mb-6">
                    <p className="text-sm text-purple-900 dark:text-purple-300">
                      📏 <strong>มีหน่วยเป็น:</strong> เปอร์เซ็นต์ (%)
                    </p>
                  </div>

                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    ตัวอย่าง
                  </h4>

                  <div className="space-y-4">
                    <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-gray-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-lg">0%</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 dark:text-gray-300">
                              Duty Cycle 0% → สัญญาณ <Badge variant="outline">LOW</Badge> ตลอด → อุปกรณ์<span className="text-red-600 dark:text-red-400 font-semibold">ไม่ทำงาน</span>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-lg">50%</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 dark:text-gray-300">
                              Duty Cycle 50% → <Badge className="bg-green-500">HIGH</Badge> ครึ่งหนึ่ง / <Badge variant="outline">LOW</Badge> ครึ่งหนึ่ง
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-lg">100%</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 dark:text-gray-300">
                              Duty Cycle 100% → สัญญาณ <Badge className="bg-green-500">HIGH</Badge> ตลอด → อุปกรณ์<span className="text-green-600 dark:text-green-400 font-semibold">ทำงานเต็มที่</span>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <p className="text-sm text-green-900 dark:text-green-300">
                      📈 <strong>ยิ่ง Duty Cycle สูง</strong> → พลังงานที่ส่งออกยิ่งมาก
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    PWM ทำให้แรงดัน "เปลี่ยนได้" อย่างไร
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    แม้แรงดันจริงจะยังเป็น 0V หรือ 3.3V แต่เนื่องจากการเปิด–ปิดเร็วมาก
                  </p>

                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 mb-6">
                    <p className="text-sm text-blue-900 dark:text-blue-300">
                      ⚡ <strong>อุปกรณ์ภายนอก</strong> (เช่น LED หรือมอเตอร์) จะรับรู้เป็น <span className="font-semibold">ค่าเฉลี่ยของแรงดัน</span>
                    </p>
                  </div>

                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    ตัวอย่าง (สมมติแรงดัน 3.3V):
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
                      <CardContent className="p-5">
                        <div className="text-center mb-3">
                          <div className="inline-block px-3 py-1 bg-blue-500 text-white rounded-full font-bold text-sm mb-2">
                            Duty 25%
                          </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 text-center">
                          แรงดันเฉลี่ย ≈ 0.825V
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
                      <CardContent className="p-5">
                        <div className="text-center mb-3">
                          <div className="inline-block px-3 py-1 bg-purple-500 text-white rounded-full font-bold text-sm mb-2">
                            Duty 50%
                          </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 text-center">
                          แรงดันเฉลี่ย ≈ 1.65V
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
                      <CardContent className="p-5">
                        <div className="text-center mb-3">
                          <div className="inline-block px-3 py-1 bg-green-500 text-white rounded-full font-bold text-sm mb-2">
                            Duty 75%
                          </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 text-center">
                          แรงดันเฉลี่ย ≈ 2.47V
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    ความถี่ (Frequency) ของ PWM
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    ความถี่ คือจำนวนรอบของสัญญาณ PWM ต่อวินาที (Hz)
                  </p>

                  <div className="space-y-4">
                    <Card className="border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20">
                      <CardContent className="p-4">
                        <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-2">
                          <span className="text-red-600 dark:text-red-400 text-xl">⚠️</span>
                          <span className="font-semibold">ความถี่ต่ำเกินไป</span>
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm ml-8">
                          → อาจเห็น LED กระพริบ<br />
                          → มอเตอร์หมุนไม่เรียบ
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20">
                      <CardContent className="p-4">
                        <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-2">
                          <span className="text-amber-600 dark:text-amber-400 text-xl">⚠️</span>
                          <span className="font-semibold">ความถี่สูงเกินไป</span>
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm ml-8">
                          → สูญเสียพลังงาน<br />
                          → วงจรบางชนิดทำงานไม่ทัน
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="mt-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                    <p className="text-sm text-purple-900 dark:text-purple-300">
                      🎯 <strong>การเลือกความถี่</strong> ขึ้นอยู่กับอุปกรณ์ที่ควบคุม
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    การใช้งาน PWM ที่พบบ่อย
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    PWM นิยมใช้ในงานควบคุมที่ต้องการ "ปรับระดับ" เช่น
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border-l-4 border-l-yellow-500">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">🔆</span>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">ปรับความสว่างของ LED</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">หรี่ไฟ / ปรับแสง</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-blue-500">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">⚙️</span>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">ควบคุมความเร็วรอบ มอเตอร์</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">ปรับความเร็ว</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-green-500">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">🔊</span>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">ควบคุมความดัง Buzzer / Speaker</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">ปรับเสียง</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-purple-500">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">🎛️</span>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">ควบคุมตำแหน่ง Servo Motor</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">ปรับมุมหมุน</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              {/* PWM Image */}
              <Card className="overflow-hidden border-gray-200 dark:border-gray-700 mt-6">
                <CardContent className="p-0">
                  <img
                    src="/PWM.png"
                    alt="PWM Signal Diagram"
                    className="w-full max-w-lg h-auto mx-auto"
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
