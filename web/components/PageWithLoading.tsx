"use client";

import { useTransition } from "react";
import { usePathname } from "next/navigation";
import LoadingSpinner from "@/components/ui/loading-spinner";

interface PageWithLoadingProps {
  children: React.ReactNode;
}

export default function PageWithLoading({ children }: PageWithLoadingProps) {
  const [isPending] = useTransition();
  const pathname = usePathname();

  // Don't show loading for home page to avoid initial load flicker
  if (pathname === "/" && isPending) {
    return <>{children}</>;
  }

  if (isPending) {
    return <LoadingSpinner />;
  }

  return <>{children}</>;
}
