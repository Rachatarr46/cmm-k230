"use client";

import React, { useRef } from "react";

export const HeroHighlight = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`relative ${className}`}
    >
      {children}
    </div>
  );
};
