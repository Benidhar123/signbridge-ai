"use client";
import React, { useState } from "react";
import Topbar from "@/components/Topbar";
import SignDisplay from "@/components/SignDisplay";
import { ISL_DICTIONARY, getSign } from "@/lib/islSigns";
import { Search, Volume2, Hand, BookOpen, ChevronRight, Zap } from "lucide-react";

const CATEGORIES = ["All", "Greetings", "Courtesy", "Emergency", "Basic Needs", "Healthcare", "People", "Emotions", "Pronouns", "Basic"];

export default function DictionaryPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const allSigns = Object.values(ISL_DICTIONARY);
  const [selected, setSelected] = useState(allSigns[0]);
  const [animating, setAnimating] = useState(false);

  const filtered = allSigns.filter((d) => {
    const matchQ = d.label.toLowerCase().includes(query.toLowerCase());
    const matchC = activeCategory === "All" || d.category === activeCategory;
    return matchQ && matchC;
  });

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text.toLowerCase()));
    }
  };

  const animate = () => {
    setAnimating(true);
    setTimeout(() => setAnimating(false), 3000);
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Topbar title="AI Dictionary" subtitle="Search any word for meaning, sign, and finger placement" />

      <div className="p-6 max-w-7xl mx-auto">

        {/* Search */}
        <div className="glass-card rounded-2xl p-4 mb-5 flex items-center gap-3">
          <Search className="w-5 h-5 flex-shrink-0" style={{ color: "var(--text-muted)" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any word in English or ISL..."
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: "var(--text-primary)" }}
          />
          <span className="badge" style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)" }}>
            {Object.keys(ISL_DICTIONARY).length}+ Signs
          </span>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className="px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
              style={{
                background: activeCategory === c ? "rgba(99,102,241,0.25)" : "var(--glass-bg)",
                border: `1px solid ${activeCategory === c ? "rgba(99,102,241,0.5)" : "var(--glass-border)"}`,
                color: activeCategory === c ? "#a5b4fc" : "var(--text-muted)",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Word List */}
          <div className="space-y-2">
            {filtered.map((entry) => (
              <button
                key={entry.label}
                onClick={() => setSelected(entry)}
                className="w-full text-left glass-card rounded-xl p-3 transition-all hover:scale-[1.01]"
                style={{
                  border: `1px solid ${selected?.label === entry.label ? "rgba(99,102,241,0.5)" : "var(--glass-border)"}`,
                  background: selected?.label === entry.label ? "rgba(99,102,241,0.12)" : "var(--glass-bg)",
                }}
              >
                <div className="flex items-center gap-3">
                  {/* Mini handshape thumbnail */}
                  <div className="flex-shrink-0">
                    <SignDisplay sign={entry} size={40} compact showLabel={false} />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-semibold truncate" style={{ color: selected?.label === entry.label ? "#a5b4fc" : "var(--text-primary)" }}>
                      {entry.label}
                    </p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{entry.category}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: "var(--text-muted)" }} />
                </div>
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="text-sm text-center py-8" style={{ color: "var(--text-muted)" }}>No results found.</p>
            )}
          </div>

          {/* Detail Panel */}
          {selected && (
            <div className="lg:col-span-2 space-y-4">
              {/* Header — real handshape animation */}
              <div
                className="glass-card rounded-2xl p-6"
                style={{ border: "1px solid rgba(99,102,241,0.2)" }}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Left: large animated handshape */}
                  <div className="flex-shrink-0 flex flex-col items-center gap-3">
                    <SignDisplay
                      sign={selected}
                      size={120}
                      animate={animating}
                      interval={700}
                      showLabel
                      showSteps
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={animate}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90"
                        style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                      >
                        ▶ Animate
                      </button>
                      <button
                        onClick={() => speak(selected.label)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all"
                        style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Speak
                      </button>
                    </div>
                  </div>

                  {/* Right: details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold gradient-text">{selected.label}</h2>
                      <span className="badge" style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)" }}>
                        {selected.category}
                      </span>
                    </div>
                    <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>{selected.description}</p>

                    {/* Hand details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                      {[
                        { label: "Handshape", value: selected.handshape ?? "right",                color: "#6366f1", icon: "🖐" },
                        { label: "Position",  value: selected.position ?? "—",                     color: "#8b5cf6", icon: "📍" },
                        { label: "Movement",  value: selected.movement ?? "—",                     color: "#06b6d4", icon: "↗️" },
                      ].map((d) => (
                        <div key={d.label} className="glass-card rounded-xl p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs">{d.icon}</span>
                            <p className="text-xs font-semibold" style={{ color: d.color }}>{d.label}</p>
                          </div>
                          <p className="text-xs capitalize" style={{ color: "var(--text-muted)" }}>{d.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Steps + Similar */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-card rounded-xl p-4">
                  <h4 className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color: "var(--text-primary)" }}>
                    <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                    How to Sign
                  </h4>
                  <ol className="space-y-2">
                    {selected.steps.map((step, i) => (
                      <li key={i} className="flex gap-2.5 p-2.5 rounded-xl text-xs" style={{ background: "var(--glass-bg)" }}>
                        <span className="w-5 h-5 rounded-full flex items-center justify-center font-bold flex-shrink-0 text-xs"
                          style={{ background: "rgba(99,102,241,0.2)", color: "#a5b4fc" }}>
                          {i + 1}
                        </span>
                        <span style={{ color: "var(--text-muted)" }}>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="glass-card rounded-xl p-4">
                  <h4 className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color: "var(--text-primary)" }}>
                    <Hand className="w-3.5 h-3.5 text-indigo-400" />
                    Similar Signs
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {/* Show related signs from same category */}
                    {Object.values(ISL_DICTIONARY)
                      .filter((s) => s.category === selected.category && s.label !== selected.label)
                      .slice(0, 4)
                      .map((s) => (
                      <button
                        key={s.label}
                        onClick={() => setSelected(s)}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium transition-all hover:bg-indigo-500/20"
                        style={{
                          background: "var(--glass-bg)",
                          border: "1px solid var(--glass-border)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
