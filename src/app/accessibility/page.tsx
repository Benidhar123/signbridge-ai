"use client";
import React, { useState } from "react";
import Topbar from "@/components/Topbar";
import {
  Accessibility, Volume2, Eye, Type, Moon, Sun, ZoomIn,
  ZoomOut, Mic, Hand, ChevronRight, Settings, Keyboard,
  Contrast, Maximize2
} from "lucide-react";

interface Feature {
  id: string;
  label: string;
  desc: string;
  icon: React.ElementType;
  color: string;
}

const FEATURES: Feature[] = [
  { id: "highContrast", label: "High Contrast",    desc: "Enhanced visual contrast for better readability", icon: Contrast,    color: "#f59e0b" },
  { id: "largeText",    label: "Large Text",        desc: "Increase font size across the platform",          icon: Type,        color: "#6366f1" },
  { id: "darkMode",     label: "Dark Mode",         desc: "Reduce eye strain in low-light environments",     icon: Moon,        color: "#8b5cf6" },
  { id: "readAloud",    label: "Read Page Aloud",   desc: "Text-to-speech reads all page content",           icon: Volume2,     color: "#10b981" },
  { id: "zoomIn",       label: "Zoom Controls",     desc: "Magnify specific areas for detail",               icon: ZoomIn,      color: "#06b6d4" },
  { id: "keyboard",     label: "Keyboard Nav",      desc: "Navigate without mouse using keyboard shortcuts", icon: Keyboard,    color: "#ec4899" },
  { id: "voiceCtrl",   label: "Voice Control",      desc: "Open lessons and navigate by voice commands",     icon: Mic,         color: "#ef4444" },
  { id: "gestureNav",  label: "Gesture Navigation", desc: "Control the site using hand gestures via webcam", icon: Hand,        color: "#0f62fe" },
];

const GESTURE_GUIDE = [
  { gesture: "👍",  action: "Select / Confirm" },
  { gesture: "✋",  action: "Go Back" },
  { gesture: "👉",  action: "Next Page" },
  { gesture: "👈",  action: "Previous Page" },
  { gesture: "☝️",  action: "Scroll Up" },
  { gesture: "✌️",  action: "Confirm Choice" },
  { gesture: "🤙",  action: "Open Menu" },
  { gesture: "✊",  action: "Pause / Stop" },
];

const KEYBOARD_SHORTCUTS = [
  { key: "Alt + R", action: "Start Sign Recognition" },
  { key: "Alt + S", action: "Speech to Sign" },
  { key: "Alt + T", action: "Text to Sign" },
  { key: "Alt + E", action: "Emergency Mode" },
  { key: "Alt + A", action: "AI Academy" },
  { key: "Alt + D", action: "Dictionary" },
  { key: "Alt + L", action: "Read Page Aloud" },
  { key: "Ctrl + +", action: "Zoom In" },
];

