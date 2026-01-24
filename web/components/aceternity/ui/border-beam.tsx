"use client";

import { motion } from "framer-motion";

export function BorderBeam({ className }: { className?: string }) {
  return (
    <motion.div
      className={`absolute inset-0 rounded-lg overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black to-transparent dark:via-white"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
}
