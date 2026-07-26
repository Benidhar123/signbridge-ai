"use client";
import React, { useEffect, useRef, useState } from "react";
import { ISLSign } from "@/lib/islSigns";

interface SignDisplayProps {
  sign: ISLSign;
  size?: number;
  animate?: boolean;
  interval?: number;
  showLabel?: boolean;
  showSteps?: boolean;
  compact?: boolean;
}

/** Mini body silhouette showing where the sign is performed */
function BodyPositionIcon({ position }: { position: string }) {
  const pos = position.toLowerCase();
  // Map position keywords to y-coordinate on a 60-height silhouette
  const getYPct = () => {
    if (pos.includes("forehead") || pos.includes("temple") || pos.includes("head")) return 10;
    if (pos.includes("face") || pos.includes("chin") || pos.includes("lip") || pos.includes("mouth")) return 20;
    if (pos.includes("neck")) return 30;
    if (pos.includes("chest") || pos.includes("shoulder")) return 42;
    if (pos.includes("waist") || pos.includes("stomach")) return 58;
    if (pos.includes("forward") || pos.includes("front") || pos.includes("center")) return 38;
    if (pos.includes("upper arm") || pos.includes("arm")) return 48;
    return 38;
  };
  const y = getYPct();
  return (
    <svg width="32" height="64" viewBox="0 0 32 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* head */}
      <circle cx="16" cy="8" r="6" fill="none" stroke="rgba(99,102,241,0.5)" strokeWidth="1.5"/>
      {/* neck */}
      <line x1="16" y1="14" x2="16" y2="18" stroke="rgba(99,102,241,0.5)" strokeWidth="1.5"/>
      {/* torso */}
      <rect x="8" y="18" width="16" height="22" rx="4" fill="none" stroke="rgba(99,102,241,0.5)" strokeWidth="1.5"/>
      {/* arms */}
      <line x1="8"  y1="20" x2="2"  y2="34" stroke="rgba(99,102,241,0.5)" strokeWidth="1.5"/>
      <line x1="24" y1="20" x2="30" y2="34" stroke="rgba(99,102,241,0.5)" strokeWidth="1.5"/>
      {/* legs */}
      <line x1="12" y1="40" x2="10" y2="56" stroke="rgba(99,102,241,0.5)" strokeWidth="1.5"/>
      <line x1="20" y1="40" x2="22" y2="56" stroke="rgba(99,102,241,0.5)" strokeWidth="1.5"/>
      {/* position indicator dot */}
      <circle cx="16" cy={y} r="3.5" fill="#6366f1" opacity="0.9"/>
      <circle cx="16" cy={y} r="6" fill="rgba(99,102,241,0.2)"/>
    </svg>
  );
}

