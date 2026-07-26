"use client";
import React from "react";
import Topbar from "@/components/Topbar";
import {
  BarChart2, TrendingUp, Clock, Target, Award,
  Flame, CheckCircle, BookOpen, Hand, Zap
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Legend
} from "recharts";

const weeklyActivity = [
  { day: "Mon", signs: 18, accuracy: 88, minutes: 25 },
  { day: "Tue", signs: 24, accuracy: 91, minutes: 35 },
  { day: "Wed", signs: 12, accuracy: 85, minutes: 15 },
  { day: "Thu", signs: 30, accuracy: 94, minutes: 45 },
  { day: "Fri", signs: 22, accuracy: 90, minutes: 30 },
  { day: "Sat", signs: 40, accuracy: 96, minutes: 60 },
  { day: "Sun", signs: 35, accuracy: 93, minutes: 50 },
];

const monthlyProgress = [
  { week: "W1", lessons: 5,  quizzes: 2 },
  { week: "W2", lessons: 8,  quizzes: 3 },
  { week: "W3", lessons: 6,  quizzes: 2 },
  { week: "W4", lessons: 11, quizzes: 4 },
];

const radialData = [
  { name: "Accuracy",   value: 94, fill: "#6366f1" },
  { name: "Completion", value: 72, fill: "#10b981" },
  { name: "Streak",     value: 23, fill: "#f59e0b" },
];

const topMetrics = [
  { label: "Signs Learned",       value: "247",    icon: Hand,        color: "#6366f1", change: "+12 this week" },
  { label: "Accuracy Rate",       value: "94.2%",  icon: Target,      color: "#10b981", change: "+2.1% vs last week" },
  { label: "Practice Time",       value: "38h",    icon: Clock,       color: "#f59e0b", change: "+5h this week" },
  { label: "Lessons Completed",   value: "34",     icon: BookOpen,    color: "#8b5cf6", change: "4 in progress" },
  { label: "Current Streak",      value: "7 days", icon: Flame,       color: "#ef4444", change: "Best: 14 days" },
  { label: "AI Score",            value: "87/100", icon: Zap,         color: "#06b6d4", change: "+3 this week" },
];

const weakSigns = [
  { sign: "HOSPITAL",  accuracy: 62, color: "#ef4444" },
  { sign: "GRAMMAR",   accuracy: 68, color: "#f97316" },
  { sign: "EMERGENCY", accuracy: 71, color: "#f59e0b" },
  { sign: "OFFICE",    accuracy: 74, color: "#f59e0b" },
  { sign: "FAMILY",    accuracy: 79, color: "#a3e635" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="glass-card rounded-xl p-3 text-xs"
      style={{ border: "1px solid var(--glass-border)" }}
    >
      <p className="font-semibold mb-1" style={{ color: "var(--text-primary)" }}>{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="Analytics Dashboard" subtitle="AI-powered learning insights from IBM Watsonx Data" />

      <div className="p-6 max-w-7xl mx-auto space-y-6">

        {/* Top Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {topMetrics.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.label} className="glass-card rounded-2xl p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="p-2 rounded-xl" style={{ background: `${m.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: m.color }} />
                  </div>
                </div>
                <p className="text-xl font-bold" style={{ color: m.color }}>{m.value}</p>
                <p className="text-xs mt-0.5 font-medium" style={{ color: "var(--text-primary)" }}>{m.label}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{m.change}</p>
              </div>
            );
          })}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Weekly Activity */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <BarChart2 className="w-4 h-4 text-indigo-400" />
                Weekly Signs Practiced
              </h3>
              <span className="badge" style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)" }}>
                This Week
              </span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={weeklyActivity}>
                <defs>
                  <linearGradient id="signsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="signs" name="Signs" stroke="#6366f1" strokeWidth={2} fill="url(#signsGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Accuracy Trend */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                Accuracy Trend (%)
              </h3>
              <span className="badge" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}>
                Improving
              </span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={weeklyActivity}>
                <defs>
                  <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                <YAxis domain={[80, 100]} hide />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="accuracy" name="Accuracy %" stroke="#10b981" strokeWidth={2} fill="url(#accGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Monthly Lessons vs Quizzes */}
          <div className="glass-card rounded-2xl p-6 lg:col-span-2">
            <h3 className="text-sm font-semibold mb-5 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
              <BookOpen className="w-4 h-4 text-indigo-400" />
              Monthly: Lessons vs Quizzes
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyProgress} barGap={4}>
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="lessons"  name="Lessons"  fill="#6366f1" radius={[4,4,0,0]} />
                <Bar dataKey="quizzes"  name="Quizzes"  fill="#10b981" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* AI Improvement Score */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-sm font-semibold mb-5 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
              <Zap className="w-4 h-4 text-indigo-400" />
              AI Score Breakdown
            </h3>
            <div className="space-y-4">
              {[
                { label: "Sign Accuracy",      pct: 94, color: "#6366f1" },
                { label: "Speed & Fluency",    pct: 78, color: "#10b981" },
                { label: "Consistency",        pct: 85, color: "#f59e0b" },
                { label: "Vocab Breadth",      pct: 67, color: "#8b5cf6" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span style={{ color: "var(--text-muted)" }}>{s.label}</span>
                    <span style={{ color: s.color }}>{s.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
                    <div className="h-2 rounded-full transition-all" style={{ width: `${s.pct}%`, background: s.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weak Signs + Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
              <Target className="w-4 h-4 text-red-400" />
              Signs Needing Practice
            </h3>
            <div className="space-y-3">
              {weakSigns.map((s) => (
                <div key={s.sign} className="flex items-center gap-3">
                  <span className="text-xs font-medium w-24 flex-shrink-0" style={{ color: "var(--text-primary)" }}>{s.sign}</span>
                  <div className="flex-1 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
                    <div className="h-2 rounded-full" style={{ width: `${s.accuracy}%`, background: s.color }} />
                  </div>
                  <span className="text-xs w-10 text-right" style={{ color: s.color }}>{s.accuracy}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              AI Recommendations
            </h3>
            <div className="space-y-3">
              {[
                { tip: "Focus on HOSPITAL sign — practice finger placement for H-handshape",   priority: "High",   color: "#ef4444" },
                { tip: "Review ISL grammar rules for sentence construction",                    priority: "Medium", color: "#f59e0b" },
                { tip: "Try 10-minute daily sessions for better retention",                     priority: "Low",    color: "#10b981" },
                { tip: "Complete Daily Challenge to maintain your 7-day streak",               priority: "Medium", color: "#f59e0b" },
              ].map((r, i) => (
                <div key={i} className="flex gap-3 p-3 rounded-xl text-xs" style={{ background: "var(--glass-bg)" }}>
                  <span className="badge flex-shrink-0" style={{ background: `${r.color}15`, color: r.color, border: `1px solid ${r.color}30` }}>
                    {r.priority}
                  </span>
                  <span style={{ color: "var(--text-muted)" }}>{r.tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
          Analytics powered by <strong style={{ color: "#a5b4fc" }}>IBM Watsonx Data</strong> · Updated in real time
        </p>
      </div>
    </div>
  );
}
