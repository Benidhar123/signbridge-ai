"use client";
import React from "react";
import Link from "next/link";
import { Bell, Search, Wifi, Menu } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  const { setMobileSidebarOpen } = useTheme();

  return (
    <header
      className="h-16 flex items-center justify-between px-4 md:px-6 sticky top-0 z-20 flex-shrink-0"
      style={{
        background: "var(--topbar-bg, rgba(15,15,26,0.85))",
        borderBottom: "1px solid var(--glass-border)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      {/* Left: hamburger (mobile) + title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => setMobileSidebarOpen(true)}
          className="lg:hidden p-2 rounded-xl hover:bg-white/10 transition-colors flex-shrink-0"
          style={{ color: "var(--text-muted)" }}
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <h1 className="text-sm font-bold leading-tight truncate" style={{ color: "var(--text-primary)" }}>
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs truncate hidden sm:block" style={{ color: "var(--text-muted)" }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right: search + status + bell + avatar */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Search bar — hidden on small screens */}
        <div
          className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs"
          style={{
            background: "var(--glass-bg)",
            border: "1px solid var(--glass-border)",
            color: "var(--text-muted)",
          }}
        >
          <Search className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Search signs, lessons...</span>
          <kbd
            className="ml-1 px-1.5 py-0.5 rounded text-xs"
            style={{ background: "rgba(255,255,255,0.06)", color: "var(--text-muted)" }}
          >
            ⌘K
          </kbd>
        </div>

        {/* IBM Connected status */}
        <div
          className="hidden sm:flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-xl"
          style={{ background: "rgba(16,185,129,0.1)", color: "#34d399" }}
        >
          <Wifi className="w-3 h-3" />
          <span className="hidden md:inline">IBM AI Connected</span>
        </div>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-xl hover:bg-white/5 transition-colors"
          style={{ color: "var(--text-muted)" }}
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500" />
        </button>

        {/* Avatar → links to login */}
        <Link
          href="/login"
          className="w-8 h-8 rounded-full ibm-gradient flex items-center justify-center text-white text-xs font-bold flex-shrink-0 transition-opacity hover:opacity-80"
          title="Sign In / My Account"
          aria-label="Sign in or view account"
        >
          U
        </Link>
      </div>
    </header>
  );
}
