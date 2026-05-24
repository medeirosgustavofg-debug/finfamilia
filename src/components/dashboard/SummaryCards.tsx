"use client";

import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  currentMonthIncome,
  currentMonthExpenses,
  previousMonthIncome,
  previousMonthExpenses,
} from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

// ----------------------------------------------------------
// Helper — trend badge
// ----------------------------------------------------------

function TrendBadge({
  current,
  previous,
  inverted = false,
}: {
  current: number;
  previous: number;
  inverted?: boolean;
}) {
  const pct = previous === 0 ? 0 : ((current - previous) / previous) * 100;
  const isUp = pct >= 0;
  // For expenses: up is bad (inverted), for income/savings: up is good
  const isGood = inverted ? !isUp : isUp;

  return (
    <span
      className={[
        "inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-md",
        isGood
          ? "bg-emerald-500/15 text-emerald-400"
          : "bg-red-500/15 text-red-400",
      ].join(" ")}
    >
      {isUp ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
      {Math.abs(pct).toFixed(1)}%
    </span>
  );
}

// ----------------------------------------------------------
// Individual metric card
// ----------------------------------------------------------

interface MetricCardProps {
  label: string;
  value: number;
  previous?: number;
  icon: React.ReactNode;
  iconBg: string;
  valueColor: string;
  inverted?: boolean;
  subLabel?: string;
}

function MetricCard({
  label,
  value,
  previous,
  icon,
  iconBg,
  valueColor,
  inverted = false,
  subLabel,
}: MetricCardProps) {
  return (
    <Card variant="glass" className="flex-1 min-w-0">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className={["p-2 rounded-xl", iconBg].join(" ")}>{icon}</div>
          {previous !== undefined && (
            <TrendBadge
              current={value}
              previous={previous}
              inverted={inverted}
            />
          )}
        </div>
        <p className="text-xs text-slate-400 font-medium mb-1 truncate">
          {label}
        </p>
        <p className={["text-xl font-bold tabular-nums", valueColor].join(" ")}>
          {formatCurrency(value)}
        </p>
        {subLabel && (
          <p className="text-xs text-slate-500 mt-1 truncate">{subLabel}</p>
        )}
      </CardContent>
    </Card>
  );
}

// ----------------------------------------------------------
// SummaryCards — 4-card grid
// ----------------------------------------------------------

export default function SummaryCards() {
  const netFlow = currentMonthIncome - currentMonthExpenses;
  const previousNetFlow = previousMonthIncome - previousMonthExpenses;
  // Simulated accumulated savings
  const accumulatedSavings = 37450;
  const previousAccumulated = 34000;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {/* Receitas */}
      <MetricCard
        label="Receitas do mês"
        value={currentMonthIncome}
        previous={previousMonthIncome}
        icon={<TrendingUp size={16} className="text-emerald-400" />}
        iconBg="bg-emerald-500/15"
        valueColor="text-emerald-400"
        subLabel="vs mês anterior"
      />

      {/* Despesas */}
      <MetricCard
        label="Despesas do mês"
        value={currentMonthExpenses}
        previous={previousMonthExpenses}
        icon={<TrendingDown size={16} className="text-red-400" />}
        iconBg="bg-red-500/15"
        valueColor="text-red-400"
        inverted={true}
        subLabel="vs mês anterior"
      />

      {/* Saldo do mês */}
      <MetricCard
        label="Saldo do mês"
        value={netFlow}
        previous={previousNetFlow}
        icon={<Wallet size={16} className="text-violet-400" />}
        iconBg="bg-violet-500/15"
        valueColor={netFlow >= 0 ? "text-violet-400" : "text-red-400"}
        subLabel="receitas − despesas"
      />

      {/* Economia acumulada */}
      <MetricCard
        label="Economia acumulada"
        value={accumulatedSavings}
        previous={previousAccumulated}
        icon={<PiggyBank size={16} className="text-amber-400" />}
        iconBg="bg-amber-500/15"
        valueColor="text-amber-400"
        subLabel="total em reservas"
      />
    </div>
  );
}
