"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CodeBlock } from '@/components/CodeBlock';
import { TableOfContents } from "@/components/TableOfContents";
import { Download, Play, Settings, FileCode, Terminal, Zap, BookOpen, Github, Monitor, FileImage, HardDrive, Cpu, Wifi, FolderOpen, Save, Undo, Redo, Scissors, Copy } from 'lucide-react';
import { motion } from 'framer-motion';
import { TextGenerateEffect } from '@/components/aceternity/ui/text-generate-effect';
import { DotPattern } from '@/components/aceternity/ui/dot-pattern';
import { Meteors } from '@/components/ui/meteors';

const tocItems = [
  { id: "what-is", title: "CanMV IDE K230 คืออะไร?", level: 2 },
  { id: "getting-started", title: "เริ่มต้นใช้งาน", level: 2 },
  { id: "interface-overview", title: "ภาพรวมของหน้าจอโปรแกรม", level: 2 },
  { id: "menu-bar", title: "Menu Bar - แทบเมนูหลัก", level: 2 },
  { id: "toolbar", title: "Frame Buffer (Image Viewer) -แสดงภาพจากกล้อง", level: 2 },
  { id: "connection", title: "ปุ่มเชื่อมต่อและรันโปรแกรม", level: 2 },
  { id: "monitor", title: "Monitor Section", level: 2 },
  { id: "frame-buffer", title: "Frame Buffer - แสดงภาพจากกล้อง", level: 2 },
];

