"use client";

import Link from "next/link";
import { Shield, Plane, Home, ArrowRight, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { mockGoals } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { GoalStatus } from "@/lib/types";

// ----------------------------------------------------------
// Goal icon map
// ----------------------------------------------------------

const goalIconMap: Record<string, React.ReactNode> = {
  shield: <Shield size={16} />,
  plane: <Plane size={16} />,
  home: <Home size={16} />,
};

function GoalIcon({ icon, color }: { icon: string; color: string }) {
  return (
    <div
      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
      style={{ backgroundColor: `${color}22`, color }}
    >
      {goalIconMap[icon] ?? <Shield size={16} />}
    </div>
  );
}

// ----------------------------------------------------------
// Status badge
// ----------------------------------------------------------

function StatusBadge({ status }: { status: GoalStatus }) {
  const config: Record<
    GoalStatus,
    { label: string; icon: React.ReactNode; cls: string }
  > = {
    [GoalStatus.ON_TRACK]: {
      label: "No prazo",
      icon: <CheckCircle2 size={11} />,
      cls: "bg-emerald-500/15 text-emerald-400",
    },
    [GoalStatus.BEHIND]: {
      label: "Atrasado",
      icon: <AlertCircle size={11} />,
      cls: "bg-red-500/15 text-red-400",
    },
    [GoalStatus.AHEAD]: {
      label: "Adiantado",
      icon: <CheckCircle2 size={11} />,
      cls: "bg-blue-500/15 text-blue-400",
    },
    [GoalStatus.COMPLETED]: {
      label: "Concluído",
      icon: <CheckCircle2 size={11} />,
      cls: "bg-violet-500/15 text-violet-400",
    },
    [GoalStatus.PAUSED]: {
      label: "Pausado",
      icon: <Clock size={11} />,
      cls: "bg-slate-500/15 text-slate-400",
    },
  };

  const { label, icon, cls } = config[status];

  return (
    <span
      className={[
        "inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md",
        cls,
      ].join(" ")}
    >
      {icon}
      {label}
    </span>
  );
}

// ----------------------------------------------------------
// Progress bar variant by status
// ----------------------------------------------------------

function progressVariant(status: GoalStatus): "success" | "warning" | "danger" | "violet" {
  if (status === GoalStatus.ON_TRACK || status === GoalStatus.AHEAD || status === GoalStatus.COMPLETED)
    return "success";
  if (status === GoalStatus.BEHIND) return "warning";
  return "violet";
}

// ----------------------------------------------------------
// GoalsWidget
// ----------------------------------------------------------

export default function GoalsWidget() {
  const goals = mockGoals.slice(0, 3);

  return (
    <Card variant="glass" className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Metas financeiras</CardTitle>
          <span className="text-xs text-slate-400 bg-slate-800/60 px-2 py-1 rounded-lg">
            {goals.length} ativas
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pt-4 pb-0 space-y-5">
        {goals.map((goal) => {
          const pct = Math.min(
            (goal.currentAmount / goal.targetAmount) * 100,
            100
          );
          const remaining = goal.targetAmount - goal.currentAmount;

          return (
            <div key={goal.id} className="group">
              {/* Header row */}
              <div className="flex items-start gap-3 mb-2">
                <GoalIcon icon={goal.icon} color={goal.color} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <p className="text-sm font-semibold text-slate-200 truncate">
                      {goal.name}
                    </p>
                    <StatusBadge status={goal.status} />
                  </div>
                  {goal.description && (
                    <p className="text-xs text-slate-500 truncate">
                      {goal.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Progress bar */}
              <Progress
                value={pct}
                max={100}
                variant={progressVariant(goal.status)}
                size="sm"
              />

              {/* Amount details */}
              <div className="flex items-center justify-between mt-1.5">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-semibold tabular-nums" style={{ color: goal.color }}>
                    {formatCurrency(goal.currentAmount)}
                  </span>
                  <span className="text-xs text-slate-500">
                    de {formatCurrency(goal.targetAmount)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 tabular-nums">
                    {pct.toFixed(0)}%
                  </span>
                  <span className="text-slate-700 text-xs">·</span>
                  <span className="text-xs text-slate-500">
                    até {formatDate(goal.targetDate)}
                  </span>
                </div>
              </div>

              {/* Remaining */}
              {remaining > 0 && (
                <p className="text-xs text-slate-500 mt-0.5">
                  Faltam{" "}
                  <span className="text-slate-400 font-medium">
                    {formatCurrency(remaining)}
                  </span>
                  {goal.monthlyContribution && goal.monthlyContribution > 0 && (
                    <> · contribuição de {formatCurrency(goal.monthlyContribution)}/mês</>
                  )}
                </p>
              )}
            </div>
          );
        })}
      </CardContent>

      <CardFooter className="mt-4">
        <Link
          href="/goals"
          className="flex items-center gap-1.5 text-xs font-medium text-violet-400 hover:text-violet-300 transition-colors mx-auto"
        >
          Ver todas as metas
          <ArrowRight size={13} />
        </Link>
      </CardFooter>
    </Card>
  );
}
