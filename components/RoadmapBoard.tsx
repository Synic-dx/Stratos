"use client";

interface Roadmap {
  days_0_30: string[];
  days_31_60: string[];
  days_61_90: string[];
}

interface Diagnostic {
  finding: string;
  data_point: string;
  severity: "high" | "medium" | "low";
}

const severityStyles = {
  high: "bg-red-500/12 border-red-300/30 text-red-200",
  medium: "bg-amber-500/12 border-amber-300/35 text-amber-200",
  low: "bg-cyan-500/12 border-cyan-300/35 text-cyan-100",
};

const severityDot = {
  high: "bg-red-500",
  medium: "bg-amber-500",
  low: "bg-sky-500",
};

function KanbanColumn({
  title,
  subtitle,
  items,
  accent,
}: {
  title: string;
  subtitle: string;
  items: string[];
  accent: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`px-3 py-2 border-l-4 ${accent} surface-glass rounded-lg`}>
        <p className="text-xs font-semibold text-foreground uppercase tracking-[0.14em]">{title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <div className="flex flex-col gap-2">
        {items.map((item, i) => (
          <div
            key={i}
            className="surface-glass rounded-lg p-3 text-sm text-foreground/90 leading-snug"
          >
            <span className="text-cyan-300 font-bold mr-2">→</span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RoadmapBoard({
  roadmap,
  diagnostics,
}: {
  roadmap: Roadmap;
  diagnostics: Diagnostic[];
}) {
  return (
    <div className="flex flex-col gap-6">
      {/* Diagnostics */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-[0.14em]">
          Key Findings
        </h3>
        <div className="flex flex-col gap-2">
          {diagnostics.map((d, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 border rounded px-3 py-2 text-sm ${severityStyles[d.severity]}`}
            >
              <span className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${severityDot[d.severity]}`} />
              <div>
                <p className="font-semibold">{d.finding}</p>
                <p className="opacity-80 text-xs mt-0.5">{d.data_point}</p>
              </div>
              <span className="ml-auto text-xs font-bold uppercase opacity-60">{d.severity}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Roadmap Kanban */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-[0.14em]">
          MECE Strategic Roadmap
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <KanbanColumn
            title="Days 0-30"
            subtitle="Immediate actions"
            items={roadmap.days_0_30}
            accent="border-l-red-500"
          />
          <KanbanColumn
            title="Days 31-60"
            subtitle="Tactical pivots"
            items={roadmap.days_31_60}
            accent="border-l-amber-500"
          />
          <KanbanColumn
            title="Days 61-90"
            subtitle="Strategic investments"
            items={roadmap.days_61_90}
            accent="border-l-cyan-300"
          />
        </div>
      </div>
    </div>
  );
}
