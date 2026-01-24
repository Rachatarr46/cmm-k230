"use client";

import { motion } from "framer-motion";

export function BackgroundBeams() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-full w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent dark:via-gray-800"
          initial={{ x: "-10%" }}
          animate={{ x: "110%" }}
          transition={{
            duration: 15 + i * 2,
            repeat: Infinity,
            delay: i * 2,
            ease: "linear",
          }}
          style={{ left: `${i * 20}%` }}
        />
      ))}
    </div>
  );
}
