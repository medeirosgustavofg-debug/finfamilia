"use client";

import { useState } from "react";
import {
  Plus,
  Target,
  CheckCircle2,
  Clock,
  PauseCircle,
  AlertTriangle,
  TrendingUp,
  Calendar,
  Pencil,
  Trash2,
  ChevronRight,
  Flag,
  Plane,
  Home,
  Car,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// ─── Types ───────────────────────────────────────────────────────────────────

type GoalStatus = "Em andamento" | "Concluído" | "Pausado" | "Atrasado";

interface Goal {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  status: GoalStatus;
  icon: React.ElementType;
  color: string;
  monthlyContribution: number;
  monthsRemaining: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const goals: Goal[] = [
  {
    id: "1",
    name: "Reserva de Emergência",
    description: "6 meses de despesas guardados para imprevistos",
    targetAmount: 30000,
    currentAmount: 22500,
    deadline: "2025-09-30",
    status: "Em andamento",
    icon: ShieldCheck,
    color: "#8b5cf6",
    monthlyContribution: 1500,
    monthsRemaining: 5,
  },
  {
    id: "2",
    name: "Viagem Europa",
    description: "Roteiro por Portugal, Espanha e França",
    targetAmount: 15000,
    currentAmount: 8200,
    deadline: "2025-12-15",
    status: "Em andamento",
    icon: Plane,
    color: "#38bdf8",
    monthlyContribution: 950,
    monthsRemaining: 7,
  },
  {
    id: "3",
    name: "Entrada Apartamento",
    description: "20% de entrada para financiamento imobiliário",
    targetAmount: 80000,
    currentAmount: 31400,
    deadline: "2027-06-01",
    status: "Em andamento",
    icon: Home,
    color: "#34d399",
    monthlyContribution: 2000,
    monthsRemaining: 25,
  },
  {
    id: "4",
    name: "Carro Novo",
    description: "Troca do veículo atual por um seminovo",
    targetAmount: 45000,
    currentAmount: 45000,
    deadline: "2025-04-30",
    status: "Concluído",
    icon: Car,
    color: "#10b981",
    monthlyContribution: 0,
    monthsRemaining: 0,
  },
  {
    id: "5",
    name: "Fundo de Educação",
    description: "Pós-graduação ou MBA no exterior",
    targetAmount: 20000,
    currentAmount: 4200,
    deadline: "2025-06-30",
    status: "Atrasado",
    icon: GraduationCap,
    color: "#f59e0b",
    monthlyContribution: 300,
    monthsRemaining: 1,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

const formatDate = (dateStr: string) => {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
};

const getProgressPercent = (current: number, target: number) =>
  Math.min(Math.round((current / target) * 100), 100);

const STATUS_CONFIG: Record<
  GoalStatus,
  { label: string; badgeVariant: "success" | "info" | "default" | "danger" | "warning"; icon: React.ElementType; progressVariant: "success" | "violet" | "danger" | "warning" | "default" }
> = {
  "Em andamento": {
    label: "Em andamento",
    badgeVariant: "info",
    icon: Clock,
    progressVariant: "violet",
  },
  Concluído: {
    label: "Concluído",
    badgeVariant: "success",
    icon: CheckCircle2,
    progressVariant: "success",
  },
  Pausado: {
    label: "Pausado",
    badgeVariant: "default",
    icon: PauseCircle,
    progressVariant: "default",
  },
  Atrasado: {
    label: "Atrasado",
    badgeVariant: "danger",
    icon: AlertTriangle,
    progressVariant: "danger",
  },
};

// ─── Circular Progress ────────────────────────────────────────────────────────

interface CircularProgressProps {
  value: number;
  color: string;
  size?: number;
  strokeWidth?: number;
  children?: React.ReactNode;
}

function CircularProgress({ value, color, size = 80, strokeWidth = 7, children }: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (Math.min(value, 100) / 100) * circumference;

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#1e293b"
          strokeWidth={strokeWidth}
        />
        {/* Fill */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Goal Card ────────────────────────────────────────────────────────────────

function GoalCard({ goal }: { goal: Goal }) {
  const pct = getProgressPercent(goal.currentAmount, goal.targetAmount);
  const remaining = goal.targetAmount - goal.currentAmount;
  const config = STATUS_CONFIG[goal.status];
  const StatusIcon = config.icon;
  const GoalIcon = goal.icon;

  return (
    <Card className="group hover:border-slate-700/70 transition-all duration-200 hover:shadow-2xl hover:shadow-black/30">
      <CardContent className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            <CircularProgress value={pct} color={goal.color} size={64} strokeWidth={6}>
              <GoalIcon className="w-5 h-5" style={{ color: goal.color }} />
            </CircularProgress>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-100 leading-tight">{goal.name}</h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug line-clamp-2">{goal.description}</p>
              <div className="mt-1.5">
                <Badge variant={config.badgeVariant} size="sm">
                  <StatusIcon className="w-2.5 h-2.5" />
                  {config.label}
                </Badge>
              </div>
            </div>
          </div>
          {/* Actions (visible on hover) */}
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1.5 rounded-lg hover:bg-slate-700/60 text-slate-500 hover:text-slate-300 transition-colors">
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-colors">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Amounts */}
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-xs text-slate-500">Acumulado</p>
            <p className="text-lg font-bold text-slate-100 tabular-nums">{formatBRL(goal.currentAmount)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Meta</p>
            <p className="text-sm font-semibold text-slate-300 tabular-nums">{formatBRL(goal.targetAmount)}</p>
          </div>
        </div>

        {/* Progress bar */}
        <Progress
          value={pct}
          variant={config.progressVariant}
          size="md"
          showPercent
        />

        {/* Footer info */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800/60">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(goal.deadline)}</span>
          </div>
          {goal.status !== "Concluído" ? (
            <div className="text-right">
              <p className="text-xs text-slate-500">Faltam</p>
              <p className="text-xs font-semibold text-slate-300 tabular-nums">{formatBRL(remaining)}</p>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-xs text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Concluída!
            </div>
          )}
        </div>

        {/* Monthly contribution hint */}
        {goal.status === "Em andamento" && goal.monthlyContribution > 0 && (
          <div className="mt-2 flex items-center gap-1.5 bg-slate-800/40 rounded-lg px-3 py-2">
            <TrendingUp className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
            <span className="text-xs text-slate-400">
              Aportando{" "}
              <span className="text-violet-400 font-semibold">{formatBRL(goal.monthlyContribution)}/mês</span>
              {goal.monthsRemaining > 0 && (
                <> · <span className="text-slate-500">{goal.monthsRemaining} {goal.monthsRemaining === 1 ? "mês" : "meses"} restantes</span></>
              )}
            </span>
          </div>
        )}
        {goal.status === "Atrasado" && (
          <div className="mt-2 flex items-center gap-1.5 bg-red-500/8 border border-red-500/15 rounded-lg px-3 py-2">
            <AlertTriangle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
            <span className="text-xs text-red-400">
              Meta precisa de atenção urgente
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function GoalsPage() {
  const [filterStatus, setFilterStatus] = useState<"Todas" | GoalStatus>("Todas");

  const onTrack = goals.filter((g) => g.status === "Em andamento" || g.status === "Concluído").length;
  const completed = goals.filter((g) => g.status === "Concluído").length;
  const atRisk = goals.filter((g) => g.status === "Atrasado").length;

  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);
  const totalCurrent = goals.reduce((s, g) => s + g.currentAmount, 0);
  const overallPct = getProgressPercent(totalCurrent, totalTarget);

  const statusFilters: Array<"Todas" | GoalStatus> = [
    "Todas",
    "Em andamento",
    "Concluído",
    "Pausado",
    "Atrasado",
  ];

  const filtered = goals.filter(
    (g) => filterStatus === "Todas" || g.status === filterStatus
  );

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-6 space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Metas Financeiras</h1>
          <p className="text-sm text-slate-400 mt-0.5">Acompanhe e realize seus objetivos</p>
        </div>
        <Button variant="default" size="sm">
          <Plus className="w-3.5 h-3.5" />
          Nova Meta
        </Button>
      </div>

      {/* ── Overview Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Overall progress */}
        <Card className="col-span-2 bg-gradient-to-br from-violet-600/20 to-slate-900/20 border-violet-500/20">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <CircularProgress value={overallPct} color="#8b5cf6" size={72} strokeWidth={7}>
                <span className="text-sm font-bold text-violet-400">{overallPct}%</span>
              </CircularProgress>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-400 mb-0.5">Progresso geral</p>
                <p className="text-xl font-bold text-slate-100 tabular-nums">{formatBRL(totalCurrent)}</p>
                <p className="text-xs text-slate-500 tabular-nums">de {formatBRL(totalTarget)}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <Flag className="w-3.5 h-3.5 text-violet-400" />
                  <span className="text-xs text-slate-400">
                    <span className="text-violet-400 font-semibold">{onTrack}</span> de{" "}
                    <span className="text-slate-200 font-semibold">{goals.length}</span> metas no caminho certo
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Completed */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </div>
            <p className="text-3xl font-bold text-emerald-400">{completed}</p>
            <p className="text-sm text-slate-400 mt-0.5">Concluídas</p>
          </CardContent>
        </Card>

        {/* At risk */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </div>
            <p className="text-3xl font-bold text-red-400">{atRisk}</p>
            <p className="text-sm text-slate-400 mt-0.5">Em risco</p>
          </CardContent>
        </Card>
      </div>

      {/* ── Status Filters ── */}
      <div className="flex gap-1.5 flex-wrap">
        {statusFilters.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filterStatus === status
                ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                : "bg-slate-800/70 text-slate-400 hover:bg-slate-700/70 hover:text-slate-300"
            }`}
          >
            {status}
            {status !== "Todas" && (
              <span
                className={`ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                  filterStatus === status
                    ? "bg-violet-500/40 text-violet-200"
                    : "bg-slate-700/80 text-slate-500"
                }`}
              >
                {goals.filter((g) => g.status === status).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Goals Grid ── */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
          {/* Add new goal card */}
          {filterStatus === "Todas" && (
            <button className="border-2 border-dashed border-slate-800 hover:border-violet-500/40 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 text-slate-500 hover:text-violet-400 transition-all duration-200 min-h-[200px] group">
              <div className="w-12 h-12 rounded-2xl bg-slate-800/60 group-hover:bg-violet-500/10 flex items-center justify-center transition-colors">
                <Plus className="w-6 h-6" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold">Nova Meta</p>
                <p className="text-xs text-slate-600 mt-0.5">Adicione um objetivo financeiro</p>
              </div>
            </button>
          )}
        </div>
      ) : (
        /* Empty state */
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-800/60 flex items-center justify-center mb-4">
            <Target className="w-8 h-8 text-slate-600" />
          </div>
          <h3 className="text-base font-semibold text-slate-300 mb-2">Nenhuma meta encontrada</h3>
          <p className="text-sm text-slate-500 max-w-xs mb-6">
            {filterStatus === "Todas"
              ? "Você ainda não criou nenhuma meta financeira. Comece agora!"
              : `Não há metas com status "${filterStatus}".`}
          </p>
          {filterStatus === "Todas" && (
            <Button variant="default">
              <Plus className="w-4 h-4" />
              Criar primeira meta
            </Button>
          )}
        </div>
      )}

      {/* ── Tips Row ── */}
      {filtered.length > 0 && filterStatus === "Todas" && (
        <Card variant="glass">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-violet-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <TrendingUp className="w-4 h-4 text-violet-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-200 mb-1">Dica de planejamento</p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Com sua taxa de poupança atual, a meta{" "}
                  <span className="text-violet-400 font-semibold">Viagem Europa</span> pode ser
                  concluída em Dezembro de 2025. Aumentar o aporte mensal em{" "}
                  <span className="text-emerald-400 font-semibold">R$ 200</span> anteciparia a
                  conquista para Outubro.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
