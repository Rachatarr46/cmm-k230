"use client";

import { motion } from "framer-motion";

// Single Pulse - มินิมอลที่สุด แค่จุดเดียวกระพริบ
export function PulseLoading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
      <motion.div
        className="w-2 h-2 bg-gray-900 dark:bg-white rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}
