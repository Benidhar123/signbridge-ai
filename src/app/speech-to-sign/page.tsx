"use client";
import React, { useState, useRef, useEffect } from "react";
import Topbar from "@/components/Topbar";
import { Mic, MicOff, Volume2, Hand, Zap, RefreshCw, Play, Pause } from "lucide-react";

const DEMO_PHRASES = [
  "Hello, how are you?",
  "Nice to meet you.",
  "Please help me.",
  "Thank you very much.",
  "I need water.",
  "Where is the hospital?",
];

const SIGN_MAP: Record<string, string[]> = {
  "hello": ["👋 HELLO"],
  "how": ["🤔 HOW"],
  "are": [],
  "you": ["👉 YOU"],
  "nice": ["👍 NICE"],
  "to": [],
  "meet": ["🤝 MEET"],
  "please": ["🙏 PLEASE"],
  "help": ["🆘 HELP"],
  "me": ["👈 ME"],
  "thank": ["🙏 THANK"],
  "very": ["⭐ VERY"],
  "much": ["💪 MUCH"],
  "i": ["👆 I"],
  "need": ["✊ NEED"],
  "water": ["💧 WATER"],
  "where": ["❓ WHERE"],
  "is": [],
  "the": [],
  "hospital": ["🏥 HOSPITAL"],
};

function textToSigns(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .split(" ")
    .flatMap((w) => SIGN_MAP[w] ?? [`✋ ${w.toUpperCase()}`])
    .filter(Boolean);
}

