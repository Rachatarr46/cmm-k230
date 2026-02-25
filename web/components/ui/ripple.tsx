"use client";

import React from "react";

interface RippleProps {
  children?: React.ReactNode;
  className?: string;
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
}

export function Ripple({
  mainCircleSize = 250,
  mainCircleOpacity = 0.24,
  numCircles = 8,
  className = "",
}: RippleProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 select-none ${className}`}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 70;
        const opacity = mainCircleOpacity - i * 0.025;
        const animationDelay = `${i * 0.06}s`;
        const borderStyle = "solid";

        return (
          <div
            key={i}
            className="animate-ripple bg-foreground/25 dark:bg-amber-200/10 absolute rounded-full border shadow-xl"
            style={{
              "--i": i,
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              animationDelay,
              borderStyle,
              borderWidth: "1px",
              borderColor: "var(--foreground)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%) scale(1)",
            } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
