"use client";
import React, { useState } from "react";
import Topbar from "@/components/Topbar";
import {
  BookOpen, Play, CheckCircle, Lock, Star, ChevronRight,
  Camera, Mic, Award, Flame, Clock, Target, Zap
} from "lucide-react";

type Level = "beginner" | "intermediate" | "advanced";

const CURRICULUM: Record<Level, { icon: string; title: string; lessons: number; completed: number; topics: string[] }[]> = {
  beginner: [
    { icon: "🔤", title: "Alphabets A-Z",         lessons: 10, completed: 10, topics: ["A-F","G-L","M-R","S-Z","Practice"] },
    { icon: "🔢", title: "Numbers 1-20",           lessons: 5,  completed: 5,  topics: ["1-5","6-10","11-15","16-20","Review"] },
    { icon: "👋", title: "Basic Greetings",        lessons: 8,  completed: 6,  topics: ["Hello","Goodbye","Please","Sorry","Morning"] },
    { icon: "🎨", title: "Colors",                 lessons: 6,  completed: 3,  topics: ["Red","Blue","Green","Yellow","More"] },
    { icon: "👨‍👩‍👧", title: "Family Members",        lessons: 7,  completed: 1,  topics: ["Mother","Father","Sister","Brother","Family"] },
    { icon: "🍎", title: "Food & Drinks",          lessons: 8,  completed: 0,  topics: ["Eat","Water","Food","Fruit","Drink"] },
  ],
  intermediate: [
    { icon: "💬", title: "Daily Conversations",    lessons: 12, completed: 4,  topics: ["Weather","Time","Direction","Feeling"] },
    { icon: "🛒", title: "Shopping",               lessons: 8,  completed: 2,  topics: ["Price","Buy","Sell","Market"] },
    { icon: "💼", title: "Office Communication",   lessons: 10, completed: 0,  topics: ["Meeting","Email","Work","Boss"] },
    { icon: "🏥", title: "Hospital Communication", lessons: 10, completed: 0,  topics: ["Pain","Doctor","Medicine","Emergency"] },
  ],
  advanced: [
    { icon: "📝", title: "ISL Grammar",            lessons: 15, completed: 0,  topics: ["Sentence","Tense","Question","Negation"] },
    { icon: "🎙️", title: "Professional Vocab",    lessons: 12, completed: 0,  topics: ["Legal","Medical","Technical","Academic"] },
    { icon: "🚨", title: "Emergency Conversations",lessons: 8,  completed: 0,  topics: ["Police","Fire","Medical","Help"] },
    { icon: "🎤", title: "Public Speaking",        lessons: 10, completed: 0,  topics: ["Presentation","Speech","Interview","News"] },
  ],
};

const LEVEL_COLORS: Record<Level, string> = {
  beginner:     "#10b981",
  intermediate: "#f59e0b",
  advanced:     "#ef4444",
};

