"use client";

import { useEffect, useRef, useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  totalNetWorth,
  previousNetWorth,
  currentMonthIncome,
  currentMonthExpenses,
  netWorthChangePercent,
} from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

// ----------------------------------------------------------
// Animated counter hook
// ----------------------------------------------------------

function useCountUp(target: number, duration = 1200) {
  const [current, setCurrent] = useState(0);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    const startValue = 0;
    const startAnimation = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(startValue + (target - startValue) * eased);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(startAnimation);
      } else {
        setCurrent(target);
      }
    };
    rafRef.current = requestAnimationFrame(startAnimation);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return current;
}

// ----------------------------------------------------------
// BalanceCard
// ----------------------------------------------------------

export default function BalanceCard() {
  const [hidden, setHidden] = useState(false);
  const animatedNetWorth = useCountUp(totalNetWorth, 1400);
  const animatedIncome = useCountUp(currentMonthIncome, 1000);
  const animatedExpenses = useCountUp(currentMonthExpenses, 1000);
  const changePercent = parseFloat(netWorthChangePercent as string);
  const isPositive = changePercent >= 0;
  const absoluteChange = totalNetWorth - previousNetWorth;

  return (
    <div className="relative overflow-hidden rounded-2xl p-6 md:p-8">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-700 via-purple-700 to-violet-900" />
      {/* Decorative orbs */}
      <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-purple-400/15 blur-2xl pointer-events-none" />
      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Top row */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-violet-200/80 text-sm font-medium tracking-wide uppercase">
              Patrimônio Líquido
            </p>
            <p className="text-violet-200/60 text-xs mt-0.5">
              Atualizado agora
            </p>
          </div>
          <button
            onClick={() => setHidden((h) => !h)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all duration-150"
            aria-label={hidden ? "Mostrar valores" : "Ocultar valores"}
          >
            {hidden ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {/* Main balance */}
        <div className="mb-6">
          {hidden ? (
            <div className="flex items-center gap-2 mt-1">
              <div className="h-10 w-56 rounded-lg bg-white/20 backdrop-blur-sm" />
            </div>
          ) : (
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight tabular-nums">
              {formatCurrency(animatedNetWorth)}
            </h2>
          )}

          {/* Change badge */}
          <div className="flex items-center gap-2 mt-2">
            <span
              className={[
                "inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg",
                isPositive
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-red-500/20 text-red-300",
              ].join(" ")}
            >
              {isPositive ? (
                <ArrowUpRight size={12} />
              ) : (
                <ArrowDownRight size={12} />
              )}
              {isPositive ? "+" : ""}
              {changePercent}%
            </span>
            {!hidden && (
              <span className="text-xs text-violet-200/60">
                {isPositive ? "+" : ""}
                {formatCurrency(absoluteChange)} vs mês anterior
              </span>
            )}
          </div>
        </div>

        {/* Income vs Expenses row */}
        <div className="grid grid-cols-2 gap-3">
          {/* Income */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="p-1 rounded-lg bg-emerald-400/20">
                <TrendingUp size={12} className="text-emerald-300" />
              </div>
              <span className="text-xs text-violet-200/70 font-medium">
                Receitas do mês
              </span>
            </div>
            {hidden ? (
              <div className="h-5 w-24 rounded bg-white/20" />
            ) : (
              <p className="text-base font-bold text-emerald-300 tabular-nums">
                {formatCurrency(animatedIncome)}
              </p>
            )}
          </div>

          {/* Expenses */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="p-1 rounded-lg bg-red-400/20">
                <TrendingDown size={12} className="text-red-300" />
              </div>
              <span className="text-xs text-violet-200/70 font-medium">
                Despesas do mês
              </span>
            </div>
            {hidden ? (
              <div className="h-5 w-24 rounded bg-white/20" />
            ) : (
              <p className="text-base font-bold text-red-300 tabular-nums">
                {formatCurrency(animatedExpenses)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
