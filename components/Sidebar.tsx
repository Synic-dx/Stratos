"use client";

import { useState, useRef } from "react";
import Papa from "papaparse";

const INDUSTRIES = [
  "Precision Manufacturing",
  "Sustainable Tech / Recycling",
  "Retail",
  "D2C / E-Commerce",
  "Agri-processing",
  "Textiles & Garments",
  "Food & Beverages",
  "Logistics & Warehousing",
  "Healthcare / Pharma",
  "Construction Materials",
];

const CONSTRAINTS = [
  "Working Capital",
  "Customer Churn",
  "Supply Chain Bottlenecks",
  "Margin Compression",
  "Geographic Concentration",
  "Skilled Labour Shortage",
  "GST / Compliance Overhead",
  "Digital Transformation",
  "Distributor Margin Pressure",
];

interface SidebarProps {
  onAnalyze: (params: {
    industry: string;
    geography: string;
    constraint: string;
    csvSummary: string;
  }) => void;
  loading: boolean;
  mode?: "docked" | "intro";
}

export default function Sidebar({ onAnalyze, loading, mode = "docked" }: SidebarProps) {
  const [industry, setIndustry] = useState("");
  const [geography, setGeography] = useState("");
  const [constraint, setConstraint] = useState("");
  const [fileInfo, setFileInfo] = useState<{ name: string; rows: number } | null>(null);
  const [csvSummary, setCsvSummary] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file) return;
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (ext !== "csv" && ext !== "xlsx") {
      alert("Only .csv or .xlsx files are supported.");
      return;
    }
    if (ext === "csv") {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (result) => {
          const rows = result.data.length;
          const cols = result.meta.fields ?? [];
          setFileInfo({ name: file.name, rows });
          const sample = (result.data as Record<string, unknown>[]).slice(0, 3);
          setCsvSummary(
            `Columns: ${cols.join(", ")}. Total rows: ${rows}. Sample: ${JSON.stringify(sample)}`
          );
        },
      });
    } else {
      setFileInfo({ name: file.name, rows: 0 });
      setCsvSummary(`File: ${file.name} (Excel — row count not parsed client-side)`);
    }
  };

  const canSubmit = industry && geography && constraint && !loading;
  const rootClasses =
    mode === "intro"
      ? "w-full h-full flex flex-col rounded-2xl border border-border surface-glass overflow-y-auto"
      : "w-full h-full flex flex-col border-r border-border bg-sidebar/80 backdrop-blur-xl overflow-y-auto";

  const titleClasses =
    mode === "intro"
      ? "text-3xl md:text-4xl font-semibold text-sidebar-foreground leading-tight tracking-[0.08em] uppercase"
      : "text-xl font-semibold text-sidebar-foreground leading-tight tracking-[0.08em] uppercase";

  const subtitleClasses =
    mode === "intro"
      ? "text-sm text-muted-foreground mt-2 tracking-[0.2em] uppercase"
      : "text-[11px] text-muted-foreground mt-1 tracking-[0.24em] uppercase";

  const sectionLabelClasses =
    mode === "intro"
      ? "block text-sm font-semibold text-muted-foreground uppercase tracking-[0.12em] mb-2"
      : "block text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.18em] mb-2";

  const inputClasses =
    mode === "intro"
      ? "w-full text-base bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/25 transition-all"
      : "w-full text-sm bg-card border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/25 transition-all";

  return (
    <aside className={rootClasses}>
      {/* Header */}
      <div className="px-5 py-5 border-b border-sidebar-border relative">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
        <h1
          className={titleClasses}
        >
          Stratos
        </h1>
        <p className={subtitleClasses}>MSME Diagnostics</p>
      </div>

      <div className={`flex flex-col gap-5 px-5 py-5 flex-1 ${mode === "intro" ? "md:px-8 md:py-7" : ""}`}>
        {/* File Upload */}
        <div>
          <label className={sectionLabelClasses}>
            Data File
          </label>
          <div
            className={`border rounded-lg p-4 text-center cursor-pointer transition-all duration-300 ${
              dragOver
                ? "border-cyan-300 bg-cyan-300/12 cyan-glow"
                : "border-border bg-card/70 hover:border-cyan-300/60 hover:bg-card"
            }`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const f = e.dataTransfer.files[0];
              if (f) handleFile(f);
            }}
            onClick={() => fileRef.current?.click()}
          >
            {fileInfo ? (
              <div>
                <p className="text-xs font-semibold text-foreground truncate">{fileInfo.name}</p>
                {fileInfo.rows > 0 && (
                  <p className="text-sm text-muted-foreground mt-0.5">{fileInfo.rows.toLocaleString()} rows detected</p>
                )}
              </div>
            ) : (
              <div>
                <p className="text-sm text-muted-foreground">Drop .csv or .xlsx here</p>
                <p className="text-sm text-muted-foreground/80 mt-1">or click to browse</p>
              </div>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.xlsx"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
          <p className="text-sm text-muted-foreground/80 mt-1">Optional - audit runs without data</p>
        </div>

        {/* Industry */}
        <div>
          <label className={sectionLabelClasses}>
            Industry Segment <span className="text-red-500">*</span>
          </label>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className={inputClasses}
          >
            <option value="">Select segment...</option>
            {INDUSTRIES.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>

        {/* Geography */}
        <div>
          <label className={sectionLabelClasses}>
            Primary Geography <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={geography}
            onChange={(e) => setGeography(e.target.value)}
            placeholder="e.g. Indore, MP"
            className={`${inputClasses} placeholder:text-muted-foreground`}
          />
        </div>

        {/* Key Constraint */}
        <div>
          <label className={sectionLabelClasses}>
            Key Constraint <span className="text-red-500">*</span>
          </label>
          <select
            value={constraint}
            onChange={(e) => setConstraint(e.target.value)}
            className={inputClasses}
          >
            <option value="">Select constraint...</option>
            {CONSTRAINTS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <div className="mt-auto pt-4">
          <button
            disabled={!canSubmit}
            onClick={() =>
              onAnalyze({ industry, geography, constraint, csvSummary })
            }
            className={`w-full py-3.5 ${mode === "intro" ? "text-base" : "text-sm"} font-semibold rounded-lg uppercase tracking-[0.14em] transition-all duration-300 ${
              canSubmit
                ? "bg-cyan-300 text-slate-950 hover:bg-cyan-200 hover:cyan-glow cursor-pointer"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            {loading ? "Executing Audit..." : "Execute Quantitative Audit"}
          </button>
          {!canSubmit && !loading && (
            <p className="text-sm text-muted-foreground mt-1 text-center">Fill required fields to proceed</p>
          )}
        </div>
      </div>
    </aside>
  );
}
