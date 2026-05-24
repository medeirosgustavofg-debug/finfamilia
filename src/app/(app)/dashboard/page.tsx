"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  RefreshCw,
} from "lucide-react";
import BalanceCard from "@/components/dashboard/BalanceCard";
import SummaryCards from "@/components/dashboard/SummaryCards";
import ExpensePieChart from "@/components/dashboard/ExpensePieChart";
import CashFlowChart from "@/components/dashboard/CashFlowChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import GoalsWidget from "@/components/dashboard/GoalsWidget";
import PatrimonyChart from "@/components/dashboard/PatrimonyChart";
import CreditCardWidget from "@/components/dashboard/CreditCardWidget";

// ----------------------------------------------------------
// Time-based greeting
// ----------------------------------------------------------

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

// ----------------------------------------------------------
// Month navigator
// ----------------------------------------------------------

const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

function MonthSelector({
  month,
  year,
  onPrev,
  onNext,
}: {
  month: number;
  year: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const now = new Date();
  const isCurrentMonth =
    month === now.getMonth() && year === now.getFullYear();

  return (
    <div className="flex items-center gap-1 bg-slate-800/60 border border-slate-700/50 rounded-xl px-1 py-1">
      <button
        onClick={onPrev}
        className="p-1.5 rounded-lg hover:bg-slate-700/60 text-slate-400 hover:text-slate-200 transition-colors"
        aria-label="Mês anterior"
      >
        <ChevronLeft size={15} />
      </button>

      <div className="flex items-center gap-1.5 px-2">
        <CalendarDays size={13} className="text-violet-400" />
        <span className="text-sm font-medium text-slate-200 min-w-[120px] text-center">
          {MONTHS[month]} {year}
        </span>
        {isCurrentMonth && (
          <span className="text-[10px] bg-violet-500/20 text-violet-400 px-1.5 py-0.5 rounded font-semibold">
            atual
          </span>
        )}
      </div>

      <button
        onClick={onNext}
        disabled={isCurrentMonth}
        className="p-1.5 rounded-lg hover:bg-slate-700/60 text-slate-400 hover:text-slate-200 transition-colors disabled:opacity-30 disabled:pointer-events-none"
        aria-label="Próximo mês"
      >
        <ChevronRight size={15} />
      </button>
    </div>
  );
}

// ----------------------------------------------------------
// Dashboard page
// ----------------------------------------------------------

export default function DashboardPage() {
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth());
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const greeting = getGreeting();

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear((y) => y - 1);
    } else {
      setSelectedMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    const isCurrentMonth =
      selectedMonth === now.getMonth() && selectedYear === now.getFullYear();
    if (isCurrentMonth) return;
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear((y) => y + 1);
    } else {
      setSelectedMonth((m) => m + 1);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1200);
  };

  return (
    <div className="max-w-screen-2xl mx-auto space-y-6">

        {/* ─── Page header ─────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-50 tracking-tight">
              {greeting}, Gustavo 👋
            </h1>
            <p className="text-sm text-slate-400 mt-0.5">
              Aqui está seu resumo financeiro de{" "}
              <span className="text-slate-300 font-medium">
                {MONTHS[selectedMonth]} {selectedYear}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <MonthSelector
              month={selectedMonth}
              year={selectedYear}
              onPrev={handlePrevMonth}
              onNext={handleNextMonth}
            />
            <button
              onClick={handleRefresh}
              className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
              aria-label="Atualizar dados"
            >
              <RefreshCw
                size={15}
                className={isRefreshing ? "animate-spin" : ""}
              />
            </button>
          </div>
        </div>

        {/* ─── Hero balance card (full width) ──────────── */}
        <BalanceCard />

        {/* ─── 4 summary metric cards ──────────────────── */}
        <SummaryCards />

        {/* ─── Charts row: Cash flow + Expense pie ─────── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3">
            <CashFlowChart />
          </div>
          <div className="lg:col-span-2">
            <ExpensePieChart />
          </div>
        </div>

        {/* ─── Patrimony chart (full width) ────────────── */}
        <PatrimonyChart />

        {/* ─── Bottom row: Transactions + Goals + Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          <RecentTransactions />
          <GoalsWidget />
          <CreditCardWidget />
        </div>

        {/* ─── Footer spacer for mobile bottom nav ─────── */}
        <div className="h-4" />
      </div>
  );
}
