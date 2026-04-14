"use client";

import { useEffect, useState } from "react";

const STEPS = [
  "Parsing chronological sales data...",
  "Running cohort analysis...",
  "Evaluating geographic variances...",
  "Benchmarking against regional MSME data...",
  "Identifying margin leakage points...",
  "Generating MECE strategic roadmap...",
];

export default function LoadingState() {
  const [step, setStep] = useState(0);
  const [dots, setDots] = useState("");

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setStep((s) => (s + 1) % STEPS.length);
    }, 3500);
    const dotTimer = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "" : d + "."));
    }, 500);
    return () => {
      clearInterval(stepTimer);
      clearInterval(dotTimer);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 py-24 reveal-up">
      {/* Animated bars */}
      <div className="flex items-end gap-1 h-10">
        {[3, 6, 9, 5, 8, 4, 7, 3, 6].map((h, i) => (
          <div
            key={i}
            className="w-2 bg-cyan-300 rounded-sm opacity-80"
            style={{
              height: `${h * 4}px`,
              animation: `pulse-bar 1.2s ease-in-out infinite`,
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}
      </div>

      <div className="text-center">
        <p className="text-sm font-medium text-foreground mb-1 tracking-wide">
          {STEPS[step]}
          <span className="inline-block w-6 text-left">{dots}</span>
        </p>
        <p className="text-xs text-muted-foreground">Executing quantitative audit</p>
      </div>

      {/* Progress bar */}
      <div className="w-64 h-1 bg-muted rounded-full overflow-hidden surface-glass">
        <div
          className="h-full bg-cyan-300 rounded-full"
          style={{ animation: "progress-sweep 20s linear forwards" }}
        />
      </div>

      <style>{`
        @keyframes pulse-bar {
          0%, 100% { transform: scaleY(0.4); opacity: 0.4; }
          50% { transform: scaleY(1); opacity: 1; }
        }
        @keyframes progress-sweep {
          0% { width: 0%; }
          100% { width: 95%; }
        }
      `}</style>
    </div>
  );
}
