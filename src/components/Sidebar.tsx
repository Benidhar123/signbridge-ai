"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import {
  Hand, Mic, Type, BookOpen, Search, AlertTriangle,
  BarChart2, Trophy, GraduationCap, Users, Cpu,
  Menu, X, Sun, Moon, Accessibility, Volume2,
  ChevronRight, Radio, Globe
} from "lucide-react";

const navItems = [
  {
    group: "Core",
    items: [
      { href: "/",              icon: Hand,          label: "Home" },
      { href: "/recognize",     icon: Cpu,           label: "Sign Recognition" },
      { href: "/speech-to-sign",icon: Mic,           label: "Speech to Sign" },
      { href: "/text-to-sign",  icon: Type,          label: "Text to Sign" },
      { href: "/sign-to-speech",icon: Volume2,       label: "Sign to Speech" },
    ],
  },
  {
    group: "Learn",
    items: [
      { href: "/academy",       icon: BookOpen,      label: "AI Academy" },
      { href: "/dictionary",    icon: Search,        label: "AI Dictionary" },
      { href: "/gamification",  icon: Trophy,        label: "Gamification" },
    ],
  },
  {
    group: "Communicate",
    items: [
      { href: "/live",          icon: Radio,         label: "Live Mode" },
      { href: "/emergency",     icon: AlertTriangle, label: "Emergency" },
      { href: "/ocr",           icon: Globe,         label: "OCR Camera" },
    ],
  },
  {
    group: "Manage",
    items: [
      { href: "/analytics",     icon: BarChart2,     label: "Analytics" },
      { href: "/teacher",       icon: GraduationCap, label: "Teacher Dashboard" },
      { href: "/employer",      icon: Users,         label: "Employer Module" },
      { href: "/accessibility", icon: Accessibility, label: "Accessibility" },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Mobile overlay */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-40 flex flex-col transition-all duration-300
          ${collapsed ? "w-16" : "w-64"}
          glass-card border-r
        `}
        style={{ borderColor: "var(--glass-border)" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 p-4 border-b" style={{ borderColor: "var(--glass-border)" }}>
          <div className="w-9 h-9 rounded-xl ibm-gradient flex items-center justify-center flex-shrink-0 glow-blue">
            <Hand className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div>
              <span className="font-bold text-sm gradient-text">SignBridge AI</span>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>IBM Hackathon 2025</p>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto p-1 rounded-lg hover:bg-white/10 transition-colors"
            style={{ color: "var(--text-muted)" }}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <X className="w-4 h-4" />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-4">
          {navItems.map((group) => (
            <div key={group.group}>
              {!collapsed && (
                <p className="text-xs font-semibold uppercase tracking-widest px-3 mb-2" style={{ color: "var(--text-muted)" }}>
                  {group.group}
                </p>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`
                          flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all duration-200 group
                          ${active ? "nav-active text-indigo-300 font-medium" : "hover:bg-white/5"}
                          ${collapsed ? "justify-center" : ""}
                        `}
                        style={{ color: active ? "#a5b4fc" : "var(--text-muted)" }}
                        title={collapsed ? item.label : undefined}
                      >
                        <Icon className={`w-4 h-4 flex-shrink-0 ${active ? "text-indigo-400" : ""}`} />
                        {!collapsed && <span>{item.label}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom controls */}
        <div className="p-3 border-t space-y-2" style={{ borderColor: "var(--glass-border)" }}>
          <button
            onClick={toggleTheme}
            className={`
              flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm hover:bg-white/5 transition-colors
              ${collapsed ? "justify-center" : ""}
            `}
            style={{ color: "var(--text-muted)" }}
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            {!collapsed && <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>}
          </button>
          {!collapsed && (
            <div className="px-3 py-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-xs text-white font-bold">
                  U
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>Student User</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Level 5 · 1,240 XP</p>
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 mt-2">
                <div className="xp-bar" style={{ width: "68%" }} />
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
