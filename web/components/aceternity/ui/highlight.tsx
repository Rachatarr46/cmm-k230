"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Fragment } from "react";

interface HighlightProps {
  className?: string;
  children: React.ReactNode;
}

export function Highlight({ className, children }: HighlightProps) {
  return (
    <span className={cn("relative inline-block", className)}>
      <motion.span
        className="absolute inset-0 bg-yellow-200 dark:bg-yellow-500/30 opacity-50"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.5 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}

interface HighlightTextProps {
  text: string;
  highlight: string[];
  className?: string;
}

export function HighlightText({ text, highlight, className }: HighlightTextProps) {
  const parts = text.split(new RegExp(`(${highlight.join("|")})`, "gi"));

  return (
    <span className={className}>
      {parts.map((part, i) => {
        const isHighlighted = highlight.some((h) => part.toLowerCase() === h.toLowerCase());
        return (
          <Fragment key={i}>
            {isHighlighted ? (
              <mark className="bg-yellow-200 dark:bg-yellow-500/30 text-gray-900 dark:text-white rounded px-1">
                {part}
              </mark>
            ) : (
              <span>{part}</span>
            )}
          </Fragment>
        );
      })}
    </span>
  );
}
