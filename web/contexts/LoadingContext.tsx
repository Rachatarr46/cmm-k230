"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import LoadingSpinner from "@/components/ui/loading-spinner";

interface LoadingContextType {
  startLoading: () => void;
  stopLoading: () => void;
  isLoading: boolean;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function LoadingProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();
  const loadingStartTime = useRef<number>(0);
  const MIN_LOADING_TIME = 800; // Minimum 800ms to show loading

  // Auto-stop loading when pathname changes
  useEffect(() => {
    if (isLoading) {
      const elapsed = Date.now() - loadingStartTime.current;
      const remainingTime = Math.max(0, MIN_LOADING_TIME - elapsed);

      const timer = setTimeout(() => {
        setIsLoading(false);
      }, remainingTime);
      return () => clearTimeout(timer);
    }
  }, [pathname, isLoading]);

  const startLoading = () => {
    if (!isLoading) {
      loadingStartTime.current = Date.now();
      setIsLoading(true);
    }
  };

  const stopLoading = () => setIsLoading(false);

  return (
    <LoadingContext.Provider value={{ startLoading, stopLoading, isLoading }}>
      {isLoading && <LoadingSpinner />}
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within LoadingProvider");
  }
  return context;
}