export default function CanMVIdeK230Page() {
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
          <div className="relative mb-4 sm:mb-6 md:mb-8 lg:mb-12 overflow-hidden rounded-xl sm:rounded-2xl border border-[#362b4d] bg-[#1F1A3D]">
            <Meteors number={25} className="absolute inset-0" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative p-4 sm:p-6 md:p-8 lg:p-12 text-center z-30"
            >
              <TextGenerateEffect
                words="การใช้งาน CanMV IDE K230"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug"
              />
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
                แนะนำการติดตั้งและใช้งาน CanMV IDE สำหรับบอร์ด K230
              </p>
            </motion.div>
          </div>

          {/* Getting Started */}
          <section id="getting-started" className="scroll-mt-24 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              1. เริ่มต้นใช้งาน
            </h2>
            <Card className="mb-6">
              <CardContent className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                 ทำการ Double Click ไปที่ CanMV IDE K230 :
                 
                </p>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col items-center gap-6">
                    <img
                      src="/icon-canMV.png"
                      alt="CanMV IDE K230 Icon"
                      className="w-40 h-40 object-contain"
                    />
                    <div className="text-center">
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        เปิดโปรแกรม CanMV IDE K230 บนคอมพิวเตอร์ของคุณ
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* Interface Overview */}
          <section id="interface-overview" className="scroll-mt-24 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              2. ภาพรวมของหน้าจอโปรแกรม
            </h2>
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                 หน้าของโปรแกรม CanMV IDE K230 จะประกอบไปด้วยองค์ประกอบหลักๆ ดังนี้:
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                  <img
                    src="/CanMV IDE - K230.png"
                    alt="CanMV IDE K230 Interface"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-6">
                แทบเมนูหลักของโปรแกรม Menu Bar จะมีเครื่องมือที่ใช้หลักๆ ดังนี้ :
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-6 max-w-3xl mx-auto">
                  <img
                    src="/manubar-k230.png"
                    alt="Menu Bar K230"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-6">
                  ในหน้าต่างของ File จะประกอบไปด้วยส่วนที่ใช้หลักๆ ดังนี้
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-6 max-w-md mx-auto">
                  <img
                    src="/menufile.png"
                    alt="Menu File"
                    className="w-full h-auto"
                  />
                </div>
                <ul className="list-disc list-inside space-y-2 mt-6 text-gray-700 dark:text-gray-300">
                  <li>Examples เพื่อใช้การเปิด code ตัวอย่าง</li>
                  <li>Recent File เพื่อใช้เปิดไฟล์ที่ปิดไปก่อนหน้านี้</li>
                </ul>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-6">
                  ในหน้าต่างของ Tool จะประกอบไปด้วยส่วนที่ใช้หลักๆ ดังนี้
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-6 max-w-md mx-auto">
                  <img
                    src="/recentfile.png"
                    alt="Recent File"
                    className="w-full h-auto"
                  />
                </div>
                <ul className="list-disc list-inside space-y-2 mt-6 text-gray-700 dark:text-gray-300">
                  <li>Save open script to CanMV Board (as main.py) ใช้ในการทำให้ตัว โค้ดที่อัพโหลดให้ไปอยู่ใน บอร์ดเราและมันจะรันอัตโนมัติทุกครั้งเวลาจ่ายไฟเลี้ยงบอร์ด</li>
                </ul>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-6">
                  ในส่วนนี้จะเป็นแถบเครื่องมือที่ใช้เป็นหลักใน Toolbar
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-6 max-w-sm mx-auto">
                  <img
                    src="/menutool.png"
                    alt="Menu Tool"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-6">
                  ในส่วนนี้จะเป็นเครื่องมือที่ใช้ในการเชื่อมต่อและรันโปรแกรม
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-6 max-w-sm mx-auto">
                  <img
                    src="/connectool.png"
                    alt="Connect Tool"
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* Menu Bar */}
          <section id="menu-bar" className="scroll-mt-24 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              3. Monitor - เเสดงผลการทำงาน
            </h2>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                 
                  
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mb-6">
                  <img
                    src="/monitor.png"
                    alt="Monitor - เเสดงผลการทำงาน"
                    className="w-full h-auto"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <Terminal className="h-5 w-5 text-red-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Serial Terminal</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ส่วนนี้จะเป็นตัวแสดงพวก Error ว่าอยู่ตรงบรรทัดไหน
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <HardDrive className="h-5 w-5 text-blue-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Board</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ส่วนนี้จะเป็นแสดงว่าใช้บอร์ดอะไร
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <Cpu className="h-5 w-5 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Firmware Version</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ส่วนนี้จะบอกว่าใช้ Firmware Version อะไรอยู่
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <Wifi className="h-5 w-5 text-purple-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Serial Port</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ส่วนนี้แสดง ช่อง Port ที่เชื่อมต่ออยู่
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <Zap className="h-5 w-5 text-orange-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">FPS</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ส่วนนี้จะแสดง FPS ของบอร์ด
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* Frame Buffer */}
          <section id="frame-buffer" className="scroll-mt-24 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
             4. Frame Buffer - แสดงภาพจากกล้อง
            </h2>
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  ส่วนนี้จะเป็นตัวแสดงภาพจากกล้องที่เชื่อมต่อกับบอร์ด (Image Viewer):
                </p>
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-lg border border-cyan-200 dark:border-cyan-800">

                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                      แสดงภาพสดจากกล้องที่เชื่อมต่อกับบอร์ด K230
                    </p>
                  </div>

                  <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 max-w-md mx-auto">
                    <img
                      src="/buffer.png"
                      alt="Frame Buffer - แสดงภาพจากกล้อง"
                      className="w-full h-auto"
                    />
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    
                    
                  </div>

                  <div className="p-4 bg-gradient-to-r from-red-50 via-green-50 to-blue-50 dark:from-red-900/20 dark:via-green-900/20 dark:to-blue-900/20 rounded-lg border border-gray-200 dark:border-gray-700">
                    
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                      ในด้านล่างจะเป็นกราฟที่ใช้แสดงการกระจายค่าความเข้มของสีแดง เขียว และน้ำเงินในภาพ
                    </p>
                    <div className="grid grid-cols-3 gap-3 mt-4">
                      <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-red-200 dark:border-red-800">
                        <div className="w-4 h-4 bg-red-500 rounded-full mx-auto mb-2"></div>
                        <p className="text-xs font-semibold text-red-600 dark:text-red-400">Red</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">สีแดง</p>
                      </div>
                      <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-green-200 dark:border-green-800">
                        <div className="w-4 h-4 bg-green-500 rounded-full mx-auto mb-2"></div>
                        <p className="text-xs font-semibold text-green-600 dark:text-green-400">Green</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">สีเขียว</p>
                      </div>
                      <div className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-blue-200 dark:border-blue-800">
                        <div className="w-4 h-4 bg-blue-500 rounded-full mx-auto mb-2"></div>
                        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">Blue</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">สีน้ำเงิน</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-3">
                      ใช้วิเคราะห์ความสว่าง สมดุลสี และคุณภาพของภาพก่อนการประมวลผล
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
