"use client";

import React from "react";

interface WorldMapProps {
  className?: string;
  dotSize?: number;
  dotColor?: string;
  backgroundColor?: string;
  isDarkMode?: boolean;
}

export function WorldMap({
  className = "",
  dotSize = 1.5,
  dotColor,
  backgroundColor = "transparent",
  isDarkMode = false,
}: WorldMapProps) {
  // Default colors based on mode
  const defaultDotColor = isDarkMode
    ? "rgba(255, 255, 255, 0.15)"
    : "rgba(0, 0, 0, 0.15)";

  const finalDotColor = dotColor || defaultDotColor;

  return (
    <div
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ backgroundColor }}
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1000 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Simplified world map dots pattern */}
        <g fill={finalDotColor}>
          {/* North America */}
          <circle cx="150" cy="120" r={dotSize} />
          <circle cx="160" cy="115" r={dotSize} />
          <circle cx="170" cy="120" r={dotSize} />
          <circle cx="180" cy="125" r={dotSize} />
          <circle cx="155" cy="130" r={dotSize} />
          <circle cx="165" cy="135" r={dotSize} />
          <circle cx="175" cy="130" r={dotSize} />
          <circle cx="185" cy="135" r={dotSize} />
          <circle cx="145" cy="140" r={dotSize} />
          <circle cx="195" cy="140" r={dotSize} />

          {/* South America */}
          <circle cx="220" cy="280" r={dotSize} />
          <circle cx="230" cy="290" r={dotSize} />
          <circle cx="225" cy="300" r={dotSize} />
          <circle cx="235" cy="310" r={dotSize} />
          <circle cx="240" cy="320" r={dotSize} />
          <circle cx="230" cy="330" r={dotSize} />

          {/* Europe */}
          <circle cx="480" cy="100" r={dotSize} />
          <circle cx="490" cy="95" r={dotSize} />
          <circle cx="500" cy="100" r={dotSize} />
          <circle cx="510" cy="105" r={dotSize} />
          <circle cx="485" cy="110" r={dotSize} />
          <circle cx="495" cy="115" r={dotSize} />
          <circle cx="505" cy="110" r={dotSize} />
          <circle cx="515" cy="115" r={dotSize} />

          {/* Africa */}
          <circle cx="490" cy="200" r={dotSize} />
          <circle cx="500" cy="210" r={dotSize} />
          <circle cx="510" cy="220" r={dotSize} />
          <circle cx="505" cy="230" r={dotSize} />
          <circle cx="495" cy="240" r={dotSize} />
          <circle cx="510" cy="250" r={dotSize} />
          <circle cx="520" cy="235" r={dotSize} />

          {/* Asia */}
          <circle cx="650" cy="120" r={dotSize} />
          <circle cx="660" cy="115" r={dotSize} />
          <circle cx="670" cy="120" r={dotSize} />
          <circle cx="680" cy="125" r={dotSize} />
          <circle cx="690" cy="120" r={dotSize} />
          <circle cx="700" cy="115" r={dotSize} />
          <circle cx="660" cy="130" r={dotSize} />
          <circle cx="670" cy="135" r={dotSize} />
          <circle cx="680" cy="140" r={dotSize} />
          <circle cx="690" cy="135" r={dotSize} />
          <circle cx="655" cy="145" r={dotSize} />
          <circle cx="695" cy="145" r={dotSize} />

          {/* Australia */}
          <circle cx="800" cy="320" r={dotSize} />
          <circle cx="810" cy="315" r={dotSize} />
          <circle cx="820" cy="320" r={dotSize} />
          <circle cx="815" cy="330" r={dotSize} />
          <circle cx="805" cy="335" r={dotSize} />
        </g>

        {/* Connection lines */}
        <g stroke={finalDotColor} strokeWidth="0.5" opacity="0.3">
          <line x1="180" y1="140" x2="480" y2="100" />
          <line x1="510" y1="115" x2="650" y2="120" />
          <line x1="500" y1="240" x2="800" y2="320" />
        </g>
      </svg>
    </div>
  );
}
