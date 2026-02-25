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
  { id: "roboflow-overview", title: "1. การเก็บภาพด้วยหุ่นยนต์เพื่อจัดทำ Dataset บน Roboflow", level: 2 },
  { id: "roboflow-dataset", title: "2. การจัดทำ Dataset บน Roboflow เเบบ Segmentation ", level: 2 },
];

export default function RoboflowLabelingPage() {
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
                words="การทำ Label ด้วย Roboflow"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-snug"
              />
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
                ขั้นตอนการเก็บภาพและจัดทำ Dataset บน Roboflow สำหรับ K230
              </p>
            </motion.div>
          </div>

          {/* Section 1: Roboflow Dataset */}
          <section id="roboflow-overview" className="scroll-mt-24 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              1. การเก็บภาพด้วยหุ่นยนต์เพื่อจัดทำ Dataset บน Roboflow
            </h2>

            <Card>
              <CardContent className="p-6">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  ทำการเชื่อมต่อบอร์ด CMM-K230 ของหุ่นยนต์กับคอมพิวเตอร์โดยใช้สาย USB-C
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-34.png"
                    alt="บท 1-34"
                    className="w-full h-auto"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-35.png"
                    alt="บท 1-35"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เปิดโปรแกรม CanMV IDE K230
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-36.png"
                    alt="บท 1-36"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดเมนู File ที่มุมซ้ายบนของโปรแกรม จากนั้นเลือก Open File
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-37.png"
                    alt="บท 1-37"
                    className="w-full h-auto"
                  />
                </div>

                <div className="mb-4">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
                    โค้ดสำหรับการควบคุมหุ่นยนต์ด้วย K230:
                  </p>
                </div>
                <CodeBlock
                  code={`from libs.PipeLine import PipeLine
from libs.YOLO import YOLO11
from libs.Utils import *
from media.sensor import Sensor
import gc, time, image
import ulab.numpy as np
from machine import UART, Pin, FPIOA, PWM



# =========================
# MOTOR
# =========================

fpioa = FPIOA()
fpioa.set_function(3, FPIOA.GPIO3)
fpioa.set_function(4, FPIOA.GPIO4)
fpioa.set_function(42, FPIOA.GPIO42)
fpioa.set_function(43, FPIOA.GPIO43)
fpioa.set_function(46, FPIOA.PWM2)
fpioa.set_function(47, FPIOA.PWM3)

enL = Pin(3, Pin.OUT)
enR = Pin(4, Pin.OUT)
dirL = Pin(42, Pin.OUT)
dirR = Pin(43, Pin.OUT)
pwmL = PWM(46, freq=10, duty=50)
pwmR = PWM(47, freq=10, duty=50)


# =========================
# button
# =========================

KEY=Pin(21,Pin.IN,Pin.PULL_UP)


# =========================
# MODEL CONFIG
# =========================

kmodel_path = "/sdcard/best.kmodel"
labels = ["line"]

model_input_size = [320, 320]
display_mode = "lcd"
rgb888p_size = [320, 320]


# =========================
# CAMERA
# =========================
sensor = Sensor(id=2)
sensor.reset()
sensor.set_framesize(width=640, height=480)
sensor.set_pixformat(Sensor.YUV420SP)


# =========================
# Pipeline + YOLO11
# =========================

pl = PipeLine(
    rgb888p_size=rgb888p_size,
    display_mode="lcd",
    display_size=[640, 480]
)
pl.create(sensor=sensor)

display_w, display_h = pl.get_display_size()

yolo = YOLO11(
    task_type="segment",
    mode="video",
    kmodel_path=kmodel_path,
    labels=labels,
    rgb888p_size=rgb888p_size,
    model_input_size=model_input_size,
    display_size=[640, 480],
    conf_thresh=0.1,
    nms_thresh=0.45,
    mask_thresh=0.5,
    max_boxes_num=1,
    debug_mode=0
)

yolo.config_preprocess()


# =========================
# funtion
# =========================

def clamp(value, min_val, max_val):
    return max(min_val, min(value, max_val))

def move3(left_speed, Right_speed):

    if left_speed < 0:
        enR.value(1)
        dirR.value(1)
        pwmR.freq(int(-left_speed * 10))
    elif left_speed > 0:
        enR.value(1)
        dirR.value(0)
        pwmR.freq(int(left_speed * 10))
    else:
        enR.value(0)

    if Right_speed < 0:
        enL.value(1)
        dirL.value(1)
        pwmL.freq(int(-Right_speed * 10))
    elif Right_speed > 0:
        enL.value(1)
        dirL.value(0)
        pwmL.freq(int(Right_speed * 10))
    else:
        enL.value(0)

def stop():
    enR.value(0)
    enL.value(0)

# =========================
# PID CONFIG
# =========================

kp = 2
kd = 1
speed = 500
maxx = 1000
last_error = 0
error = 0


# =========================
# MAIN LOOP
# =========================

running = False
last_key = 1
last_toggle_time = 0


try:
    while True:

        # ----- BUTTON TOGGLE -----
        key_now = KEY.value()
        now = time.ticks_ms()

        if (last_key == 1 and key_now == 0 and
            time.ticks_diff(now, last_toggle_time) > 200):
            running = not running
            last_toggle_time = now
        last_key = key_now


        frame = pl.get_frame()
        res = yolo.run(frame)

        target_bbox = res[0]

        if running and len(target_bbox) > 0:

            x, y, w, h = target_bbox[0]
            xx = x + (w // 2)

            raw_error = 320  - xx
            derivative = (raw_error - last_error)
            out= (raw_error*kp) + (derivative*kd)

            otor = int(clamp(speed + out, -maxx, maxx))
            otol = int(clamp(speed - out, -maxx, maxx))
            move3(otol,otor)

            last_error = raw_error

        else:
            stop()

        yolo.draw_result(res, pl.osd_img)

        if running and len(target_bbox) > 0:

            x, y, w, h = target_bbox[0]
            xx = x + (w // 2)

            pl.osd_img.draw_circle(x + w // 2, y + h // 2, 20, color=(255,255,255))
            pl.osd_img.draw_circle(320, y + h // 2, 20, color=(0,255,0))

        pl.show_image()
        gc.collect()


except KeyboardInterrupt:
    pass
finally:
    stop()
    yolo.deinit()
    pl.destroy()`}
                  language="python"
                  filename="robot_control.py"
                />


                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดปุ่ม Connect ที่มุมซ้ายล่างของโปรแกรม เพื่อเชื่อมต่อกับบอร์ด CMM-K230
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-41.png"
                    alt="บท 1-41"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดเมนู Tools จากนั้นเลือก Save open script to CanMV board (as main.py)
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-42.png"
                    alt="บท 1-42"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดปุ่ม Start (ปุ่มรูปสามเหลี่ยมสีเขียว) ที่มุมซ้ายล่างของโปรแกรม เพื่อเริ่มการทำงานของโค้ด
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-43.png"
                    alt="บท 1-43"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  จะปรากฏภาพจากกล้องแสดงบนหน้าจอตามรูป
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-44.png"
                    alt="บท 1-44"
                    className="w-full h-auto"
                  />
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 border border-gray-200 dark:border-gray-700 mt-4">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                    หน้าจอจะแสดงสถานะการบันทึกรูปภาพบนมุมซ้ายบนของจอ LCD โดยมีรายละเอียดดังนี้
                  </p>
                  <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center w-16 h-8 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded font-semibold text-sm flex-shrink-0">
                        STOP
                      </span>
                      <span className="pt-1">ยังไม่มีการบันทึกรูปภาพ</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center w-16 h-8 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded font-semibold text-sm flex-shrink-0">
                        REC
                      </span>
                      <span className="pt-1">กำลังบันทึกรูปภาพ</span>
                    </li>
                  </ul>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                    ส่วนมุมขวาบนของหน้าจอจะแสดงจำนวนรูปภาพที่ได้บันทึกไปแล้ว
                  </p>
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-45.png"
                    alt="บท 1-45"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เริ่มบันทึกรูปภาพโดยกดปุ่ม Key ทางด้านขวาของบอร์ด และหากต้องการหยุดการบันทึก ให้กดปุ่ม Key ซ้ำอีกครั้ง
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-46.png"
                    alt="บท 1-46"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อต้องการนำหุ่นยนต์ไปเก็บรูปภาพที่สนาม ให้กดปุ่ม Disconnect ที่มุมซ้ายล่างของโปรแกรม จากนั้นถอดสาย USB-C ออกจากบอร์ด
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-47.png"
                    alt="บท 1-47"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดปุ่ม Power ที่ตัวหุ่นยนต์เพื่อเปิดการทำงาน จากนั้นนำหุ่นยนต์ไปเก็บรูปภาพที่สนาม
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-48.png"
                    alt="บท 1-48"
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* Section 2: Roboflow Dataset Creation */}
          <section id="roboflow-dataset" className="scroll-mt-24 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              2. การจัดทำ Dataset บน Roboflow เเบบ Segmentation
            </h2>

            <Card>
              <CardContent className="p-6">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  ทำการเชื่อมต่อบอร์ด CMM-K230 ของหุ่นยนต์กับคอมพิวเตอร์ด้วยสาย USB-C จากนั้นเข้าไปที่ไดรฟ์ CanMV &gt; sdcard แล้วคัดลอกโฟลเดอร์ Img_roboflow ไปไว้ที่ Desktop หรือไดรฟ์อื่นที่ไม่ใช่ไดรฟ์ C
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-49.png"
                    alt="บท 1-49"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เปิด Google แล้วพิมพ์ค้นหาคำว่า Roboflow จากนั้นเลือกเข้าเว็บไซต์ตามรูป
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-50.png"
                    alt="บท 1-50"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กด Sign in
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-51.png"
                    alt="บท 1-51"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดปุ่ม Continue with Google จากนั้นลงชื่อเข้าใช้ด้วยอีเมลของตนเอง
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-52.png"
                    alt="บท 1-52"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  ในแถบเมนูด้านซ้าย ให้คลิกที่เมนู Projects จากนั้นกดปุ่ม New Project ที่มุมขวาบน
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-53.png"
                    alt="บท 1-53"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  ใส่ชื่อ Project Name และ Annotation Group จากนั้นเลือก Instance Segmentation แล้วกดปุ่ม Create Public Project
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-54.png"
                    alt="บท 1-54"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  หากขึ้นแจ้งเตือนดังรูปให้คลิกเครื่องหมายถูกออก จากนั้นกดปุ่ม Create Public Project
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-55.png"
                    alt="บท 1-55"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดเมนู Upload Data จากแถบเมนูด้านซ้าย จากนั้นกดปุ่ม Select Folder และเลือกโฟลเดอร์ Img_roboflow ที่ได้คัดลอกไว้
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-56.png"
                    alt="บท 1-56"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่ออัปโหลดรูปภาพเสร็จเรียบร้อยแล้ว ให้กดปุ่ม Save and Continue
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-57.png"
                    alt="บท 1-57"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  หากต้องการทำ Dataset ด้วยตนเอง ให้เลือก Label Myself และหากต้องการทำร่วมกับทีม ให้เลือก Label With My Team
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-58.png"
                    alt="บท 1-58"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  หากเลือก Label With My Team ให้กดปุ่ม Add Team Members และกรอกอีเมลที่ใช้เข้าสู่ระบบ Roboflow ของสมาชิกในทีม จากนั้นกดปุ่ม Start Labeling
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-59.png"
                    alt="บท 1-59"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดปุ่ม Start Annotating
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-65.png"
                    alt="บท 1-65"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  ที่แถบเครื่องมือด้านขวา ให้เลือกใช้เครื่องมือ Polygon
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-60.png"
                    alt="บท 1-60"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อวาด Label เสร็จเรียบร้อยแล้ว จะปรากฏหน้าต่าง Annotation Editor ให้กดปุ่ม Save หรือกดปุ่ม Enter
                  เพื่อบันทึก หากต้องการแก้ไข Label ให้กดปุ่ม Delete
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-61.png"
                    alt="บท 1-61"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อทำการวาด Label ครบทุกรูปแล้ว ให้กดปุ่มเครื่องหมายถูกสีเขียวที่ด้านบน
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-62.png"
                    alt="บท 1-62"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  จะปรากฏหน้าต่าง Add Images to Dataset ขึ้นมา ในแถบ Method ให้เลือก Split Images Between Train/Valid/Test
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-63.png"
                    alt="บท 1-63"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  ปรับค่าเปอร์เซ็นต์ของ Test ให้เหลือ 0% จากนั้นกดปุ่ม Add Images
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-64.png"
                    alt="บท 1-64"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  คลิกเมนู Dataset จากแถบเมนูด้านซ้าย จากนั้นกดปุ่ม New Dataset Version
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-66.png"
                    alt="บท 1-66"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  ในหัวข้อ 3 Preprocessing ให้กดปุ่ม x ที่หัวข้อ Resize
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-67.png"
                    alt="บท 1-67"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  เมื่อตั้งค่าเสร็จเรียบร้อยแล้ว ให้กดปุ่ม Continue
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-68.png"
                    alt="บท 1-68"
                    className="w-full h-auto"
                  />
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 border border-gray-200 dark:border-gray-700 mt-4">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                    หัวข้อที่ 4 Augmentation ให้ Add ค่าต่างๆ ดังนี้:
                  </p>
                  <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                    <li className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-24 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded font-semibold text-sm flex-shrink-0">
                        Hue
                      </span>
                      <span>±5°</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-24 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded font-semibold text-sm flex-shrink-0">
                        Saturation
                      </span>
                      <span>±10%</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-24 h-8 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded font-semibold text-sm flex-shrink-0">
                        Brightness
                      </span>
                      <span>±15%</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-24 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded font-semibold text-sm flex-shrink-0">
                        Exposure
                      </span>
                      <span>±15%</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-24 h-8 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded font-semibold text-sm flex-shrink-0">
                        Blur
                      </span>
                      <span>2px</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-24 h-8 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded font-semibold text-sm flex-shrink-0">
                        Noise
                      </span>
                      <span>0.1%</span>
                    </li>
                  </ul>
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-69.png"
                    alt="บท 1-69"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  ในหัวข้อที่ 5 Create ให้ตั้งค่า Maximum Version Size เป็น 3x จากนั้นกดปุ่ม Create
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-70.png"
                    alt="บท 1-70"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  กดปุ่ม Download Dataset
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-71.png"
                    alt="บท 1-71"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  ในแถบ Image and Annotation Format ให้เลือก YOLOv11 จากนั้นเลือก Show Download Code แล้วกดปุ่ม Continue
                </p>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-72.png"
                    alt="บท 1-72"
                    className="w-full h-auto"
                  />
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 border border-gray-200 dark:border-gray-700 mt-4">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                    ให้คัดลอกข้อความโค้ดด้านล่างที่ปรากฏดังรูป เพื่อนำโมเดลไปเทรนใน Google Colab:
                  </p>
                  <CodeBlock
                    code={`from roboflow import Roboflow
rf = Roboflow(api_key="izJj3lWv417MRzzEiFa7")
project = rf.workspace("top-xlgqe").project("line_k230-4dwmb")
version = project.version(3)
dataset = version.download("yolov11")`}
                    language="python"
                    filename="roboflow_api.py"
                  />
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                    สามารถนำไปเทรนได้ที่:{" "}
                    <a
                      href="https://tinyurl.com/yolo11-to-k230"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      yolo11_to_k230
                    </a>
                  </p>
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 mt-4">
                  <img
                    src="/บท 1-74.png"
                    alt="บท 1-74"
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
