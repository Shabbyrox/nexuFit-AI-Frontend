// src/app/(dashboard)/layout.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ScanLine, Activity, Settings, LogOut } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Scan Plate", href: "/scan", icon: ScanLine },
  { name: "History", href: "/history", icon: Activity },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-background">
      
      {/* ── DESKTOP SIDEBAR ── */}
      <aside className="hidden md:flex w-64 flex-col border-r border-card-border bg-background/50 backdrop-blur-xl fixed inset-y-0 z-40">
        
        {/* Sidebar Header / Logo */}
        <div className="flex h-20 items-center px-8 border-b border-card-border/50">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
              <ScanLine size={18} strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold tracking-tight text-foreground">
              NexusFit <span className="text-accent text-xs align-top bg-accent/10 px-1 rounded-sm ml-0.5">AI</span>
            </span>
          </Link>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 space-y-2 px-4 py-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-accent/10 text-accent shadow-[inset_4px_0_0_0_var(--theme-accent)]" // Teal glowing edge
                    : "text-foreground-muted hover:bg-card-border/50 hover:text-foreground"
                )}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User Profile / Logout (Bottom of Sidebar) */}
        <div className="p-4 border-t border-card-border/50">
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground-muted transition-all duration-200 hover:bg-red-500/10 hover:text-red-500">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── MOBILE BOTTOM NAV ── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-card-border bg-background/85 backdrop-blur-xl pb-safe">
        <div className="flex items-center justify-around px-2 py-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  "flex flex-col items-center gap-1 rounded-lg p-2 transition-all duration-200",
                  isActive ? "text-accent" : "text-foreground-muted"
                )}
              >
                <div className={clsx(
                  "flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300",
                  isActive ? "bg-accent/15 scale-110" : "bg-transparent"
                )}>
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className="text-[10px] font-medium tracking-wide">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ── MAIN CONTENT AREA ── */}
      {/* Adds left margin on desktop for sidebar, and bottom padding on mobile for the nav */}
      <main className="flex-1 md:ml-64 pb-20 md:pb-0">
        <div className="mx-auto max-w-5xl p-6 md:p-10">
          {children}
        </div>
      </main>

    </div>
  );
}