export default function AccessibilityPage() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});
  const [fontSize, setFontSize] = useState(100);

  const toggle = (id: string) => {
    setEnabled((prev) => {
      const newState = { ...prev, [id]: !prev[id] };
      if (id === "readAloud" && newState[id]) {
        speak("Accessibility feature enabled: Read Page Aloud is now active.");
      }
      return newState;
    });
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.rate = 0.9;
      window.speechSynthesis.speak(utt);
    }
  };

  const readPage = () => {
    speak("Welcome to SignBridge AI Accessibility Settings. You can enable high contrast mode, large text, dark mode, read aloud, zoom controls, keyboard navigation, voice control, and gesture navigation.");
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="Accessibility Settings" subtitle="WCAG-compliant accessibility and assistive features" />

      <div className="p-6 max-w-5xl mx-auto space-y-6">

        {/* Quick actions */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex flex-wrap gap-3 items-center">
            <h3 className="text-sm font-semibold mr-2" style={{ color: "var(--text-primary)" }}>Quick Controls</h3>
            <button
              onClick={readPage}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
              style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}
            >
              <Volume2 className="w-3.5 h-3.5" />
              Read Page Aloud
            </button>
            <button
              onClick={() => setFontSize((s) => Math.min(s + 10, 150))}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
              style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-muted)" }}
            >
              <ZoomIn className="w-3.5 h-3.5" />
              A+
            </button>
            <button
              onClick={() => setFontSize((s) => Math.max(s - 10, 80))}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
              style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-muted)" }}
            >
              <ZoomOut className="w-3.5 h-3.5" />
              A-
            </button>
            <div className="ml-auto flex items-center gap-2">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>Font:</span>
              <span className="text-sm font-semibold text-indigo-400">{fontSize}%</span>
            </div>
          </div>
        </div>

        {/* Feature Toggles */}
        <div>
          <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Accessibility Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              const isOn = !!enabled[f.id];
              return (
                <div
                  key={f.id}
                  className="glass-card rounded-2xl p-4 flex items-center gap-4 cursor-pointer transition-all hover:scale-[1.01]"
                  onClick={() => toggle(f.id)}
                  style={{
                    border: `1px solid ${isOn ? f.color + "60" : "var(--glass-border)"}`,
                    background: isOn ? `${f.color}0d` : "var(--glass-bg)",
                  }}
                  role="switch"
                  aria-checked={isOn}
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") toggle(f.id); }}
                >
                  <div className="p-2.5 rounded-xl flex-shrink-0" style={{ background: `${f.color}20` }}>
                    <Icon className="w-4 h-4" style={{ color: f.color }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{f.label}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{f.desc}</p>
                  </div>
                  {/* Toggle Switch */}
                  <div
                    className="w-11 h-6 rounded-full transition-all flex items-center px-1 flex-shrink-0"
                    style={{ background: isOn ? f.color : "rgba(255,255,255,0.15)" }}
                  >
                    <div
                      className="w-4 h-4 rounded-full bg-white transition-all"
                      style={{ transform: isOn ? "translateX(20px)" : "translateX(0)" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gesture Navigation Guide */}
          <div className="glass-card rounded-2xl p-5">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
              <Hand className="w-4 h-4 text-indigo-400" />
              Smart Gesture Navigation
            </h3>
            <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
              Use hand gestures via webcam to navigate without a mouse.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {GESTURE_GUIDE.map((g) => (
                <div
                  key={g.gesture}
                  className="flex items-center gap-2 p-2.5 rounded-xl"
                  style={{ background: "var(--glass-bg)" }}
                >
                  <span className="text-2xl flex-shrink-0">{g.gesture}</span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>{g.action}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="glass-card rounded-2xl p-5">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
              <Keyboard className="w-4 h-4 text-indigo-400" />
              Keyboard Shortcuts
            </h3>
            <div className="space-y-2">
              {KEYBOARD_SHORTCUTS.map((s) => (
                <div
                  key={s.key}
                  className="flex items-center justify-between p-2.5 rounded-xl"
                  style={{ background: "var(--glass-bg)" }}
                >
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>{s.action}</span>
                  <kbd
                    className="text-xs px-2 py-1 rounded-lg font-mono"
                    style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)" }}
                  >
                    {s.key}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* WCAG Compliance */}
        <div className="glass-card rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>WCAG 2.1 Compliance</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Perceivable",   status: "AA",  color: "#10b981" },
              { label: "Operable",      status: "AA",  color: "#10b981" },
              { label: "Understandable",status: "AA",  color: "#10b981" },
              { label: "Robust",        status: "A",   color: "#f59e0b" },
            ].map((c) => (
              <div key={c.label} className="text-center p-3 rounded-xl" style={{ background: `${c.color}10`, border: `1px solid ${c.color}30` }}>
                <p className="text-2xl font-bold mb-1" style={{ color: c.color }}>{c.status}</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{c.label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
