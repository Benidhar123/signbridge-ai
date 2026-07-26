"use client";
import React, { useState } from "react";
import Topbar from "@/components/Topbar";
import {
  Trophy, Flame, Star, Zap, Award, Target, Users,
  TrendingUp, ChevronRight, Crown, Medal, Shield
} from "lucide-react";

const LEADERBOARD = [
  { rank: 1, name: "Priya S.",    xp: 8420, streak: 42, signs: 312, avatar: "P", badge: "🏆" },
  { rank: 2, name: "Arjun M.",    xp: 7960, streak: 38, signs: 290, avatar: "A", badge: "🥈" },
  { rank: 3, name: "Neha K.",     xp: 7340, streak: 31, signs: 275, avatar: "N", badge: "🥉" },
  { rank: 4, name: "Rohit P.",    xp: 6800, streak: 29, signs: 258, avatar: "R", badge: "⭐" },
  { rank: 5, name: "Sneha T.",    xp: 6200, streak: 24, signs: 241, avatar: "S", badge: "⭐" },
  { rank: 6, name: "Student User",xp: 1240, streak: 7,  signs: 247, avatar: "U", badge: "🔥", isYou: true },
];

const CHALLENGES = [
  { title: "Daily: Sign 10 New Words",         reward: "50 XP",  deadline: "Ends today",   progress: 7,  total: 10, color: "#6366f1" },
  { title: "Weekly: Complete Greetings Module",reward: "200 XP", deadline: "4 days left",  progress: 3,  total: 5,  color: "#10b981" },
  { title: "Monthly: 30-Day Streak",           reward: "500 XP", deadline: "23 days left", progress: 7,  total: 30, color: "#f59e0b" },
  { title: "Quiz: Numbers 1-20",               reward: "100 XP", deadline: "2 days left",  progress: 0,  total: 1,  color: "#8b5cf6" },
];

const BADGES = [
  { icon: "🏆", label: "First Sign",       desc: "Learned your first sign",           earned: true  },
  { icon: "🔥", label: "7-Day Streak",     desc: "7 consecutive days of practice",    earned: true  },
  { icon: "⭐", label: "Perfect Score",    desc: "Scored 100% on a quiz",             earned: true  },
  { icon: "📚", label: "Bookworm",         desc: "Completed 5 lessons",               earned: true  },
  { icon: "🎯", label: "Sharpshooter",     desc: "95%+ accuracy for 10 signs",        earned: false },
  { icon: "💎", label: "Diamond Learner",  desc: "Earned 5,000 XP",                   earned: false },
  { icon: "🌟", label: "Star Student",     desc: "Top 10 on leaderboard",             earned: false },
  { icon: "🎓", label: "Graduate",         desc: "Completed beginner curriculum",     earned: false },
  { icon: "🦾", label: "Unstoppable",      desc: "30-day learning streak",            earned: false },
];

const SKILL_LEVELS = [
  { skill: "Fingerspelling", level: 8,  max: 10, color: "#6366f1" },
  { skill: "Numbers",        level: 7,  max: 10, color: "#10b981" },
  { skill: "Greetings",      level: 9,  max: 10, color: "#f59e0b" },
  { skill: "Emotions",       level: 5,  max: 10, color: "#ef4444" },
  { skill: "Daily Life",     level: 4,  max: 10, color: "#8b5cf6" },
  { skill: "Healthcare",     level: 2,  max: 10, color: "#06b6d4" },
];

