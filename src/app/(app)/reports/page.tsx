"use client";

import { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { Download, FileSpreadsheet, TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react";

const MONTHS = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];

const cashFlowData = [
  { month: "Jun/25", income: 12500, expenses: 8200, balance: 4300 },
  { month: "Jul/25", income: 12500, expenses: 9100, balance: 3400 },
  { month: "Ago/25", income: 13200, expenses: 8750, balance: 4450 },
  { month: "Set/25", income: 12500, expenses: 9300, balance: 3200 },
  { month: "Out/25", income: 14000, expenses: 8900, balance: 5100 },
  { month: "Nov/25", income: 13500, expenses: 10200, balance: 3300 },
  { month: "Dez/25", income: 15000, expenses: 12500, balance: 2500 },
  { month: "Jan/26", income: 12500, expenses: 8600, balance: 3900 },
  { month: "Fev/26", income: 12500, expenses: 9200, balance: 3300 },
  { month: "Mar/26", income: 13000, expenses: 8400, balance: 4600 },
  { month: "Abr/26", income: 12500, expenses: 9800, balance: 2700 },
  { month: "Mai/26", income: 14500, expenses: 9450, balance: 5050 },
];

const categoryData = [
  { name: "Alimentação", value: 2850, budget: 3000, color: "#F97316" },
  { name: "Moradia", value: 2200, budget: 2200, color: "#8B5CF6" },
  { name: "Transporte", value: 980, budget: 1200, color: "#3B82F6" },
  { name: "Saúde", value: 650, budget: 800, color: "#10B981" },
  { name: "Lazer", value: 890, budget: 700, color: "#F59E0B" },
  { name: "Compras", value: 1240, budget: 1000, color: "#EC4899" },
  { name: "Assinaturas", value: 340, budget: 400, color: "#6366F1" },
  { name: "Educação", value: 450, budget: 500, color: "#14B8A6" },
];

const patrimonyData = [
  { month: "Jun/25", patrimony: 92500, invested: 82800 },
  { month: "Jul/25", patrimony: 98000, invested: 84900 },
  { month: "Ago/25", patrimony: 98500, invested: 86600 },
  { month: "Set/25", patrimony: 101200, invested: 89400 },
  { month: "Out/25", patrimony: 105300, invested: 93200 },
  { month: "Nov/25", patrimony: 104900, invested: 91800 },
  { month: "Dez/25", patrimony: 108400, invested: 94500 },
  { month: "Jan/26", patrimony: 112100, invested: 97300 },
  { month: "Fev/26", patrimony: 115600, invested: 100200 },
  { month: "Mar/26", patrimony: 119800, invested: 103800 },
  { month: "Abr/26", patrimony: 122400, invested: 105900 },
  { month: "Mai/26", patrimony: 127450, invested: 110200 },
];

const fmt = (v: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(v);

const TABS = ["Fluxo de Caixa", "Categorias", "Patrimônio", "Comparativo"];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700/60 rounded-xl p-3 shadow-xl text-xs">
      <p className="text-slate-300 font-semibold mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center justify-between gap-4 mb-1">
          <span className="flex items-center gap-1.5 text-slate-400">
            <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            {p.name}
          </span>
          <span className="text-slate-100 font-bold">{fmt(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [period, setPeriod] = useState("12m");

  const totalIncome = cashFlowData.reduce((s, d) => s + d.income, 0);
  const totalExpenses = cashFlowData.reduce((s, d) => s + d.expenses, 0);
  const totalSaved = totalIncome - totalExpenses;

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Relatórios</h1>
          <p className="text-slate-400 text-sm mt-0.5">Análise detalhada das suas finanças</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-3 py-2.5 outline-none focus:border-violet-500"
          >
            <option value="3m">Últimos 3 meses</option>
            <option value="6m">Últimos 6 meses</option>
            <option value="12m">Últimos 12 meses</option>
            <option value="ytd">Ano atual</option>
          </select>
          <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm px-3 py-2.5 rounded-xl transition-colors">
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Excel
          </button>
          <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm px-3 py-2.5 rounded-xl transition-colors">
            <Download className="w-4 h-4 text-red-400" /> PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Total Receitas</p>
          <p className="text-xl font-bold text-emerald-400">{fmt(totalIncome)}</p>
          <p className="text-slate-500 text-xs mt-1 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12.4% vs período anterior</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Total Despesas</p>
          <p className="text-xl font-bold text-red-400">{fmt(totalExpenses)}</p>
          <p className="text-slate-500 text-xs mt-1 flex items-center gap-1"><TrendingDown className="w-3 h-3" /> +8.2% vs período anterior</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Economizado</p>
          <p className="text-xl font-bold text-violet-400">{fmt(totalSaved)}</p>
          <p className="text-slate-500 text-xs mt-1 flex items-center gap-1"><ArrowUpRight className="w-3 h-3" /> {((totalSaved / totalIncome) * 100).toFixed(1)}% taxa de poupança</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="flex border-b border-slate-800">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`flex-1 px-4 py-3.5 text-sm font-medium transition-colors ${
                activeTab === i
                  ? "text-violet-400 border-b-2 border-violet-500 bg-violet-500/5"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="p-5">
          {activeTab === 0 && (
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={cashFlowData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748B" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#64748B" }} tickLine={false} axisLine={false} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} width={50} />
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={(v) => <span className="text-xs text-slate-400">{v}</span>} />
                <Bar dataKey="income" name="Receitas" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Despesas" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
          {activeTab === 1 && (
            <div className="space-y-3">
              {categoryData.map((cat) => {
                const pct = (cat.value / cat.budget) * 100;
                const over = pct > 100;
                return (
                  <div key={cat.name}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-300 font-medium">{cat.name}</span>
                      <span className={`font-semibold ${over ? "text-red-400" : "text-slate-400"}`}>
                        {fmt(cat.value)} / {fmt(cat.budget)} ({pct.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${Math.min(pct, 100)}%`, background: over ? "#EF4444" : cat.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {activeTab === 2 && (
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={patrimonyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="rpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="riGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748B" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#64748B" }} tickLine={false} axisLine={false} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} width={55} />
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={(v) => <span className="text-xs text-slate-400">{v}</span>} />
                <Area type="monotone" dataKey="invested" name="Investimentos" stroke="#10B981" fill="url(#riGrad)" strokeWidth={2} dot={false} />
                <Area type="monotone" dataKey="patrimony" name="Patrimônio" stroke="#8B5CF6" fill="url(#rpGrad)" strokeWidth={2.5} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          )}
          {activeTab === 3 && (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={cashFlowData.slice(-6)} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748B" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#64748B" }} tickLine={false} axisLine={false} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} width={50} />
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={(v) => <span className="text-xs text-slate-400">{v}</span>} />
                <Line dataKey="income" name="Receitas" stroke="#10B981" strokeWidth={2.5} dot={{ r: 3, fill: "#10B981" }} />
                <Line dataKey="expenses" name="Despesas" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 3, fill: "#EF4444" }} />
                <Line dataKey="balance" name="Saldo" stroke="#8B5CF6" strokeWidth={2} strokeDasharray="5 3" dot={{ r: 3, fill: "#8B5CF6" }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
