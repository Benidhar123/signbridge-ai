"use client";
import React, { useState } from "react";
import Topbar from "@/components/Topbar";
import { Search, Play, Volume2, Hand, BookOpen, ChevronRight, Zap } from "lucide-react";

interface DictEntry {
  word: string;
  emoji: string;
  meaning: string;
  placement: string;
  handshape: string;
  movement: string;
  examples: string[];
  similar: string[];
  category: string;
}

const DICTIONARY: DictEntry[] = [
  {
    word: "HELLO",
    emoji: "👋",
    meaning: "A common greeting used when meeting someone.",
    placement: "Near the forehead, side of the head",
    handshape: "Flat B-hand, fingers together",
    movement: "Move hand away from forehead in a saluting motion",
    examples: ["Hello, nice to meet you.", "Hello, how are you today?"],
    similar: ["HI", "GREET", "GOOD MORNING"],
    category: "Greetings",
  },
  {
    word: "THANK YOU",
    emoji: "🙏",
    meaning: "Expression of gratitude towards another person.",
    placement: "Chin level, moving forward",
    handshape: "Flat hand, fingers pointing upward",
    movement: "Move flat hand from chin outward toward person",
    examples: ["Thank you for your help.", "Thank you very much."],
    similar: ["GRATEFUL", "APPRECIATE", "THANKS"],
    category: "Courtesy",
  },
  {
    word: "HELP",
    emoji: "🆘",
    meaning: "Request assistance from another person.",
    placement: "At waist level, moving up",
    handshape: "Fist hand with thumb up, placed on open palm",
    movement: "Raise the fist upward with open palm below it",
    examples: ["Please help me.", "I need your help."],
    similar: ["ASSIST", "SUPPORT", "AID"],
    category: "Emergency",
  },
  {
    word: "WATER",
    emoji: "💧",
    meaning: "The common liquid substance H₂O.",
    placement: "Near the mouth",
    handshape: "W-handshape (three fingers extended)",
    movement: "Tap index finger on chin twice",
    examples: ["I need water.", "Can I have water please?"],
    similar: ["DRINK", "THIRSTY", "RIVER"],
    category: "Basic Needs",
  },
  {
    word: "HOSPITAL",
    emoji: "🏥",
    meaning: "A medical facility for treating patients.",
    placement: "Upper arm/shoulder area",
    handshape: "H-handshape, two fingers together",
    movement: "Draw H on upper arm",
    examples: ["Take me to the hospital.", "The hospital is nearby."],
    similar: ["DOCTOR", "MEDICINE", "CLINIC"],
    category: "Healthcare",
  },
  {
    word: "FAMILY",
    emoji: "👨‍👩‍👧",
    meaning: "A group of related people living together.",
    placement: "In front of the chest",
    handshape: "F-handshapes with both hands",
    movement: "Circle both hands outward and meet in front",
    examples: ["My family is big.", "I love my family."],
    similar: ["MOTHER", "FATHER", "RELATIVES"],
    category: "People",
  },
  {
    word: "LOVE",
    emoji: "❤️",
    meaning: "A deep feeling of affection.",
    placement: "Crossed over chest",
    handshape: "Both hands in fists",
    movement: "Cross both fists over heart",
    examples: ["I love you.", "Love is important."],
    similar: ["LIKE", "CARE", "AFFECTION"],
    category: "Emotions",
  },
  {
    word: "FOOD",
    emoji: "🍽️",
    meaning: "Edible substances consumed for nutrition.",
    placement: "Near the mouth",
    handshape: "Pinched O-hand (fingertips touching)",
    movement: "Tap fingertips to lips twice",
    examples: ["I want food.", "The food is delicious."],
    similar: ["EAT", "HUNGRY", "MEAL"],
    category: "Basic Needs",
  },
];

const CATEGORIES = ["All", "Greetings", "Courtesy", "Emergency", "Basic Needs", "Healthcare", "People", "Emotions"];

