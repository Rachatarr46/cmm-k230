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
import { Microchip, Zap, Activity, Gauge, Waves, Thermometer, CloudLightning, Cpu } from 'lucide-react';

const tocItems = [
  { id: "what-is-adc", title: "ADC คืออะไร", level: 2 },
  { id: "adc-process", title: "กระบวนการทำงานของ ADC", level: 2 },
  { id: "resolution", title: "ความละเอียดของ ADC (Resolution)", level: 2 },
  { id: "adc-types", title: "ประเภทของ ADC ที่พบบ่อย", level: 2 },
  { id: "factors", title: "ปัจจัยที่มีผลต่อประสิทธิภาพ ADC", level: 2 },
  { id: "applications", title: "การใช้งาน ADC", level: 2 },
  { id: "adc-code", title: "คำสั่งการใช้งาน ADC", level: 2 },
];

export default function ADCPage() {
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
                words="ADC (Analog to Digital Converter)"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug"
              />
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
                การแปลงสัญญาณอนาล็อกเป็นดิจิทัลบน สัญญาณอนาล็อก K230
              </p>
            </motion.div>
          </div>

          {/* What is ADC */}
          <section id="what-is-adc" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12 relative">
            <div className="absolute inset-0 -z-10">
              <GridPattern className="w-full h-full [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <TextGenerateEffect
                words="ADC คืออะไร"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    <strong className="text-black dark:text-white">ADC (Analog to Digital Converter)</strong> คือวงจรหรืออุปกรณ์ที่ทำหน้าที่แปลงสัญญาณอนาล็อก (Analog) ซึ่งมีค่าต่อเนื่อง เช่น แรงดันไฟฟ้า ให้เป็นสัญญาณดิจิทัล (Digital) ที่เป็นค่าดิสครีต เพื่อนำไปประมวลผลด้วยไมโครคอนโทรลเลอร์หรือระบบดิจิทัล
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    {[
                      {
                        icon: <Waves className="w-8 h-8 text-gray-800" />,
                        title: "สัญญาณอนาล็อก",
                        description: "ค่าต่อเนื่อง เช่น แรงดันไฟฟ้า กระแส อุณหภูมิ",
                      },
                      {
                        icon: <Activity className="w-8 h-8 text-gray-800" />,
                        title: "สัญญาณดิจิทัล",
                      },
                    ].map((item) => (
                      <Card key={item.title} className="bg-gray-50 dark:bg-gray-900 border-gray-800 dark:border-gray-700">
                        <CardContent className="p-3 sm:p-4 md:p-6">
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">{item.icon}</div>
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white text-lg mb-2">{item.title}</h4>
                              <p className="text-gray-600 dark:text-gray-400 text-sm">{item.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* ADC Process */}
          <section id="adc-process" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                กระบวนการทำงานของ ADC
              </h2>

              <Card>
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    การแปลงสัญญาณของ ADC แบ่งออกเป็น <strong className="text-black dark:text-white">3 ขั้นตอนหลัก</strong>
                  </p>

                  <div className="space-y-6">
                    {[
                      {
                        step: "1",
                        title: "Sampling",
                        description: "เป็นการสุ่มค่าของสัญญาณอนาล็อกตามช่วงเวลา",
                        details: [
                          "ความถี่ในการสุ่มเรียกว่า Sampling Frequency (Fs)",
                          "ต้องมี Fs ≥ 2 เท่าของความถี่สัญญาณ (ตามทฤษฎี Nyquist)",
                        ],
                        color: "border-white-500",

                      },
                      {
                        step: "2",
                        title: "Quantization",
                        description: "เป็นการแบ่งระดับแรงดันออกเป็นช่วง ๆ",
                        details: [
                          "ความละเอียดขึ้นอยู่กับจำนวนบิต (Bit Resolution)",
                          "ตัวอย่าง: ADC 8-bit → 2⁸ = 256 ระดับ",
                        ],
                        color: "border-white-500",

                      },
                      {
                        step: "3",
                        title: "Encoding",
                        description: "แปลงระดับแรงดันที่ได้เป็นรหัสดิจิทัลแบบไบนารี",
                        details: [],
                        color: "border-white-500",

                      },
                    ].map((process) => (
                      <Card key={process.title} className={`relative overflow-hidden border-l-4 ${process.color}`}>
                        <CardContent className="p-3 sm:p-4 md:p-6">
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center text-2xl font-bold">{process.step}</div>
                            <div className="flex-1">
                              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{process.title}</h3>
                              <p className="text-gray-700 dark:text-gray-300 mb-3">{process.description}</p>
                              {process.details.length > 0 && (
                                <ul className="space-y-2">
                                  {process.details.map((detail, i) => (
                                    <li key={i} className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                                      <span className="mt-1.5">•</span>
                                      <span>{detail}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Resolution */}
          <section id="resolution" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                ความละเอียดของ ADC (Resolution)
              </h2>

              <Card>
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    ความละเอียดหมายถึงความสามารถในการแยกความแตกต่างของสัญญาณ
                  </p>

                  <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-gray-800 dark:border-gray-700 mb-8">
                    <p className="text-gray-900 dark:text-gray-100 text-center text-xl font-mono mb-4">
                      Resolution = Vref / 2ⁿ
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-center text-sm">
                      โดยที่: Vref = แรงดันอ้างอิง, n = จำนวนบิตของ ADC
                    </p>
                  </div>

                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6 border-2 border-gray-800 dark:border-white-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      
                      ตัวอย่าง
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      ADC 10-bit, Vref = 5V<br />
                      → Resolution ≈ <strong className="text-black dark:text-white">4.88 mV</strong> ต่อ 1 ค่า
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* ADC Types */}
          <section id="adc-types" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                ประเภทของ ADC ที่พบบ่อย
              </h2>

              <Card>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {[
                      { name: "Flash ADC", desc: "เร็วมาก ใช้ Comparator จำนวนมาก" },
                      { name: "SAR ADC", desc: "Successive Approximation - นิยม ใช้ในไมโครคอนโทรลเลอร์" },
                      { name: "Sigma-Delta ADC", desc: "ความละเอียดสูง เหมาะกับงานวัดสัญญาณช้า" },
                      { name: "Dual-Slope ADC", desc: "แม่นยำ ทนสัญญาณรบกวน" },
                    ].map((type) => (
                      <Card key={type.name} className="bg-gray-50 dark:bg-gray-900 border-gray-800 dark:border-gray-700">
                        <CardContent className="p-3 sm:p-4 md:p-6">
                          <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                           
                            {type.name}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">{type.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Factors */}
          <section id="factors" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                ปัจจัยที่มีผลต่อประสิทธิภาพ ADC
              </h2>

              <Card>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      "Sampling Rate",
                      "Resolution (จำนวนบิต)",
                      "Noise",
                      "Reference Voltage",
                      "Linearity (INL, DNL)",
                    ].map((factor) => (
                      <Badge key={factor} className="bg-black dark:bg-white text-white dark:text-black px-3 py-2 text-base justify-center">
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Applications */}
          <section id="applications" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                การใช้งาน ADC
              </h2>

              <Card>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {[
                      { icon: <Thermometer className="w-6 h-6 text-gray-800" />, title: "วัดอุณหภูมิ", desc: "Temperature Sensor" },
                      { icon: <CloudLightning className="w-6 h-6 text-gray-800" />, title: "วัดแรงดัน/กระแส", desc: "Voltage/Current Measurement" },
                      { icon: <Zap className="w-6 h-6 text-gray-800" />, title: "ระบบ IoT", desc: "IoT Systems" },
                      { icon: <Gauge className="w-6 h-6 text-gray-800" />, title: "เครื่องมือวัดทางอุตสาหกรรม", desc: "Industrial Tools" },
                      { icon: <Activity className="w-6 h-6 text-gray-800" />, title: "ระบบเสียงและสัญญาณภาพ", desc: "Audio & Signal Processing" },
                    ].map((app) => (
                      <Card key={app.title} className="border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                        <CardContent className="p-3 sm:p-4 md:p-6">
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0">{app.icon}</div>
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">{app.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{app.desc}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* ADC Code */}
          <section id="adc-code" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                คำสั่งการใช้งาน ADC
              </h2>

              <Card className="relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                        ตัวอย่างโค้ดการใช้งาน ADC
                      </h3>
                      <CodeBlock
                        code={`from machine import ADC

# เรียก lib สำหรับ ADC
adc = ADC(5)

# กำหนดการใช้งาน โดยให้ adc โดยเช็ตให้ ADC ช่อง 5

# ใช้เรียกอ่านค่าข้อมูลเป็นไมโครโวล์
voltage_uv = adc.read_uv()

# ADC อ่านได้แค่ 1.8V ผมเลยใส่ตัวต้านทานมาแล้วเลยทำให้อ่านได้ 3.3V
# โดยแปลงเป็น V ได้ดังนี้:
voltage_v = voltage_uv / 500000

print(f"Voltage: {voltage_v} V")`}
                        language="python"
                        filename="adc_example.py"
                      />
                    </div>

                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>
          <Separator className="my-12" />

          {/* LDR Module Example */}
          <section className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
                ตัวอย่างการใช้งาน ต่อกับโมดูล LDR
              </h2>

              <Card className="relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4">
                    <img
                      src="/LDR-Module.png"
                      alt="LDR Module Connection"
                      className="w-full max-w-2xl h-auto mx-auto"
                    />
                  </div>
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      ตัวอย่างการอ่านค่าแบบวนลูป
                    </h3>
                    <CodeBlock
                      code={`from machine import ADC

import time

adc = ADC(5)

while 1 :

    print(adc.read_uv()/500000, "V")

    time.sleep(1)`}
                      language="python"
                      filename="adc_loop_example.py"
                    />
                  </div>
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      ผลการรันโปรแกรม
                    </h3>
                    <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 mb-4">
                      <img
                        src="/result.png"
                        alt="LDR Result"
                        className="w-full max-w-2xl h-auto mx-auto"
                      />
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      แรงดันที่ออก ปกติ ออก 1.7V  ถ้าเอามือบัง 2.9V
                    </p>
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
