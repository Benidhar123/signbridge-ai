"use client";
import React, { useState } from "react";
import Topbar from "@/components/Topbar";
import {
  GraduationCap, Users, BarChart2, Download, Search,
  CheckCircle, AlertCircle, Clock, TrendingUp, BookOpen, Award
} from "lucide-react";

const STUDENTS = [
  { id: 1, name: "Aarav Shah",    level: "Intermediate", signs: 189, accuracy: 91, hours: 28, streak: 12, weak: "Grammar",    status: "active"   },
  { id: 2, name: "Meera Nair",    level: "Beginner",     signs: 85,  accuracy: 78, hours: 14, streak: 5,  weak: "Numbers",    status: "active"   },
  { id: 3, name: "Rohan Gupta",   level: "Advanced",     signs: 312, accuracy: 96, hours: 52, streak: 28, weak: "Public Speaking", status: "active" },
  { id: 4, name: "Ananya Reddy",  level: "Intermediate", signs: 142, accuracy: 84, hours: 21, streak: 3,  weak: "Healthcare", status: "inactive" },
  { id: 5, name: "Vikram Patel",  level: "Beginner",     signs: 52,  accuracy: 71, hours: 8,  streak: 0,  weak: "Greetings",  status: "inactive" },
  { id: 6, name: "Sanya Joshi",   level: "Advanced",     signs: 289, accuracy: 94, hours: 48, streak: 21, weak: "ISL Grammar", status: "active"  },
];

const CLASS_STATS = [
  { label: "Total Students",   value: "24",    color: "#6366f1", icon: Users },
  { label: "Avg Accuracy",     value: "86%",   color: "#10b981", icon: TrendingUp },
  { label: "Active This Week", value: "18",    color: "#f59e0b", icon: CheckCircle },
  { label: "Avg Hours",        value: "22h",   color: "#8b5cf6", icon: Clock },
];

const LESSON_PLANS = [
  { title: "ISL Alphabet Foundations",    assigned: 24, completed: 20, due: "2025-07-15" },
  { title: "Greetings & Courtesy",        assigned: 24, completed: 22, due: "2025-07-18" },
  { title: "Emergency Signs",             assigned: 20, completed: 14, due: "2025-07-22" },
  { title: "Daily Conversations Module",  assigned: 18, completed: 8,  due: "2025-07-30" },
];

