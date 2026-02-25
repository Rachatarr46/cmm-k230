"use client";

import { useState } from "react";
import Image from "next/image";
import { HeroHighlight } from "@/components/aceternity/ui/hero-highlight";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  AuthError,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // Validate password length
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // Sign up สำเร็จ - redirect ไปหน้า home
      window.location.href = "/";
    } catch (err) {
      const authError = err as AuthError;
      setError(getErrorMessage(authError.code));
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError("");
    setIsLoading(true);

    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      console.log("Sign up successful:", result.user);

      // Sign up สำเร็จ - redirect ด้วยตัวเอง
      setTimeout(() => {
        window.location.href = "/";
      }, 500);
    } catch (err) {
      const authError = err as AuthError;
      console.error("Sign up error:", authError);
      setError(getErrorMessage(authError.code));
      setIsLoading(false);
    }
  };

  const getErrorMessage = (code: string): string => {
    switch (code) {
      case "auth/email-already-in-use":
        return "This email is already registered";
      case "auth/invalid-email":
        return "Invalid email format";
      case "auth/weak-password":
        return "Password is too weak";
      case "auth/popup-closed-by-user":
        return "Sign up was cancelled";
      case "auth/popup-blocked":
        return "Popup was blocked. Please allow popups";
      default:
        return "An error occurred during sign up";
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <HeroHighlight className="relative flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-sm">
          {/* Logo/Brand Section */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Image
                src="/cm.png"
                alt="CM Logo"
                width={40}
                height={40}
                className="rounded-full"
              />
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                CMM-K230 Board
              </h1>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Create your account</p>
          </div>

          {/* Sign Up Card */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg p-4 sm:p-6 space-y-3">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            {/* Email/Password Form */}
            <form onSubmit={handleEmailSignUp} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-gray-700 dark:text-gray-300 text-xs">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-9 text-xs border border-gray-300 dark:border-gray-700 focus:border-black dark:focus:border-white rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-gray-700 dark:text-gray-300 text-xs">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full h-9 text-xs border border-gray-300 dark:border-gray-700 focus:border-black dark:focus:border-white rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="confirmPassword" className="text-gray-700 dark:text-gray-300 text-xs">
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full h-9 text-xs border border-gray-300 dark:border-gray-700 focus:border-black dark:focus:border-white rounded-lg"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-9 bg-black dark:bg-white text-white dark:text-black border border-black dark:border-white hover:bg-gray-800 dark:hover:bg-gray-200 hover:shadow-xl transition-all text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed rounded-lg"
              >
                {isLoading ? "Creating account..." : "Create account"}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-3">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white dark:bg-gray-900 text-gray-500">
                  or
                </span>
              </div>
            </div>

            {/* Google Sign Up Button */}
            <button
              type="button"
              onClick={handleGoogleSignUp}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-white dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow hover:shadow-lg group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors text-xs">
                Sign up with Google
              </span>
            </button>

            {/* Footer */}
            <p className="text-center text-xs text-gray-600 dark:text-gray-400 pt-3">
              Already have an account?{" "}
              <a href="/login" className="text-gray-900 dark:text-white font-semibold hover:underline">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </HeroHighlight>
    </div>
  );
}
