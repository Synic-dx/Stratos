"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";

interface AnalyzeParams {
  industry: string;
  geography: string;
  constraint: string;
  csvSummary: string;
}

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = storedTheme ? storedTheme === "dark" : prefersDark;

    setIsDarkMode(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      window.localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  const handleAnalyze = async (params: AnalyzeParams) => {
    if (!hasStarted && !isLaunching) {
      setIsLaunching(true);
      window.setTimeout(() => {
        setHasStarted(true);
        setIsLaunching(false);
      }, 1100);
    }

    setLoading(true);
    setError(null);
    setData(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });
      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || "API error");
      }
      const json = await res.json();
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  if (!hasStarted) {
    return (
      <div className="h-screen w-screen overflow-hidden flex items-center justify-center px-4 md:px-8">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          className="absolute top-6 right-7 z-20 rounded-full border border-border surface-glass px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground transition duration-300 hover:cyan-glow"
        >
          {isDarkMode ? "Light" : "Dark"} mode
        </button>

        <div className={`w-full max-w-[980px] h-[88vh] max-h-[920px] transition-all duration-700 ${isLaunching ? "intro-launch" : "reveal-up"}`}>
          <Sidebar onAnalyze={handleAnalyze} loading={loading} mode="intro" />
        </div>

        {isLaunching && (
          <div className="intro-overlay fixed inset-0 flex items-center justify-center z-10 pointer-events-none">
            <div className="surface-glass rounded-full px-5 py-2 text-xs uppercase tracking-[0.2em] text-cyan-100">
              Initializing audit canvas
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground reveal-up">
      {/* Left Sidebar — 4 cols (~33%) */}
      <div className="w-[320px] md:w-[340px] flex-shrink-0 h-full">
        <Sidebar onAnalyze={handleAnalyze} loading={loading} />
      </div>

      {/* Right Canvas — 8 cols (~67%) */}
      <div className="flex-1 h-full overflow-hidden bg-transparent relative p-3 md:p-4">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          className="absolute top-6 right-7 z-20 rounded-full border border-border surface-glass px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground transition duration-300 hover:cyan-glow"
        >
          {isDarkMode ? "Light" : "Dark"} mode
        </button>
        {error && (
          <div className="absolute top-6 left-7 right-7 z-10 bg-red-500/12 border border-red-300/50 text-red-200 text-xs px-4 py-3 rounded-lg shadow-sm backdrop-blur-sm">
            <strong>Error:</strong> {error}
          </div>
        )}
        <div className="h-full surface-glass rounded-2xl overflow-hidden">
          <Dashboard data={data} loading={loading} />
        </div>
      </div>
    </div>
  );
}