export default function GamificationPage() {
  const [activeTab, setActiveTab] = useState<"leaderboard" | "challenges" | "badges">("leaderboard");

  const xpTotal = 1240;
  const xpNextLevel = 1500;
  const level = 5;

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="Gamification" subtitle="XP, badges, leaderboards and daily challenges" />

      <div className="p-6 max-w-7xl mx-auto space-y-6">

        {/* Player Card */}
        <div
          className="rounded-2xl p-6 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.25) 0%, rgba(139,92,246,0.15) 100%)",
            border: "1px solid rgba(99,102,241,0.4)",
          }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl ibm-gradient flex items-center justify-center text-3xl font-bold text-white glow-purple">
                U
              </div>
              <div
                className="absolute -bottom-2 -right-2 w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ background: "#f59e0b", color: "white" }}
              >
                {level}
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Student User</h2>
              <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>Intermediate Learner · ISL Track</p>
              <div className="flex flex-wrap gap-4 mb-3">
                {[
                  { label: "XP",       value: xpTotal.toLocaleString(), icon: Zap,    color: "#6366f1" },
                  { label: "Streak",   value: "7 days",   icon: Flame,   color: "#ef4444" },
                  { label: "Signs",    value: "247",       icon: Target,  color: "#10b981" },
                  { label: "Rank",     value: "#6",        icon: Trophy,  color: "#f59e0b" },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5" style={{ color: s.color }} />
                      <span className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>{s.value}</span>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>{s.label}</span>
                    </div>
                  );
                })}
              </div>
              {/* XP Bar */}
              <div>
                <div className="flex justify-between text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
                  <span>Level {level}</span>
                  <span>{xpTotal} / {xpNextLevel} XP</span>
                  <span>Level {level + 1}</span>
                </div>
                <div className="h-3 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
                  <div className="xp-bar h-3" style={{ width: `${(xpTotal / xpNextLevel) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #f59e0b, transparent)", transform: "translate(20%, -20%)" }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left: Tabs */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex gap-2">
              {(["leaderboard","challenges","badges"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all"
                  style={{
                    background: activeTab === tab ? "rgba(99,102,241,0.25)" : "var(--glass-bg)",
                    border: `1px solid ${activeTab === tab ? "rgba(99,102,241,0.5)" : "var(--glass-border)"}`,
                    color: activeTab === tab ? "#a5b4fc" : "var(--text-muted)",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "leaderboard" && (
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="p-4 border-b flex items-center gap-2" style={{ borderColor: "var(--glass-border)" }}>
                  <Trophy className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Global Leaderboard</span>
                  <span className="badge ml-auto" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}>
                    Live
                  </span>
                </div>
                <div className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
                  {LEADERBOARD.map((p) => (
                    <div
                      key={p.rank}
                      className="flex items-center gap-4 p-4 transition-colors"
                      style={{
                        background: p.isYou ? "rgba(99,102,241,0.08)" : "transparent",
                        borderLeft: p.isYou ? "3px solid #6366f1" : "3px solid transparent",
                      }}
                    >
                      <span className="text-lg w-8 text-center">{p.badge}</span>
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-sm"
                        style={{
                          background: p.rank === 1
                            ? "linear-gradient(135deg, #f59e0b, #d97706)"
                            : p.rank === 2
                            ? "linear-gradient(135deg, #94a3b8, #64748b)"
                            : p.rank === 3
                            ? "linear-gradient(135deg, #cd7f32, #a0522d)"
                            : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                        }}
                      >
                        {p.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold" style={{ color: p.isYou ? "#a5b4fc" : "var(--text-primary)" }}>
                          {p.name} {p.isYou && <span className="text-xs">(You)</span>}
                        </p>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                          {p.signs} signs · {p.streak} day streak
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold" style={{ color: "#f59e0b" }}>{p.xp.toLocaleString()}</p>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>XP</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "challenges" && (
              <div className="space-y-3">
                {CHALLENGES.map((ch) => (
                  <div key={ch.title} className="glass-card rounded-2xl p-5" style={{ border: `1px solid ${ch.color}20` }}>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h4 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{ch.title}</h4>
                        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{ch.deadline}</p>
                      </div>
                      <span className="badge flex-shrink-0" style={{ background: `${ch.color}15`, color: ch.color, border: `1px solid ${ch.color}40` }}>
                        {ch.reward}
                      </span>
                    </div>
                    <div className="h-2 rounded-full mb-1.5" style={{ background: "rgba(255,255,255,0.08)" }}>
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{ width: `${(ch.progress / ch.total) * 100}%`, background: ch.color }}
                      />
                    </div>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {ch.progress}/{ch.total} complete
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "badges" && (
              <div className="grid grid-cols-3 gap-3">
                {BADGES.map((b) => (
                  <div
                    key={b.label}
                    className="glass-card rounded-2xl p-4 flex flex-col items-center text-center transition-all"
                    style={{
                      border: `1px solid ${b.earned ? "rgba(245,158,11,0.4)" : "var(--glass-border)"}`,
                      background: b.earned ? "rgba(245,158,11,0.08)" : "var(--glass-bg)",
                      opacity: b.earned ? 1 : 0.5,
                    }}
                  >
                    <span className="text-3xl mb-2">{b.icon}</span>
                    <p className="text-xs font-semibold mb-1" style={{ color: b.earned ? "#fbbf24" : "var(--text-primary)" }}>
                      {b.label}
                    </p>
                    <p className="text-xs leading-tight" style={{ color: "var(--text-muted)" }}>{b.desc}</p>
                    {b.earned && (
                      <span className="badge mt-2" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}>
                        Earned
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Skill Radar + Weekly Quiz */}
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Star className="w-4 h-4 text-yellow-400" />
                Skill Levels
              </h3>
              <div className="space-y-3">
                {SKILL_LEVELS.map((s) => (
                  <div key={s.skill}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span style={{ color: "var(--text-muted)" }}>{s.skill}</span>
                      <span style={{ color: s.color }}>{s.level}/{s.max}</span>
                    </div>
                    <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{ width: `${(s.level / s.max) * 100}%`, background: s.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5" style={{ border: "1px solid rgba(139,92,246,0.3)" }}>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Shield className="w-4 h-4 text-purple-400" />
                Weekly Quiz
              </h3>
              <div
                className="rounded-xl p-4 mb-4 text-center"
                style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.25)" }}
              >
                <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>What sign is this?</p>
                <div className="text-5xl mb-2">🙏</div>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  {["HELLO", "THANK YOU", "PLEASE", "SORRY"].map((opt) => (
                    <button
                      key={opt}
                      className="py-2 rounded-xl text-xs font-medium transition-all hover:bg-purple-500/20"
                      style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-muted)" }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
                4 questions left this week · +100 XP reward
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
