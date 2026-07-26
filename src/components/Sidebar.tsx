"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import {
  Hand, Mic, Type, BookOpen, Search, AlertTriangle,
  BarChart2, Trophy, GraduationCap, Users, Cpu,
  Sun, Moon, Accessibility, Volume2,
  ChevronLeft, ChevronRight, Radio, Globe, X
} from "lucide-react";

const navItems = [
  {
    group: "Core",
    items: [
      { href: "/",               icon: Hand,          label: "Home" },
      { href: "/recognize",      icon: Cpu,           label: "Sign Recognition" },
      { href: "/speech-to-sign", icon: Mic,           label: "Speech to Sign" },
      { href: "/text-to-sign",   icon: Type,          label: "Text to Sign" },
      { href: "/sign-to-speech", icon: Volume2,       label: "Sign to Speech" },
    ],
  },
  {
    group: "Learn",
    items: [
      { href: "/academy",        icon: BookOpen,      label: "AI Academy" },
      { href: "/dictionary",     icon: Search,        label: "AI Dictionary" },
      { href: "/gamification",   icon: Trophy,        label: "Gamification" },
    ],
  },
  {
    group: "Communicate",
    items: [
      { href: "/live",           icon: Radio,         label: "Live Mode" },
      { href: "/emergency",      icon: AlertTriangle, label: "Emergency" },
      { href: "/ocr",            icon: Globe,         label: "OCR Camera" },
    ],
  },
  {
    group: "Manage",
    items: [
      { href: "/analytics",      icon: BarChart2,     label: "Analytics" },
      { href: "/teacher",        icon: GraduationCap, label: "Teacher Dashboard" },
      { href: "/employer",       icon: Users,         label: "Employer Module" },
      { href: "/accessibility",  icon: Accessibility, label: "Accessibility" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { theme, toggleTheme, sidebarCollapsed, setSidebarCollapsed, mobileSidebarOpen, setMobileSidebarOpen } = useTheme();

  return (
    <>
      {/* Mobile backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen z-40 flex flex-col transition-all duration-300 overflow-hidden${mobileSidebarOpen ? " mobile-open" : ""}`}
        style={{
          width: sidebarCollapsed ? "4rem" : "16rem",
          background: "var(--sidebar-bg, rgba(15,15,26,0.97))",
          borderRight: "1px solid var(--glass-border)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
        }}
      >
        {/* Logo row */}
        <div
          className="flex items-center gap-3 h-16 px-3 flex-shrink-0"
          style={{ borderBottom: "1px solid var(--glass-border)" }}
        >
          <div className="w-9 h-9 rounded-xl ibm-gradient flex items-center justify-center flex-shrink-0 glow-blue">
            <Hand className="w-5 h-5 text-white" />
          </div>

          {!sidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm gradient-text leading-tight truncate">SignBridge AI</p>
              <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>IBM Hackathon 2026</p>
            </div>
          )}

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="ml-auto p-1.5 rounded-lg hover:bg-white/10 transition-colors flex-shrink-0 hidden lg:flex items-center justify-center"
            style={{ color: "var(--text-muted)" }}
            aria-label="Toggle sidebar"
          >
            {sidebarCollapsed
              ? <ChevronRight className="w-4 h-4" />
              : <ChevronLeft className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="ml-auto p-1.5 rounded-lg hover:bg-white/10 transition-colors flex-shrink-0 lg:hidden"
            style={{ color: "var(--text-muted)" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-2">
          {navItems.map((group) => (
            <div key={group.group} className="mb-4">
              {!sidebarCollapsed && (
                <p
                  className="text-xs font-semibold uppercase tracking-widest px-3 mb-1.5"
                  style={{ color: "var(--text-muted)", opacity: 0.6 }}
                >
                  {group.group}
                </p>
              )}
              {sidebarCollapsed && <div className="my-2 mx-3 h-px" style={{ background: "var(--glass-border)" }} />}
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileSidebarOpen(false)}
                        title={sidebarCollapsed ? item.label : undefined}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 relative group"
                        style={{
                          color: active ? "#a5b4fc" : "var(--text-muted)",
                          background: active
                            ? "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))"
                            : "transparent",
                          borderLeft: active ? "2px solid #6366f1" : "2px solid transparent",
                          fontWeight: active ? 600 : 400,
                        }}
                        onMouseEnter={(e) => {
                          if (!active) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                        }}
                        onMouseLeave={(e) => {
                          if (!active) (e.currentTarget as HTMLElement).style.background = "transparent";
                        }}
                      >
                        <Icon
                          className="flex-shrink-0"
                          style={{
                            width: 16,
                            height: 16,
                            color: active ? "#818cf8" : "var(--text-muted)",
                          }}
                        />
                        {!sidebarCollapsed && (
                          <span className="truncate">{item.label}</span>
                        )}
                        {/* Tooltip for collapsed */}
                        {sidebarCollapsed && (
                          <span
                            className="absolute left-full ml-3 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50"
                            style={{
                              background: "rgba(15,15,26,0.95)",
                              border: "1px solid var(--glass-border)",
                              color: "var(--text-primary)",
                            }}
                          >
                            {item.label}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="flex-shrink-0 p-2" style={{ borderTop: "1px solid var(--glass-border)" }}>
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            title={sidebarCollapsed ? (theme === "dark" ? "Light Mode" : "Dark Mode") : undefined}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm transition-all hover:bg-white/5"
            style={{ color: "var(--text-muted)" }}
          >
            {theme === "dark"
              ? <Sun className="w-4 h-4 flex-shrink-0 text-amber-400" />
              : <Moon className="w-4 h-4 flex-shrink-0 text-indigo-400" />}
            {!sidebarCollapsed && (
              <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
            )}
          </button>

          {/* User card */}
          {!sidebarCollapsed && (
            <div className="mt-2 px-3 py-2.5 rounded-xl" style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.15)" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg ibm-gradient flex items-center justify-center text-xs text-white font-bold flex-shrink-0">
                  U
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate" style={{ color: "var(--text-primary)" }}>Student User</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Level 5 · 1,240 XP</p>
                </div>
              </div>
              <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
                <div className="xp-bar h-1.5" style={{ width: "68%" }} />
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
