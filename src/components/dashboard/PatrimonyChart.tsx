"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { mockPatrimonyEvolution } from "@/lib/mock-data";
import type { NetWorthSnapshot } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

// ----------------------------------------------------------
// Compact number formatter for Y-axis
// ----------------------------------------------------------

function compactBRL(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `R$${(value / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `R$${(value / 1_000).toFixed(0)}k`;
  return `R$${value}`;
}

// ----------------------------------------------------------
// Format month labels from Date
// ----------------------------------------------------------

function formatMonthLabel(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
}

// ----------------------------------------------------------
// Custom tooltip
// ----------------------------------------------------------

interface TooltipEntry {
  dataKey?: string;
  value?: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  const netWorth = payload.find((p) => p.dataKey === "netWorth");
  const assets = payload.find((p) => p.dataKey === "totalAssets");
  const liabilities = payload.find((p) => p.dataKey === "totalLiabilities");

  return (
    <div className="bg-slate-800 border border-slate-700/60 rounded-xl p-3 shadow-2xl min-w-[180px]">
      <p className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">
        {label}
      </p>
      {netWorth && (
        <div className="flex items-center justify-between gap-4 mb-1">
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-violet-500 inline-block" />
            Patrimônio
          </span>
          <span className="text-xs font-bold text-violet-400 tabular-nums">
            {formatCurrency(netWorth.value ?? 0)}
          </span>
        </div>
      )}
      {assets && (
        <div className="flex items-center justify-between gap-4 mb-1">
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
            Ativos
          </span>
          <span className="text-xs font-semibold text-emerald-400 tabular-nums">
            {formatCurrency(assets.value ?? 0)}
          </span>
        </div>
      )}
      {liabilities && (
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-red-500 inline-block" />
            Passivos
          </span>
          <span className="text-xs font-semibold text-red-400 tabular-nums">
            {formatCurrency(liabilities.value ?? 0)}
          </span>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------
// PatrimonyChart
// ----------------------------------------------------------

export default function PatrimonyChart() {
  const chartData = mockPatrimonyEvolution.map((snap: NetWorthSnapshot) => ({
    ...snap,
    monthLabel: formatMonthLabel(snap.date),
  }));

  const latestNetWorth = chartData[chartData.length - 1]?.netWorth ?? 0;
  const firstNetWorth = chartData[0]?.netWorth ?? 0;
  const totalGrowth = latestNetWorth - firstNetWorth;
  const growthPercent =
    firstNetWorth === 0 ? 0 : (totalGrowth / firstNetWorth) * 100;

  return (
    <Card variant="glass" className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between flex-wrap gap-2">
          <div>
            <CardTitle>Evolução patrimonial</CardTitle>
            <p className="text-xs text-slate-400 mt-0.5">Últimos 12 meses</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-violet-400 tabular-nums">
              {formatCurrency(latestNetWorth)}
            </p>
            <span
              className={[
                "text-xs font-semibold",
                totalGrowth >= 0 ? "text-emerald-400" : "text-red-400",
              ].join(" ")}
            >
              {totalGrowth >= 0 ? "+" : ""}
              {formatCurrency(totalGrowth)} ({growthPercent.toFixed(1)}%)
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-3 pb-2">
        <div className="h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 8, left: -12, bottom: 0 }}
            >
              <defs>
                <linearGradient id="netWorthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="assetsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#334155"
                strokeOpacity={0.4}
                vertical={false}
              />
              <XAxis
                dataKey="monthLabel"
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                interval={1}
              />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => compactBRL(v)}
                width={60}
                domain={["auto", "auto"]}
              />
              <Tooltip content={<CustomTooltip />} />

              {/* Total assets — subtle background */}
              <Area
                type="monotone"
                dataKey="totalAssets"
                stroke="#34d399"
                strokeWidth={1}
                strokeDasharray="4 3"
                fill="url(#assetsGrad)"
                dot={false}
                activeDot={false}
              />

              {/* Net worth — main line */}
              <Area
                type="monotone"
                dataKey="netWorth"
                stroke="#8b5cf6"
                strokeWidth={2.5}
                fill="url(#netWorthGrad)"
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "#8b5cf6",
                  stroke: "#1e1b4b",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-5 mt-1">
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="h-0.5 w-4 bg-violet-500 inline-block rounded" />
            Patrimônio líquido
          </span>
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="h-px w-4 border-t-2 border-dashed border-emerald-500 inline-block" />
            Total de ativos
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
