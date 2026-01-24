"use client";

import { motion } from "framer-motion";

interface MovingBorderProps {
  children: React.ReactNode;
  borderRadius?: string;
  className?: string;
}

export function MovingBorder({ children, borderRadius = "1rem", className }: MovingBorderProps) {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="absolute inset-0 rounded-lg"
        style={{ borderRadius }}
        animate={{
          boxShadow: [
            "0 0 0 0px rgba(0,0,0,0.1)",
            "0 0 0 2px rgba(0,0,0,0.2)",
            "0 0 0 0px rgba(0,0,0,0.1)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      {children}
    </div>
  );
}
