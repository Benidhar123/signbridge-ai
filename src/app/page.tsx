"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Topbar from "@/components/Topbar";
import SignDisplay from "@/components/SignDisplay";
import { ISL_DICTIONARY, SIGN_SEQUENCE_DEMO } from "@/lib/islSigns";
import {
  Hand, Mic, Type, BookOpen, Search, AlertTriangle,
  BarChart2, Trophy, Cpu, Volume2, Radio, Globe,
  ArrowRight, Zap, Shield, Users, TrendingUp,
  CheckCircle, Award, Target
} from "lucide-react";

const stats = [
  { label: "Signs Learned",    value: "247",   icon: Hand,        color: "#6366f1" },
  { label: "Accuracy Rate",    value: "94.2%", icon: Target,      color: "#10b981" },
  { label: "Practice Hours",   value: "38h",   icon: TrendingUp,  color: "#f59e0b" },
  { label: "Achievement Badges",value: "12",   icon: Award,       color: "#ef4444" },
];

const features = [
  {
    href: "/recognize",
    icon: Cpu,
    title: "Sign Recognition",
    description: "Real-time AI hand landmark detection converts your signs to text instantly.",
    color: "#6366f1",
    badge: "ISL Ready",
  },
  {
    href: "/speech-to-sign",
    icon: Mic,
    title: "Speech to Sign",
    description: "Watson STT + 3D avatar animates signs from live speech in real time.",
    color: "#0f62fe",
    badge: "IBM Watson",
  },
  {
    href: "/text-to-sign",
    icon: Type,
    title: "Text to Sign",
    description: "Type any sentence and watch a smooth animated avatar perform the signs.",
    color: "#8a3ffc",
    badge: "IBM Granite",
  },
  {
    href: "/academy",
    icon: BookOpen,
    title: "AI Academy",
    description: "Personalized lessons from beginner alphabets to advanced professional vocabulary.",
    color: "#10b981",
    badge: "Watsonx AI",
  },
  {
    href: "/live",
    icon: Radio,
    title: "Live Mode",
    description: "Two-way real-time communication between deaf and hearing individuals.",
    color: "#f59e0b",
    badge: "Live",
  },
  {
    href: "/emergency",
    icon: AlertTriangle,
    title: "Emergency",
    description: "One-tap emergency communication with sign animation and speech output.",
    color: "#ef4444",
    badge: "Critical",
  },
  {
    href: "/dictionary",
    icon: Search,
    title: "AI Dictionary",
    description: "Search any word for meaning, animated sign, finger placement and examples.",
    color: "#06b6d4",
    badge: "Full Database",
  },
  {
    href: "/ocr",
    icon: Globe,
    title: "OCR Camera",
    description: "Point at books, menus, prescriptions — AI converts text to signs and speech.",
    color: "#8b5cf6",
    badge: "Computer Vision",
  },
];

const ibmTech = [
  { name: "IBM Granite",         role: "Translation & Conversational AI",   color: "#0f62fe" },
  { name: "Watson Speech to Text",role: "Live speech recognition",           color: "#8a3ffc" },
  { name: "Watson Text to Speech",role: "Spoken output generation",          color: "#009d9a" },
  { name: "Watsonx.ai",          role: "Personalized tutoring & scoring",    color: "#1192e8" },
  { name: "Watsonx Assistant",   role: "Conversational support chatbot",     color: "#0f62fe" },
  { name: "IBM App ID",          role: "Authentication & user management",   color: "#8a3ffc" },
];

const recentActivity = [
  { action: "Completed Lesson", detail: "Basic Greetings",   xp: "+50 XP",  time: "2m ago",  icon: BookOpen },
  { action: "Practice Session",  detail: "Fingerspelling A-Z",xp: "+30 XP",  time: "1h ago",  icon: Hand },
  { action: "Quiz Passed",       detail: "Numbers 1-20",      xp: "+100 XP", time: "3h ago",  icon: CheckCircle },
  { action: "Achievement",       detail: "7-Day Streak!",     xp: "+200 XP", time: "1d ago",  icon: Award },
];

