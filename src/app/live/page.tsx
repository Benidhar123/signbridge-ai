"use client";
import React, { useState, useRef, useEffect } from "react";
import Topbar from "@/components/Topbar";
import { Radio, Mic, MicOff, Camera, CameraOff, Volume2, ArrowDown, Zap, RefreshCw } from "lucide-react";

const CONVERSATION = [
  { role: "deaf",    text: "HELLO HOW ARE YOU",    sign: "👋🤔👉",   time: "10:01 AM" },
  { role: "hearing", text: "I am fine, thank you!", sign: "😊🙏",    time: "10:01 AM" },
  { role: "deaf",    text: "NEED HELP WITH FORM",   sign: "🆘📝",     time: "10:02 AM" },
  { role: "hearing", text: "Sure, I can help you.", sign: "✅🤝",     time: "10:02 AM" },
];

export default function LiveModePage() {
  const [messages, setMessages] = useState(CONVERSATION);
  const [deafInput, setDeafInput] = useState("");
  const [hearingInput, setHearingInput] = useState("");
  const [deafCam, setDeafCam] = useState(false);
  const [hearingMic, setHearingMic] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendDeaf = () => {
    if (!deafInput.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: "deaf", text: deafInput.toUpperCase(), sign: "✋", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
    ]);
    setDeafInput("");
    // Auto respond
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "hearing", text: "I understand. Thank you for communicating!", sign: "✅", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
      ]);
    }, 1500);
  };

  const sendHearing = () => {
    if (!hearingInput.trim()) return;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(hearingInput));
    }
    setMessages((prev) => [
      ...prev,
      { role: "hearing", text: hearingInput, sign: "🤟", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
    ]);
    setHearingInput("");
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="Live Communication Mode" subtitle="Real-time bidirectional deaf ↔ hearing communication" />

      <div className="p-6 max-w-6xl mx-auto space-y-5">

        {/* Status Bar */}
        <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? "bg-emerald-400 pulse-ring" : "bg-red-400"}`} />
            <span className="text-sm font-medium" style={{ color: isConnected ? "#34d399" : "#f87171" }}>
              {isConnected ? "Session Active" : "Disconnected"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
            <Radio className="w-3.5 h-3.5 text-indigo-400" />
            Real-time AI Translation · IBM Watson STT/TTS · IBM Granite NLP
          </div>
          <button
            onClick={() => setIsConnected(!isConnected)}
            className="ml-auto text-xs px-3 py-1.5 rounded-xl transition-all"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-muted)" }}
          >
            {isConnected ? "End Session" : "Reconnect"}
          </button>
        </div>

        {/* Flow Diagram */}
        <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-center gap-3 text-xs">
          {[
            { label: "Deaf User",      color: "#6366f1", icon: "🤟" },
            { label: "Signs",          color: "#94a3b8", arrow: true },
            { label: "AI Recognition", color: "#8b5cf6", icon: "🧠" },
            { label: "Text",           color: "#94a3b8", arrow: true },
            { label: "Speech",         color: "#10b981", icon: "🔊" },
            { label: "Hearing User",   color: "#06b6d4", icon: "👂" },
          ].map((item, i) =>
            item.arrow ? (
              <ArrowDown key={i} className="w-4 h-4 -rotate-90" style={{ color: item.color }} />
            ) : (
              <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40`, color: item.color }}>
                <span>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </div>
            )
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Deaf User Side */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div
              className="p-4 flex items-center justify-between border-b"
              style={{ borderColor: "var(--glass-border)", background: "rgba(99,102,241,0.08)" }}
            >
              <div className="flex items-center gap-2">
                <span>🤟</span>
                <span className="text-sm font-semibold" style={{ color: "#a5b4fc" }}>Deaf User</span>
              </div>
              <button
                onClick={() => setDeafCam(!deafCam)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs transition-all"
                style={{
                  background: deafCam ? "rgba(239,68,68,0.15)" : "rgba(99,102,241,0.15)",
                  color: deafCam ? "#f87171" : "#a5b4fc",
                  border: `1px solid ${deafCam ? "rgba(239,68,68,0.3)" : "rgba(99,102,241,0.3)"}`,
                }}
              >
                {deafCam ? <CameraOff className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
                {deafCam ? "Stop Camera" : "Start Camera"}
              </button>
            </div>

            {/* Camera Area */}
            <div className="h-36 relative flex items-center justify-center" style={{ background: "rgba(0,0,0,0.3)" }}>
              {deafCam ? (
                <div className="text-center">
                  <div className="text-4xl mb-1 floating">🤟</div>
                  <p className="text-xs text-indigo-400">AI Detecting Signs...</p>
                </div>
              ) : (
                <div className="text-center">
                  <Camera className="w-8 h-8 mx-auto mb-1" style={{ color: "var(--text-muted)" }} />
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Enable camera for sign detection</p>
                </div>
              )}
              {deafCam && <div className="webcam-overlay" />}
            </div>

            <div className="p-4">
              <div className="flex gap-2">
                <input
                  value={deafInput}
                  onChange={(e) => setDeafInput(e.target.value)}
                  placeholder="Type signs or words..."
                  className="flex-1 px-3 py-2 rounded-xl text-sm bg-transparent outline-none"
                  style={{ border: "1px solid var(--glass-border)", color: "var(--text-primary)" }}
                  onKeyDown={(e) => e.key === "Enter" && sendDeaf()}
                />
                <button
                  onClick={sendDeaf}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-white"
                  style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                >
                  Send
                </button>
              </div>
            </div>
          </div>

          {/* Hearing User Side */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div
              className="p-4 flex items-center justify-between border-b"
              style={{ borderColor: "var(--glass-border)", background: "rgba(16,185,129,0.08)" }}
            >
              <div className="flex items-center gap-2">
                <span>👂</span>
                <span className="text-sm font-semibold" style={{ color: "#34d399" }}>Hearing User</span>
              </div>
              <button
                onClick={() => setHearingMic(!hearingMic)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs transition-all"
                style={{
                  background: hearingMic ? "rgba(239,68,68,0.15)" : "rgba(16,185,129,0.15)",
                  color: hearingMic ? "#f87171" : "#34d399",
                  border: `1px solid ${hearingMic ? "rgba(239,68,68,0.3)" : "rgba(16,185,129,0.3)"}`,
                }}
              >
                {hearingMic ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                {hearingMic ? "Stop Mic" : "Start Mic"}
              </button>
            </div>

            {/* Sign Output */}
            <div className="h-36 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.3)" }}>
              <div className="text-center">
                <div className="text-4xl mb-1 floating">
                  {messages[messages.length - 1]?.role === "deaf" ? "🤟" : "💬"}
                </div>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {messages[messages.length - 1]?.role === "deaf"
                    ? "Converting signs to speech..."
                    : "Sign animation shown here"}
                </p>
              </div>
            </div>

            <div className="p-4">
              <div className="flex gap-2">
                <input
                  value={hearingInput}
                  onChange={(e) => setHearingInput(e.target.value)}
                  placeholder="Type your response..."
                  className="flex-1 px-3 py-2 rounded-xl text-sm bg-transparent outline-none"
                  style={{ border: "1px solid var(--glass-border)", color: "var(--text-primary)" }}
                  onKeyDown={(e) => e.key === "Enter" && sendHearing()}
                />
                <button
                  onClick={sendHearing}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-white"
                  style={{ background: "linear-gradient(135deg, #10b981, #059669)" }}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Conversation History */}
        <div className="glass-card rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Conversation Log</h3>
          <div className="space-y-3 max-h-72 overflow-y-auto">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 ${msg.role === "hearing" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                  style={{ background: msg.role === "deaf" ? "rgba(99,102,241,0.2)" : "rgba(16,185,129,0.2)" }}
                >
                  {msg.role === "deaf" ? "🤟" : "👂"}
                </div>
                <div className={msg.role === "hearing" ? "items-end" : "items-start"} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div
                    className="max-w-xs px-4 py-2.5 rounded-2xl text-sm"
                    style={{
                      background: msg.role === "deaf" ? "rgba(99,102,241,0.15)" : "rgba(16,185,129,0.15)",
                      border: `1px solid ${msg.role === "deaf" ? "rgba(99,102,241,0.3)" : "rgba(16,185,129,0.3)"}`,
                      color: "var(--text-primary)",
                    }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base">{msg.sign}</span>
                    </div>
                    {msg.text}
                  </div>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>{msg.time}</span>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
        </div>

      </div>
    </div>
  );
}
