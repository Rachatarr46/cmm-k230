"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export function Sparkles({ children }: { children: React.ReactNode }) {
  const [positions, setPositions] = useState<Array<{ top: string; left: string }>>([]);

  // Generate positions only on client side after mount
  useEffect(() => {
    setPositions(
      [...Array(3)].map(() => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
      }))
    );
  }, []);

  return (
    <span className="relative inline-block">
      {children}
      {positions.map((pos, i) => (
        <motion.span
          key={i}
          className="absolute w-1 h-1 bg-black dark:bg-white rounded-full"
          animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          style={pos}
        />
      ))}
    </span>
  );
}
