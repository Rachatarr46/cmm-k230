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
import { Monitor, Cpu, Zap, CheckCircle } from 'lucide-react';
import { Meteors } from '@/components/ui/meteors';

const tocItems = [
  { id: "overview", title: "ภาพรวมการเชื่อมต่อจอ", level: 2 },
  { id: "csi", title: "การส่งข้อมูลภาพ (CSI 4-Lane)", level: 2 },
  { id: "st7701", title: "การควบคุมจอ (ST7701 Driver)", level: 2 },
  { id: "touchscreen", title: "ระบบ Touch Screen ผ่าน I2C", level: 2 },
  { id: "hello-world", title: "ตัวอย่าง Hello World", level: 2 },
  { id: "arrow-example", title: "ตัวอย่างการเขียนลูกศร", level: 2 },
];

export default function LEDDisplayPage() {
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
                words="การเชื่อมต่อจอ LCD"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug"
              />
              <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
                การเชื่อมต่อจอ LCD กับบอร์ด CMM-K230
              </p>
            </motion.div>
          </div>

          {/* ภาพรวมการเชื่อมต่อจอ */}
          <section id="overview" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12 relative">
            <div className="absolute inset-0 -z-10">
              <GridPattern className="w-full h-full [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <TextGenerateEffect
                words="ภาพรวมการเชื่อมต่อจอ"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-800">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
                    บอร์ด CMM-K230 มีจอ LCD ขนาด 640x480 พร้อมระบบ Touch Screen ที่เชื่อมต่อกับบอร์ดผ่าน CSI (Camera Serial Interface) 4-Lane สำหรับการส่งข้อมูลภาพและ I2C สำหรับระบบ Touch Screen
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
                    <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4 flex items-center gap-3">
                        <Monitor className="w-6 h-6 text-gray-800 dark:text-white" />
                        <div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Resolution</p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">640 × 480</p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4 flex items-center gap-3">
                        <Zap className="w-6 h-6 text-gray-800 dark:text-white" />
                        <div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Interface</p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">CSI 4-Lane</p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4 flex items-center gap-3">
                        <Cpu className="w-6 h-6 text-gray-800 dark:text-white" />
                        <div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Driver</p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">ST7701</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* การส่งข้อมูลภาพ (CSI 4-Lane) */}
          <section id="csi" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <TextGenerateEffect
                words=" การส่งข้อมูลภาพ (CSI 4-Lane)"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-800">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    การแสดงผลภาพจะใช้ <strong>CSI 4-Lane</strong> เป็นเส้นทางหลักในการส่งข้อมูลพิกเซลจาก SoC ไปยังจอ
                  </p>

                  <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded-lg mb-6 border border-gray-200 dark:border-gray-700">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">ข้อดีของ CSI 4-Lane:</h4>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                      <li className="flex items-start gap-2">
                       
                        <span>• แบนด์วิดท์สูง</span>
                      </li>
                      <li className="flex items-start gap-2">
                        
                        <span>• ลดสัญญาณรบกวน</span>
                      </li>
                      <li className="flex items-start gap-2">
                        
                        <span>• แสดงผลได้ลื่น แม้เป็นภาพเคลื่อนไหวหรือวิดีโอ</span>
                      </li>
                    </ul>
                  </div>

                  <div className="dark:bg-gray-900 p-4 sm:p-6 rounded-lg mb-6 border border-gray-200 dark:border-gray-700">
                    <p className="text-gray-900 dark:text-gray-100 font-semibold mb-2">
                      เหมาะอย่างยิ่งสำหรับ:
                    </p>
                    <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                      <li>• แสดงผลจากกล้อง</li>
                      <li>• AI Vision (Bounding Box, Overlay)</li>
                      <li>• วิดีโอ Streaming</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* การควบคุมจอ (ST7701 Driver) */}
          <section id="st7701" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <TextGenerateEffect
                words=" การควบคุมจอ (ST7701 Driver)"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-800">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    ชิป <strong>ST7701</strong> ทำหน้าที่เป็น LCD Driver Controller
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          ตั้งค่า Resolution (640×480)
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          กำหนด Timing ของสัญญาณภาพ
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          จัดการรูปแบบสี (RGB)
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          ควบคุม Backlight และโหมดการทำงาน
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-900 border-l-4 border-gray-400 dark:border-gray-600 rounded">
                    <p className="text-gray-900 dark:text-gray-100 font-semibold">
                      การสื่อสารกับ ST7701 จะทำในช่วงเริ่มต้นระบบ (Display Init)
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* ระบบ Touch Screen ผ่าน I2C */}
          <section id="touchscreen" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <TextGenerateEffect
                words=" ระบบ Touch Screen ผ่าน I2C"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-800">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    จอ Touch Screen เชื่อมต่อกับบอร์ดผ่าน <strong>I2C Bus</strong>
                  </p>

                  <div className="space-y-3">
                    {[
                      { text: "อ่านค่าการสัมผัส (X, Y)", color: "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700" },
                      { text: "ตรวจจับการกด / ลาก / ปล่อย", color: "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700" },
                      { text: "ส่งข้อมูลไปให้ระบบ UI หรือแอปพลิเคชัน", color: "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700" },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                        className={`p-3 sm:p-4 rounded-lg border-l-4 ${item.color}`}
                      >
                        <p className="text-gray-900 dark:text-white font-medium">
                          {item.text}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* คำสั่งเบื้องต้น */}
          <section className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-800">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">คำสั่งเบื้องต้น</h3>
                  <CodeBlock
                    code={`เรียกใช้งาน lib ที่เกี่ยวข้อง
from media.display import *
from media.media import *


กำหนดให้ DISPLAY_WIDTH  เท่ากับ 640
DISPLAY_WIDTH = 640

กำหนดให้ DISPLAY_HEIGHT  เท่ากับ 480
DISPLAY_HEIGHT = 480

สร้าง image  ขนาดกว้าง 640 สูง 480 ในรูปแบบ RGB
img = image.Image(DISPLAY_WIDTH, DISPLAY_HEIGHT, image.ARGB8888)

กำหนดการใช้งาน จอ แสดงผล กำหนดไดรเวอร์เป็น Display.ST7701 , width คือความกว้างของจอ height  คือความสูงของจอ และ to_ide หมายถึง จะแสดงออกมาที่ IDE ไหม
Display.init(Display.ST7701, width = DISPLAY_WIDTH, height = DISPLAY_HEIGHT, to_ide = True)


กำหนดการใช้งาน MediaManager
MediaManager.init()

คำสั่ง รีเช็ตภาพใน img เดิม
img.clear()

กำหนดให้ img เขียนตัวหนังสือ 0 ตัวแรกเป็น x , 0 ตัวที่สองเป็น y ที่เริ่มจะเขียน , 50 เป็นขนาดตัวหนังสือ , ข้อมูลต่อไปเป็นข้อความที่จะแสดง color ก็จะเป็น สีที่จะแสดง (R,G,B)
img.draw_string_advanced(0,0,50, "Hello World!", color = (255, 255, 255),)

คำสั่งแสดงรูป ใน img
Display.show_image(img)

หยุดเวลา  1 วิ เพื่อแสดงภาพ
time.sleep(1)`}
                    language="python"
                  />
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* ตัวอย่าง Hello World */}
          <section id="hello-world" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <TextGenerateEffect
                words="ตัวอย่าง Hello World"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-800">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    ที่จอจะมีการแสดงข้อความ <strong>Hello World!</strong>
                  </p>

                  <CodeBlock
                    code={`import time, os, urandom, sys

from media.display import *
from media.media import *

DISPLAY_WIDTH = 640
DISPLAY_HEIGHT = 480

img = image.Image(DISPLAY_WIDTH, DISPLAY_HEIGHT, image.ARGB8888)

Display.init(Display.ST7701, width = DISPLAY_WIDTH, height = DISPLAY_HEIGHT, to_ide = True)

MediaManager.init()

img.clear()

img.draw_string_advanced(0, 0, 50, "Hello World!", color = (255, 0, 0))

Display.show_image(img)

time.sleep(1)`}
                    language="python"
                  />

                  <div className="mt-6 mb-6">
                    <img
                      src="/Hello world.png"
                      alt="Hello World Example"
                      className="w-full max-w-lg h-auto mx-auto rounded-lg border border-gray-200 dark:border-gray-700"
                    />
                  </div>

                  <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-900 rounded-lg">
                    <p className="text-gray-900 dark:text-gray-100 font-semibold mb-2">
                      สรุปการทำงานของโปรแกรม:
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                      ที่จอจะมีการแสดงข้อความ Hello World!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* ตัวอย่างการเขียนลูกศร */}
          <section id="arrow-example" className="scroll-mt-20 sm:scroll-mt-24 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <TextGenerateEffect
                words="ตัวอย่างการเขียนลูกศร"
                className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
              />

              <Card className="relative overflow-hidden border-gray-200 dark:border-gray-800">
                <BorderBeam className="" />
                <CardContent className="p-4 sm:p-6 md:p-8 relative z-10">
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    คำสั่งที่ใช้:
                  </p>

                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-6 border border-blue-200 dark:border-blue-900">
                    <code className="text-sm text-gray-900 dark:text-gray-100">
                      img.draw_arrow(100, 100, 180, 180, color = (255, 0, 0), size = 30, thickness = 2)
                    </code>
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    คำสั่งนี้ใช้สำหรับเขียนลูกศร อันแรก x , y เริ่มต้น ต่อไป x,y ตรงจุดชี้ color = (R, G, B) size = ขนาด และ thickness = ความหนา
                  </p>

                  <CodeBlock
                    code={`import time, os, urandom, sys

from media.display import *
from media.media import *

DISPLAY_WIDTH = 640
DISPLAY_HEIGHT = 480

img = image.Image(DISPLAY_WIDTH, DISPLAY_HEIGHT, image.ARGB8888)

Display.init(Display.ST7701, width = DISPLAY_WIDTH, height = DISPLAY_HEIGHT, to_ide = True)

MediaManager.init()

img.clear()

img.draw_arrow(100, 100, 180, 180, color = (255, 0, 0), size = 30, thickness = 2)

Display.show_image(img)

print(dir(img))

time.sleep(1)`}
                    language="python"
                  />

                  <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-900 border-l-4 border-gray-400 dark:border-gray-600 rounded">
                    <p className="text-gray-900 dark:text-gray-100 font-semibold">
                      ตัวอย่างการรัน
                    </p>
                  </div>

                  <div className="mt-6 mb-6">
                    <img
                      src="/arrow.png"
                      alt="Arrow Example"
                      className="w-full max-w-lg h-auto mx-auto rounded-lg border border-gray-200 dark:border-gray-700"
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
