"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function GoogleCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("กำลังดำเนินการ...");

  useEffect(() => {
    const code = searchParams.get("code");
    const error = searchParams.get("error");

    if (error) {
      setStatus("error");
      setMessage(`การลงชื่อเข้าใช้ถูกยกเลิก: ${error}`);
      setTimeout(() => router.push("/login"), 3000);
      return;
    }

    if (code) {
      // ส่ง authorization code ไปยัง backend ของคุณเพื่อแลกเป็น tokens
      handleGoogleAuth(code);
    } else {
      setStatus("error");
      setMessage("ไม่พบ authorization code");
      setTimeout(() => router.push("/login"), 3000);
    }
  }, [searchParams, router]);

  const handleGoogleAuth = async (code: string) => {
    try {
      // TODO: ส่ง code ไปยัง backend API ของคุณ
      // const response = await fetch('/api/auth/google', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ code }),
      // });

      // สำหรับตอนนี้ - แค่แสดงผลว่าสำเร็จ
      console.log("Authorization code:", code);
      setStatus("success");
      setMessage("ลงชื่อเข้าใช้สำเร็จ! กำลังนำทาง...");

      // บันทึกข้อมูลลง localStorage (สำหรับ demo)
      localStorage.setItem("google_auth_code", code);

      setTimeout(() => router.push("/"), 2000);
    } catch (error) {
      console.error("Auth error:", error);
      setStatus("error");
      setMessage("เกิดข้อผิดพลาดในการลงชื่อเข้าใช้");
      setTimeout(() => router.push("/login"), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          {status === "loading" && (
            <div className="w-16 h-16 border-4 border-gray-200 dark:border-gray-700 border-t-black dark:border-t-white rounded-full animate-spin mx-auto"></div>
          )}
          {status === "success" && (
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
          {status === "error" && (
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          )}
        </div>

        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          {status === "loading" && "กำลังดำเนินการ..."}
          {status === "success" && "สำเร็จ!"}
          {status === "error" && "เกิดข้อผิดพลาด"}
        </h1>

        <p className="text-gray-600 dark:text-gray-400">{message}</p>

        <div className="mt-8">
          <button
            onClick={() => router.push("/login")}
            className="text-gray-900 dark:text-white hover:underline"
          >
            กลับไปหน้า Login
          </button>
        </div>
      </div>
    </div>
  );
}
