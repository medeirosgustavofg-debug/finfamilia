"use client";

import Link from "next/link";
import {
  ShoppingCart,
  Car,
  Tv,
  HeartPulse,
  UtensilsCrossed,
  Home,
  Banknote,
  MoreHorizontal,
  ArrowRight,
  TrendingUp,
  Gamepad2,
  ShoppingBag,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { mockTransactions, mockAccounts } from "@/lib/mock-data";
import { formatCurrency, formatShortDate } from "@/lib/utils";
import { TransactionType } from "@/lib/types";

// ----------------------------------------------------------
// Category icon map
// ----------------------------------------------------------

const categoryIconMap: Record<
  string,
  { icon: React.ReactNode; bg: string; color: string }
> = {
  "cat-salary": {
    icon: <Banknote size={15} />,
    bg: "bg-emerald-500/20",
    color: "text-emerald-400",
  },
  "cat-food": {
    icon: <UtensilsCrossed size={15} />,
    bg: "bg-green-500/20",
    color: "text-green-400",
  },
  "cat-transport": {
    icon: <Car size={15} />,
    bg: "bg-blue-500/20",
    color: "text-blue-400",
  },
  "cat-subscriptions": {
    icon: <Tv size={15} />,
    bg: "bg-amber-500/20",
    color: "text-amber-400",
  },
  "cat-income-other": {
    icon: <TrendingUp size={15} />,
    bg: "bg-emerald-500/20",
    color: "text-emerald-400",
  },
  "cat-health": {
    icon: <HeartPulse size={15} />,
    bg: "bg-red-500/20",
    color: "text-red-400",
  },
  "cat-leisure": {
    icon: <Gamepad2 size={15} />,
    bg: "bg-pink-500/20",
    color: "text-pink-400",
  },
  "cat-housing": {
    icon: <Home size={15} />,
    bg: "bg-violet-500/20",
    color: "text-violet-400",
  },
  "cat-shopping": {
    icon: <ShoppingBag size={15} />,
    bg: "bg-teal-500/20",
    color: "text-teal-400",
  },
};

function getCategoryMeta(categoryId: string) {
  return (
    categoryIconMap[categoryId] ?? {
      icon: <MoreHorizontal size={15} />,
      bg: "bg-slate-500/20",
      color: "text-slate-400",
    }
  );
}

// ----------------------------------------------------------
// RecentTransactions
// ----------------------------------------------------------

export default function RecentTransactions() {
  // Show last 7 transactions sorted by date desc
  const transactions = [...mockTransactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 7);

  const accountMap = Object.fromEntries(
    mockAccounts.map((acc) => [acc.id, acc])
  );

  return (
    <Card variant="glass" className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Transações recentes</CardTitle>
          <span className="text-xs text-slate-400 bg-slate-800/60 px-2 py-1 rounded-lg">
            {transactions.length} registros
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pt-3 pb-0">
        <div className="space-y-1">
          {transactions.map((tx, idx) => {
            const { icon, bg, color } = getCategoryMeta(tx.categoryId);
            const account = accountMap[tx.accountId];
            const isIncome = tx.type === TransactionType.INCOME;
            const isLast = idx === transactions.length - 1;

            return (
              <div
                key={tx.id}
                className={[
                  "flex items-center gap-3 py-2.5 px-1 rounded-xl",
                  "hover:bg-slate-800/50 transition-colors duration-100 cursor-pointer group",
                  !isLast && "border-b border-slate-800/50",
                ].join(" ")}
              >
                {/* Icon */}
                <div
                  className={[
                    "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl",
                    bg,
                    color,
                  ].join(" ")}
                >
                  {icon}
                </div>

                {/* Description + account */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate group-hover:text-white transition-colors">
                    {tx.description}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-xs text-slate-500 truncate">
                      {account?.name ?? "Conta"}
                    </span>
                    <span className="text-slate-700 text-xs">·</span>
                    <span className="text-xs text-slate-500 flex-shrink-0">
                      {formatShortDate(tx.date)}
                    </span>
                  </div>
                </div>

                {/* Amount */}
                <div className="flex-shrink-0 text-right">
                  <span
                    className={[
                      "text-sm font-bold tabular-nums",
                      isIncome ? "text-emerald-400" : "text-red-400",
                    ].join(" ")}
                  >
                    {isIncome ? "+" : "−"}
                    {formatCurrency(tx.amount)}
                  </span>
                  {tx.isRecurring && (
                    <p className="text-xs text-slate-500 text-right mt-0.5">
                      recorrente
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>

      <CardFooter className="mt-2">
        <Link
          href="/transactions"
          className="flex items-center gap-1.5 text-xs font-medium text-violet-400 hover:text-violet-300 transition-colors mx-auto"
        >
          Ver todas as transações
          <ArrowRight size={13} />
        </Link>
      </CardFooter>
    </Card>
  );
}
