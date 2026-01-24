import { TableOfContents } from "@/components/TableOfContents";
import { CodeBlock } from "@/components/CodeBlock";
import { Separator } from "@/components/ui/separator";

const tocItems = [
  { id: "variables", title: "ตัวแปรและชนิดข้อมูล", level: 2 },
  { id: "control-flow", title: "ชนิดข้อมูลพื้นฐาน", level: 2 },
  { id: "functions", title: "การรับค่าจากผู้ใช้ (input)", level: 2 },
  { id: "files", title: "การแปลงชนิดข้อมูล", level: 2 },
  { id: "operators", title: "ตัวดำเนินการ", level: 2 },
  { id: "if-elif", title: "เงื่อนไข if/elif/else", level: 2 },
  { id: "loops-section", title: "วนลูป (Loops)", level: 2 },
  { id: "list-structure", title: "โครงสร้างข้อมูล list", level: 2 },
  { id: "functions-section", title: "ฟังก์ชัน (Functions)", level: 2 },
  { id: "modules", title: "การใช้โมดูล (Modules)", level: 2 },
  { id: "error-handling", title: "การจัดการข้อผิดพลาด (try/except)", level: 2 },
  { id: "summary-example", title: "ตัวอย่างโปรแกรมสรุป", level: 2 },
];

// Code examples
const variablesCode = `x = 10
name = "Python"
pi = 3.14
is_active = True`;

const conditionalCode = `# int : จำนวนเต็ม
x = 10
y = -5

# float : จำนวนทศนิยม
pi = 3.14

# str : ข้อความ
name = "Hello"

# bool : ค่าจริง/เท็จ
is_active = True
is_done = False

# list : รายการข้อมูล
numbers = [1, 2, 3]

# tuple : รายการแบบแก้ไขไม่ได้
coordinates = (1, 2, 3)

# dict : ข้อมูลแบบ key-value
data = {"a": 1}`;

const loopsCode = `print("Hello World")
print("ค่า x =", x)`;

const functionsCode = `name = input("กรุณาใส่ชื่อ: ")
print("สวัสดี", name)`;

const filesCode = `age = int(input("อายุ: "))
height = float(input("ส่วนสูง: "))`;

const arithmeticCode = `a = 10 + 5   # บวก
b = 10 - 5   # ลบ
c = 10 * 5   # คูณ
d = 10 / 5   #หาร
e = 10 % 3   # หารเอาเศษ`;

const comparisonCode = `x = 10
y = 5

print(x == y)  # เท่ากับ
print(x != y)  # ไม่เท่ากับ
print(x > y)   # มากกว่า
print(x < y)   # น้อยกว่า
print(x >= y)  # มากกว่าหรือเท่ากับ
print(x <= y)  # น้อยกว่าหรือเท่ากับ`;

const ifElifCode = `score = 75

if score >= 80:
    print("เกรด A")
elif score >= 70:
    print("เกรด B")
else:
    print("ไม่ผ่าน")`;

const loopsSectionCode = `# for loop
for i in range(5):
    print(i)`;

const whileLoopCode = `i = 0
while i < 5:
    print(i)
    i += 1`;

const listStructureCode = `numbers = [10, 20, 30]
print(numbers[0])

numbers.append(40)`;

const listLoopCode = `for n in numbers:
    print(n)`;

const functionsSectionCode = `def add(a, b):
    return a + b

result = add(3, 5)
print(result)`;

const modulesCode = `import math
print(math.sqrt(16))

# หรือ

from math import sqrt
print(sqrt(16))`;

const tryExceptCode = `try:
    x = int("abc")
except:
    print("เกิดข้อผิดพลาด")`;

const summaryExampleCode = `def check_age(age):
    if age >= 18:
        return "ผู้ใหญ่"
    else:
        return "เด็ก"

age = int(input("อายุ: "))
print(check_age(age))`;

const k230Code = `from maix import camera
import time

# เปิดกล้อง
cam = camera.Camera(640, 480)

# จับภาพ 10 ครั้ง
for i in range(10):
    img = cam.read()
    print(f"Capture {i+1}")

    # บันทึกภาพ
    img.save(f"photo_{i}.jpg")
    time.sleep(1)

cam.close()
print("เสร็จสิ้น!")`;