export default function HomePage() {
  const [currentTime, setCurrentTime] = useState("");
  const [activeSignIndex, setActiveSignIndex] = useState(0);

  useEffect(() => {
    setCurrentTime(new Date().toLocaleTimeString());
    const t = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveSignIndex((i) => (i + 1) % SIGN_SEQUENCE_DEMO.length), 2800);
    return () => clearInterval(t);
  }, []);

  const activeKey = SIGN_SEQUENCE_DEMO[activeSignIndex];
  const activeSign = ISL_DICTIONARY[activeKey];

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="SignBridge AI" subtitle="Breaking Communication Barriers with IBM AI" />

      <div className="p-6 space-y-8 max-w-7xl mx-auto">

        {/* Hero Banner */}
        <div
          className="relative rounded-2xl overflow-hidden p-8 md:p-12 animated-border"
          style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(139,92,246,0.15) 50%, rgba(6,182,212,0.1) 100%)", border: "1px solid rgba(99,102,241,0.3)" }}
        >
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="badge mb-4" style={{ background: "rgba(99,102,241,0.2)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.4)" }}>
                IBM Hackathon 2026 · SignBridge AI
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                <span className="gradient-text">Breaking Communication</span>
                <br />
                <span style={{ color: "var(--text-primary)" }}>Barriers with AI</span>
              </h1>
              <p className="text-base max-w-lg mb-6" style={{ color: "var(--text-muted)" }}>
                An AI-powered accessibility ecosystem enabling seamless communication between deaf, hard-of-hearing, and hearing individuals using IBM Watson, Granite, and Watsonx technologies.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/recognize"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                >
                  <Zap className="w-4 h-4" />
                  Start Recognizing Signs
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/academy"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all hover:bg-white/10"
                  style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-primary)" }}
                >
                  <BookOpen className="w-4 h-4" />
                  Start Learning
                </Link>
              </div>
            </div>

            {/* Live sign demo — real ISL handshapes */}
            <div className="flex-shrink-0">
              <div
                className="rounded-2xl p-5 glass-card glow-purple"
                style={{ minWidth: 200, minHeight: 200 }}
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-center mb-3" style={{ color: "var(--text-muted)" }}>
                  Live Sign Demo
                </p>
                {activeSign && (
                  <SignDisplay sign={activeSign} size={96} animate showLabel showSteps={false} />
                )}
                {/* Dot indicators */}
                <div className="flex gap-1 justify-center mt-3">
                  {SIGN_SEQUENCE_DEMO.map((_, i) => (
                    <div
                      key={i}
                      className="rounded-full transition-all"
                      style={{
                        width: i === activeSignIndex ? 16 : 6,
                        height: 6,
                        background: i === activeSignIndex ? "#6366f1" : "rgba(255,255,255,0.2)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #6366f1, transparent)", transform: "translate(30%, -30%)" }} />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #06b6d4, transparent)", transform: "translate(-30%, 30%)" }} />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-card rounded-2xl p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-2xl font-bold mb-1" style={{ color: stat.color }}>{stat.value}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{stat.label}</p>
                  </div>
                  <div className="p-2 rounded-xl" style={{ background: `${stat.color}20` }}>
                    <Icon className="w-5 h-5" style={{ color: stat.color }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Grid */}
        <div>
          <h2 className="text-xl font-bold mb-5" style={{ color: "var(--text-primary)" }}>
            Platform Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Link
                  key={f.href}
                  href={f.href}
                  className="glass-card rounded-2xl p-5 hover:scale-[1.02] transition-all duration-200 group cursor-pointer"
                  style={{ border: `1px solid ${f.color}20` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2.5 rounded-xl" style={{ background: `${f.color}20` }}>
                      <Icon className="w-5 h-5" style={{ color: f.color }} />
                    </div>
                    <span className="badge" style={{ background: `${f.color}20`, color: f.color, border: `1px solid ${f.color}40` }}>
                      {f.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold mb-2 group-hover:text-indigo-400 transition-colors" style={{ color: "var(--text-primary)" }}>
                    {f.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {f.description}
                  </p>
                  <div className="flex items-center gap-1 mt-3 text-xs font-medium" style={{ color: f.color }}>
                    Open <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom row: Activity + IBM Tech */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Recent Activity */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>Recent Activity</h3>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>{currentTime}</span>
            </div>
            <div className="space-y-3">
              {recentActivity.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "var(--glass-bg)" }}>
                    <div className="p-2 rounded-lg" style={{ background: "rgba(99,102,241,0.15)" }}>
                      <Icon className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>{item.action}</p>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>{item.detail}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-emerald-400">{item.xp}</p>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>{item.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* IBM Tech Stack */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-5 h-5 ibm-gradient rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">i</span>
              </div>
              <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>IBM AI Technologies</h3>
            </div>
            <div className="space-y-3">
              {ibmTech.map((tech) => (
                <div key={tech.name} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "var(--glass-bg)" }}>
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: tech.color }} />
                  <div className="flex-1">
                    <p className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>{tech.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{tech.role}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-emerald-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-ring" />
                    Active
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick access */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { href: "/gamification", icon: Trophy,       label: "Leaderboard",   color: "#f59e0b" },
            { href: "/analytics",    icon: BarChart2,    label: "My Analytics",  color: "#06b6d4" },
            { href: "/teacher",      icon: Users,        label: "Teacher View",  color: "#8b5cf6" },
            { href: "/accessibility",icon: Shield,       label: "Accessibility", color: "#10b981" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="glass-card rounded-2xl p-4 flex items-center gap-3 hover:scale-[1.02] transition-all"
                style={{ border: `1px solid ${item.color}20` }}
              >
                <div className="p-2 rounded-xl" style={{ background: `${item.color}20` }}>
                  <Icon className="w-4 h-4" style={{ color: item.color }} />
                </div>
                <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-auto" style={{ color: "var(--text-muted)" }} />
              </Link>
            );
          })}
        </div>

      </div>
    </div>
  );
}
