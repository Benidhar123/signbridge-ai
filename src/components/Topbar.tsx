"use client";
import React from "react";
import { Bell, Search, Wifi } from "lucide-react";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  return (
    <header
      className="h-16 glass-card border-b flex items-center justify-between px-6 sticky top-0 z-30"
      style={{ borderColor: "var(--glass-border)" }}
    >
      <div>
        <h1 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>{title}</h1>
        {subtitle && (
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm"
          style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-muted)" }}
        >
          <Search className="w-3.5 h-3.5" />
          <span className="text-xs">Search signs, lessons...</span>
          <kbd className="text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.05)" }}>⌘K</kbd>
        </div>

        {/* Status */}
        <div className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl" style={{ background: "rgba(16,185,129,0.1)", color: "#34d399" }}>
          <Wifi className="w-3 h-3" />
          <span className="hidden sm:inline">IBM AI Connected</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors" style={{ color: "var(--text-muted)" }}>
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full ibm-gradient flex items-center justify-center text-white text-sm font-bold cursor-pointer">
          U
        </div>
      </div>
    </header>
  );
}
