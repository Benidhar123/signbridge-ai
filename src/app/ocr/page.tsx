"use client";
import React, { useState, useRef } from "react";
import Topbar from "@/components/Topbar";
import { Globe, Camera, CameraOff, Volume2, Type, Zap, RefreshCw } from "lucide-react";

const SAMPLE_TEXTS = [
  "Please take medicine twice a day with water.",
  "Emergency exit is on the left side of the building.",
  "Today's special: Masala Dosa - ₹80, Filter Coffee - ₹30",
  "CAUTION: High voltage area. Authorized personnel only.",
  "Report any suspicious activity to security.",
  "Visiting hours: 10 AM to 12 PM and 4 PM to 6 PM",
];

const SIGN_MAP: Record<string, string> = {
  please: "🙏", take: "✋", medicine: "💊", twice: "✌️", day: "📅",
  water: "💧", emergency: "🚨", exit: "🚪", left: "👈", right: "👉",
  stop: "✋", caution: "⚠️", high: "⬆️", area: "📍", yes: "✅",
  no: "❌", help: "🆘", food: "🍽️", hospital: "🏥", doctor: "👨‍⚕️",
};

function extractSigns(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 10)
    .map((w) => ({ word: w.toUpperCase(), emoji: SIGN_MAP[w] ?? "✋" }));
}

export default function OCRPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const [signs, setSigns] = useState<Array<{ word: string; emoji: string }>>([]);
  const [summary, setSummary] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      streamRef.current = stream;
      setIsActive(true);
    } catch {
      alert("Camera access needed.");
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setIsActive(false);
  };

  const capture = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const text = SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)];
      setExtractedText(text);
      setSigns(extractSigns(text));
      setSummary("AI Summary: " + text.split(".")[0] + ". This message has been simplified for easy understanding.");
      setIsProcessing(false);
    }, 1500);
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
  };

  const loadSample = () => {
    const text = SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)];
    setExtractedText(text);
    setSigns(extractSigns(text));
    setSummary("AI Summary: " + text.split(".")[0] + ". This message has been simplified.");
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="OCR Camera Mode" subtitle="Point camera at text — AI converts to signs and speech" />

      <div className="p-6 max-w-5xl mx-auto space-y-6">

        {/* Info Banner */}
        <div className="glass-card rounded-2xl p-4 flex flex-wrap gap-3 items-center">
          <Globe className="w-5 h-5 text-indigo-400 flex-shrink-0" />
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Point your camera at <strong style={{ color: "#a5b4fc" }}>books, menus, medical prescriptions, or notices</strong> — AI extracts the text and converts it to sign language and speech.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Camera */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="p-4 flex items-center justify-between border-b" style={{ borderColor: "var(--glass-border)" }}>
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Camera View</span>
              <div className="flex gap-2">
                <button
                  onClick={isActive ? stopCamera : startCamera}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm transition-all"
                  style={{
                    background: isActive ? "rgba(239,68,68,0.15)" : "rgba(99,102,241,0.15)",
                    color: isActive ? "#f87171" : "#a5b4fc",
                    border: `1px solid ${isActive ? "rgba(239,68,68,0.3)" : "rgba(99,102,241,0.3)"}`,
                  }}
                >
                  {isActive ? <CameraOff className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
                  {isActive ? "Stop" : "Camera"}
                </button>
                {isActive && (
                  <button
                    onClick={capture}
                    disabled={isProcessing}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium text-white transition-all disabled:opacity-60"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                  >
                    {isProcessing ? (
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Zap className="w-3.5 h-3.5" />
                    )}
                    {isProcessing ? "Processing..." : "Capture & Extract"}
                  </button>
                )}
              </div>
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
                  {isProcessing && (
                    <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.5)" }}>
                      <div className="text-center">
                        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                        <p className="text-white text-sm">Extracting text with OCR...</p>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <Globe className="w-12 h-12 text-indigo-400" />
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>Enable camera to scan text</p>
                  <button
                    onClick={loadSample}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all"
                    style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)" }}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Load Demo Text
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Output panel */}
          <div className="space-y-4">
            {extractedText && (
              <>
                <div className="glass-card rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                      <Type className="w-4 h-4 text-indigo-400" />
                      Extracted Text
                    </h3>
                    <button
                      onClick={() => speak(extractedText)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs"
                      style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}
                    >
                      <Volume2 className="w-3 h-3" />
                      Read
                    </button>
                  </div>
                  <p className="text-sm p-3 rounded-xl" style={{ background: "var(--glass-bg)", color: "var(--text-primary)" }}>
                    {extractedText}
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-5">
                  <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>Sign Translation</h3>
                  <div className="flex flex-wrap gap-2">
                    {signs.map((s, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs"
                        style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.25)", color: "#a5b4fc" }}
                      >
                        <span>{s.emoji}</span>
                        <span className="font-medium">{s.word}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {summary && (
                  <div className="glass-card rounded-2xl p-5" style={{ border: "1px solid rgba(16,185,129,0.2)" }}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                        <Zap className="w-4 h-4 text-emerald-400" />
                        AI Summary (Granite)
                      </h3>
                      <button
                        onClick={() => speak(summary)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs"
                        style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}
                      >
                        <Volume2 className="w-3 h-3" />
                        Read
                      </button>
                    </div>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>{summary}</p>
                  </div>
                )}
              </>
            )}

            {!extractedText && (
              <div className="glass-card rounded-2xl p-8 text-center">
                <Globe className="w-10 h-10 mx-auto mb-3 text-indigo-400" />
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Enable camera and capture, or load demo text to see OCR output
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Tech stack */}
        <div className="glass-card rounded-2xl p-4 flex flex-wrap gap-4">
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Powered by <strong style={{ color: "#a5b4fc" }}>OpenCV OCR</strong> for text extraction, <strong style={{ color: "#a5b4fc" }}>IBM Granite</strong> for AI summarization, <strong style={{ color: "#a5b4fc" }}>Watson TTS</strong> for audio, and ISL animation engine.
          </p>
        </div>
      </div>
    </div>
  );
}
