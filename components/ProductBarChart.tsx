"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface Product {
  name: string;
  revenue: number;
  margin: number;
}

const formatINR = (v: number) =>
  v >= 100 ? `₹${(v / 100).toFixed(1)}Cr` : `₹${v}L`;

export default function ProductBarChart({ data }: { data: Product[] }) {
  return (
    <div className="surface-glass rounded-xl p-4">
      <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-[0.14em]">
        Product / Branch Performance
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 40, left: 8, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.24)" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatINR}
          />
          <YAxis
            dataKey="name"
            type="category"
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            width={90}
          />
          <Tooltip
            formatter={(value, name) => [
              name === "revenue" ? formatINR(Number(value)) : `${value}%`,
              name === "revenue" ? "Revenue" : "Margin %",
            ]}
            contentStyle={{ border: "1px solid rgba(56,189,248,0.36)", borderRadius: 8, fontSize: 12, background: "rgba(15,23,42,0.92)", color: "#e2e8f0" }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, color: "#94a3b8" }}
            formatter={(value) => (value === "revenue" ? "Revenue" : "Margin %")}
          />
          <Bar dataKey="revenue" fill="#38bdf8" radius={[0, 2, 2, 0]} barSize={14} />
          <Bar dataKey="margin" fill="#cbd5e1" radius={[0, 2, 2, 0]} barSize={14} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
