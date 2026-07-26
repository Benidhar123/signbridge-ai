"use client";
import React, { useState } from "react";
import Topbar from "@/components/Topbar";
import { AlertTriangle, Volume2, Phone, Zap } from "lucide-react";

const EMERGENCY_BUTTONS = [
  { label: "Need Help",    emoji: "🆘", color: "#ef4444", sign: "HELP",     message: "I need help! Please assist me." },
  { label: "Need Water",   emoji: "💧", color: "#3b82f6", sign: "WATER",    message: "I need water urgently." },
  { label: "Call Doctor",  emoji: "👨‍⚕️", color: "#10b981", sign: "DOCTOR",   message: "Please call a doctor immediately." },
  { label: "Call Police",  emoji: "🚔", color: "#6366f1", sign: "POLICE",   message: "Please call the police now!" },
  { label: "Hospital",     emoji: "🏥", color: "#8b5cf6", sign: "HOSPITAL", message: "I need to go to the hospital." },
  { label: "Fire!",        emoji: "🔥", color: "#f97316", sign: "FIRE",     message: "There is a fire! Evacuate now!" },
  { label: "Medicine",     emoji: "💊", color: "#f59e0b", sign: "MEDICINE", message: "I need my medicine urgently." },
  { label: "Pain/Hurt",    emoji: "😣", color: "#ec4899", sign: "PAIN",     message: "I am in pain. Please help me." },
  { label: "Allergic",     emoji: "⚠️", color: "#ef4444", sign: "ALLERGY",  message: "I am having an allergic reaction!" },
  { label: "Ambulance",    emoji: "🚑", color: "#10b981", sign: "AMBULANCE",message: "I need an ambulance right now!" },
  { label: "Lost",         emoji: "🗺️", color: "#06b6d4", sign: "LOST",    message: "I am lost. Please help me find my way." },
  { label: "Deaf",         emoji: "🦻", color: "#a855f7", sign: "DEAF",     message: "I am deaf. Please use text or signs." },
];

export default function EmergencyPage() {
  const [activated, setActivated] = useState<string | null>(null);
  const [animEmoji, setAnimEmoji] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const activate = (btn: typeof EMERGENCY_BUTTONS[0]) => {
    setActivated(btn.label);
    setAnimEmoji(btn.emoji);
    setIsAnimating(true);
    speak(btn.message);
    setTimeout(() => setIsAnimating(false), 1500);
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.rate = 0.85;
      utt.volume = 1;
      window.speechSynthesis.speak(utt);
    }
  };

  const active = EMERGENCY_BUTTONS.find((b) => b.label === activated);

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="Emergency Communication" subtitle="One-tap emergency messages with sign animation and speech" />

      <div className="p-6 max-w-5xl mx-auto space-y-6">

        {/* Alert Banner */}
        <div
          className="rounded-2xl p-4 flex items-center gap-3"
          style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}
        >
          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <p className="text-sm" style={{ color: "var(--text-primary)" }}>
            <strong className="text-red-400">Emergency Mode</strong> — Tap any button to instantly display the sign, speak the message aloud, and alert nearby people.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Emergency Buttons Grid */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Emergency Buttons</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {EMERGENCY_BUTTONS.map((btn) => (
                <button
                  key={btn.label}
                  onClick={() => activate(btn)}
                  className="rounded-2xl p-5 flex flex-col items-center gap-2 text-center transition-all hover:scale-[1.03] active:scale-95"
                  style={{
                    background: activated === btn.label
                      ? `${btn.color}25`
                      : "var(--glass-bg)",
                    border: `2px solid ${activated === btn.label ? btn.color : "var(--glass-border)"}`,
                    boxShadow: activated === btn.label ? `0 0 20px ${btn.color}40` : "none",
                  }}
                >
                  <span
                    className="text-4xl transition-all duration-300"
                    style={{ transform: activated === btn.label && isAnimating ? "scale(1.3)" : "scale(1)" }}
                  >
                    {btn.emoji}
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: activated === btn.label ? btn.color : "var(--text-primary)" }}
                  >
                    {btn.label}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    ISL: {btn.sign}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Display Panel */}
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Zap className="w-4 h-4 text-red-400" />
                Active Message
              </h3>

              {active ? (
                <div className="space-y-4">
                  {/* Sign animation */}
                  <div
                    className="rounded-xl flex items-center justify-center"
                    style={{
                      height: 160,
                      background: `${active.color}12`,
                      border: `2px solid ${active.color}40`,
                    }}
                  >
                    <div className="text-center">
                      <div
                        className="text-6xl mb-2 transition-all duration-300"
                        style={{
                          transform: isAnimating ? "scale(1.3) rotate(-5deg)" : "scale(1)",
                          filter: isAnimating ? `drop-shadow(0 0 20px ${active.color})` : "none",
                        }}
                      >
                        {active.emoji}
                      </div>
                      <p className="text-base font-bold" style={{ color: active.color }}>{active.sign}</p>
                    </div>
                  </div>

                  {/* Message */}
                  <div
                    className="p-4 rounded-xl"
                    style={{ background: `${active.color}10`, border: `1px solid ${active.color}30` }}
                  >
                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{active.message}</p>
                  </div>

                  {/* Speak Again */}
                  <button
                    onClick={() => speak(active.message)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                    style={{ background: `linear-gradient(135deg, ${active.color}, ${active.color}aa)` }}
                  >
                    <Volume2 className="w-4 h-4" />
                    Speak Again
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="text-4xl mb-3 floating">🆘</div>
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                    Tap an emergency button to activate sign + speech
                  </p>
                </div>
              )}
            </div>

            {/* Emergency Contacts */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Phone className="w-4 h-4 text-emerald-400" />
                Emergency Numbers (India)
              </h3>
              <div className="space-y-2">
                {[
                  { service: "Police",      number: "100",  color: "#6366f1" },
                  { service: "Fire",        number: "101",  color: "#f97316" },
                  { service: "Ambulance",   number: "102",  color: "#10b981" },
                  { service: "Emergency",   number: "112",  color: "#ef4444" },
                  { service: "Women Help",  number: "1091", color: "#ec4899" },
                ].map((c) => (
                  <div
                    key={c.service}
                    className="flex items-center justify-between p-2.5 rounded-xl"
                    style={{ background: "var(--glass-bg)" }}
                  >
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>{c.service}</span>
                    <span className="text-sm font-bold" style={{ color: c.color }}>{c.number}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
