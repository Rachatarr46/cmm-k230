"use client";

import { motion } from "framer-motion";

// Text Shimmer Loading - ข้อความเดินอย่างมินิมอล
export function TextShimmerLoading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
      <motion.div
        className="text-sm font-light text-gray-400 dark:text-gray-500"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Loading...
      </motion.div>
    </div>
  );
}
