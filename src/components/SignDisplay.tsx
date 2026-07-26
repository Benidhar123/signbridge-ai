"use client";
import React, { useEffect, useRef, useState } from "react";
import { ISLSign, renderHandSVG } from "@/lib/islSigns";

interface SignDisplayProps {
  sign: ISLSign;
  size?: number;
  /** If true, cycle through the hand positions automatically */
  animate?: boolean;
  /** Interval between hand positions in ms */
  interval?: number;
  showLabel?: boolean;
  showSteps?: boolean;
  compact?: boolean;
}

export default function SignDisplay({
  sign,
  size = 96,
  animate = false,
  interval = 900,
  showLabel = true,
  showSteps = false,
  compact = false,
}: SignDisplayProps) {
  const [handIdx, setHandIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Cycle through hand positions when animating
  useEffect(() => {
    if (!animate || sign.hands.length <= 1) return;
    timerRef.current = setInterval(() => {
      setHandIdx((i) => (i + 1) % sign.hands.length);
    }, interval);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [animate, sign.hands.length, interval]);

  // Reset when sign changes
  useEffect(() => { setHandIdx(0); }, [sign.label]);

  const currentHand = sign.hands[handIdx];
  const svgString = renderHandSVG(currentHand, size);

  if (compact) {
    return (
      <div className="flex flex-col items-center gap-1">
        {/* Hand SVG rows */}
        <div className="flex gap-1 flex-wrap justify-center">
          {sign.hands.map((h, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden transition-all duration-300"
              style={{
                opacity: i === handIdx ? 1 : 0.35,
                transform: i === handIdx ? "scale(1.08)" : "scale(1)",
                border: i === handIdx
                  ? "1.5px solid rgba(99,102,241,0.7)"
                  : "1.5px solid rgba(255,255,255,0.08)",
                background: "rgba(99,102,241,0.06)",
                padding: 4,
              }}
              dangerouslySetInnerHTML={{ __html: renderHandSVG(h, size * 0.7) }}
            />
          ))}
        </div>
        {showLabel && (
          <p className="text-xs font-bold gradient-text mt-1">{sign.label}</p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {/* Main active hand */}
      <div
        className="rounded-2xl overflow-hidden transition-all duration-400 glow-purple"
        style={{
          background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.06))",
          border: "1.5px solid rgba(99,102,241,0.3)",
          padding: 12,
        }}
        dangerouslySetInnerHTML={{ __html: svgString }}
      />

      {/* Handshape name */}
      {showLabel && (
        <div className="text-center">
          <p className="text-lg font-bold gradient-text leading-tight">{sign.label}</p>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            {currentHand.name} · {currentHand.hand} hand · {currentHand.position}
          </p>
        </div>
      )}

      {/* Step indicators */}
      {sign.hands.length > 1 && (
        <div className="flex gap-1.5 justify-center">
          {sign.hands.map((_, i) => (
            <button
              key={i}
              onClick={() => setHandIdx(i)}
              className="rounded-full transition-all duration-200"
              style={{
                width: i === handIdx ? 20 : 8,
                height: 8,
                background: i === handIdx ? "#6366f1" : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>
      )}

      {/* Steps list */}
      {showSteps && (
        <ol className="w-full space-y-1.5">
          {sign.steps.map((step, i) => (
            <li
              key={i}
              className="flex gap-2.5 text-xs p-2.5 rounded-xl"
              style={{
                background: i === handIdx ? "rgba(99,102,241,0.12)" : "var(--glass-bg)",
                border: `1px solid ${i === handIdx ? "rgba(99,102,241,0.35)" : "var(--glass-border)"}`,
                color: i === handIdx ? "#a5b4fc" : "var(--text-muted)",
              }}
            >
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{
                  background: i === handIdx ? "#6366f1" : "rgba(255,255,255,0.08)",
                  color: i === handIdx ? "white" : "var(--text-muted)",
                }}
              >
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
