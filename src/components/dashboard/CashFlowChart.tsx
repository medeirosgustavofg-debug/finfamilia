"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { mockCashFlow } from "@/lib/mock-data";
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
// Custom tooltip
// ----------------------------------------------------------

interface TooltipEntry {
  dataKey?: string;
  value?: number;
  name?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  const income = payload.find((p) => p.dataKey === "income");
  const expenses = payload.find((p) => p.dataKey === "expenses");
  const net = (income?.value ?? 0) - (expenses?.value ?? 0);

  return (
    <div className="bg-slate-800 border border-slate-700/60 rounded-xl p-3 shadow-2xl min-w-[160px]">
      <p className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">
        {label}
      </p>
      {income && (
        <div className="flex items-center justify-between gap-4 mb-1">
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
            Receitas
          </span>
          <span className="text-xs font-semibold text-emerald-400 tabular-nums">
            {formatCurrency(income.value ?? 0)}
          </span>
        </div>
      )}
      {expenses && (
        <div className="flex items-center justify-between gap-4 mb-2">
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-red-500 inline-block" />
            Despesas
          </span>
          <span className="text-xs font-semibold text-red-400 tabular-nums">
            {formatCurrency(expenses.value ?? 0)}
          </span>
        </div>
      )}
      <div className="border-t border-slate-700/60 pt-2 flex items-center justify-between gap-4">
        <span className="text-xs text-slate-400">Saldo</span>
        <span
          className={[
            "text-xs font-bold tabular-nums",
            net >= 0 ? "text-violet-400" : "text-red-400",
          ].join(" ")}
        >
          {net >= 0 ? "+" : ""}
          {formatCurrency(net)}
        </span>
      </div>
    </div>
  );
}

// ----------------------------------------------------------
// Custom legend
// ----------------------------------------------------------

function CustomLegend() {
  return (
    <div className="flex items-center justify-center gap-5 mt-1">
      <span className="flex items-center gap-1.5 text-xs text-slate-400">
        <span className="h-3 w-3 rounded-sm bg-emerald-500 inline-block opacity-80" />
        Receitas
      </span>
      <span className="flex items-center gap-1.5 text-xs text-slate-400">
        <span className="h-3 w-3 rounded-sm bg-red-500 inline-block opacity-80" />
        Despesas
      </span>
    </div>
  );
}

// ----------------------------------------------------------
// CashFlowChart
// ----------------------------------------------------------

export default function CashFlowChart() {
  return (
    <Card variant="glass" className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Fluxo de caixa</CardTitle>
          <span className="text-xs text-slate-400 bg-slate-800/60 px-2 py-1 rounded-lg">
            Últimos 6 meses
          </span>
        </div>
      </CardHeader>
      <CardContent className="pt-2 pb-2">
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={mockCashFlow}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
              barCategoryGap="30%"
              barGap={3}
            >
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0.7} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f87171" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0.7} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#334155"
                strokeOpacity={0.5}
                vertical={false}
              />
              <XAxis
                dataKey="monthName"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => compactBRL(v)}
                width={60}
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ fill: "rgba(148,163,184,0.06)" }}
              />
              <Bar
                dataKey="income"
                name="Receitas"
                fill="url(#incomeGrad)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="expenses"
                name="Despesas"
                fill="url(#expenseGrad)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <CustomLegend />
      </CardContent>
    </Card>
  );
}
