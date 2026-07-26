"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Eye, EyeOff, Mail, Lock, User, ArrowRight, HandMetal,
  Mic, BookOpen, Zap,
} from "lucide-react";

// Inline SVGs for social icons (lucide-react version may not include these)
const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
  </svg>
);

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

type Mode = "login" | "signup" | "forgot";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState<"learner" | "teacher" | "employer">("learner");

  const features = [
    { icon: HandMetal, label: "ISL Recognition",   color: "#6366f1" },
    { icon: Mic,       label: "Speech ↔ Sign",     color: "#8b5cf6" },
    { icon: BookOpen,  label: "AI Academy",        color: "#06b6d4" },
    { icon: Zap,       label: "Real-time Feedback", color: "#f59e0b" },
  ];

  return (
    <div
      className="min-h-screen flex"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* ── Left panel (branding) — hidden on mobile ───────── */}
      <div
        className="hidden lg:flex flex-col justify-between w-[42%] p-12 relative overflow-hidden"
        style={{ background: "rgba(15,15,30,0.98)", borderRight: "1px solid rgba(99,102,241,0.15)" }}
      >
        {/* Background glow orbs */}
        <div
          style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "radial-gradient(ellipse 60% 50% at 30% 20%, rgba(99,102,241,0.18) 0%, transparent 70%), radial-gradient(ellipse 50% 60% at 70% 80%, rgba(139,92,246,0.14) 0%, transparent 70%)",
          }}
        />

        {/* Logo */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-11 h-11 rounded-2xl ibm-gradient flex items-center justify-center flex-shrink-0"
              style={{ boxShadow: "0 0 24px rgba(99,102,241,0.5)" }}
            >
              <HandMetal className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold gradient-text">SignBridge</span>
              <span className="text-xl font-extrabold" style={{ color: "var(--text-primary)" }}> AI</span>
            </div>
          </div>
          <p className="text-sm" style={{ color: "var(--text-muted)", maxWidth: 320 }}>
            Breaking communication barriers between deaf, hard-of-hearing, and hearing individuals — powered by IBM AI.
          </p>
        </div>

        {/* Feature pills */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <p className="text-xs font-semibold mb-4 tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
            What you get
          </p>
          <div className="flex flex-col gap-3">
            {features.map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}22`, border: `1px solid ${color}44` }}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* IBM badge */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold"
            style={{ background: "rgba(15,98,254,0.12)", border: "1px solid rgba(15,98,254,0.3)", color: "#60a5fa" }}
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
            Powered by IBM Watsonx AI · Hackathon 2026
          </div>
        </div>
      </div>

      {/* ── Right panel (form) ──────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl ibm-gradient flex items-center justify-center">
              <HandMetal className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-extrabold gradient-text">SignBridge AI</span>
          </div>

          {/* Card */}
          <div
            className="glass-card rounded-2xl p-8"
            style={{ border: "1px solid var(--glass-border)" }}
          >
            {/* Heading */}
            <div className="mb-7">
              <h2 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>
                {mode === "login"  && "Welcome back"}
                {mode === "signup" && "Create account"}
                {mode === "forgot" && "Reset password"}
              </h2>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {mode === "login"  && "Sign in to continue your learning journey"}
                {mode === "signup" && "Join thousands learning sign language with AI"}
                {mode === "forgot" && "We'll send a reset link to your email"}
              </p>
            </div>

            {/* Social login (login + signup only) */}
            {mode !== "forgot" && (
              <div className="flex gap-3 mb-6">
                <button
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                  style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-primary)" }}
                >
                  <GoogleIcon />
                  Google
                </button>
                <button
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                  style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-primary)" }}
                >
                  <GithubIcon />
                  GitHub
                </button>
              </div>
            )}

            {/* Divider */}
            {mode !== "forgot" && (
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px" style={{ background: "var(--glass-border)" }} />
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>or continue with email</span>
                <div className="flex-1 h-px" style={{ background: "var(--glass-border)" }} />
              </div>
            )}

            {/* Form */}
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">

              {/* Name (signup only) */}
              {mode === "signup" && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
                      style={{
                        background: "var(--glass-bg)",
                        border: "1px solid var(--glass-border)",
                        color: "var(--text-primary)",
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
                    style={{
                      background: "var(--glass-bg)",
                      border: "1px solid var(--glass-border)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>

              {/* Password */}
              {mode !== "forgot" && (
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Password</label>
                    {mode === "login" && (
                      <button type="button" onClick={() => setMode("forgot")} className="text-xs transition-colors hover:opacity-80" style={{ color: "#6366f1" }}>
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                    <input
                      type={showPass ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-10 py-2.5 rounded-xl text-sm outline-none transition-all"
                      style={{
                        background: "var(--glass-bg)",
                        border: "1px solid var(--glass-border)",
                        color: "var(--text-primary)",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:opacity-80"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Confirm password (signup only) */}
              {mode === "signup" && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                    <input
                      type={showConfirm ? "text" : "password"}
                      placeholder="••••••••"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      className="w-full pl-9 pr-10 py-2.5 rounded-xl text-sm outline-none transition-all"
                      style={{
                        background: "var(--glass-bg)",
                        border: "1px solid var(--glass-border)",
                        color: "var(--text-primary)",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:opacity-80"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Role selector (signup only) */}
              {mode === "signup" && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>I am a</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["learner", "teacher", "employer"] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className="py-2 rounded-xl text-xs font-semibold capitalize transition-all"
                        style={{
                          background: role === r ? "rgba(99,102,241,0.25)" : "var(--glass-bg)",
                          border: role === r ? "1px solid rgba(99,102,241,0.6)" : "1px solid var(--glass-border)",
                          color: role === r ? "#a5b4fc" : "var(--text-muted)",
                        }}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <button
                type="submit"
                className="mt-1 w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)", boxShadow: "0 4px 20px rgba(99,102,241,0.35)" }}
              >
                {mode === "login"  && <><span>Sign In</span>              <ArrowRight className="w-4 h-4" /></>}
                {mode === "signup" && <><span>Create Account</span>       <ArrowRight className="w-4 h-4" /></>}
                {mode === "forgot" && <><span>Send Reset Link</span>      <ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>

            {/* Mode switcher */}
            <p className="text-center text-xs mt-5" style={{ color: "var(--text-muted)" }}>
              {mode === "login" && (
                <>Don&apos;t have an account?{" "}
                  <button onClick={() => setMode("signup")} className="font-semibold transition-colors hover:opacity-80" style={{ color: "#6366f1" }}>Sign up free</button>
                </>
              )}
              {mode === "signup" && (
                <>Already have an account?{" "}
                  <button onClick={() => setMode("login")} className="font-semibold transition-colors hover:opacity-80" style={{ color: "#6366f1" }}>Sign in</button>
                </>
              )}
              {mode === "forgot" && (
                <>Remembered it?{" "}
                  <button onClick={() => setMode("login")} className="font-semibold transition-colors hover:opacity-80" style={{ color: "#6366f1" }}>Back to sign in</button>
                </>
              )}
            </p>
          </div>

          {/* Back to app */}
          <p className="text-center text-xs mt-4" style={{ color: "var(--text-muted)" }}>
            <Link href="/" className="transition-colors hover:opacity-80" style={{ color: "var(--text-muted)" }}>
              ← Back to SignBridge AI
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
