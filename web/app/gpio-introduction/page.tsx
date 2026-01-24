"use client";

import { TableOfContents } from "@/components/TableOfContents";
import { CodeBlock } from "@/components/CodeBlock";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { Sparkles } from "@/components/aceternity/ui/sparkles";
import { TextGenerateEffect } from "@/components/aceternity/ui/text-generate-effect";
import { GridPattern } from "@/components/aceternity/ui/grid-pattern";
import { DotPattern } from "@/components/aceternity/ui/dot-pattern";
import { BorderBeam } from "@/components/aceternity/ui/border-beam";
import { Highlight } from "@/components/aceternity/ui/highlight";
import { Meteors } from "@/components/ui/meteors";
import { CircleOff, Circle, Zap, Lightbulb, AlertTriangle, Sun, Cog, Volume2, SlidersHorizontal, Plug, Slash, Activity, Timer, TrendingUp } from "lucide-react";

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
    <div className="container mx-auto px-4 py-12 relative">
      {/* Subtle background pattern */}
      <DotPattern className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
        {/* Table of Contents - Left side */}
        <TableOfContents items={tocItems} />

        {/* Main Content */}
        <div className="min-w-0">
          {/* Hero Section */}
          <div className="relative mb-12 overflow-hidden rounded-2xl border border-[#362b4d] bg-[#1F1A3D]">
            <Meteors number={25} className="absolute inset-0" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative p-12 text-center z-30"
            >
              <TextGenerateEffect
                words="GPIO Introduction"
                className="text-5xl md:text-6xl font-bold text-white mb-6 whitespace-pre"
              />
              <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                พื้นฐาน GPIO (General Purpose Input/Output) สำหรับ K230
              </p>
            </motion.div>
          </div>

          {/* GPIO Pinout Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-12"
          >
            <Card className="relative overflow-hidden border-gray-200 dark:border-gray-700">
              <BorderBeam className="" />
              <CardContent className="p-8 relative z-10">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    GPIO Pinout
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    แผนผังขา GPIO ของบอร์ด K230
                  </p>
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
                  <img
                    src="/GPIO-k230.png"
                    alt="GPIO K230 Pinout"
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* What is GPIO */}
          <section id="what-is-gpio" className="scroll-mt-24 mb-12 relative">
            <div className="absolute inset-0 -z-10">
              <GridPattern className="w-full h-full [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <TextGenerateEffect
                words="GPIO คืออะไร"
                className="text-3xl font-bold text-gray-900 dark:text-white mb-6"
              />

              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-black/80 backdrop-blur-sm">
                <BorderBeam className="" />
                <CardContent className="p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg mb-4">
                    <strong className="text-black dark:text-white font-semibold">GPIO (General Purpose Input / Output)</strong> คือขาพินที่ใช้รับสัญญาณ (Input) หรือส่งสัญญาณ (Output) ระหว่างบอร์ดไมโครคอนโทรลเลอร์กับอุปกรณ์ภายนอก
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    อุปกรณ์ที่นิยมใช้ร่วมกับ GPIO เช่น <span className="font-semibold text-black dark:text-white">LED, ปุ่มกด, เซนเซอร์, รีเลย์, มอเตอร์</span> เป็นต้น
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* GPIO Modes */}
          <section id="gpio-modes" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                โหมดของ GPIO
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "โหมด Input",
                    badge: "INPUT",
                    description: "ใช้รับสัญญาณจากภายนอก เช่น ปุ่มกด, เซนเซอร์",
  
                    delay: 0,
                  },
                  {
                    title: "โหมด Output",
                    badge: "OUTPUT",
                    description: "ใช้ส่งสัญญาณออก เช่น เปิด/ปิด LED, ขับมอเตอร์",
                    
                    delay: 2,
                  },
                ].map((mode) => (
                  <motion.div
                    key={mode.badge}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 + mode.delay * 0.1 }}
                  >
                    <Card className="relative h-full overflow-hidden bg-white dark:bg-black border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-600">
                      <BorderBeam className="" />
                      <CardContent className="p-8 relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                          <Badge className="bg-black dark:bg-white text-white dark:text-black text-base px-3 py-1">
                            {mode.badge}
                          </Badge>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          {mode.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {mode.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* GPIO Input */}
          <section id="gpio-input" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                GPIO Input (การรับข้อมูลแบบดิจิทัล)
              </h2>

              <Card className="mb-6">
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    Input คือการทำงานของขา GPIO ในโหมดรับข้อมูลจากอุปกรณ์ภายนอกเข้าสู่บอร์ดไมโครคอนโทรลเลอร์ โดยข้อมูลที่รับเข้ามาจะอยู่ในรูปแบบ <span className="font-semibold text-black dark:text-white">สัญญาณดิจิทัล (Digital Signal)</span> ซึ่งสามารถมีค่าได้เพียง 2 สถานะ
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {[
                      {
                        badge: "HIGH",
                        label: "ลอจิก 1",
                        description: "มีแรงดันไฟฟ้าอยู่ที่ขา GPIO (โดยทั่วไปประมาณ 3.3V)",
                        bgClass: "bg-white dark:bg-black",
                        accentClass: "border-l-4 border-l-white-400",
                      },
                      {
                        badge: "LOW",
                        label: "ลอจิก 0",
                        description: "ไม่มีแรงดันไฟฟ้า หรือแรงดันใกล้เคียง 0V",
                        outline: true,
                        bgClass: "bg-gray-50 dark:bg-gray-900",
                        accentClass: "border-l-4 border-l-white-400",
                      },
                    ].map((signal) => (
                      <Card key={signal.badge} className={`${signal.bgClass} ${signal.accentClass} hover:shadow-lg transition-shadow`}>
                        <CardContent className="p-6">
                          <div className="flex items-center gap-2 mb-3">
                            {signal.outline ? (
                              <Badge variant="outline" className="border-gray-500 text-gray-700 dark:text-gray-400">
                                {signal.badge}
                              </Badge>
                            ) : (
                              <Badge className="bg-black dark:bg-white text-white dark:text-black">
                                {signal.badge}
                              </Badge>
                            )}
                            <span className="text-sm text-gray-500 dark:text-gray-400">{signal.label}</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 text-sm">
                            {signal.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="relative overflow-hidden p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                    <BorderBeam className="" />
                    <p className="text-gray-900 dark:text-gray-100 flex items-start gap-3 relative z-10">
                      <Lightbulb className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-black dark:text-white">หมายเหตุ:</strong> เมื่อกำหนด GPIO ให้เป็นโหมด Input ขานั้นจะ <Highlight><strong className="underline">ไม่จ่ายไฟออกไปยังภายนอก</strong></Highlight> แต่จะทำหน้าที่ตรวจสอบและอ่านสถานะของแรงดันไฟฟ้าที่ถูกป้อนเข้ามาเท่านั้น
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Switch Input */}
          <section id="switch-input" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                การรับสัญญาณ Input จากสวิตช์ (Switch)
              </h2>

              <Card className="mb-6">
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    หนึ่งในอุปกรณ์ที่นิยมใช้กับ GPIO Input มากที่สุดคือ <strong className="text-black dark:text-white">สวิตช์หรือปุ่มกด (Push Button)</strong> ซึ่งทำหน้าที่เปิด–ปิดวงจรไฟฟ้า
                  </p>

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                    หลักการทำงานของสวิตช์
                  </h3>

                  <div className="space-y-4">
                    {[
                      {
                        icon: <CircleOff className="w-8 h-8 text-red-500" />,
                        title: "ไม่กดสวิตช์ (Open Circuit)",
                        description: "วงจรจะอยู่ในสถานะเปิด ทำให้ขา GPIO อ่านค่าเป็น",
                        valueBadge: "LOW",
                        outline: true,
                        bgClass: "bg-gray-50 dark:bg-gray-900",
                        iconBg: "bg-red-50 dark:bg-red-900/20",
                      },
                      {
                        icon: <Circle className="w-8 h-8 text-green-500" />,
                        title: "กดสวิตช์ (Closed Circuit)",
                        description: "วงจรถูกปิด แรงดันไฟฟ้าจะถูกส่งเข้าสู่ขา GPIO ทำให้อ่านค่าเป็น",
                        valueBadge: "HIGH",
                        bgClass: "bg-white dark:bg-black",
                        iconBg: "bg-green-50 dark:bg-green-900/20",
                      },
                    ].map((state, i) => (
                      <motion.div
                        key={state.title}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.7 + i * 0.1 }}
                      >
                        <Card className={`relative overflow-hidden ${state.bgClass} border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all`}>
                          <CardContent className="p-6 relative z-10">
                            <div className="flex items-start gap-6">
                              <div className={`w-16 h-16 rounded-full ${state.iconBg} flex items-center justify-center flex-shrink-0`}>
                                {state.icon}
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 dark:text-white text-lg mb-2">{state.title}</h4>
                                <p className="text-gray-600 dark:text-gray-400 mb-2">
                                  {state.description}
                                </p>
                                {state.outline ? (
                                  <Badge variant="outline" className="border-gray-500 text-gray-700 dark:text-gray-400">
                                    {state.valueBadge}
                                  </Badge>
                                ) : (
                                  <Badge className="bg-black dark:bg-white text-white dark:text-black">
                                    {state.valueBadge}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Basic Circuit */}
          <section id="basic-circuit" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                วงจรพื้นฐานของ GPIO Input + สวิตช์
              </h2>

              <Card className="mb-6">
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    การต่อสวิตช์เข้ากับ GPIO จะต้องคำนึงถึงความเสถียรของสัญญาณ เนื่องจากหากไม่มีการกำหนดแรงดันอ้างอิง ขา GPIO อาจเกิดสถานะลอย (Floating) ทำให้ค่าที่อ่านได้ไม่แน่นอน
                  </p>

                  <div className="relative p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-300 dark:border-gray-600 mb-8">
                    <BorderBeam className="" />
                    <p className="text-gray-900 dark:text-gray-100 text-lg flex items-center gap-3">
                      <AlertTriangle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                      <span>
                        ดังนั้นจึงนิยมใช้ <strong className="text-black dark:text-white">ตัวต้านทาน Pull-up หรือ Pull-down</strong> ร่วมกับสวิตช์
                      </span>
                    </p>
                  </div>

                  {/* Pull-up Concept */}
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                    ตัวอย่างแนวคิด (Pull-up)
                  </h3>

                  <div className="space-y-4 mb-8">
                    {[
                      {
                        step: "1",
                        description: "ขา GPIO จะถูกดึงให้เป็น",
                        valueBadge: "HIGH",
                        value2: "ตลอดเวลา",
                      },
                      {
                        step: "2",
                        description: "เมื่อกดสวิตช์ ขา GPIO จะถูกดึงลงเป็น",
                        valueBadge: "LOW",
                        value2: "",
                      },
                    ].map((item) => (
                      <Card key={item.step} className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-black dark:bg-white flex items-center justify-center flex-shrink-0">
                              <span className="text-white dark:text-black font-bold text-lg">{item.step}</span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2 flex-wrap">
                              {item.description} <Badge className="bg-black dark:bg-white text-white dark:text-black">{item.valueBadge}</Badge> {item.value2}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card className="overflow-hidden border-gray-200 dark:border-gray-700 mb-8">
                    <CardContent className="p-0">
                      <div className="rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 p-4">
                        <img
                          src="/pullup-k230.png"
                          alt="Pull-up Resistor Circuit"
                          className="w-full max-w-lg h-auto mx-auto"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Pull-down Concept */}
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                    ตัวอย่างแนวคิด (Pull-down)
                  </h3>

                  <div className="space-y-4 mb-8">
                    {[
                      {
                        step: "1",
                        description: "ขา GPIO จะถูกดึงให้เป็น",
                        valueBadge: "LOW",
                        outline: true,
                        value2: "ตลอดเวลา",
                      },
                      {
                        step: "2",
                        description: "เมื่อกดสวิตช์ ขา GPIO จะถูกดึงขึ้นเป็น",
                        valueBadge: "HIGH",
                        value2: "",
                      },
                    ].map((item) => (
                      <Card key={item.step} className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-black dark:bg-white flex items-center justify-center flex-shrink-0">
                              <span className="text-white dark:text-black font-bold text-lg">{item.step}</span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2 flex-wrap">
                              {item.description} {item.outline ? (
                                <Badge variant="outline">{item.valueBadge}</Badge>
                              ) : (
                                <Badge className="bg-black dark:bg-white text-white dark:text-black">{item.valueBadge}</Badge>
                              )} {item.value2}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card className="overflow-hidden border-gray-200 dark:border-gray-700">
                    <CardContent className="p-0">
                      <div className="rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 p-4">
                        <img
                          src="/pulldown-k230.png"
                          alt="Pull-down Resistor Circuit"
                          className="w-full max-w-lg h-auto mx-auto"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Summary */}
          <section id="summary" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                สรุป
              </h2>

              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-black/90 backdrop-blur-sm">
                <BorderBeam className="" />
                <CardContent className="p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    GPIO Input คือการรับข้อมูลแบบดิจิทัลจากอุปกรณ์ภายนอกเข้าสู่บอร์ด โดยสามารถรับค่าได้เพียง <Badge className="bg-black dark:bg-white text-white dark:text-black mx-1">HIGH</Badge> หรือ <Badge variant="outline" className="mx-1">LOW</Badge> เท่านั้น การใช้งานร่วมกับสวิตช์จำเป็นต้องออกแบบวงจรให้เหมาะสม เพื่อหลีกเลี่ยงปัญหาสัญญาณลอยและทำให้การอ่านค่าสถานะมีความแม่นยำ
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Code Examples Section */}
          <section id="external-pullup" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                ตัวอย่างโค้ด GPIO
              </h2>

              <div className="space-y-6">
                {/* Example 1 */}
                <Card className="relative overflow-hidden border-gray-200 dark:border-gray-700">
                  <BorderBeam className="" />
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <Badge className="bg-black dark:bg-white text-white dark:text-black mb-3">External Pull-up</Badge>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        ตัวอย่าง Pull-up ภายนอก
                      </h3>
                    </div>

                    <Card className="overflow-hidden border-gray-200 dark:border-gray-700 mb-6">
                      <CardContent className="p-0">
                        <div className="rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 p-4">
                          <img
                            src="/pullup-circuit-k230.png"
                            alt="External Pull-up Circuit"
                            className="w-full max-w-lg h-auto mx-auto"
                          />
                        </div>
                      </CardContent>
                    </Card>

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
                  </CardContent>
                </Card>

                {/* Example 2 */}
                <Card className="relative overflow-hidden border-gray-200 dark:border-gray-700">
                  <BorderBeam className="" />
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <Badge className="bg-black dark:bg-white text-white dark:text-black mb-3">Internal Pull-up</Badge>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        ตัวอย่าง Pull-up ภายใน
                      </h3>
                    </div>

                    <Card className="overflow-hidden border-gray-200 dark:border-gray-700 mb-6">
                      <CardContent className="p-0">
                        <div className="rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 p-4">
                          <img
                            src="/pullup-in-circuit-k230.png"
                            alt="Internal Pull-up Circuit"
                            className="w-full max-w-lg h-auto mx-auto"
                          />
                        </div>
                      </CardContent>
                    </Card>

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
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </section>

          <Separator className="my-12" />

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

              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-black/90 backdrop-blur-sm">
                <BorderBeam className="" />
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg mb-6">
                    การใช้งาน input สามารถใช้ขา <span className="font-semibold text-black dark:text-white">3, 4, 42, 43, 46, 47, 12, 11, 14, 15, 16, 17</span> ได้
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        title: "ภายนอก",
                        description: "ใช้ตัวต้านทานภายนอก",
                        advantage: "สัญญาณรบกวนน้อย",
                        icon: <Plug className="w-6 h-6 text-blue-500" />,
                      },
                      {
                        title: "ภายใน",
                        description: "ใช้ตัวต้านทานภายในบอร์ด",
                        advantage: "วงจรกระชับ",
                        icon: <Zap className="w-6 h-6 text-purple-500" />,
                      },
                    ].map((method) => (
                      <Card key={method.title} className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="flex-shrink-0">{method.icon}</div>
                            <h4 className="font-semibold text-gray-900 dark:text-white text-lg">{method.title}</h4>
                          </div>
                          <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{method.description}</p>
                          <p className="text-green-600 dark:text-green-400 text-sm font-medium">✓ {method.advantage}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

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
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    GPIO Output คือโหมดการทำงานของขา GPIO ที่ใช้สำหรับส่งสัญญาณออกจากบอร์ดไปควบคุมอุปกรณ์ภายนอก โดยสัญญาณที่ส่งออกเป็นแบบดิจิทัลซึ่งมีได้เพียง 2 สถานะ
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {[
                      {
                        badge: "HIGH",
                        label: "ลอจิก 1",
                        description: "มีแรงดันไฟฟ้าออกจากขา GPIO (ประมาณ 3.3V)",
                        icon: <Zap className="w-6 h-6 text-yellow-500" />,
                      },
                      {
                        badge: "LOW",
                        label: "ลอจิก 0",
                        description: "ไม่มีแรงดันไฟฟ้าออกจากขา GPIO (0V)",
                        outline: true,
                        icon: <CircleOff className="w-6 h-6 text-gray-400" />,
                      },
                    ].map((signal) => (
                      <Card key={signal.badge} className="relative bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                        <BorderBeam className="" />
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="flex-shrink-0">{signal.icon}</div>
                            {signal.outline ? (
                              <Badge variant="outline" className="border-gray-500 text-gray-700 dark:text-gray-400">
                                {signal.badge}
                              </Badge>
                            ) : (
                              <Badge className="bg-black dark:bg-white text-white dark:text-black">
                                {signal.badge}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{signal.label}</p>
                          <p className="text-gray-700 dark:text-gray-300">{signal.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="relative p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                    <BorderBeam className="" />
                    <p className="text-gray-900 dark:text-gray-100 flex items-center gap-3">
                      <Lightbulb className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                      <span>
                        หนึ่งในอุปกรณ์พื้นฐานที่นิยมใช้ทดสอบ GPIO Output คือ <Highlight><strong className="text-black dark:text-white">LED (Light Emitting Diode)</strong></Highlight>
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* LED Working Principle */}
              <Card className="mb-6">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    หลักการทำงานของ LED กับ GPIO Output
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                    LED เป็นอุปกรณ์ที่ยอมให้กระแสไฟไหลได้เพียงทิศทางเดียว และจะเปล่งแสงเมื่อมีกระแสไฟฟ้าไหลผ่านในทิศทางที่ถูกต้อง
                  </p>

                  <div className="space-y-4">
                    {[
                      {
                        icon: <Circle className="w-8 h-8 text-green-500" />,
                        title: "หาก GPIO ส่งค่า HIGH",
                        description: "มีกระแสไฟไหล → LED",
                        status: "ติด",
                      },
                      {
                        icon: <CircleOff className="w-8 h-8 text-red-400" />,
                        title: "หาก GPIO ส่งค่า LOW",
                        description: "ไม่มีกระแสไฟไหล → LED",
                        status: "ดับ",
                        outline: true,
                      },
                    ].map((item, i) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 1.3 + i * 0.1 }}
                      >
                        <Card className={`${i === 0 ? 'bg-white dark:bg-black' : 'bg-gray-50 dark:bg-gray-900'} border-gray-200 dark:border-gray-700`}>
                          <CardContent className="p-6">
                            <div className="flex items-start gap-6">
                              <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
                                {item.icon}
                              </div>
                              <div className="flex-1">
                                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h5>
                                <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                                  {item.description} {item.outline ? (
                                    <Badge variant="outline" className="border-gray-500 text-gray-700 dark:text-gray-400">
                                      {item.status}
                                    </Badge>
                                  ) : (
                                    <Badge className="bg-black dark:bg-white text-white dark:text-black">
                                      {item.status}
                                    </Badge>
                                  )}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Circuit Components */}
              <Card className="mb-6">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    องค์ประกอบของวงจร
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                    วงจร GPIO Output + LED พื้นฐานจะประกอบด้วย:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {[
                      { title: "ขา GPIO ของบอร์ด", description: "ทำหน้าที่จ่ายสัญญาณ HIGH / LOW", color: "border-l-white-500", icon: <Plug className="w-6 h-6 text-blue-500" /> },
                      { title: "LED", description: "อุปกรณ์แสดงผลที่ทำงานเมื่อมีกระแสไฟ", color: "border-l-white-500", icon: <Lightbulb className="w-6 h-6 text-yellow-500" /> },
                      { title: "ตัวต้านทาน (Resistor)", description: "จำกัดกระแสไฟฟ้าที่ไหลผ่าน", color: "border-l-white-500", icon: <Zap className="w-6 h-6 text-purple-500" /> },
                      { title: "GND (กราวด์)", description: "จุดวงจรไฟฟ้าภาคพื้นดิน", color: "border-l-white-500", icon: <Slash className="w-6 h-6 text-gray-500" /> },
                    ].map((component) => (
                      <Card key={component.title} className={`border-l-4 ${component.color} hover:shadow-lg transition-shadow`}>
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0">{component.icon}</div>
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">{component.title}</h4>
                              <p className="text-gray-600 dark:text-gray-400 text-sm">{component.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="relative p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-300 dark:border-gray-600">
                    <BorderBeam className="" />
                    <p className="text-gray-900 dark:text-gray-100 flex items-center gap-3">
                      <AlertTriangle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                      <span>
                        <strong className="text-black dark:text-white">ข้อควรระวัง:</strong> <Highlight><strong className="text-black dark:text-white">ตัวต้านทาน</strong></Highlight>เป็นอุปกรณ์ที่จำเป็นต้องใช้เสมอ เพื่อจำกัดกระแสไฟ ไม่ให้ LED และขา GPIO เสียหาย
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Active HIGH and LOW Examples */}
              <div className="space-y-12">
                {/* Active HIGH */}
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                    <span className="bg-black dark:bg-white text-white dark:text-black px-3 py-1 rounded-lg text-lg">1</span>
                    แบบ Active HIGH (Source Current)
                  </h3>

                  <Card className="mb-6 border-gray-200 dark:border-gray-700">
                    <CardContent className="p-8">
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">หลักการ</h4>

                      <div className="space-y-4 mb-8">
                        {[
                          "ขา GPIO ทำหน้าที่จ่ายไฟออก (Source Current)",
                          "LED จะติด เมื่อ GPIO เป็น HIGH",
                          "LED จะดับ เมื่อ GPIO เป็น LOW",
                        ].map((item, i) => (
                          <div key={i} className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center flex-shrink-0">
                              <span className="text-sm font-bold">{i + 1}</span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2 flex-wrap">
                              {item.includes("HIGH") && <Badge className="bg-black dark:bg-white text-white dark:text-black">HIGH</Badge>}
                              {item.includes("LOW") && <Badge variant="outline">LOW</Badge>}
                              {item.includes("ติด") && <Badge className="bg-black dark:bg-white text-white dark:text-black">ติด</Badge>}
                              {item.includes("ดับ") && <Badge variant="outline">ดับ</Badge>}
                              {item.replace(" HIGH", "").replace(" LOW", "").replace(" ติด", "").replace(" ดับ", "")}
                            </p>
                          </div>
                        ))}
                      </div>

                      <Card className="overflow-hidden border-gray-200 dark:border-gray-700 mb-6">
                        <CardContent className="p-0">
                          <div className="rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 p-4">
                            <img
                              src="/led-Active HIGH.png"
                              alt="Active HIGH LED Circuit"
                              className="w-full max-w-lg h-auto mx-auto"
                            />
                          </div>
                        </CardContent>
                      </Card>

                      <div className="mb-6">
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

                      <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-6">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">ผลลัพธ์การรันโปรแกรม</p>
                        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 max-w-md mx-auto">
                          <img
                            src="/led-AH.png"
                            alt="LED Active HIGH Result"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Active LOW */}
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                    <span className="bg-black dark:bg-white text-white dark:text-black px-3 py-1 rounded-lg text-lg">2</span>
                    แบบ Active LOW (Sink Current)
                  </h3>


                  <Card className="border-gray-200 dark:border-gray-700">
                    <CardContent className="p-8">
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">หลักการ</h4>

                      <div className="space-y-4 mb-8">
                        {[
                          "ขา GPIO ทำหน้าที่ดึงกระแสลงกราวด์ (Sink Current)",
                          "LED จะติด เมื่อ GPIO เป็น LOW",
                          "LED จะดับ เมื่อ GPIO เป็น HIGH",
                        ].map((item, i) => (
                          <div key={i} className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center flex-shrink-0">
                              <span className="text-sm font-bold">{i + 1}</span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2 flex-wrap">
                              {item.includes("HIGH") && <Badge className="bg-black dark:bg-white text-white dark:text-black">HIGH</Badge>}
                              {item.includes("LOW") && <Badge variant="outline">LOW</Badge>}
                              {item.includes("ติด") && <Badge className="bg-black dark:bg-white text-white dark:text-black">ติด</Badge>}
                              {item.includes("ดับ") && <Badge variant="outline">ดับ</Badge>}
                              {item.replace(" HIGH", "").replace(" LOW", "").replace(" ติด", "").replace(" ดับ", "")}
                            </p>
                          </div>
                        ))}
                      </div>

                      <Card className="overflow-hidden border-gray-200 dark:border-gray-700 mb-6">
                        <CardContent className="p-0">
                          <div className="rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-900 p-4">
                            <img
                              src="/led-Active LOW.png"
                              alt="Active LOW LED Circuit"
                              className="w-full max-w-lg h-auto mx-auto"
                            />
                          </div>
                        </CardContent>
                      </Card>

                      <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-6">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">ผลลัพธ์การรันโปรแกรม</p>
                        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 max-w-md mx-auto">
                          <img
                            src="/led-AL.png"
                            alt="LED Active LOW Result"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>

                      <Card className="mt-8 border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-black/90 backdrop-blur-sm">
                        <BorderBeam className="" />
                        <CardContent className="p-6">
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                            สรุป
                          </h3>
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                            GPIO Output นั้นสามารถต่อวงจรได้ 2 แบบ แต่ละแบบมีการใช้งานที่ไม่เหมือนกันแล้วแต่งาน สามารถใช้ขา <span className="font-semibold text-black dark:text-white">3, 4, 42, 43, 46, 47, 12, 11, 14, 15, 16, 17</span> ได้
                          </p>
                        </CardContent>
                      </Card>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* PWM Section */}
          <section id="pwm" className="scroll-mt-24 mb-12 relative">
            <div className="absolute inset-0 -z-10">
              <GridPattern className="w-full h-full [mask-image:radial-gradient(ellipse_at_bottom,black_20%,transparent_70%)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.4 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                PWM (Pulse Width Modulation) คืออะไร
              </h2>

              <Card className="mb-6 relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    <strong className="text-black dark:text-white">PWM (Pulse Width Modulation)</strong> คือเทคนิคการควบคุมสัญญาณไฟฟ้าแบบดิจิทัล โดยใช้การ<span className="font-semibold">เปิด–ปิดสัญญาณอย่างรวดเร็ว</span>เพื่อควบคุมค่าเฉลี่ยของแรงดันไฟฟ้า หรือกำลังไฟฟ้าที่ส่งไปยังอุปกรณ์
                  </p>

                  <div className="relative p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700 mb-8">
                    <BorderBeam className="" />
                    <p className="text-gray-900 dark:text-gray-100 flex items-center gap-3">
                      <Lightbulb className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                      <span>
                        PWM สามารถทำให้แรงดันดูเหมือน<Highlight><span className="font-semibold text-black dark:text-white">เปลี่ยนค่าได้หลายระดับ</span></Highlight> เช่น <Highlight><strong className="text-black dark:text-white">หรี่ไฟ LED</strong></Highlight> หรือ<Highlight><strong className="text-black dark:text-white">ควบคุมความเร็วรอบมอเตอร์</strong></Highlight>
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {[
                      { title: "ความถี่ (Frequency)", description: "จำนวนรอบของสัญญาณต่อวินาที", icon: <Activity className="w-6 h-6 text-blue-500" /> },
                      { title: "Duty Cycle", description: "สัดส่วนของช่วงเวลาที่สัญญาณเป็น HIGH", icon: <Timer className="w-6 h-6 text-orange-500" /> },
                    ].map((concept) => (
                      <Card key={concept.title} className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="flex-shrink-0">{concept.icon}</div>
                            <h4 className="font-semibold text-gray-900 dark:text-white text-lg">{concept.title}</h4>
                          </div>
                          <p className="text-gray-600 dark:text-gray-400">{concept.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Duty Cycle Examples */}
              <Card className="mb-6">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                    Duty Cycle คืออะไร
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                    Duty Cycle คือ<span className="font-semibold text-black dark:text-white">สัดส่วนของช่วงเวลาที่สัญญาณอยู่ในสถานะ HIGH</span>เมื่อเทียบกับเวลาทั้งหมดใน 1 รอบ
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {[
                      { duty: "0%", description: "LOW ตลอด → ไม่ทำงาน", highlight: false },
                      { duty: "50%", description: "HIGH ครึ่ง / LOW ครึ่ง", highlight: true },
                      { duty: "100%", description: "HIGH ตลอด → เต็มที่", highlight: false },
                    ].map((item) => (
                      <Card key={item.duty} className={`${item.highlight ? 'bg-white dark:bg-black border-gray-300 dark:border-gray-600' : 'bg-gray-50 dark:bg-gray-900'} border-gray-200 dark:border-gray-700`}>
                        <CardContent className="p-6 text-center">
                          <div className="inline-block px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold text-lg mb-4">
                            {item.duty}
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 text-sm">{item.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                    <p className="text-gray-900 dark:text-gray-100 flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-green-500 flex-shrink-0" />
                      <span>
                        <strong className="text-black dark:text-white">ยิ่ง Duty Cycle สูง</strong> → พลังงานที่ส่งออกยิ่งมาก
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* PWM Applications */}
              <Card className="mb-6">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                    การใช้งาน PWM ที่พบบ่อย
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                    PWM นิยมใช้ในงานควบคุมที่ต้องการ "ปรับระดับ" เช่น
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: <Sun className="w-6 h-6 text-yellow-500" />, title: "ปรับความสว่างของ LED", description: "หรี่ไฟ / ปรับแสง", color: "border-l-white-500" },
                      { icon: <Cog className="w-6 h-6 text-gray-500" />, title: "ควบคุมความเร็วรอบ มอเตอร์", description: "ปรับความเร็ว", color: "border-l-white-500" },
                      { icon: <Volume2 className="w-6 h-6 text-blue-500" />, title: "ควบคุมความดัง Buzzer / Speaker", description: "ปรับเสียง", color: "border-l-white-500" },
                      { icon: <SlidersHorizontal className="w-6 h-6 text-purple-500" />, title: "ควบคุมตำแหน่ง Servo Motor", description: "ปรับมุมหมุน", color: "border-l-white-500" },
                    ].map((app) => (
                      <Card key={app.title} className={`border-l-4 ${app.color} hover:shadow-lg transition-shadow`}>
                        <CardContent className="p-6">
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

              {/* PWM Image */}
              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-700">
                <BorderBeam className="" />
                <CardContent className="p-8">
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
        </div>
      </div>
    </div>
  );
}
