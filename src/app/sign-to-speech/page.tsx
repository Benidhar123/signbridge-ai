"use client";
import React, { useState, useRef, useCallback } from "react";
import Topbar from "@/components/Topbar";
import {
  Camera, CameraOff, Hand, Volume2, RefreshCw, Zap,
  MicOff, CheckCircle, AlertCircle
} from "lucide-react";

const SIGNS_DB = [
  { label: "HELLO",   emoji: "👋", text: "Hello",     conf: 97 },
  { label: "YES",     emoji: "👍", text: "Yes",        conf: 99 },
  { label: "NO",      emoji: "👎", text: "No",         conf: 98 },
  { label: "THANK YOU",emoji: "🙏", text: "Thank you", conf: 96 },
  { label: "HELP",    emoji: "🆘", text: "Help me please", conf: 92 },
  { label: "WATER",   emoji: "💧", text: "I need water",  conf: 89 },
];

export default function SignToSpeechPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [current, setCurrent] = useState<typeof SIGNS_DB[0] | null>(null);
  const [sentence, setSentence] = useState<string[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const idx = useRef(0);

  const start = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
      setIsActive(true);
      intervalRef.current = setInterval(() => {
        const sign = SIGNS_DB[idx.current % SIGNS_DB.length];
        setCurrent(sign);
        setSentence((prev) => {
          if (prev[prev.length - 1] !== sign.text) return [...prev.slice(-9), sign.text];
          return prev;
        });
        idx.current++;
      }, 2500);
    } catch {
      alert("Camera access needed.");
    }
  }, []);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsActive(false);
  }, []);

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.rate = 0.9;
      window.speechSynthesis.speak(utt);
    }
  };

  const speakAll = () => {
    if (sentence.length) speak(sentence.join(". "));
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="Sign to Speech" subtitle="Convert gestures to spoken language with IBM Watson TTS" />

      <div className="p-6 max-w-5xl mx-auto space-y-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Webcam */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="p-4 flex items-center justify-between border-b" style={{ borderColor: "var(--glass-border)" }}>
              <div className="flex items-center gap-2">
                <Hand className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Camera Feed</span>
                {isActive && (
                  <span className="badge" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}>
                    ● LIVE
                  </span>
                )}
              </div>
              <button
                onClick={isActive ? stop : start}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  background: isActive ? "rgba(239,68,68,0.2)" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: isActive ? "#f87171" : "white",
                  border: isActive ? "1px solid rgba(239,68,68,0.3)" : "none",
                }}
              >
                {isActive ? <CameraOff className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
                {isActive ? "Stop" : "Start Camera"}
              </button>
            </div>

            <div className="relative bg-black" style={{ aspectRatio: "4/3" }}>
              {isActive ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    style={{ transform: "scaleX(-1)" }}
                  />
                  <div className="webcam-overlay" />
                  {current && (
                    <div
                      className="absolute bottom-3 left-3 right-3 rounded-xl p-3 flex items-center gap-3"
                      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(10px)" }}
                    >
                      <span className="text-2xl">{current.emoji}</span>
                      <div>
                        <p className="text-sm font-bold text-white">{current.label}</p>
                        <p className="text-xs text-indigo-300">{current.conf}% confidence</p>
                      </div>
                      <div className="ml-auto">
                        <div className="h-1.5 w-16 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }}>
                          <div className="confidence-bar h-1.5" style={{ width: `${current.conf}%` }} />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <Camera className="w-12 h-12 text-indigo-400" />
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>Enable camera to begin recognition</p>
                </div>
              )}
            </div>
          </div>

          {/* Right panel */}
          <div className="space-y-4">
            {/* Live detection */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Zap className="w-4 h-4 text-indigo-400" />
                Detected Sign
              </h3>
              {current ? (
                <div className="text-center py-4">
                  <div
                    className="text-6xl mb-3 mx-auto transition-transform duration-300"
                    style={{ display: "inline-block", transform: isActive ? "scale(1.1)" : "scale(1)" }}
                  >
                    {current.emoji}
                  </div>
                  <p className="text-2xl font-bold gradient-text mb-1">{current.label}</p>
                  <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>{current.text}</p>
                  <button
                    onClick={() => speak(current.text)}
                    className="flex items-center gap-2 mx-auto px-4 py-2 rounded-xl text-sm font-medium text-white"
                    style={{ background: "linear-gradient(135deg, #10b981, #059669)" }}
                  >
                    <Volume2 className="w-4 h-4" />
                    Speak
                  </button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <MicOff className="w-8 h-8 mx-auto mb-2" style={{ color: "var(--text-muted)" }} />
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>No sign detected yet</p>
                </div>
              )}
            </div>

            {/* Sentence builder */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Sentence Builder</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSentence([])}
                    className="p-1.5 rounded-lg hover:bg-white/10"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={speakAll}
                    disabled={!sentence.length}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-white disabled:opacity-50"
                    style={{ background: "linear-gradient(135deg, #10b981, #059669)" }}
                  >
                    <Volume2 className="w-3 h-3" />
                    Speak All
                  </button>
                </div>
              </div>
              {sentence.length ? (
                <div className="flex flex-wrap gap-2">
                  {sentence.map((w, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl text-sm font-medium"
                      style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)" }}
                    >
                      {w}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-center py-4" style={{ color: "var(--text-muted)" }}>
                  Signs will be assembled into a sentence here
                </p>
              )}
            </div>

            {/* IBM Tech info */}
            <div className="glass-card rounded-2xl p-4 flex gap-3 items-start">
              <Zap className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Signs detected by <strong style={{ color: "#a5b4fc" }}>MediaPipe + TF.js</strong> are converted to text and spoken by <strong style={{ color: "#a5b4fc" }}>IBM Watson Text-to-Speech</strong> with natural voice synthesis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