export default function AcademyPage() {
  const [activeLevel, setActiveLevel] = useState<Level>("beginner");
  const [activeLesson, setActiveLesson] = useState<null | {
    title: string; icon: string; step: number; totalSteps: number;
  }>(null);
  const [practiceMode, setPracticeMode] = useState(false);
  const [score, setScore] = useState<null | number>(null);

  const total = CURRICULUM[activeLevel].reduce((a, c) => a + c.lessons, 0);
  const done  = CURRICULUM[activeLevel].reduce((a, c) => a + c.completed, 0);

  const openLesson = (l: typeof CURRICULUM.beginner[0]) => {
    setActiveLesson({ title: l.title, icon: l.icon, step: 1, totalSteps: l.lessons });
    setPracticeMode(false);
    setScore(null);
  };

  const checkAnswer = () => {
    setScore(Math.floor(78 + Math.random() * 22));
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="AI Learning Academy" subtitle="Watsonx-powered personalized sign language education" />

      <div className="p-6 max-w-7xl mx-auto">

        {/* Level selector + stats */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex gap-2">
            {(["beginner","intermediate","advanced"] as Level[]).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setActiveLevel(lvl)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all"
                style={{
                  background: activeLevel === lvl ? `${LEVEL_COLORS[lvl]}22` : "var(--glass-bg)",
                  border: `1px solid ${activeLevel === lvl ? LEVEL_COLORS[lvl] + "66" : "var(--glass-border)"}`,
                  color: activeLevel === lvl ? LEVEL_COLORS[lvl] : "var(--text-muted)",
                }}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="flex gap-3 ml-auto">
            {[
              { icon: Flame, label: "7 Day Streak",  color: "#ef4444" },
              { icon: Star,  label: `${done}/${total} Done`, color: "#f59e0b" },
              { icon: Zap,   label: "1,240 XP",      color: "#6366f1" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium glass-card">
                  <Icon className="w-3.5 h-3.5" style={{ color: s.color }} />
                  <span style={{ color: "var(--text-primary)" }}>{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress bar */}
        <div className="glass-card rounded-2xl p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium capitalize" style={{ color: "var(--text-primary)" }}>
              {activeLevel} Progress
            </span>
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{done} / {total} lessons</span>
          </div>
          <div className="h-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
            <div
              className="h-2.5 rounded-full transition-all duration-700"
              style={{
                width: `${Math.round((done / total) * 100)}%`,
                background: `linear-gradient(90deg, ${LEVEL_COLORS[activeLevel]}, ${LEVEL_COLORS[activeLevel]}88)`,
              }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              {Math.round((done / total) * 100)}% complete
            </span>
            <span className="text-xs" style={{ color: LEVEL_COLORS[activeLevel] }}>
              AI Score: 94%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lesson Cards */}
          <div className="lg:col-span-2 space-y-4">
            {CURRICULUM[activeLevel].map((lesson, i) => {
              const pct = lesson.lessons > 0 ? Math.round((lesson.completed / lesson.lessons) * 100) : 0;
              const locked = i > 0 && CURRICULUM[activeLevel][i - 1].completed < CURRICULUM[activeLevel][i - 1].lessons;
              return (
                <div
                  key={lesson.title}
                  className={`glass-card rounded-2xl p-5 transition-all ${locked ? "opacity-50" : "hover:scale-[1.01]"}`}
                  style={{ border: `1px solid ${LEVEL_COLORS[activeLevel]}20` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: `${LEVEL_COLORS[activeLevel]}15` }}
                    >
                      {lesson.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{lesson.title}</h3>
                        {lesson.completed === lesson.lessons && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                        {locked && <Lock className="w-4 h-4" style={{ color: "var(--text-muted)" }} />}
                      </div>
                      <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>
                        {lesson.completed}/{lesson.lessons} lessons · {lesson.topics.join(" · ")}
                      </p>
                      <div className="h-1.5 rounded-full mb-3" style={{ background: "rgba(255,255,255,0.08)" }}>
                        <div
                          className="h-1.5 rounded-full transition-all"
                          style={{ width: `${pct}%`, background: LEVEL_COLORS[activeLevel] }}
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => !locked && openLesson(lesson)}
                      disabled={locked}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-90 disabled:cursor-not-allowed"
                      style={{
                        background: locked ? "rgba(255,255,255,0.05)" : `linear-gradient(135deg, ${LEVEL_COLORS[activeLevel]}, ${LEVEL_COLORS[activeLevel]}aa)`,
                        color: locked ? "var(--text-muted)" : "white",
                      }}
                    >
                      {lesson.completed === 0 ? <Play className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                      {lesson.completed === 0 ? "Start" : lesson.completed === lesson.lessons ? "Review" : "Continue"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right panel: Lesson viewer or AI Coach */}
          <div className="space-y-4">
            {activeLesson ? (
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{activeLesson.icon}</span>
                  <div>
                    <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{activeLesson.title}</h3>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      Step {activeLesson.step}/{activeLesson.totalSteps}
                    </p>
                  </div>
                </div>

                {/* Demo area */}
                <div
                  className="rounded-xl flex items-center justify-center mb-4"
                  style={{
                    height: 180,
                    background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.05))",
                    border: "1px solid rgba(99,102,241,0.2)",
                  }}
                >
                  <div className="text-center">
                    <div className="text-5xl mb-2 floating">👋</div>
                    <p className="text-sm font-semibold gradient-text">{activeLesson.title.split(" ")[0].toUpperCase()}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>Watch the demonstration</p>
                  </div>
                </div>

                {/* Practice mode */}
                {!practiceMode ? (
                  <button
                    onClick={() => setPracticeMode(true)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                  >
                    <Camera className="w-4 h-4" />
                    Practice with Webcam
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div
                      className="rounded-xl flex items-center justify-center"
                      style={{
                        height: 120,
                        background: "rgba(99,102,241,0.08)",
                        border: "2px dashed rgba(99,102,241,0.4)",
                      }}
                    >
                      <div className="text-center">
                        <Camera className="w-6 h-6 mx-auto mb-1 text-indigo-400" />
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                          Show the sign to camera
                        </p>
                      </div>
                    </div>
                    {score === null ? (
                      <button
                        onClick={checkAnswer}
                        className="w-full py-2.5 rounded-xl text-sm font-medium text-white"
                        style={{ background: "linear-gradient(135deg, #10b981, #059669)" }}
                      >
                        Check My Sign
                      </button>
                    ) : (
                      <div className="text-center py-3 rounded-xl" style={{ background: score >= 85 ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)" }}>
                        <p className="text-2xl font-bold" style={{ color: score >= 85 ? "#34d399" : "#fbbf24" }}>{score}%</p>
                        <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                          {score >= 85 ? "Excellent! Move to next step." : "Keep practicing!"}
                        </p>
                        {score >= 85 && (
                          <p className="text-xs font-medium text-indigo-400 mt-1">+50 XP earned</p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : null}

            {/* AI Coach */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Target className="w-4 h-4 text-indigo-400" />
                AI Coach Feedback
              </h3>
              <div className="space-y-3">
                {[
                  { tip: "Keep fingers spread apart for 'HELLO'",  type: "tip",   icon: "💡" },
                  { tip: "Your 'B' sign needs more finger bend",   type: "warn",  icon: "⚠️" },
                  { tip: "Great consistency on numbers 1-5!",      type: "good",  icon: "✅" },
                  { tip: "Practice wrist rotation for smoother signs", type: "tip", icon: "💡" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-2.5 p-3 rounded-xl text-xs" style={{ background: "var(--glass-bg)" }}>
                    <span>{item.icon}</span>
                    <span style={{ color: "var(--text-muted)" }}>{item.tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                <Award className="w-4 h-4 text-yellow-400" />
                Achievements
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: "🏆", label: "First Sign",   earned: true },
                  { icon: "🔥", label: "7-Day Streak", earned: true },
                  { icon: "⭐", label: "Perfect Score", earned: true },
                  { icon: "📚", label: "100 Signs",    earned: false },
                  { icon: "🎓", label: "Graduate",     earned: false },
                  { icon: "💎", label: "Expert",       earned: false },
                ].map((a) => (
                  <div
                    key={a.label}
                    className="flex flex-col items-center p-2.5 rounded-xl text-center"
                    style={{
                      background: a.earned ? "rgba(245,158,11,0.1)" : "var(--glass-bg)",
                      border: `1px solid ${a.earned ? "rgba(245,158,11,0.3)" : "var(--glass-border)"}`,
                      opacity: a.earned ? 1 : 0.5,
                    }}
                  >
                    <span className="text-xl">{a.icon}</span>
                    <span className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{a.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
