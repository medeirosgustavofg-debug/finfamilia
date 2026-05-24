"use client";

import Link from "next/link";
import { CreditCard as CreditCardIcon, ArrowRight, AlertTriangle, CheckCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { mockCreditCards } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

// ----------------------------------------------------------
// Due date helpers
// ----------------------------------------------------------

function getDueDate(dueDay: number): Date {
  const now = new Date();
  const due = new Date(now.getFullYear(), now.getMonth(), dueDay);
  // If due date has passed this month, push to next month
  if (due < now) {
    due.setMonth(due.getMonth() + 1);
  }
  return due;
}

function daysUntilDue(dueDay: number): number {
  const now = new Date();
  const due = getDueDate(dueDay);
  const diff = due.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function formatDueDate(dueDay: number): string {
  const due = getDueDate(dueDay);
  return due.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

// ----------------------------------------------------------
// Brand chip
// ----------------------------------------------------------

function BrandChip({ brand }: { brand: string }) {
  const brandColors: Record<string, string> = {
    visa: "text-blue-400",
    mastercard: "text-orange-400",
    amex: "text-sky-400",
    elo: "bg-yellow-500 text-black",
    hipercard: "text-red-400",
  };
  return (
    <span
      className={[
        "text-[10px] font-bold uppercase tracking-wider",
        brandColors[brand] ?? "text-slate-400",
      ].join(" ")}
    >
      {brand}
    </span>
  );
}

// ----------------------------------------------------------
// Individual credit card row
// ----------------------------------------------------------

interface CreditCardRowProps {
  card: (typeof mockCreditCards)[0];
}

function CreditCardRow({ card }: CreditCardRowProps) {
  const days = daysUntilDue(card.dueDay);
  const isUrgent = days <= 7;
  const isVeryUrgent = days <= 3;
  const usagePercent = ((card.creditLimit - card.availableCredit) / card.creditLimit) * 100;

  return (
    <div className="group p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800/70 transition-colors duration-150 border border-slate-700/30">
      {/* Top row: card info + due date */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5">
          {/* Card icon */}
          <div
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: `${card.color}22` }}
          >
            <CreditCardIcon
              size={17}
              style={{ color: card.color }}
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-200 leading-tight">
              {card.name}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <BrandChip brand={card.brand} />
              <span className="text-xs text-slate-500">•••• {card.lastFourDigits}</span>
            </div>
          </div>
        </div>

        {/* Due date badge */}
        <div
          className={[
            "flex flex-col items-end flex-shrink-0",
          ].join(" ")}
        >
          <span
            className={[
              "inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-lg",
              isVeryUrgent
                ? "bg-red-500/20 text-red-400"
                : isUrgent
                ? "bg-amber-500/20 text-amber-400"
                : "bg-slate-700/60 text-slate-300",
            ].join(" ")}
          >
            {isUrgent ? <AlertTriangle size={10} /> : <CheckCircle size={10} />}
            {days === 0
              ? "Hoje"
              : days === 1
              ? "Amanhã"
              : `${days}d`}
          </span>
          <span className="text-[10px] text-slate-500 mt-0.5">
            vence {formatDueDate(card.dueDay)}
          </span>
        </div>
      </div>

      {/* Invoice amount */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-400">Fatura atual</span>
        <span
          className={[
            "text-sm font-bold tabular-nums",
            isUrgent ? "text-amber-400" : "text-slate-100",
          ].join(" ")}
        >
          {formatCurrency(card.currentInvoiceAmount)}
        </span>
      </div>

      {/* Limit usage bar */}
      <Progress
        value={usagePercent}
        max={100}
        size="xs"
        variant={
          usagePercent >= 90
            ? "danger"
            : usagePercent >= 70
            ? "warning"
            : "violet"
        }
      />
      <div className="flex items-center justify-between mt-1">
        <span className="text-[10px] text-slate-500 tabular-nums">
          {formatCurrency(card.creditLimit - card.availableCredit)} usado
        </span>
        <span className="text-[10px] text-slate-500 tabular-nums">
          limite {formatCurrency(card.creditLimit)}
        </span>
      </div>
    </div>
  );
}

// ----------------------------------------------------------
// CreditCardWidget
// ----------------------------------------------------------

export default function CreditCardWidget() {
  const totalDue = mockCreditCards.reduce(
    (sum, c) => sum + c.currentInvoiceAmount,
    0
  );

  return (
    <Card variant="glass" className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Cartões de crédito</CardTitle>
            <p className="text-xs text-slate-400 mt-0.5">
              Total em faturas:{" "}
              <span className="font-semibold text-amber-400 tabular-nums">
                {formatCurrency(totalDue)}
              </span>
            </p>
          </div>
          <span className="text-xs text-slate-400 bg-slate-800/60 px-2 py-1 rounded-lg">
            {mockCreditCards.length} cartões
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pt-4 pb-0 space-y-2.5">
        {mockCreditCards.map((card) => (
          <CreditCardRow key={card.id} card={card} />
        ))}
      </CardContent>

      <CardFooter className="mt-4">
        <Link
          href="/cards"
          className="flex items-center gap-1.5 text-xs font-medium text-violet-400 hover:text-violet-300 transition-colors mx-auto"
        >
          Gerenciar cartões
          <ArrowRight size={13} />
        </Link>
      </CardFooter>
    </Card>
  );
}