export default function DictionaryPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState<DictEntry | null>(DICTIONARY[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  const filtered = DICTIONARY.filter((d) => {
    const matchQ = d.word.toLowerCase().includes(query.toLowerCase());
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
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 2000);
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
            {DICTIONARY.length}+ Signs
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
                key={entry.word}
                onClick={() => setSelected(entry)}
                className="w-full text-left glass-card rounded-xl p-4 transition-all hover:scale-[1.01]"
                style={{
                  border: `1px solid ${selected?.word === entry.word ? "rgba(99,102,241,0.5)" : "var(--glass-border)"}`,
                  background: selected?.word === entry.word ? "rgba(99,102,241,0.12)" : "var(--glass-bg)",
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{entry.emoji}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold" style={{ color: selected?.word === entry.word ? "#a5b4fc" : "var(--text-primary)" }}>
                      {entry.word}
                    </p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{entry.category}</p>
                  </div>
                  <ChevronRight className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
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
              {/* Header */}
              <div
                className="glass-card rounded-2xl p-6"
                style={{ border: "1px solid rgba(99,102,241,0.2)" }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-4xl">{selected.emoji}</span>
                      <div>
                        <h2 className="text-2xl font-bold gradient-text">{selected.word}</h2>
                        <span className="badge" style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)" }}>
                          {selected.category}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>{selected.meaning}</p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      onClick={animate}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                    >
                      <Play className="w-3.5 h-3.5" />
                      Animate
                    </button>
                    <button
                      onClick={() => speak(selected.word)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
                      style={{ background: "rgba(16,185,129,0.15)", color: "#34d399", border: "1px solid rgba(16,185,129,0.3)" }}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Speak
                    </button>
                  </div>
                </div>

                {/* Animation area */}
                <div
                  className="mt-5 rounded-xl flex items-center justify-center"
                  style={{
                    height: 160,
                    background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.04))",
                    border: "1px solid rgba(99,102,241,0.15)",
                  }}
                >
                  <div className="text-center">
                    <div
                      className="text-6xl mb-2 transition-all duration-500"
                      style={{
                        transform: isAnimating ? "scale(1.3) rotate(-8deg)" : "scale(1)",
                        filter: isAnimating ? "drop-shadow(0 0 15px rgba(99,102,241,0.8))" : "none",
                      }}
                    >
                      {selected.emoji}
                    </div>
                    <p className="text-sm font-semibold gradient-text">{selected.word}</p>
                  </div>
                </div>
              </div>

              {/* Technical Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: "Hand Placement", value: selected.placement, color: "#6366f1", icon: "📍" },
                  { label: "Handshape",       value: selected.handshape, color: "#8b5cf6", icon: "✋" },
                  { label: "Movement",        value: selected.movement,  color: "#06b6d4", icon: "↗️" },
                ].map((d) => (
                  <div key={d.label} className="glass-card rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span>{d.icon}</span>
                      <p className="text-xs font-semibold" style={{ color: d.color }}>{d.label}</p>
                    </div>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{d.value}</p>
                  </div>
                ))}
              </div>

              {/* Examples + Similar */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-card rounded-xl p-4">
                  <h4 className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color: "var(--text-primary)" }}>
                    <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                    Sentence Examples
                  </h4>
                  <div className="space-y-2">
                    {selected.examples.map((ex, i) => (
                      <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg" style={{ background: "var(--glass-bg)" }}>
                        <ChevronRight className="w-3.5 h-3.5 mt-0.5 text-indigo-400 flex-shrink-0" />
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{ex}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="glass-card rounded-xl p-4">
                  <h4 className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color: "var(--text-primary)" }}>
                    <Hand className="w-3.5 h-3.5 text-indigo-400" />
                    Similar Signs
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.similar.map((s) => (
                      <button
                        key={s}
                        onClick={() => {
                          const found = DICTIONARY.find((d) => d.word === s);
                          if (found) setSelected(found);
                        }}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium transition-all hover:bg-indigo-500/20"
                        style={{
                          background: "var(--glass-bg)",
                          border: "1px solid var(--glass-border)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {s}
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
