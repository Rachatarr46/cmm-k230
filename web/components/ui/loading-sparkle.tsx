"use client";

import { Sparkles } from "@/components/aceternity/ui/sparkles";

// Minimal Sparkle Loading - ใช้ Sparkles จาก aceternity
export function SparkleLoading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
      <div className="flex gap-4 items-center">
        <Sparkles>
          <div className="w-3 h-3 bg-gray-900 dark:bg-white rounded-full animate-pulse" />
        </Sparkles>
        <Sparkles>
          <div className="w-3 h-3 bg-gray-900 dark:bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
        </Sparkles>
        <Sparkles>
          <div className="w-3 h-3 bg-gray-900 dark:bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
        </Sparkles>
      </div>
    </div>
  );
}
