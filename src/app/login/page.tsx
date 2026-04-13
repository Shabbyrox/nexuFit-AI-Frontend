"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LoginForm from "@/components/forms/LoginForm";
import Link from "next/link";
import Navbar from "@/components/Navbar";

type LoginView = "login" | "forgot" | "reset";

export default function LoginPage() {
  const router = useRouter();
  const [view, setView] = useState<LoginView>("login");
  
  // Data States
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // UI States
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

  // ─── LOGIN HANDLER ───
  const handleLoginSubmit = async (data: any) => {
    setIsLoading(true);
    setErrorMsg("");
    setSuccessMsg("");
    try {
      const response = await fetch(`${API_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrUsername: data.email, password: data.password }),
      });

      const token = await response.text();

      if (response.ok) {
        document.cookie = `nexusfit_auth=${token}; path=/; max-age=86400; SameSite=Strict`;
        router.push("/dashboard");
      } else {
        setErrorMsg(token || "Invalid email or password.");
      }
    } catch { setErrorMsg("Server connection failed."); }
    setIsLoading(false);
  };

  // ─── FORGOT PASSWORD HANDLER ───
  const handleForgotRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/forgot-password?email=${email}`, { method: "POST" });
      if (res.ok) {
        setSuccessMsg("Reset code sent! Check your email.");
        setView("reset");
      } else {
        setErrorMsg("Email not found in our records.");
      }
    } catch { setErrorMsg("Failed to send reset email."); }
    setIsLoading(false);
  };

  // ─── RESET PASSWORD HANDLER ───
  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/reset-password?email=${email}&otp=${otp}&newPassword=${newPassword}`, {
        method: "POST"
      });
      if (res.ok) {
        setSuccessMsg("Password updated! You can now sign in.");
        setView("login");
        setOtp("");
        setNewPassword("");
      } else {
        const text = await res.text();
        setErrorMsg(text || "Failed to reset password.");
      }
    } catch { setErrorMsg("Connection error."); }
    setIsLoading(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-24">
      <Navbar />
      <div className="w-full max-w-2xl">
        
        <h1 className="mb-2 text-3xl font-bold">
          {view === "login" && "Welcome back"}
          {view === "forgot" && "Forgot Password"}
          {view === "reset" && "Set New Password"}
        </h1>
        <p className="mb-6 text-sm text-foreground-muted">
          {view === "login" && "Sign in to access your dashboard."}
          {view === "forgot" && "Enter your email to receive a recovery code."}
          {view === "reset" && "Check your inbox for the 6-digit code."}
        </p>

        {/* Feedback Messages */}
        {errorMsg && <div className="mb-4 p-3 text-sm rounded bg-red-500/10 border border-red-500/20 text-red-500">{errorMsg}</div>}
        {successMsg && <div className="mb-4 p-3 text-sm rounded bg-green-500/10 border border-green-500/20 text-green-500">{successMsg}</div>}

        {/* VIEW: LOGIN */}
        {view === "login" && (
          <div className={isLoading ? "opacity-50 pointer-events-none" : ""}>
            <LoginForm onSubmit={handleLoginSubmit} />
            <button onClick={() => setView("forgot")} className="mt-4 text-xs text-accent underline">
              Forgot your password?
            </button>
          </div>
        )}

        {/* VIEW: FORGOT REQUEST */}
        {view === "forgot" && (
          <form onSubmit={handleForgotRequest} className="space-y-4">
            <input 
              type="email" placeholder="Email Address" required
              className="w-full rounded-lg border border-card-border bg-background/40 px-3 py-2.5 text-foreground focus:outline-none"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" disabled={isLoading} className="w-full bg-accent py-2.5 rounded-xl font-bold text-white hover:bg-accent-hover transition-all">
              {isLoading ? "Sending..." : "Send Reset Code"}
            </button>
            <button onClick={() => setView("login")} className="w-full text-xs opacity-50 underline mt-2">Back to login</button>
          </form>
        )}

        {/* VIEW: RESET SUBMIT */}
        {view === "reset" && (
          <form onSubmit={handleResetSubmit} className="space-y-4">
            <input 
              type="text" placeholder="6-digit Code" required maxLength={6}
              className="w-full rounded-lg border border-card-border bg-background/40 px-3 py-2.5 text-foreground focus:outline-none"
              value={otp} onChange={(e) => setOtp(e.target.value)}
            />
            <input 
              type="password" placeholder="New Password" required
              className="w-full rounded-lg border border-card-border bg-background/40 px-3 py-2.5 text-foreground focus:outline-none"
              value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
            />
            <button type="submit" disabled={isLoading} className="w-full bg-accent py-2.5 rounded-xl font-bold text-white hover:bg-accent-hover transition-all">
              {isLoading ? "Resetting..." : "Update Password"}
            </button>
          </form>
        )}

        {view === "login" && (
          <p className="mt-6 text-sm text-foreground-muted">
            Don’t have an account? <Link href="/signup" className="text-accent underline">Create one</Link>
          </p>
        )}
      </div>
    </main>
  );
}