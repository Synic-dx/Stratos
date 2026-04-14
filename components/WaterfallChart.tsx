"use client";

import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
  LabelList,
} from "recharts";

interface WaterfallNode {
  name: string;
  value: number;
  type: "base" | "positive" | "negative" | "total";
}

// Transform flat data into waterfall (start, value) pairs
function buildWaterfall(nodes: WaterfallNode[]) {
  let running = 0;
  return nodes.map((node) => {
    if (node.type === "base" || node.type === "total") {
      const start = node.type === "total" ? 0 : 0;
      const result = { ...node, start: 0, display: node.value };
      if (node.type === "base") {
        running = node.value;
      } else {
        result.start = 0;
        result.display = running;
      }
      return result;
    }
    const start = node.value < 0 ? running + node.value : running;
    const display = Math.abs(node.value);
    running += node.value;
    return { ...node, start, display };
  });
}

const COLORS: Record<string, string> = {
  base: "#38bdf8",
  positive: "#34d399",
  negative: "#fb7185",
  total: "#e2e8f0",
};

const formatINR = (v: number) =>
  v >= 100 ? `₹${(v / 100).toFixed(1)}Cr` : `₹${v}L`;

export default function WaterfallChart({ data }: { data: WaterfallNode[] }) {
  const chartData = buildWaterfall(data);

  return (
    <div className="surface-glass rounded-xl p-4">
      <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-[0.14em]">
        Revenue / Cost Bridge
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <ComposedChart data={chartData} margin={{ top: 20, right: 16, left: 8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.24)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatINR}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            width={55}
          />
          <Tooltip
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formatter={(_value: unknown, _name: unknown, props: any) => [
              formatINR(props.payload?.value ?? 0),
              props.payload?.name,
            ]}
            contentStyle={{ border: "1px solid rgba(56,189,248,0.36)", borderRadius: 8, fontSize: 12, background: "rgba(15,23,42,0.92)", color: "#e2e8f0" }}
          />
          {/* Invisible base bar for stacking */}
          <Bar dataKey="start" stackId="a" fill="transparent" />
          <Bar dataKey="display" stackId="a" radius={[2, 2, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={index} fill={COLORS[entry.type] ?? "#64748B"} />
            ))}
            <LabelList
              dataKey="display"
              position="top"
              formatter={(v: unknown) => formatINR(Number(v))}
              style={{ fontSize: 10, fill: "#cbd5e1" }}
            />
          </Bar>
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
