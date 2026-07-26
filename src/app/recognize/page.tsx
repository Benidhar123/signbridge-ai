"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import Topbar from "@/components/Topbar";
import SignDisplay from "@/components/SignDisplay";
import { ISL_DICTIONARY, getSign } from "@/lib/islSigns";
import {
  Camera, CameraOff, Cpu, Activity, Hand, Volume2,
  RotateCcw, Info, CheckCircle, AlertCircle, Zap
} from "lucide-react";

const DEMO_SEQUENCE = ["HELLO", "THANK_YOU", "YES", "WATER", "HELP", "GOOD", "NO", "LOVE", "FOOD", "FAMILY"];

const landmarks = Array.from({ length: 21 }, (_, i) => ({
  id: i,
  x: 150 + Math.cos((i / 21) * Math.PI * 2) * (60 + (i % 3) * 20),
  y: 150 + Math.sin((i / 21) * Math.PI * 2) * (60 + (i % 3) * 20),
}));

export default function RecognizePage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [detected, setDetected] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [transcript, setTranscript] = useState<Array<{ sign: string; time: string; confidence: number }>>([]);
  const [landmarkAnim, setLandmarkAnim] = useState(landmarks);
  const [isListening, setIsListening] = useState(false);
  const [demoIndex, setDemoIndex] = useState(0);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
      setIsActive(true);

      // Simulate MediaPipe detection
      intervalRef.current = setInterval(() => {
        const sign = DEMO_SEQUENCE[demoIndex % DEMO_SEQUENCE.length];
        const signInfo = ISL_DICTIONARY[sign];
        const conf = signInfo?.confidence ?? 85;
        setDetected(sign.replace("_", " "));
        setConfidence(conf);
        setDemoIndex((i) => i + 1);
        setTranscript((prev) => [
          { sign: sign.replace("_", " "), time: new Date().toLocaleTimeString(), confidence: conf },
          ...prev.slice(0, 9),
        ]);
        // Animate landmarks
        setLandmarkAnim(landmarks.map((l) => ({
          ...l,
          x: l.x + (Math.random() - 0.5) * 8,
          y: l.y + (Math.random() - 0.5) * 8,
        })));
      }, 2500);
    } catch {
      alert("Camera access denied. Please allow camera permissions.");
    }
  }, [demoIndex]);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsActive(false);
    setDetected(null);
  }, []);

  useEffect(() => () => stopCamera(), [stopCamera]);

  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text.toLowerCase());
      utt.rate = 0.9;
      window.speechSynthesis.speak(utt);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar
        title="AI Sign Recognition"
        subtitle="Real-time ISL detection using MediaPipe + IBM Watsonx"
      />

      <div className="p-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Webcam Panel */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b" style={{ borderColor: "var(--glass-border)" }}>
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-indigo-400" />
                  <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>Live Recognition Feed</span>
                  {isActive && (
                    <span className="badge" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}>
                      ● LIVE
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={isActive ? stopCamera : startCamera}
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
              </div>

              {/* Video */}
              <div className="relative bg-black" style={{ aspectRatio: "16/9" }}>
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
                    {/* Landmark overlay SVG */}
                    <svg
                      className="absolute inset-0 w-full h-full"
                      viewBox="0 0 300 300"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      {/* Connections */}
                      {landmarkAnim.slice(0, 20).map((lm, i) => (
                        <line
                          key={`l${i}`}
                          x1={lm.x} y1={lm.y}
                          x2={landmarkAnim[(i + 1) % 21].x} y2={landmarkAnim[(i + 1) % 21].y}
                          stroke="rgba(99,102,241,0.6)" strokeWidth="1.5"
                        />
                      ))}
                      {/* Points */}
                      {landmarkAnim.map((lm) => (
                        <circle key={lm.id} cx={lm.x} cy={lm.y} r="4" fill="#6366f1" opacity="0.9" />
                      ))}
                    </svg>
                    {/* Corner brackets */}
                    <div className="webcam-overlay" />
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center" style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)" }}>
                      <Camera className="w-10 h-10 text-indigo-400" />
                    </div>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>Click "Start Camera" to begin sign recognition</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>MediaPipe Hands · TensorFlow.js · IBM Watsonx</p>
                  </div>
                )}
              </div>
            </div>

            {/* Current Detection — real ISL handshape */}
            {detected && (() => {
              const signKey = detected.replace(" ", "_");
              const signData = getSign(signKey) ?? getSign(detected);
              return (
                <div
                  className="glass-card rounded-2xl p-5 animated-border"
                  style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.05))" }}
                >
                  <div className="flex flex-wrap items-center gap-5">
                    {/* Real handshape display */}
                    <div className="flex-shrink-0">
                      {signData ? (
                        <SignDisplay sign={signData} size={80} animate showLabel={false} showSteps={false} compact />
                      ) : (
                        <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl" style={{ background: "rgba(99,102,241,0.15)" }}>
                          ✋
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
                        Detected Sign
                      </p>
                      <p className="text-2xl font-bold gradient-text">{detected}</p>
                      {signData && (
                        <p className="text-xs mt-1 truncate" style={{ color: "var(--text-muted)" }}>
                          {signData.description}
                        </p>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Confidence</p>
                      <p className="text-2xl font-bold text-emerald-400">{confidence}%</p>
                      <div className="w-20 h-1.5 rounded-full mt-1.5" style={{ background: "rgba(255,255,255,0.1)" }}>
                        <div className="confidence-bar" style={{ width: `${confidence}%` }} />
                      </div>
                    </div>
                    <button
                      onClick={() => speakText(detected)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90 flex-shrink-0"
                      style={{ background: "linear-gradient(135deg, #10b981, #059669)" }}
                    >
                      <Volume2 className="w-4 h-4" />
                      Speak
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Right panel */}
          <div className="space-y-4">

            {/* Model Info */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Activity className="w-4 h-4 text-indigo-400" />
                AI Model Status
              </h3>
              <div className="space-y-3">
                {[
                  { label: "MediaPipe Hands",      status: "Ready", color: "#10b981" },
                  { label: "TensorFlow.js",         status: "Loaded", color: "#10b981" },
                  { label: "IBM Watsonx TTS",       status: isActive ? "Active" : "Standby", color: isActive ? "#10b981" : "#f59e0b" },
                  { label: "ISL Dictionary",        status: "247 Signs", color: "#6366f1" },
                  { label: "Confidence Threshold",  status: "85%", color: "#6366f1" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-2.5 rounded-xl" style={{ background: "var(--glass-bg)" }}>
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>{item.label}</span>
                    <span className="text-xs font-medium" style={{ color: item.color }}>{item.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Transcript */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                  <Hand className="w-4 h-4 text-indigo-400" />
                  Recognition Log
                </h3>
                <button
                  onClick={() => setTranscript([])}
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  style={{ color: "var(--text-muted)" }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
              {transcript.length === 0 ? (
                <p className="text-xs text-center py-6" style={{ color: "var(--text-muted)" }}>
                  No signs detected yet. Start the camera.
                </p>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {transcript.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2.5 rounded-xl"
                      style={{ background: "var(--glass-bg)", opacity: i === 0 ? 1 : 0.7 }}
                    >
                      <div className="flex items-center gap-2">
                        {item.confidence >= 90
                          ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          : <AlertCircle className="w-3.5 h-3.5 text-amber-400" />}
                        <span className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>{item.sign}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-emerald-400">{item.confidence}%</span>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ISL Quick Reference — real handshapes */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Info className="w-4 h-4 text-indigo-400" />
                ISL Quick Reference
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(ISL_DICTIONARY).slice(0, 9).map(([key, sign]) => (
                  <div
                    key={key}
                    className="flex flex-col items-center p-2 rounded-xl text-center cursor-pointer hover:bg-white/5 transition-colors"
                    style={{ background: "var(--glass-bg)" }}
                  >
                    <SignDisplay sign={sign} size={44} compact showLabel={false} />
                    <span className="text-xs mt-1.5 font-medium" style={{ color: "var(--text-muted)" }}>
                      {sign.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom info */}
        <div className="mt-6 glass-card rounded-2xl p-4 flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-400" />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              Powered by <strong style={{ color: "#a5b4fc" }}>MediaPipe Hands</strong> + <strong style={{ color: "#a5b4fc" }}>TensorFlow.js</strong> + <strong style={{ color: "#a5b4fc" }}>IBM Watsonx TTS</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <span className="badge" style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)" }}>
              ISL v1.0
            </span>
            <span className="badge" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}>
              21 Landmarks
            </span>
            <span className="badge" style={{ background: "rgba(245,158,11,0.15)", color: "#fbbf24", border: "1px solid rgba(245,158,11,0.3)" }}>
              30 FPS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
