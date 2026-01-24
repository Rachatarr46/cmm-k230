"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface MeteorProps {
  className?: string;
  number?: number;
}

export const Meteors = ({ className, number = 20 }: MeteorProps) => {
  const [meteorStyles, setMeteorStyles] = useState<Array<{
    top: string;
    left: string;
    animationDelay: string;
  }>>([]);

  useEffect(() => {
    const styles = Array.from({ length: number }, () => ({
      top: Math.floor(Math.random() * 100) + "%",
      left: Math.floor(Math.random() * 100) + "%",
      animationDelay: Math.random() * 1 + 0.2 + "s",
    }));
    setMeteorStyles(styles);
  }, [number]);

  return (
    <>
      <style jsx>{`
        @keyframes meteor {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: translateY(800px) translateX(800px);
            opacity: 0;
          }
        }
        .meteor-animate {
          animation: meteor 6s linear infinite;
        }
      `}</style>
      {meteorStyles.map((style, idx) => (
        <span
          key={idx}
          style={{
            top: style.top,
            left: style.left,
            animationDelay: style.animationDelay,
            width: '2px',
            height: '150px',
          }}
          className={cn(
            "pointer-events-none absolute top-0 left-0 meteor-animate rounded-[9999px] bg-gradient-to-t from-white to-transparent shadow-[0_0_10px_rgba(255,255,255,0.5)]",
            className
          )}
        />
      ))}
    </>
  );
};