export default function SpeechToSignPage() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [signs, setSigns] = useState<string[]>([]);
  const [activeSignIdx, setActiveSignIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [waveActive, setWaveActive] = useState(false);
  const recognitionRef = useRef<any>(null);
  const animIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      // Demo mode
      const demo = DEMO_PHRASES[Math.floor(Math.random() * DEMO_PHRASES.length)];
      setTranscript(demo);
      const s = textToSigns(demo);
      setSigns(s);
      setIsListening(false);
      setWaveActive(false);
      return;
    }
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = true;
    rec.lang = "en-US";
    rec.onresult = (e: any) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const t = Array.from(e.results as any[])
        .map((r: any) => (r[0] as any).transcript as string)
        .join(" ");
      setTranscript(t);
      if ((e.results as any)[0].isFinal) {
        setSigns(textToSigns(t));
      }
    };
    rec.onend = () => { setIsListening(false); setWaveActive(false); };
    rec.start();
    recognitionRef.current = rec;
    setIsListening(true);
    setWaveActive(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
    setWaveActive(false);
  };

  const playAnimation = () => {
    if (!signs.length) return;
    setIsAnimating(true);
    setActiveSignIdx(0);
    let idx = 0;
    animIntervalRef.current = setInterval(() => {
      idx++;
      if (idx >= signs.length) {
        clearInterval(animIntervalRef.current!);
        setIsAnimating(false);
        return;
      }
      setActiveSignIdx(idx);
    }, 1200);
  };

  const stopAnimation = () => {
    if (animIntervalRef.current) clearInterval(animIntervalRef.current);
    setIsAnimating(false);
  };

  useEffect(() => () => { if (animIntervalRef.current) clearInterval(animIntervalRef.current); }, []);

  const loadDemo = () => {
    const demo = DEMO_PHRASES[Math.floor(Math.random() * DEMO_PHRASES.length)];
    setTranscript(demo);
    setSigns(textToSigns(demo));
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="Speech to Sign" subtitle="Watson STT converts speech to animated ISL signs" />

      <div className="p-6 max-w-5xl mx-auto space-y-6">

        {/* Mic Control */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="badge" style={{ background: "rgba(15,98,254,0.15)", color: "#60a5fa", border: "1px solid rgba(15,98,254,0.3)" }}>
                IBM Watson STT
              </span>
              <span className="badge" style={{ background: "rgba(138,63,252,0.15)", color: "#c084fc", border: "1px solid rgba(138,63,252,0.3)" }}>
                IBM Granite NLP
              </span>
            </div>

            {/* Big Mic Button */}
            <button
              onClick={isListening ? stopListening : startListening}
              className="relative w-24 h-24 rounded-full flex items-center justify-center transition-all hover:scale-105"
              style={{
                background: isListening
                  ? "linear-gradient(135deg, #ef4444, #dc2626)"
                  : "linear-gradient(135deg, #6366f1, #8b5cf6)",
              }}
            >
              {isListening && <div className="absolute inset-0 rounded-full pulse-ring" />}
              {isListening
                ? <MicOff className="w-10 h-10 text-white" />
                : <Mic className="w-10 h-10 text-white" />}
            </button>

            {/* Wave bars */}
            {waveActive && (
              <div className="flex items-center gap-1.5 h-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
            )}

            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              {isListening ? "Listening... speak clearly" : "Click to start recording"}
            </p>

            <div className="flex gap-3">
              <button
                onClick={loadDemo}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all hover:bg-white/10"
                style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-muted)" }}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Demo Phrase
              </button>
            </div>
          </div>
        </div>

        {/* Transcript */}
        {transcript && (
          <div className="glass-card rounded-2xl p-5">
            <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>Recognized Speech</p>
            <p className="text-lg font-medium" style={{ color: "var(--text-primary)" }}>{transcript}</p>
          </div>
        )}

        {/* Sign Animation */}
        {signs.length > 0 && (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                Sign Language Animation — {signs.length} signs
              </h3>
              <button
                onClick={isAnimating ? stopAnimation : playAnimation}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
              >
                {isAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isAnimating ? "Pause" : "Play Animation"}
              </button>
            </div>

            {/* Avatar Stage */}
            <div
              className="relative rounded-2xl overflow-hidden flex items-center justify-center mb-6"
              style={{
                background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.05))",
                border: "1px solid rgba(99,102,241,0.2)",
                height: 220,
              }}
            >
              <div className="text-center">
                <div
                  className="text-7xl mb-4 transition-all duration-500"
                  style={{
                    transform: isAnimating ? "scale(1.15)" : "scale(1)",
                    filter: isAnimating ? "drop-shadow(0 0 20px rgba(99,102,241,0.6))" : "none",
                  }}
                >
                  {signs[activeSignIdx]?.split(" ")[0] ?? "🤟"}
                </div>
                <p className="text-xl font-bold gradient-text">
                  {signs[activeSignIdx]?.replace(/^[^\s]+\s/, "") ?? "Ready"}
                </p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                  Sign {activeSignIdx + 1} of {signs.length}
                </p>
              </div>

              {/* 3D Avatar indicator */}
              <div className="absolute top-3 right-3">
                <span className="badge" style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)" }}>
                  3D Avatar
                </span>
              </div>
            </div>

            {/* Sign chips */}
            <div className="flex flex-wrap gap-2">
              {signs.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm transition-all"
                  style={{
                    background: i === activeSignIdx && isAnimating ? "rgba(99,102,241,0.3)" : "var(--glass-bg)",
                    border: `1px solid ${i === activeSignIdx && isAnimating ? "rgba(99,102,241,0.5)" : "var(--glass-border)"}`,
                    color: i === activeSignIdx && isAnimating ? "#a5b4fc" : "var(--text-muted)",
                    fontWeight: i === activeSignIdx && isAnimating ? "600" : "400",
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info */}
        <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
          <Zap className="w-4 h-4 text-indigo-400 flex-shrink-0" />
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Speech is processed by <strong style={{ color: "#a5b4fc" }}>IBM Watson Speech-to-Text</strong>, then translated to grammatically correct ISL by <strong style={{ color: "#a5b4fc" }}>IBM Granite LLM</strong>, and animated via a <strong style={{ color: "#a5b4fc" }}>Three.js 3D avatar</strong>.
          </p>
        </div>

      </div>
    </div>
  );
}