export default function TeacherPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof STUDENTS[0] | null>(null);

  const filtered = STUDENTS.filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="Teacher Dashboard" subtitle="Monitor student progress, accuracy, and performance" />

      <div className="p-6 max-w-7xl mx-auto space-y-6">

        {/* Class Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CLASS_STATS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="glass-card rounded-2xl p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{s.label}</p>
                  </div>
                  <div className="p-2 rounded-xl" style={{ background: `${s.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: s.color }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Student Table */}
          <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden">
            <div className="p-4 border-b flex items-center gap-3" style={{ borderColor: "var(--glass-border)" }}>
              <Users className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Student Roster</span>
              <div
                className="flex items-center gap-2 ml-auto px-3 py-1.5 rounded-xl text-xs"
                style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}
              >
                <Search className="w-3 h-3" style={{ color: "var(--text-muted)" }} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search students..."
                  className="bg-transparent outline-none text-xs"
                  style={{ color: "var(--text-primary)", width: 130 }}
                />
              </div>
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
                style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)" }}
              >
                <Download className="w-3 h-3" />
                Export
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                    {["Student","Level","Signs","Accuracy","Hours","Streak","Status",""].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 font-semibold"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => (
                    <tr
                      key={s.id}
                      className="cursor-pointer transition-colors hover:bg-white/5"
                      style={{
                        borderBottom: "1px solid var(--glass-border)",
                        background: selected?.id === s.id ? "rgba(99,102,241,0.08)" : "transparent",
                      }}
                      onClick={() => setSelected(s)}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                          >
                            {s.name[0]}
                          </div>
                          <span style={{ color: "var(--text-primary)" }}>{s.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="badge"
                          style={{
                            background: s.level === "Advanced" ? "rgba(99,102,241,0.15)" : s.level === "Intermediate" ? "rgba(245,158,11,0.15)" : "rgba(16,185,129,0.15)",
                            color: s.level === "Advanced" ? "#a5b4fc" : s.level === "Intermediate" ? "#fbbf24" : "#34d399",
                            border: "none",
                          }}
                        >
                          {s.level}
                        </span>
                      </td>
                      <td className="px-4 py-3" style={{ color: "var(--text-primary)" }}>{s.signs}</td>
                      <td className="px-4 py-3">
                        <span style={{ color: s.accuracy >= 90 ? "#34d399" : s.accuracy >= 80 ? "#fbbf24" : "#f87171" }}>
                          {s.accuracy}%
                        </span>
                      </td>
                      <td className="px-4 py-3" style={{ color: "var(--text-muted)" }}>{s.hours}h</td>
                      <td className="px-4 py-3" style={{ color: s.streak > 7 ? "#ef4444" : "var(--text-muted)" }}>
                        {s.streak > 0 ? `🔥 ${s.streak}d` : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          {s.status === "active"
                            ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                            : <AlertCircle className="w-3.5 h-3.5 text-amber-400" />}
                          <span style={{ color: s.status === "active" ? "#34d399" : "#fbbf24" }}>{s.status}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          className="text-xs px-2.5 py-1 rounded-lg transition-all hover:bg-white/10"
                          style={{ color: "var(--text-muted)", border: "1px solid var(--glass-border)" }}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right panel */}
          <div className="space-y-4">
            {/* Student Detail */}
            {selected ? (
              <div className="glass-card rounded-2xl p-5" style={{ border: "1px solid rgba(99,102,241,0.3)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                  >
                    {selected.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{selected.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{selected.level}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Signs Learned",  value: selected.signs, color: "#6366f1" },
                    { label: "Accuracy",       value: `${selected.accuracy}%`, color: "#10b981" },
                    { label: "Practice Hours", value: `${selected.hours}h`, color: "#f59e0b" },
                    { label: "Streak",         value: `${selected.streak} days`, color: "#ef4444" },
                  ].map((m) => (
                    <div key={m.label} className="flex justify-between p-2.5 rounded-xl" style={{ background: "var(--glass-bg)" }}>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>{m.label}</span>
                      <span className="text-xs font-semibold" style={{ color: m.color }}>{m.value}</span>
                    </div>
                  ))}
                  <div className="p-2.5 rounded-xl" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>Weak Area</p>
                    <p className="text-xs font-semibold text-red-400 mt-0.5">{selected.weak}</p>
                  </div>
                </div>
                <button
                  className="w-full mt-4 py-2 rounded-xl text-xs font-medium text-white"
                  style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                >
                  Send Recommendation
                </button>
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-5 text-center">
                <GraduationCap className="w-8 h-8 mx-auto mb-2 text-indigo-400" />
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>Click a student to view details</p>
              </div>
            )}

            {/* Lesson Plans */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <BookOpen className="w-4 h-4 text-indigo-400" />
                Assigned Lessons
              </h3>
              <div className="space-y-3">
                {LESSON_PLANS.map((lp) => {
                  const pct = Math.round((lp.completed / lp.assigned) * 100);
                  return (
                    <div key={lp.title} className="p-3 rounded-xl" style={{ background: "var(--glass-bg)" }}>
                      <p className="text-xs font-medium mb-1.5" style={{ color: "var(--text-primary)" }}>{lp.title}</p>
                      <div className="h-1.5 rounded-full mb-1.5" style={{ background: "rgba(255,255,255,0.08)" }}>
                        <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, background: "#6366f1" }} />
                      </div>
                      <div className="flex justify-between text-xs" style={{ color: "var(--text-muted)" }}>
                        <span>{lp.completed}/{lp.assigned} submitted</span>
                        <span>Due {lp.due}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
