"use client";
import React, { useState, useRef } from "react";
import Topbar from "@/components/Topbar";
import { Type, Play, Pause, ChevronDown, RefreshCw, Volume2, Zap } from "lucide-react";

const SIGN_MAP: Record<string, string> = {
  hello: "👋", hi: "👋", good: "👍", morning: "🌅", evening: "🌆",
  thank: "🙏", you: "👉", please: "🤲", sorry: "😔", help: "🆘",
  yes: "✅", no: "❌", water: "💧", food: "🍽️", eat: "🍽️",
  hospital: "🏥", doctor: "👨‍⚕️", medicine: "💊", emergency: "🚨",
  love: "❤️", friend: "🤝", family: "👨‍👩‍👧", happy: "😊", sad: "😢",
  name: "🏷️", what: "❓", where: "📍", when: "🕐", how: "🤔",
  i: "👈", me: "👆", my: "✋", come: "👈", go: "👉",
  stop: "✋", wait: "⏸️", understand: "🧠", need: "✊", want: "🤚",
};

function getSigns(text: string): Array<{ word: string; emoji: string }> {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => ({ word: w.toUpperCase(), emoji: SIGN_MAP[w] ?? "✋" }));
}

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.5, 2];
const EXAMPLE_SENTENCES = [
  "Hello my name is John",
  "Please help me I need water",
  "Where is the hospital",
  "Thank you very much",
  "I am happy to meet you",
  "Good morning how are you",
];

export default function TextToSignPage() {
  const [text, setText] = useState("");
  const [signs, setSigns] = useState<Array<{ word: string; emoji: string }>>([]);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const generate = () => {
    if (!text.trim()) return;
    setSigns(getSigns(text));
    setActiveIdx(-1);
  };

  const play = () => {
    if (!signs.length) return;
    setIsPlaying(true);
    setActiveIdx(0);
    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx++;
      if (idx >= signs.length) {
        clearInterval(intervalRef.current!);
        setIsPlaying(false);
        setActiveIdx(-1);
        return;
      }
      setActiveIdx(idx);
    }, 1200 / speed);
  };

  const pause = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsPlaying(false);
  };

  const speak = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.rate = speed;
      window.speechSynthesis.speak(utt);
    }
  };

  const loadExample = () => {
    const s = EXAMPLE_SENTENCES[Math.floor(Math.random() * EXAMPLE_SENTENCES.length)];
    setText(s);
    setSigns(getSigns(s));
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="Text to Sign" subtitle="IBM Granite translates text to animated ISL" />

      <div className="p-6 max-w-5xl mx-auto space-y-6">

        {/* Input */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Type className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Enter Text</h3>
            <span className="badge ml-auto" style={{ background: "rgba(138,63,252,0.15)", color: "#c084fc", border: "1px solid rgba(138,63,252,0.3)" }}>
              IBM Granite
            </span>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type any sentence in English... (e.g. Hello, my name is Jane)"
            rows={3}
            className="w-full rounded-xl px-4 py-3 text-sm resize-none outline-none transition-all"
            style={{
              background: "var(--glass-bg)",
              border: "1px solid var(--glass-border)",
              color: "var(--text-primary)",
            }}
            onKeyDown={(e) => { if (e.key === "Enter" && e.ctrlKey) generate(); }}
          />

          <div className="flex flex-wrap items-center gap-3 mt-4">
            <button
              onClick={generate}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              <Zap className="w-4 h-4" />
              Generate Signs
            </button>
            <button
              onClick={loadExample}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all hover:bg-white/10"
              style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-muted)" }}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Example
            </button>

            {/* Speed Control */}
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>Speed:</span>
              <div className="flex gap-1">
                {SPEED_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpeed(s)}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
                    style={{
                      background: speed === s ? "rgba(99,102,241,0.3)" : "var(--glass-bg)",
                      color: speed === s ? "#a5b4fc" : "var(--text-muted)",
                      border: `1px solid ${speed === s ? "rgba(99,102,241,0.5)" : "var(--glass-border)"}`,
                    }}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Animation Stage */}
        {signs.length > 0 && (
          <>
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                  Sign Animation — {signs.length} signs
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={speak}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs transition-all"
                    style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Speak
                  </button>
                  <button
                    onClick={isPlaying ? pause : play}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlaying ? "Pause" : "Play"}
                  </button>
                </div>
              </div>

              {/* Main avatar */}
              <div
                className="rounded-2xl flex flex-col items-center justify-center mb-6"
                style={{
                  background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.04))",
                  border: "1px solid rgba(99,102,241,0.15)",
                  height: 240,
                }}
              >
                {activeIdx >= 0 ? (
                  <div className="text-center">
                    <div
                      className="text-8xl mb-3 transition-all duration-400"
                      style={{ transform: isPlaying ? "scale(1.2) rotate(-5deg)" : "scale(1)" }}
                    >
                      {signs[activeIdx]?.emoji}
                    </div>
                    <p className="text-2xl font-bold gradient-text">{signs[activeIdx]?.word}</p>
                    <div className="flex gap-1 justify-center mt-3">
                      {signs.map((_, i) => (
                        <div
                          key={i}
                          className="h-1 rounded-full transition-all"
                          style={{
                            width: i === activeIdx ? 20 : 6,
                            background: i === activeIdx ? "#6366f1" : "rgba(255,255,255,0.15)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="text-5xl mb-2">🤟</div>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>Press Play to begin animation</p>
                  </div>
                )}
              </div>

              {/* Sign sequence */}
              <div className="flex flex-wrap gap-2">
                {signs.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIdx(i)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm transition-all"
                    style={{
                      background: i === activeIdx ? "rgba(99,102,241,0.3)" : "var(--glass-bg)",
                      border: `1px solid ${i === activeIdx ? "rgba(99,102,241,0.5)" : "var(--glass-border)"}`,
                      color: i === activeIdx ? "#a5b4fc" : "var(--text-muted)",
                    }}
                  >
                    <span>{s.emoji}</span>
                    <span className="font-medium">{s.word}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Example sentences */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Try These Sentences</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {EXAMPLE_SENTENCES.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setText(s); setSigns(getSigns(s)); }}
                    className="text-left px-3 py-2.5 rounded-xl text-xs transition-all hover:bg-white/10"
                    style={{
                      background: "var(--glass-bg)",
                      border: "1px solid var(--glass-border)",
                      color: "var(--text-muted)",
                    }}
                  >
                    "{s}"
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
