"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CodeBlock } from '@/components/CodeBlock';
import { TableOfContents } from "@/components/TableOfContents";
import { Download, Upload, AlertTriangle, CheckCircle, Settings, Usb, FileCode, Camera, Database, Image as ImageIcon, FolderOpen, HardDrive } from 'lucide-react';
import { motion } from 'framer-motion';
import { TextGenerateEffect } from '@/components/aceternity/ui/text-generate-effect';
import { DotPattern } from '@/components/aceternity/ui/dot-pattern';
import { Meteors } from '@/components/ui/meteors';

const tocItems = [
  { id: "1", title: "1. ขั้นตอนการติดตั้ง CanMV IDE", level: 2 },
  { id: "2", title: "2. การติดตั้ง balenaEtcher", level: 2 },
  { id: "3", title: "3. การอัปโหลดเฟิร์มแวร์เบื้องต้น", level: 2 },
];

export default function FirmwareInstallationPage() {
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
                words="ขั้นตอนการติดตั้งซอร์ฟแวร์"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug"
              />
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
                และการอัปโหลดเฟิร์มแวร์เบื้องต้นของ CanMV K230
              </p>
            </motion.div>
          </div>

          {/* Overview */}
          <section id="1" className="scroll-mt-24 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              1. ขั้นตอนการติดตั้ง CanMV IDE
            </h2>
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                 คลิกที่ลิงก์ CMM-K230 - Google Drive หรือ https://url-shortener.me/6LF1 เข้าสู่หน้า Google Drive
                 ของโฟลเดอร์ CMM-K230
                </p>
                <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  
                  <div>
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">เข้าไปที่โฟลเดอร์ 01-Tools
</h4>

                  </div>
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-1.png"
                    alt="บท 1-1"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  จากนั้นให้เข้าไปที่ 01-Windows (* เลือกตามระบบปฏิบัติการที่ใช้งาน)
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-2.png"
                    alt="บท 1-2"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  จากนั้นให้เข้าไปที่ CanMV IDE K230 IDE
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-1-3.png"
                    alt="บท 1-1-3"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  จากนั้น ให้ทำการดาวน์โหลดไฟล์ canmv-ide-windows-4.0.9.exe
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-4.png"
                    alt="บท 1-4"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อการดาวน์โหลดเสร็จสิ้น ไฟล์จะถูกจัดเก็บไว้ในโฟลเดอร์ Downloads บนคอมพิวเตอร์ จากนั้นให้
                  ดับเบิลคลิกที่ไฟล์เพื่อเริ่มต้นการติดตั้ง
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-5.png"
                    alt="บท 1-5"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  จะปรากฏหน้าต่าง CanMV IDE K230 Setup ดังรูป จากนั้นให้คลิกปุ่ม Next ต่อ
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-6.png"
                    alt="บท 1-6"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อเข้าสู่หน้า Installation Folder ผู้ใช้สามารถกำหนดตำแหน่งสำหรับติดตั้งโปรแกรม IDE ตามที่ต้องการ
                  เสร็จแล้วให้คลิกปุ่ม Next เพื่อดำเนินการต่อ
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-7.png"
                    alt="บท 1-7"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อเข้าสู่หน้า License Agreement ให้เลือกคลิก I accept the license จากนั้นให้คลิกปุ่ม Next
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-8.png"
                    alt="บท 1-8"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อเข้าสู่หน้า Start Menu shortcuts ให้กดปุ่ม Next
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-9.png"
                    alt="บท 1-9"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อเข้าสู่หน้า Ready to Install ให้คลิก Install
                  จากนั้นจะปรากฏหน้าต่างยืนยันขึ้นมา ให้เลือกคลิก Yes
                  ระบบจะดำเนินการติดตั้ง (Installing) รอจนโปรแกรมทำการติดตั้งเสร็จ
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-10.png"
                    alt="บท 1-10"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อเข้าสู่หน้า Finished ให้คลิกปุ่ม Finish เป็นอันเสร็จสิ้นการติดตั้ง CanMV IDE
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-11.png"
                    alt="บท 1-11"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  หลังจากเปิดโปรแกรม CanMV IDE ระบบจะแสดงหน้าตาโปรแกรมดังรูป
                  (กรณีมีการแจ้งให้อัปเดต แนะนำให้ดำเนินการอัปเดตตามที่ระบบแนะนำ)
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-12.png"
                    alt="บท 1-12"
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* Section 2 */}
          <section id="2" className="scroll-mt-24 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              2. การติดตั้ง balenaEtcher เวอร์ชัน 2.1.4 เครื่องมือสำหรับเขียนไฟล์อิมเมจลงบนอุปกรณ์จัดเก็บข้อมูล
            </h2>
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  กลับไปที่หน้า Google Drive โฟลเดอร์ CMM-K230 จากนั้นเลือกโฟลเดอร์ 01-Tool และเข้าไปที่โฟลเดอร์ 01-Windows (เลือกตามระบบปฏิบัติการของท่าน) เลือกโฟลเดอร์ Image Burn Tool แล้วทำการติดตั้งโปรแกรม balenaEtcher-2.1.4.Setup.exe
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-13.png"
                    alt="บท 1-13"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อการดาวน์โหลดเสร็จสิ้น ไฟล์จะถูกจัดเก็บไว้ในโฟลเดอร์ Downloads บนคอมพิวเตอร์ จากนั้นให้
                  ดับเบิลคลิกที่ไฟล์เพื่อเริ่มต้นการทำงานของโปรแกรม
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-14.png"
                    alt="บท 1-14"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  หลังจากเปิดไฟล์ ระบบจะแสดงหน้าตาโปรแกรมดังรูป
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-15.png"
                    alt="บท 1-15"
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* Section 3 */}
          <section id="3" className="scroll-mt-24 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              3. การอัปโหลดเฟิร์มแวร์เบื้องต้น
            </h2>
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  กลับไปที่หน้า Google Drive โฟลเดอร์ CMM-K230 จากนั้นเลือกโฟลเดอร์ 03-Firmware & Image
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-16.png"
                    alt="บท 1-16"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เข้าไปที่โฟลเดอร์ CanMV_K230_micropython
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-17.png"
                    alt="บท 1-17"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  download ไฟล์ CanMV_K230_micropython
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-18.png"
                    alt="บท 1-18"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เปิดโปรแกรม balenaEtcher ที่ download ตามหัวข้อที่ 2 แล้วคลิกที่ Flash from file
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-19.png"
                    alt="บท 1-19"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดเลือกไฟล์ CanMV_K230_micropython_v1.4-16-g3a2aed8_nncase_v2.9.0 ที่ download ไว้ และกด Open
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-20.png"
                    alt="บท 1-20"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  คลิก Select target
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-21.png"
                    alt="บท 1-21"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อเข้าสู่หน้าต่างเลือกอุปกรณ์จัดเก็บข้อมูล ให้กดปุ่ม Select เพื่อเลือก SD Card ที่ต้องการเขียนข้อมูล (Burn)
                </p>
                <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800 mt-4">
                  <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-900 dark:text-red-100">
                    <span className="font-semibold">คำเตือน:</span> โปรดตรวจสอบให้แน่ใจว่าเลือก SD Card ให้ถูกต้อง โดยสังเกตความจุของอุปกรณ์อย่างรอบคอบ เนื่องจากในระหว่างกระบวนการ Burn ระบบจะทำการลบข้อมูลทั้งหมดภายใน SD Card หากเลือกผิดอาจทำให้ข้อมูลในอุปกรณ์อื่นสูญหายได้
                  </p>
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-22.png"
                    alt="บท 1-22"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  คลิกปุ่ม Flash!
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-23.png"
                    alt="บท 1-23"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อมีหน้าต่างแจ้งเตือนปรากฏขึ้น ให้กดปุ่ม Yes และหากภายใน SD Card มีข้อมูลอยู่ ให้คลิกที่ Format Disk
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4 max-w-md mx-auto">
                  <img
                    src="/บท 1-24.png"
                    alt="บท 1-24"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  รอให้กระบวนการ Flashing เสร็จสมบูรณ์ จากนั้นจึงสามารถนำ SD Card ไปใส่ในบอร์ด CMM-K230 ได้
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4 max-w-md mx-auto">
                  <img
                    src="/บท 1-25.png"
                    alt="บท 1-25"
                    className="w-full h-auto"
                  />
                </div>
                <div className="flex items-start gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800 mt-4">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-yellow-900 dark:text-yellow-100">
                    หากไม่สามารถใช้โปรแกรม balenaEtcher ในการ Burn ได้สำเร็จ ให้เข้าไปที่โฟลเดอร์ Image Burn Tool ใน Google Drive ของ CMM-K230 และดาวน์โหลดไฟล์ rufus-4.2.exe
                  </p>
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-26.png"
                    alt="บท 1-26"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อการดาวน์โหลดเสร็จสิ้น ไฟล์จะถูกจัดเก็บไว้ในโฟลเดอร์ Downloads บนคอมพิวเตอร์ จากนั้นให้
                  ดับเบิลคลิกที่ไฟล์เพื่อเริ่มต้นการทำงานของโปรแกรม
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-27.png"
                    alt="บท 1-27"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  จากนั้นโปรแกรม Rufus 4.2.2074 จะเปิดขึ้นมาและพร้อมสำหรับการใช้งานดังรูป
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4 max-w-md mx-auto">
                  <img
                    src="/บท 1-28.png"
                    alt="บท 1-28"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  ในช่อง Device ให้เลือกอุปกรณ์ให้ตรงกับ SD Card โดยตรวจสอบความจุให้ถูกต้อง
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4 max-w-md mx-auto">
                  <img
                    src="/บท 1-29.png"
                    alt="บท 1-29"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดปุ่ม SELECT เพื่อเลือกไฟล์ Image ที่ได้ดาวน์โหลดมา เมื่อเลือกเรียบร้อยแล้ว ให้กดปุ่ม START เพื่อเริ่มกระบวนการ Burn
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4 max-w-md mx-auto">
                  <img
                    src="/บท 1-30.png"
                    alt="บท 1-30"
                    className="w-full h-auto"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4 max-w-md mx-auto">
                  <img
                    src="/บท 1-31.png"
                    alt="บท 1-31"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  หากปรากฏหน้าต่างแจ้งเตือนดังรูป ให้กดปุ่ม OK
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4 max-w-md mx-auto">
                  <img
                    src="/บท 1-32.png"
                    alt="บท 1-32"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  จากนั้นรอจนกระทั่งโปรแกรมดำเนินการเสร็จสมบูรณ์ จากนั้นจึงสามารถนำ SD Card ไปใส่ในบอร์ด
                  CMM-K230 ได้
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4 max-w-md mx-auto">
                  <img
                    src="/บท 1-33.png"
                    alt="บท 1-33"
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>
          </section>


        </div>
      </div>
    </div>
  );

}
