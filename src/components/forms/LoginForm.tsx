// src/components/forms/LoginForm.tsx
"use client";

import { useState } from "react";

export default function LoginForm({ onSubmit }: { onSubmit?: (data: { email: string; password: string }) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.({ email, password });
      }}
    
      className="w-full space-y-4 text-left"
    >
      <div className="flex w-full flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-foreground-muted">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@domain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-card-border bg-background/40 px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="flex w-full flex-col gap-2">
        <label htmlFor="password" className="text-sm font-medium text-foreground-muted">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-card-border bg-background/40 px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div>
        <button type="submit" className="w-full rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-accent-hover">
          Sign in
        </button>
      </div>
    </form>
  );
}