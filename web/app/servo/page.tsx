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
import { Meteors } from '@/components/ui/meteors';
import { Cog, RotateCw, Zap, Settings, Cpu } from 'lucide-react';

const tocItems = [
  { id: "what-is-servo", title: "Servo Motor คืออะไร", level: 2 },
  { id: "servo-types", title: "ประเภทของ Servo Motor", level: 2 },
  { id: "servo-working", title: "หลักการทำงานของ Servo", level: 2 },
  { id: "servo-k230", title: "การใช้งาน Servo กับ K230", level: 2 },
];

export default function ServoPage() {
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
                words="การใช้งาน Servo"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug"
              />
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
                การควบคุม Servo Motor ด้วย K230
              </p>
            </motion.div>
          </div>

          {/* What is Servo Motor */}
          <section id="what-is-servo" className="scroll-mt-24 mb-12 relative">
            <div className="absolute inset-0 -z-10">
              <GridPattern className="w-full h-full [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <TextGenerateEffect
                words="Servo Motor คืออะไร"
                className="text-3xl font-bold text-gray-900 dark:text-white mb-6"
              />

              <Card className="relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    <strong className="text-black dark:text-white">Servo Motor</strong> คือมอเตอร์ที่สามารถควบคุมตำแหน่ง (Position) ได้อย่างแม่นยำ โดยสามารถหมุนไปยังมุมที่ต้องการและหยุดที่มุมนั้นได้
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      {
                        icon: <RotateCw className="w-8 h-8 text-gray-800" />,
                        title: "ควบคุมมุมได้",
                        description: "สามารถหมุนและหยุดที่มุมที่ต้องการได้อย่างแม่นยำ",
                      },
                      {
                        icon: <Cog className="w-8 h-8 text-gray-800" />,
                        title: "ใช้งานง่าย",
                        description: "เชื่อมต่อและใช้งานได้ง่ายด้วยสัญญาณ PWM",
                      },
                    ].map((feature, i) => (
                      <Card key={i} className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">{feature.icon}</div>
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white text-lg mb-2">{feature.title}</h4>
                              <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.description}</p>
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

          {/* Servo Types */}
          <section id="servo-types" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                ประเภทของ Servo Motor
              </h2>

              <div className="space-y-6">
                {[
                  {
                    name: "Standard Servo (180°)",
                    description: "หมุนได้ 0-180 องศา เหมาะสำหรับงานทั่วไป เช่น แขนกล หุ่นยนต์เดินตามเส้น",
                    angle: "0° - 180°",
                    color: "border-white-500",
                    badge: "",
                  },
                  {
                    name: "Continuous Servo (360°)",
                    description: "หมุนได้ตลอด 360 องศา ใช้สำหรับควบคุมความเร็วรอบ เช่น ล้อหุ่นยนต์",
                    angle: "0° - 360°",
                    color: "border-white-500",
                    badge: "",
                  },
                ].map((type, i) => (
                  <Card key={i} className={`relative overflow-hidden border-l-4 ${type.color}`}>
                    <CardContent className="p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{type.name}</h3>
                            
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{type.description}</p>
                          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                            <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                            <span className="font-semibold text-gray-900 dark:text-white">{type.angle}</span>
                          </div>
                        </div>
                        <div className="ml-4">
                          
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* How Servo Works */}
          <section id="servo-working" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                หลักการทำงานของ Servo
              </h2>

              <Card className="mb-6">
                <CardContent className="p-8">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                    Servo Motor ทำงานโดยรับสัญญาณ <strong className="text-black dark:text-white">PWM (Pulse Width Modulation)</strong> เพื่อควบคุมตำแหน่งมุมการหมุน
                  </p>

                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">สัญญาณ PWM ที่ใช้ควบคุม Servo:</h3>

                    {[
                      {
                        pulse: "0.5 ms",
                        angle: "0°",
                        description: "มุมต่ำสุด / ซ้ายสุด",
                      },
                      {
                        pulse: "1.5 ms",
                        angle: "90°",
                        description: "มุมกลาง / ตรงกลาง",
                      },
                      {
                        pulse: "2.5 ms",
                        angle: "180°",
                        description: "มุมสูงสุด / ขวาสุด",
                      },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                        <div className="flex-shrink-0 w-24">
                          <Badge className="bg-black dark:bg-white text-white dark:text-black text-sm px-3 py-1">
                            {item.pulse}
                          </Badge>
                        </div>
                        <div className="flex-shrink-0 w-20">
                          <span className="text-2xl font-bold text-gray-900 dark:text-white">{item.angle}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 flex-1">{item.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-2 border-gray-200 dark:border-grta-800">
                    <p className="text-gray-900 dark:text-gray-100 flex items-center gap-3">

                      <span>
                        <strong className="text-black dark:text-white">หมายเหตุ:</strong> ความถี่ของสัญญาณ PWM สำหรับ Servo โดยทั่วไปคือ <strong className="text-black dark:text-white">50 Hz (20 ms)</strong> ต่อ 1 รอบ
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          <Separator className="my-12" />

          {/* Servo with K230 */}
          <section id="servo-k230" className="scroll-mt-24 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                การใช้งาน Servo กับ K230
              </h2>

              <Card className="relative overflow-hidden">
                <BorderBeam className="" />
                <CardContent className="p-8 relative z-10">
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      
                    </h3>
                    
                    
                  </div>

                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                        ตัวอย่างโค้ดการใช้งาน Servo
                      </h3>

                      {/* Servo Image */}
                      <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mb-6">
                        <img
                          src="/servo.png"
                          alt="Servo Motor Connection"
                          className="w-full max-w-2xl h-auto mx-auto"
                        />
                      </div>

                      <CodeBlock
                        code={`import time

from machine import PWM, FPIOA

ANGLE_RANGE = (10.0, 170)

SWING_SPEED = 10

PWM_PIN = 42

TEST_FREQ = 50

fpioa = FPIOA()

fpioa.set_function(PWM_PIN, fpioa.PWM0)

pwm = PWM(0)

pwm.freq(TEST_FREQ)


def angle_to_pulse(angle):

    return 0.5 + (angle / 180) * 2.0


def pulse_to_ns(pulse_ms):

    return int(pulse_ms*1000*1000)


def move_servo(angle):

    pulse = angle_to_pulse(angle)

    duty = pulse_to_ns(pulse)

    pwm.duty_ns(duty)

    print(duty)


DELAY_PER_DEGREE = 0.1


try:

    while True:

        for angle in range(ANGLE_RANGE[0], ANGLE_RANGE[1] + 1,1):

            move_servo(angle)

            time.sleep(DELAY_PER_DEGREE)


        for angle in range(ANGLE_RANGE[1], ANGLE_RANGE[0] - 1, -1):

            move_servo(angle)

            time.sleep(DELAY_PER_DEGREE)


except KeyboardInterrupt:

    move_servo(90)

    time.sleep(1)

    pwm.deinit()`}
                        language="python"
                        filename="servo_control.py"
                      />
                    </div>

                    <Card className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">ผลลัพธ์การรันโปรเเกรม</h3>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                          โปรแกรมจะทำให้ servo ไป 180 แล้วหมุนกลับ 0 แล้วก็หมุนไป 180 วนไปเรื่อยๆ
                        </p>
                      </CardContent>
                    </Card>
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
