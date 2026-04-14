"use client";

import KPICards from "./KPICards";
import WaterfallChart from "./WaterfallChart";
import ProductBarChart from "./ProductBarChart";
import RoadmapBoard from "./RoadmapBoard";
import LoadingState from "./LoadingState";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function Dashboard({ data, loading }: { data: any; loading: boolean }) {
  if (loading) return <LoadingState />;

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center gap-4 select-none px-6 reveal-up">
        <p
          className="text-4xl md:text-6xl font-semibold text-foreground/20 tracking-[0.18em] uppercase"
        >
          AWAITING DATA
        </p>
        <p className="text-sm text-muted-foreground max-w-md">Configure the diagnostic intake and execute the audit.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 overflow-y-auto h-full">
      {/* Block 1: KPIs */}
      <section className="reveal-up" style={{ animationDelay: "80ms" }}>
        <p className="text-[11px] text-muted-foreground uppercase tracking-[0.2em] mb-3 font-semibold">
          Executive Summary — Financial Health
        </p>
        <KPICards data={data.kpis} />
      </section>

      {/* Block 2: Charts */}
      <section className="reveal-up" style={{ animationDelay: "140ms" }}>
        <p className="text-[11px] text-muted-foreground uppercase tracking-[0.2em] mb-3 font-semibold">
          Quantitative Diagnostics
        </p>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <WaterfallChart data={data.waterfall} />
          <ProductBarChart data={data.products} />
        </div>
      </section>

      {/* Block 3: Roadmap */}
      <section className="reveal-up" style={{ animationDelay: "200ms" }}>
        <p className="text-[11px] text-muted-foreground uppercase tracking-[0.2em] mb-3 font-semibold">
          Strategic Output
        </p>
        <RoadmapBoard roadmap={data.roadmap} diagnostics={data.diagnostics} />
      </section>
    </div>
  );
}
