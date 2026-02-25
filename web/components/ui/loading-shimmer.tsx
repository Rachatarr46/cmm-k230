"use client";

import { BorderBeam } from "@/components/aceternity/ui/border-beam";

// Shimmer Border Loading - ใช้ BorderBeam จาก aceternity
export function ShimmerLoading() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-100 dark:bg-gray-800">
      <div className="relative w-full h-full">
        <BorderBeam />
      </div>
    </div>
  );
}
