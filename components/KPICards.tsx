"use client";

interface KPI {
  value: string;
  trend: "positive" | "negative" | "neutral";
  change?: string;
  label?: string;
}

interface KPIData {
  revenue_run_rate: KPI;
  geo_concentration: KPI;
  benchmark_variance: KPI;
  working_capital_days: KPI;
}

const trendColor = {
  positive: "text-emerald-300",
  negative: "text-rose-300",
  neutral: "text-cyan-200",
};

const trendBg = {
  positive: "bg-emerald-400/10 border-emerald-300/30",
  negative: "bg-rose-400/10 border-rose-300/30",
  neutral: "bg-cyan-300/10 border-cyan-300/35",
};

const trendArrow = {
  positive: "↑",
  negative: "↓",
  neutral: "→",
};

const KPICard = ({
  title,
  kpi,
}: {
  title: string;
  kpi: KPI;
}) => (
  <div className="surface-glass rounded-xl p-4 flex flex-col gap-2 transition-transform duration-300 hover:-translate-y-0.5">
    <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-[0.14em]">{title}</p>
    <p className="text-2xl font-semibold text-foreground">
      {kpi.value}
    </p>
    <div className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border w-fit ${trendBg[kpi.trend]}`}>
      <span className={trendColor[kpi.trend]}>{trendArrow[kpi.trend]}</span>
      <span className={trendColor[kpi.trend]}>{kpi.change ?? kpi.label}</span>
    </div>
  </div>
);

export default function KPICards({ data }: { data: KPIData }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-3">
      <KPICard title="Revenue Run-Rate" kpi={data.revenue_run_rate} />
      <KPICard title="Geographic Concentration" kpi={data.geo_concentration} />
      <KPICard title="Benchmark Variance" kpi={data.benchmark_variance} />
      <KPICard title="Working Capital Cycle" kpi={data.working_capital_days} />
    </div>
  );
}