export default function SignDisplay({
  sign,
  size = 120,
  animate = false,
  interval = 900,
  showLabel = true,
  showSteps = false,
  compact = false,
}: SignDisplayProps) {
  const [showSecond, setShowSecond] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const hasTwo = !!sign.svgPath2;

  useEffect(() => {
    if (!animate || !hasTwo) return;
    timerRef.current = setInterval(() => setShowSecond((v) => !v), interval);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [animate, hasTwo, interval]);

  useEffect(() => { setShowSecond(false); }, [sign.label]);

  const currentSvg = showSecond && sign.svgPath2 ? sign.svgPath2 : sign.svgPath;

  // ── Compact mode (thumbnail for grids / lists) ───────────────────────────
  if (compact) {
    const thumbSize = Math.round(size * 0.65);
    return (
      <div className="flex flex-col items-center gap-1.5">
        <div
          className="rounded-xl overflow-hidden transition-all duration-300"
          style={{
            border: "1.5px solid rgba(99,102,241,0.35)",
            background: "rgba(99,102,241,0.05)",
            padding: 4,
            width: thumbSize + 8,
            height: thumbSize + 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Scale the SVG to thumbSize */}
          <div
            style={{ width: thumbSize, height: thumbSize, overflow: "hidden" }}
            dangerouslySetInnerHTML={{
              __html: currentSvg.replace(
                /width="\d+" height="\d+"/,
                `width="${thumbSize}" height="${thumbSize}"`
              ),
            }}
          />
        </div>
        {showLabel && (
          <p className="text-xs font-bold gradient-text text-center leading-tight">{sign.label}</p>
        )}
      </div>
    );
  }

  // ── Full mode ─────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col items-center gap-3 w-full">

      {/* Handshape badge */}
      <div className="flex items-center gap-2">
        <span
          className="badge"
          style={{
            background: "rgba(99,102,241,0.15)",
            color: "#a5b4fc",
            border: "1px solid rgba(99,102,241,0.3)",
          }}
        >
          {sign.handshape}
        </span>
        {hasTwo && (
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            {showSecond ? "Position 2" : "Position 1"}
          </span>
        )}
      </div>

      {/* Hand SVG(s) + body position diagram */}
      <div className="flex items-center gap-4">
        {/* Primary hand */}
        <div
          className="rounded-2xl overflow-hidden transition-all duration-400"
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.04))",
            border: `2px solid ${showSecond ? "rgba(99,102,241,0.2)" : "rgba(99,102,241,0.45)"}`,
            padding: 10,
            boxShadow: !showSecond ? "0 0 18px rgba(99,102,241,0.2)" : "none",
          }}
          dangerouslySetInnerHTML={{
            __html: sign.svgPath.replace(
              /width="\d+" height="\d+"/,
              `width="${size}" height="${Math.round(size * 1.17)}"`
            ),
          }}
        />

        {/* Second hand (if exists) */}
        {sign.svgPath2 && (
          <div
            className="rounded-2xl overflow-hidden transition-all duration-400"
            style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.04))",
              border: `2px solid ${showSecond ? "rgba(99,102,241,0.45)" : "rgba(99,102,241,0.2)"}`,
              padding: 10,
              boxShadow: showSecond ? "0 0 18px rgba(99,102,241,0.2)" : "none",
            }}
            dangerouslySetInnerHTML={{
              __html: sign.svgPath2.replace(
                /width="\d+" height="\d+"/,
                `width="${size}" height="${Math.round(size * 1.17)}"`
              ),
            }}
          />
        )}

        {/* Body position diagram */}
        <div className="flex flex-col items-center gap-1">
          <BodyPositionIcon position={sign.position} />
          <p className="text-xs text-center" style={{ color: "var(--text-muted)", maxWidth: 36, lineHeight: 1.2 }}>
            {sign.position.split(",")[0].split(" ").slice(0, 2).join(" ")}
          </p>
        </div>
      </div>

      {/* Step dots (position 1 / 2) */}
      {hasTwo && (
        <div className="flex gap-1.5">
          {[false, true].map((isSecond) => (
            <button
              key={String(isSecond)}
              onClick={() => setShowSecond(isSecond)}
              className="rounded-full transition-all duration-200"
              style={{
                width: showSecond === isSecond ? 22 : 8,
                height: 8,
                background: showSecond === isSecond ? "#6366f1" : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>
      )}

      {/* Label */}
      {showLabel && (
        <div className="text-center">
          <p className="text-lg font-bold gradient-text leading-tight">{sign.label}</p>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            {sign.handshape} · {sign.position.split(",")[0]}
          </p>
        </div>
      )}

      {/* Steps */}
      {showSteps && (
        <ol className="w-full space-y-1.5">
          {sign.steps.map((step, i) => {
            // Highlight current step: step 0 = position 1, step ≥1 = position 2
            const active = hasTwo
              ? (showSecond ? i >= 1 : i === 0)
              : true;
            return (
              <li
                key={i}
                className="flex gap-2.5 text-xs p-2.5 rounded-xl"
                style={{
                  background: active ? "rgba(99,102,241,0.12)" : "var(--glass-bg)",
                  border: `1px solid ${active ? "rgba(99,102,241,0.35)" : "var(--glass-border)"}`,
                  color: active ? "#a5b4fc" : "var(--text-muted)",
                }}
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{
                    background: active ? "#6366f1" : "rgba(255,255,255,0.08)",
                    color: active ? "white" : "var(--text-muted)",
                  }}
                >
                  {i + 1}
                </span>
                {step}
              </li>
            );
          })}
        </ol>
      )}

      {/* Movement description */}
      {showSteps && (
        <div
          className="w-full p-3 rounded-xl text-xs flex items-center gap-2"
          style={{ background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.2)", color: "#67e8f9" }}
        >
          <span>↗</span>
          <span>{sign.movement}</span>
        </div>
      )}
    </div>
  );
}
