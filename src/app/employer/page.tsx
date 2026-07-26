"use client";
import React, { useState } from "react";
import Topbar from "@/components/Topbar";
import {
  Users, BookOpen, Award, CheckCircle, Building2,
  ChevronRight, Play, Lock, Zap, Download
} from "lucide-react";

const MODULES = [
  {
    dept: "HR",
    color: "#6366f1",
    icon: "👥",
    topics: ["Leave Applications","Performance Reviews","Onboarding Deaf Employees","Inclusive Meetings"],
    lessons: 8, completed: 6,
    desc: "Master HR communication for inclusive employee management",
  },
  {
    dept: "Meetings",
    color: "#10b981",
    icon: "💼",
    topics: ["Meeting Etiquette","Agenda Signs","Agreement/Disagreement","Presentation Signs"],
    lessons: 6, completed: 4,
    desc: "Conduct accessible meetings with sign language basics",
  },
  {
    dept: "Reception",
    color: "#f59e0b",
    icon: "🏢",
    topics: ["Greetings","Directions","Appointments","Visitor Assistance"],
    lessons: 5, completed: 5,
    desc: "Welcome and assist deaf visitors at reception",
  },
  {
    dept: "Customer Support",
    color: "#06b6d4",
    icon: "🎧",
    topics: ["Issue Resolution","Complaints","Product Info","Feedback Collection"],
    lessons: 7, completed: 2,
    desc: "Serve deaf customers with effective sign communication",
  },
  {
    dept: "Safety Training",
    color: "#ef4444",
    icon: "⛑️",
    topics: ["Emergency Procedures","Fire Safety","First Aid","Evacuation Signs"],
    lessons: 6, completed: 0,
    desc: "Ensure workplace safety for all employees including deaf staff",
  },
];

const COMPANY_STATS = [
  { label: "Modules Available",   value: "5",    color: "#6366f1" },
  { label: "Signs Covered",       value: "150+", color: "#10b981" },
  { label: "Avg Completion",      value: "62%",  color: "#f59e0b" },
  { label: "Certificates Issued", value: "12",   color: "#8b5cf6" },
];

export default function EmployerPage() {
  const [activeModule, setActiveModule] = useState<typeof MODULES[0] | null>(null);

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="Employer Accessibility Module" subtitle="Workplace sign language training for inclusive companies" />

      <div className="p-6 max-w-6xl mx-auto space-y-6">

        {/* Hero */}
        <div
          className="rounded-2xl p-6"
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(15,98,254,0.08))",
            border: "1px solid rgba(99,102,241,0.3)",
          }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div>
              <div className="badge mb-3" style={{ background: "rgba(99,102,241,0.2)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.4)" }}>
                IBM Accessibility Initiative
              </div>
              <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                Make Your Workplace Deaf-Friendly
              </h2>
              <p className="text-sm max-w-lg" style={{ color: "var(--text-muted)" }}>
                Train your teams in basic workplace sign language. Create an inclusive environment where deaf and hard-of-hearing employees can communicate effectively with colleagues, clients, and management.
              </p>
            </div>
            <div className="flex flex-col gap-2 flex-shrink-0">
              <div className="text-3xl font-bold gradient-text">62%</div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>Company completion rate</div>
              <div className="h-2 w-32 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
                <div className="h-2 rounded-full" style={{ width: "62%", background: "linear-gradient(90deg, #6366f1, #8b5cf6)" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {COMPANY_STATS.map((s) => (
            <div key={s.label} className="glass-card rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold mb-1" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Module Cards */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Training Modules</h3>
            {MODULES.map((mod) => {
              const pct = Math.round((mod.completed / mod.lessons) * 100);
              return (
                <div
                  key={mod.dept}
                  className="glass-card rounded-2xl p-5 hover:scale-[1.005] transition-all cursor-pointer"
                  style={{ border: `1px solid ${mod.color}20` }}
                  onClick={() => setActiveModule(mod)}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: `${mod.color}15` }}
                    >
                      {mod.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{mod.dept}</h4>
                        {pct === 100 && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                      </div>
                      <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>{mod.desc}</p>
                      <div className="flex items-center gap-2 text-xs mb-2" style={{ color: "var(--text-muted)" }}>
                        {mod.topics.slice(0, 3).map((t) => (
                          <span key={t} className="px-2 py-0.5 rounded-lg" style={{ background: `${mod.color}15`, color: mod.color }}>
                            {t}
                          </span>
                        ))}
                        {mod.topics.length > 3 && <span>+{mod.topics.length - 3} more</span>}
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
                          <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, background: mod.color }} />
                        </div>
                        <span className="text-xs" style={{ color: mod.color }}>{pct}%</span>
                      </div>
                    </div>
                    <button
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium flex-shrink-0 text-white"
                      style={{ background: `linear-gradient(135deg, ${mod.color}, ${mod.color}aa)` }}
                    >
                      <Play className="w-3 h-3" />
                      {mod.completed === 0 ? "Start" : mod.completed === mod.lessons ? "Review" : "Continue"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right panel */}
          <div className="space-y-4">
            {activeModule ? (
              <div className="glass-card rounded-2xl p-5" style={{ border: `1px solid ${activeModule.color}30` }}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{activeModule.icon}</span>
                  <div>
                    <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{activeModule.dept}</h3>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{activeModule.lessons} lessons</p>
                  </div>
                </div>
                <ul className="space-y-2 mb-4">
                  {activeModule.topics.map((t, i) => (
                    <li key={t} className="flex items-center gap-2 p-2.5 rounded-xl text-xs" style={{ background: "var(--glass-bg)" }}>
                      {i < activeModule.completed
                        ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        : i === activeModule.completed
                        ? <Play className="w-3.5 h-3.5 flex-shrink-0" style={{ color: activeModule.color }} />
                        : <Lock className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--text-muted)" }} />}
                      <span style={{ color: i < activeModule.completed ? "#34d399" : "var(--text-muted)" }}>{t}</span>
                    </li>
                  ))}
                </ul>
                {activeModule.completed === activeModule.lessons && (
                  <button
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-white"
                    style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}
                  >
                    <Award className="w-4 h-4" />
                    Download Certificate
                  </button>
                )}
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-6 text-center">
                <Building2 className="w-8 h-8 mx-auto mb-2 text-indigo-400" />
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>Click a module to view its lessons</p>
              </div>
            )}

            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Award className="w-4 h-4 text-yellow-400" />
                Certification Track
              </h3>
              <div className="space-y-2 text-xs" style={{ color: "var(--text-muted)" }}>
                <div className="p-2.5 rounded-xl" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                  <p className="font-medium text-emerald-400">✅ Reception Module</p>
                  <p>Certificate issued · July 5, 2025</p>
                </div>
                <div className="p-2.5 rounded-xl" style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)" }}>
                  <p className="font-medium text-indigo-400">🔄 HR Module</p>
                  <p>75% complete · 2 lessons remaining</p>
                </div>
                <div className="p-2.5 rounded-xl" style={{ background: "var(--glass-bg)" }}>
                  <p>Complete all 5 modules for the</p>
                  <p className="font-medium" style={{ color: "#f59e0b" }}>🏆 Inclusive Workplace Certificate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
