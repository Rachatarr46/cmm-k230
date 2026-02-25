"use client";

import { useEffect, useState } from "react";
import { User, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false); // Changed to false initially
  const router = useRouter();

  useEffect(() => {
    // ถ้า auth ไม่ได้ initialize ให้ข้ามได้เลย
    if (!auth) {
      setLoading(false);
      return;
    }

    // Timeout ป้องกันการ block หน้าเว็บ (5 วินาที)
    const timeout = setTimeout(() => {
      console.warn("Auth initialization timeout - allowing app to load");
      setLoading(false);
    }, 5000);

    try {
      const unsubscribe = onAuthStateChanged(
        auth,
        (user) => {
          setUser(user);
          setLoading(false);
          clearTimeout(timeout); // Clear timeout on success
        },
        (error) => {
          console.error("Auth error:", error);
          setLoading(false);
          clearTimeout(timeout); // Clear timeout on error
        }
      );

      return () => {
        clearTimeout(timeout); // Clear timeout on cleanup
        unsubscribe();
      };
    } catch (error) {
      console.error("Auth setup error:", error);
      setLoading(false);
      clearTimeout(timeout); // Clear timeout on setup error
    }
  }, [router]);

  const logout = async () => {
    try {
      if (auth) {
        await signOut(auth);
      }
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return { user, loading, logout };
}
