"use client";

import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import BottomNav from "./BottomNav";
import { useTheme } from "@/lib/theme-provider";

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const stored = localStorage.getItem("sidebar-collapsed");
    if (stored !== null) setSidebarCollapsed(stored === "true");
  }, []);

  const handleSidebarToggle = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem("sidebar-collapsed", String(next));
      return next;
    });
  };

  return (
    /*
     * Full-viewport shell:
     *   ┌─────────┬──────────────────────────┐
     *   │         │  Header (60px)            │
     *   │ Sidebar │──────────────────────────│
     *   │         │  <main>  (scrollable)     │
     *   └─────────┴──────────────────────────┘
     *   └── BottomNav (mobile, fixed) ───────┘
     *
     * The sidebar transitions width (240px ↔ 68px) over 300ms.
     * On mobile the sidebar is hidden (md:flex) and BottomNav takes over.
     */
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">

      {/* ─── Desktop sidebar ─────────────────────────── */}
      <Sidebar collapsed={sidebarCollapsed} onToggle={handleSidebarToggle} />

      {/* ─── Main column (header + scrollable content) ─ */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* Top header bar */}
        <Header
          isDark={isDark}
          onThemeToggle={toggleTheme}
          notificationCount={3}
        />

        {/* Scrollable page content */}
        <main
          className={[
            "flex-1 overflow-y-auto overflow-x-hidden",
            "bg-slate-950",
            // Reserve space for fixed mobile bottom nav
            "pb-16 sm:pb-0",
          ].join(" ")}
        >
          {/* Inner wrapper with responsive page padding */}
          <div className="min-h-full w-full px-4 py-5 md:px-6 md:py-6">
            {children}
          </div>
        </main>
      </div>

      {/* ─── Mobile bottom navigation ─────────────────── */}
      <BottomNav />
    </div>
  );
}