export default function PythonBasicsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
        {/* Table of Contents - Left side */}
        <TableOfContents items={tocItems} />

        {/* Main Content */}
        <div className="min-w-0">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
            พื้นฐาน Python 3
          </h1>

          {/* Introduction */}
          <section id="intro" className="scroll-mt-24">
          </section>

          <Separator className="mb-12" />

          {/* Variables and Data Types */}
          <section id="variables" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              ตัวแปรและชนิดข้อมูล
            </h2>

            <p className="text-gray-600 dark:text-gray-400 mb-6">
              ตัวแปรใช้สำหรับเก็บข้อมูล โดย Python ไม่ต้องประกาศชนิดข้อมูลล่วงหน้า
            </p>

            <CodeBlock code={variablesCode} language="python" filename="variables.py" />
          </section>

          <Separator className="mb-12" />

          {/* Control Flow */}
          <section id="control-flow" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              ชนิดข้อมูลพื้นฐาน (Data Types)
            </h2>

            

            <CodeBlock code={conditionalCode} language="python" filename="conditionals.py" />

            <h3 id="loops" className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4 mt-8">
               การแสดงผลข้อมูล (print)
            </h3>

            <CodeBlock code={loopsCode} language="python" filename="loops.py" />
          </section>

          <Separator className="mb-12" />

          {/* Functions */}
          <section id="functions" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              การรับค่าจากผู้ใช้ (input)
            </h2>

            <CodeBlock code={functionsCode} language="python" filename="functions.py" />

            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
              หมายเหตุ: ค่าที่รับจาก input() จะเป็นชนิด str เสมอ
            </p>
          </section>

          <Separator className="mb-12" />

          {/* Working with Files */}
          <section id="files" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              การแปลงชนิดข้อมูล
            </h2>

            <CodeBlock code={filesCode} language="python" filename="files.py" />
          </section>

          <Separator className="mb-12" />

          {/* Operators */}
          <section id="operators" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              ตัวดำเนินการ (Operators)
            </h2>

            <h3 id="arithmetic" className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4 mt-8">
              ตัวดำเนินการทางคณิตศาสตร์
            </h3>

            <CodeBlock code={arithmeticCode} language="python" filename="arithmetic.py" />

            <h3 id="comparison" className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4 mt-8">
              ตัวดำเนินการเปรียบเทียบ
            </h3>

            <CodeBlock code={comparisonCode} language="python" filename="comparison.py" />
          </section>

          <Separator className="mb-12" />

          {/* If/Elif/Else */}
          <section id="if-elif" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              เงื่อนไข if / elif / else
            </h2>

            <CodeBlock code={ifElifCode} language="python" filename="conditions.py" />
          </section>

          <Separator className="mb-12" />

          {/* Loops Section */}
          <section id="loops-section" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              วนลูป (Loops)
            </h2>

            <h3 id="for-loop" className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4 mt-8">
              for loop
            </h3>

            <CodeBlock code={loopsSectionCode} language="python" filename="for_loop.py" />

            <h3 id="while-loop" className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4 mt-8">
              while loop
            </h3>

            <CodeBlock code={whileLoopCode} language="python" filename="while_loop.py" />
          </section>

          <Separator className="mb-12" />

          {/* List Structure */}
          <section id="list-structure" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              โครงสร้างข้อมูล list
            </h2>

            <CodeBlock code={listStructureCode} language="python" filename="list.py" />

            <h3 id="list-loop" className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4 mt-8">
              วนลูปผ่าน list
            </h3>

            <CodeBlock code={listLoopCode} language="python" filename="list_loop.py" />
          </section>

          <Separator className="mb-12" />

          {/* Functions Section */}
          <section id="functions-section" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              ฟังก์ชัน (Functions)
            </h2>

            <CodeBlock code={functionsSectionCode} language="python" filename="functions.py" />
          </section>

          <Separator className="mb-12" />

          {/* Modules */}
          <section id="modules" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              การใช้โมดูล (Modules)
            </h2>

            <CodeBlock code={modulesCode} language="python" filename="modules.py" />
          </section>

          <Separator className="mb-12" />

          {/* Error Handling */}
          <section id="error-handling" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              การจัดการข้อผิดพลาด (try / except)
            </h2>

            <CodeBlock code={tryExceptCode} language="python" filename="error_handling.py" />
          </section>

          <Separator className="mb-12" />

          {/* Summary Example */}
          <section id="summary-example" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              ตัวอย่างโปรแกรมสรุป
            </h2>

            <CodeBlock code={summaryExampleCode} language="python" filename="summary.py" />
          </section>
        </div>
      </div>
    </div>
  );
}
