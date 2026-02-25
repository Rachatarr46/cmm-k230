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
import { Lightbulb, Activity, Timer, TrendingUp, Sun, Cog, Volume2, SlidersHorizontal } from 'lucide-react';

const tocItems = [
  { id: "what-is-pwm", title: "PWM (Pulse Width Modulation) คืออะไร", level: 2 },
  { id: "pwm-working-principle", title: "หลักการทำงานของ PWM", level: 2 },
  { id: "duty-cycle", title: "Duty Cycle คืออะไร", level: 2 },
  { id: "pwm-voltage-change", title: "PWM ทำให้แรงดันเปลี่ยนได้อย่างไร", level: 2 },
  { id: "pwm-frequency", title: "ความถี่ (Frequency) ของ PWM", level: 2 },
  { id: "pwm-applications", title: "การใช้งาน PWM ที่พบบ่อย", level: 2 },
  { id: "pwm-examples", title: "การใช้งาน PWM บน K230", level: 2 },
];

export default function PWMPage() {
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
                words="PWM"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug"
              />
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
                Pulse Width Modulation สำหรับ K230
              </p>
            </motion.div>
          </div>

          {/* What is PWM */}
          <section id="what-is-pwm" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12 relative">
            <div className="absolute inset-0 -z-10">
              <GridPattern className="w-full h-full [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <TextGenerateEffect
                words="PWM (Pulse Width Modulation) คืออะไร"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="mb-6 relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    <strong className="text-black dark:text-white">PWM (Pulse Width Modulation)</strong> คือเทคนิคการควบคุมสัญญาณไฟฟ้าแบบดิจิทัล โดยใช้การ<span className="font-semibold">เปิด–ปิดสัญญาณอย่างรวดเร็ว</span>เพื่อควบคุมค่าเฉลี่ยของแรงดันไฟฟ้า หรือกำลังไฟฟ้าที่ส่งไปยังอุปกรณ์
                  </p>

                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    แม้ GPIO จะสามารถให้ค่าได้เพียง
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8">
                    <Card className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-black dark:bg-white text-white dark:text-black">HIGH</Badge>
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

                  <div className="relative p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700 mb-8">
                    <BorderBeam className="" />
                    <p className="text-gray-900 dark:text-gray-100 flex items-center gap-3">
                      <Lightbulb className="w-6 h-6 text-gray-600 dark:text-gray-400 flex-shrink-0" />
                      <span>
                        PWM สามารถทำให้แรงดันดูเหมือนเปลี่ยนค่าได้หลายระดับ เช่น หรี่ไฟ LED หรือควบคุมความเร็วรอบมอเตอร์
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8">
                    {[
                      { title: "ความถี่ (Frequency)", description: "จำนวนรอบของสัญญาณต่อวินาที", icon: <Activity className="w-6 h-6 text-gray-500" /> },
                      { title: "Duty Cycle", description: "สัดส่วนของช่วงเวลาที่สัญญาณเป็น HIGH", icon: <Timer className="w-6 h-6 text-gray-500" /> },
                    ].map((concept) => (
                      <Card key={concept.title} className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                        <CardContent className="p-3 sm:p-4 md:p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="flex-shrink-0">{concept.icon}</div>
                            <h4 className="font-semibold text-gray-900 dark:text-white text-lg">{concept.title}</h4>
                          </div>
                          <p className="text-gray-600 dark:text-gray-400">{concept.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="relative p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                    <BorderBeam className="" />
                    <p className="text-sm text-gray-900 dark:text-gray-100 flex items-center gap-3">
                    <Lightbulb className="w-6 h-6 text-gray-600 dark:text-gray-400 flex-shrink-0" />
                    <strong>สัญญาณ PWM</strong> จะเป็นสัญญาณรูปคลื่นสี่เหลี่ยม (Square Wave) ที่สลับระหว่าง HIGH และ LOW อย่างต่อเนื่อง
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* PWM Working Principle */}
              <Card className="mb-6" id="pwm-working-principle">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    หลักการทำงานของ PWM
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    PWM ทำงานโดยอาศัย 2 แนวคิดหลัก คือ
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                    <Card className="border-l-4 border-l-white-500">
                      <CardContent className="p-5">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">ความถี่ (Frequency)</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          จำนวนรอบของสัญญาณต่อวินาที
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-white-500">
                      <CardContent className="p-5">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Duty Cycle</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          สัดส่วนของช่วงเวลาที่สัญญาณเป็น HIGH
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Duty Cycle */}
          <section id="duty-cycle" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                Duty Cycle คืออะไร
              </h2>

              <Card>
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
                    Duty Cycle คือ สัดส่วนของช่วงเวลาที่สัญญาณอยู่ในสถานะ HIGH เมื่อเทียบกับเวลาทั้งหมดใน 1 รอบ
                  </p>

                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700 mb-8">
                    <p className="text-sm text-gray-900 dark:text-gray-100 flex items-center gap-3">
                       <strong>มีหน่วยเป็น:</strong> เปอร์เซ็นต์ (%)
                    </p>
                  </div>

                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    ตัวอย่าง
                  </h4>

                  <div className="space-y-4 mb-8">
                    {[
                      { duty: "0%", description: "LOW ตลอด → ไม่ทำงาน", highlight: false },
                      { duty: "50%", description: "HIGH ครึ่ง / LOW ครึ่ง", highlight: false },
                      { duty: "100%", description: "HIGH ตลอด → เต็มที่", highlight: false },
                    ].map((item) => (
                      <Card key={item.duty} className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                        <CardContent className="p-5">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-black dark:bg-white flex items-center justify-center flex-shrink-0">
                              <span className="text-white dark:text-black font-bold text-lg">{item.duty}</span>
                            </div>
                            <div className="flex-1">
                              <p className="text-gray-700 dark:text-gray-300">
                                Duty Cycle {item.duty} → {item.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700 mb-8">
                    <p className="text-gray-900 dark:text-gray-100 flex items-center gap-3">
                    
                      <span>
                        <strong className="text-black dark:text-white">ยิ่ง Duty Cycle สูง</strong> → พลังงานที่ส่งออกยิ่งมาก
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* How PWM Makes Voltage Change */}
          <section id="pwm-voltage-change" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                PWM ทำให้แรงดัน "เปลี่ยนได้" อย่างไร
              </h2>

              <Card className="mb-6">
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
                    แม้แรงดันจริงจะยังเป็น 0V หรือ 3.3V แต่เนื่องจากการเปิด–ปิดเร็วมาก
                  </p>

                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700 mb-8">
                    <p className="text-sm text-gray-900 dark:text-gray-100 flex items-center gap-3">
                       <strong>อุปกรณ์ภายนอก</strong> (เช่น LED หรือมอเตอร์) จะรับรู้เป็น <span className="font-semibold">ค่าเฉลี่ยของแรงดัน</span>
                    </p>
                  </div>

                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    ตัวอย่าง (สมมติแรงดัน 3.3V):
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-5">
                        <div className="text-center mb-3">
                          <div className="inline-block px-3 py-1 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold text-sm mb-2">
                            Duty 25%
                          </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 text-center">
                          แรงดันเฉลี่ย ≈ 0.825V
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-5">
                        <div className="text-center mb-3">
                          <div className="inline-block px-3 py-1 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold text-sm mb-2">
                            Duty 50%
                          </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 text-center">
                          แรงดันเฉลี่ย ≈ 1.65V
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-5">
                        <div className="text-center mb-3">
                          <div className="inline-block px-3 py-1 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold text-sm mb-2">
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
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* PWM Frequency */}
          <section id="pwm-frequency" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                ความถี่ (Frequency) ของ PWM
              </h2>

              <Card>
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    ความถี่ คือจำนวนรอบของสัญญาณ PWM ต่อวินาที (Hz)
                  </p>

                  <div className="space-y-4 mb-8">
                    <Card className="border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900">
                      <CardContent className="p-4">
                        <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-2">
                          <span className="text-gray-900 dark:text-gray-100 font-semibold text-xl"></span>
                          <span className="font-semibold">ความถี่ต่ำเกินไป</span>
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm ml-8">
                          → อาจเห็น LED กระพริบ<br />
                          → มอเตอร์หมุนไม่เรียบ
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800">
                      <CardContent className="p-4">
                        <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-2">
                          <span className="text-gray-900 dark:text-gray-100 font-semibold text-xl"></span>
                          <span className="font-semibold">ความถี่สูงเกินไป</span>
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm ml-8">
                          → สูญเสียพลังงาน<br />
                          → วงจรบางชนิดทำงานไม่ทัน
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-900 dark:text-gray-100 flex items-center gap-3">
                      🎯 <strong>การเลือกความถี่</strong> ขึ้นอยู่กับอุปกรณ์ที่ควบคุม
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* PWM Applications */}
          <section id="pwm-applications" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                การใช้งาน PWM ที่พบบ่อย
              </h2>

              <Card>
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    PWM นิยมใช้ในงานควบคุมที่ต้องการ "ปรับระดับ" เช่น
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {[
                      { icon: <Sun className="w-6 h-6 text-gray-800" />, title: "ปรับความสว่างของ LED", description: "หรี่ไฟ / ปรับแสง", color: "border-l-white-500" },
                      { icon: <Cog className="w-6 h-6 text-gray-800" />, title: "ควบคุมความเร็วรอบ มอเตอร์", description: "ปรับความเร็ว", color: "border-l-white-500" },
                      { icon: <Volume2 className="w-6 h-6 text-gray-800" />, title: "ควบคุมความดัง Buzzer / Speaker", description: "ปรับเสียง", color: "border-l-white-500" },
                      { icon: <SlidersHorizontal className="w-6 h-6 text-gray-800" />, title: "ควบคุมตำแหน่ง Servo Motor", description: "ปรับมุมหมุน", color: "border-l-white-500" },
                    ].map((app) => (
                      <Card key={app.title} className={`border-l-4 ${app.color} hover:shadow-lg transition-shadow`}>
                        <CardContent className="p-3 sm:p-4 md:p-6">
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0">{app.icon}</div>
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">{app.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{app.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* PWM LED Example */}
              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-700 mt-8">
                <BorderBeam className="" />
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                    ตัวอย่างการใช้ PWM กับ LED
                  </h3>
                  <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4">
                    <img
                      src="/PWM.png"
                      alt="PWM Signal Diagram"
                      className="w-full max-w-lg h-auto mx-auto"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* PWM Code Examples */}
          <section id="pwm-examples" className="scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
            

              <div className="space-y-8">
                <CodeBlock
                  code={`from machine import Pin, FPIOA, PWM

# ตั้งค่า GPIO 42 ให้เป็น PWM0
fpioa = FPIOA()
fpioa.set_function(42, fpioa.PWM0)

# ตั้งค่า pwm0 ความถี่ 1000Hz duty 50%
pwm0 = PWM(0, freq=1000, duty=50)

# เปลี่ยนค่า duty เป็น 40%
pwm0.duty(40)

# เปลี่ยนค่า duty เป็น 10000 (0-65535)
pwm0.duty_u16(10000)

# เปลี่ยนค่า duty เป็น 10000ns (0-1000000000)
pwm0.duty_ns(10000)

# เปลี่ยนค่าความถี่เป็น 2000Hz
pwm0.freq(2000)`}
                  language="python"
                  filename="pwm_example.py"
                />

                <CodeBlock
                  code={`from machine import PWM

from machine import FPIOA

fpioa = FPIOA()

fpioa.set_function(60, fpioa.PWM0)

pwm0 = PWM(0, freq=1000, duty=50)

pwm0.duty(40)`}
                  language="python"
                  filename="pwm_example2.py"
                />

                <Card className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
                      พอรันโปรแกรม จะเห็นได้ว่า หลอดไฟจะติด แล้วมีแสงสว่างเป็น 40% สามารถลองเปลี่ยนตัวเลข 40 ถ้าลด แสงสว่างก็จะลดลง ถ้าเพิ่ม แสงสว่างก็จะเพิ่มขึ้นด้วย
                    </p>
                  </CardContent>
                </Card>
                   <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                ตัวอย่างการใช้งาน PWM กับ LED (ต่อเพิ่ม 1 ดวง)
                  </h2>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                  <img
                    src="/led-pwm.png"
                    alt="LED PWM Circuit"
                    className="w-full max-w-lg h-auto mx-auto"
                  />
                </div>

                <CodeBlock
                  code={`from machine import PWM

from machine import FPIOA

import time


fpioa = FPIOA()

fpioa.set_function(42, fpioa.PWM0)

fpioa.set_function(43, fpioa.PWM1)

pwm0 = PWM(0, freq=1000, duty=40)

pwm1 = PWM(1, freq=1000, duty=10)

pwm0.duty(0)

pwm1.duty(0)

while 1 :

    pwm0.duty(10)

    pwm1.duty(20)

    time.sleep(1)

    pwm0.duty(0)

    pwm1.duty(0)

    time.sleep(1)`}
                  language="python"
                  filename="pwm_dual.py"
                />

                <Card className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                  <CardContent className="p-3 sm:p-4 md:p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">ผลลัพธ์การรันโปรแกรม</h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      จากโปรแกรมนี้เป็นโปรแกรมไฟกระพริบ แต่หลอดทั้งสองหลอดสว่างไม่เท่ากัน
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
}
