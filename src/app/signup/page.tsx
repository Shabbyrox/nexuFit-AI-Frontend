"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SignupForm from "@/components/forms/SignupForm";
import LoginForm from "@/components/forms/LoginForm";
import Navbar from "@/components/Navbar";

type ViewState = "login" | "signup" | "otp" | "forgot" | "reset";

export default function SignupPage() {
  const router = useRouter();
  const [view, setView] = useState<ViewState>("signup");
  
  // Data States
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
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
        body: JSON.stringify({
          emailOrUsername: data.email,
          password: data.password,
        }),
      });

      const token = await response.text();

      if (response.ok) {
        // Store the JWT in the cookie
        document.cookie = `nexusfit_auth=${token}; path=/; max-age=86400; SameSite=Strict`;
        router.push("/dashboard");
      } else {
        setErrorMsg(token || "Invalid credentials.");
      }
    } catch (error) {
      setErrorMsg("Connection failed. Is the backend running?");
    } finally {
      setIsLoading(false);
    }
  };

  // ─── REGISTRATION HANDLER ───
  const handleSignupSubmit = async (data: { name: string; email: string; password: string }) => {
    setIsLoading(true);
    setErrorMsg("");
    setSuccessMsg("");
    try {
      const response = await fetch(`${API_URL}/api/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: data.name,
          email: data.email,
          password: data.password,
        }),
      });

      const responseText = await response.text();

      if (response.ok) {
        setRegisteredEmail(data.email);
        setSuccessMsg("Registration successful! Check your email for the code.");
        setView("otp");
      } else {
        setErrorMsg(responseText || "Registration failed.");
      }
    } catch (error) {
      setErrorMsg("Connection failed.");
    } finally {
      setIsLoading(false);
    }
  };

  // ─── OTP VERIFICATION HANDLER ───
  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");
    try {
      const response = await fetch(`${API_URL}/api/v1/auth/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: registeredEmail, otp: otpCode }),
      });
      if (response.ok) {
        setSuccessMsg("Account verified successfully! You can now sign in.");
        setView("login");
      } else {
        const text = await response.text();
        setErrorMsg(text || "Invalid OTP.");
      }
    } catch (error) {
      setErrorMsg("Connection failed.");
    } finally {
      setIsLoading(false);
    }
  };

  // ─── FORGOT PASSWORD HANDLER ───
  const handleForgotRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/forgot-password?email=${registeredEmail}`, { method: "POST" });
      if (res.ok) {
        setSuccessMsg("Reset code sent to your email!");
        setView("reset");
      } else {
        setErrorMsg("Email not found.");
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
      const res = await fetch(`${API_URL}/api/v1/auth/reset-password?email=${registeredEmail}&otp=${otpCode}&newPassword=${newPassword}`, { method: "POST" });
      if (res.ok) {
        setSuccessMsg("Password updated! Please sign in.");
        setView("login");
      } else {
        const text = await res.text();
        setErrorMsg(text || "Reset failed.");
      }
    } catch { setErrorMsg("Connection error."); }
    setIsLoading(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-24">
      <Navbar />
      <div className="w-full max-w-2xl">
        
        <h1 className="mb-2 text-3xl font-bold">
          {view === "login" && "Sign in"}
          {view === "signup" && "Create an account"}
          {view === "otp" && "Verify your email"}
          {view === "forgot" && "Reset Password"}
          {view === "reset" && "Enter New Password"}
        </h1>

        {/* Feedback Banners */}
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

        {/* VIEW: SIGNUP */}
        {view === "signup" && (
          <div className={isLoading ? "opacity-50 pointer-events-none" : ""}>
            <SignupForm onSubmit={handleSignupSubmit} />
          </div>
        )}

        {/* VIEW: OTP */}
        {view === "otp" && (
          <form onSubmit={handleVerifySubmit} className="space-y-4">
             <p className="text-sm text-foreground-muted mb-4">Verification code sent to {registeredEmail}</p>
             <input type="text" placeholder="6-digit OTP" required value={otpCode} onChange={(e) => setOtpCode(e.target.value)} className="w-full p-2 rounded-lg border border-card-border bg-background/40 px-3 py-2 text-foreground focus:outline-none" />
             <button type="submit" disabled={isLoading} className="w-full bg-foreground text-background py-2.5 rounded-xl font-bold hover:bg-foreground/90 transition-all">
               {isLoading ? "Verifying..." : "Verify Account"}
             </button>
          </form>
        )}

        {/* VIEW: FORGOT */}
        {view === "forgot" && (
          <form onSubmit={handleForgotRequest} className="space-y-4">
             <input type="email" placeholder="Email Address" required value={registeredEmail} onChange={(e) => setRegisteredEmail(e.target.value)} className="w-full p-2 rounded-lg border border-card-border bg-background/40 px-3 py-2 text-foreground focus:outline-none" />
             <button type="submit" disabled={isLoading} className="w-full bg-accent text-white py-2.5 rounded-xl font-bold hover:bg-accent-hover transition-all">
               {isLoading ? "Sending..." : "Send Reset Code"}
             </button>
             <button onClick={() => setView("login")} className="w-full text-xs opacity-50 underline mt-2">Back to login</button>
          </form>
        )}

        {/* VIEW: RESET */}
        {view === "reset" && (
          <form onSubmit={handleResetSubmit} className="space-y-4">
             <input type="text" placeholder="6-digit OTP" required value={otpCode} onChange={(e) => setOtpCode(e.target.value)} className="w-full p-2 rounded-lg border border-card-border bg-background/40 px-3 py-2 text-foreground focus:outline-none" />
             <input type="password" placeholder="New Password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full p-2 rounded-lg border border-card-border bg-background/40 px-3 py-2 text-foreground focus:outline-none" />
             <button type="submit" disabled={isLoading} className="w-full bg-accent text-white py-2.5 rounded-xl font-bold hover:bg-accent-hover transition-all">
               {isLoading ? "Resetting..." : "Update Password"}
             </button>
          </form>
        )}

        {/* Bottom Toggle */}
        {(view === "login" || view === "signup") && (
          <p className="mt-4 text-sm text-foreground-muted">
            {view === "login" ? "Don’t have an account? " : "Already have an account? "}
            <button
              onClick={() => { setView(view === "login" ? "signup" : "login"); setErrorMsg(""); setSuccessMsg(""); }}
              className="ml-1 inline-block text-accent underline"
            >
              {view === "login" ? "Create one" : "Sign in"}
            </button>
          </p>
        )}
      </div>
    </main>
  );
}