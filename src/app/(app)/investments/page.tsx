"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Plus,
  Filter,
  RefreshCw,
  ChevronUp,
  ChevronDown,
  Wallet,
  BarChart2,
  ArrowUpRight,
  ArrowDownRight,
  Info,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// ─── Types ───────────────────────────────────────────────────────────────────

type AssetType = "Todos" | "Renda Fixa" | "Ações" | "FIIs" | "ETFs" | "Cripto";

interface Asset {
  id: string;
  name: string;
  ticker: string;
  type: Exclude<AssetType, "Todos">;
  institution: string;
  investedValue: number;
  currentValue: number;
  returnBRL: number;
  returnPct: number;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const assets: Asset[] = [
  {
    id: "1",
    name: "Tesouro SELIC 2029",
    ticker: "TESOURO SELIC",
    type: "Renda Fixa",
    institution: "Tesouro Direto",
    investedValue: 15000,
    currentValue: 16842.5,
    returnBRL: 1842.5,
    returnPct: 12.28,
    quantity: 0.98,
    avgPrice: 15306.12,
    currentPrice: 17186.22,
  },
  {
    id: "2",
    name: "CDB Nubank 120% CDI",
    ticker: "CDB NUBANK",
    type: "Renda Fixa",
    institution: "Nubank",
    investedValue: 8000,
    currentValue: 8764.3,
    returnBRL: 764.3,
    returnPct: 9.55,
    quantity: 1,
    avgPrice: 8000,
    currentPrice: 8764.3,
  },
  {
    id: "3",
    name: "Petrobras",
    ticker: "PETR4",
    type: "Ações",
    institution: "Clear Corretora",
    investedValue: 5200,
    currentValue: 6318.0,
    returnBRL: 1118.0,
    returnPct: 21.5,
    quantity: 200,
    avgPrice: 26.0,
    currentPrice: 31.59,
  },
  {
    id: "4",
    name: "Vale",
    ticker: "VALE3",
    type: "Ações",
    institution: "Clear Corretora",
    investedValue: 4800,
    currentValue: 4416.0,
    returnBRL: -384.0,
    returnPct: -8.0,
    quantity: 120,
    avgPrice: 40.0,
    currentPrice: 36.8,
  },
  {
    id: "5",
    name: "Itaú Unibanco",
    ticker: "ITUB4",
    type: "Ações",
    institution: "Clear Corretora",
    investedValue: 3600,
    currentValue: 4104.0,
    returnBRL: 504.0,
    returnPct: 14.0,
    quantity: 150,
    avgPrice: 24.0,
    currentPrice: 27.36,
  },
  {
    id: "6",
    name: "CSHG Logística FII",
    ticker: "HGLG11",
    type: "FIIs",
    institution: "Clear Corretora",
    investedValue: 6500,
    currentValue: 7020.0,
    returnBRL: 520.0,
    returnPct: 8.0,
    quantity: 40,
    avgPrice: 162.5,
    currentPrice: 175.5,
  },
  {
    id: "7",
    name: "Maxi Renda FII",
    ticker: "MXRF11",
    type: "FIIs",
    institution: "Clear Corretora",
    investedValue: 2800,
    currentValue: 2716.0,
    returnBRL: -84.0,
    returnPct: -3.0,
    quantity: 280,
    avgPrice: 10.0,
    currentPrice: 9.7,
  },
  {
    id: "8",
    name: "iShares Ibovespa ETF",
    ticker: "BOVA11",
    type: "ETFs",
    institution: "Clear Corretora",
    investedValue: 3200,
    currentValue: 3584.0,
    returnBRL: 384.0,
    returnPct: 12.0,
    quantity: 32,
    avgPrice: 100.0,
    currentPrice: 112.0,
  },
  {
    id: "9",
    name: "Bitcoin",
    ticker: "BTC",
    type: "Cripto",
    institution: "Binance",
    investedValue: 4000,
    currentValue: 6200.0,
    returnBRL: 2200.0,
    returnPct: 55.0,
    quantity: 0.0043,
    avgPrice: 930232.56,
    currentPrice: 1441860.47,
  },
  {
    id: "10",
    name: "Ethereum",
    ticker: "ETH",
    type: "Cripto",
    institution: "Binance",
    investedValue: 2000,
    currentValue: 2460.0,
    returnBRL: 460.0,
    returnPct: 23.0,
    quantity: 0.067,
    avgPrice: 29850.75,
    currentPrice: 36716.42,
  },
];

const performanceData = [
  { month: "Jun/24", value: 48200 },
  { month: "Jul/24", value: 49850 },
  { month: "Ago/24", value: 50100 },
  { month: "Set/24", value: 51340 },
  { month: "Out/24", value: 52780 },
  { month: "Nov/24", value: 53200 },
  { month: "Dez/24", value: 54900 },
  { month: "Jan/25", value: 55420 },
  { month: "Fev/25", value: 57100 },
  { month: "Mar/25", value: 58640 },
  { month: "Abr/25", value: 60230 },
  { month: "Mai/25", value: 62424.8 },
];

const allocationData = [
  { name: "Renda Fixa", value: 25606.8, color: "#818cf8" },
  { name: "Ações", value: 14838.0, color: "#34d399" },
  { name: "FIIs", value: 9736.0, color: "#fb923c" },
  { name: "ETFs", value: 3584.0, color: "#38bdf8" },
  { name: "Cripto", value: 8660.0, color: "#f59e0b" },
];

const FILTER_TABS: AssetType[] = ["Todos", "Renda Fixa", "Ações", "FIIs", "ETFs", "Cripto"];

const TYPE_BADGE_VARIANTS: Record<Exclude<AssetType, "Todos">, "violet" | "success" | "warning" | "info" | "default"> = {
  "Renda Fixa": "violet",
  "Ações": "success",
  "FIIs": "warning",
  "ETFs": "info",
  "Cripto": "default",
};

// ─── Formatters ───────────────────────────────────────────────────────────────

const formatBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

const formatPct = (value: number) =>
  `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

const LineTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-xs text-slate-400 mb-1">{label}</p>
        <p className="text-sm font-semibold text-violet-400">{formatBRL(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

const PieTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { color: string } }> }) => {
  if (active && payload && payload.length) {
    const total = allocationData.reduce((s, d) => s + d.value, 0);
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-xs text-slate-400 mb-1">{payload[0].name}</p>
        <p className="text-sm font-semibold text-white">{formatBRL(payload[0].value)}</p>
        <p className="text-xs text-slate-400">{((payload[0].value / total) * 100).toFixed(1)}%</p>
      </div>
    );
  }
  return null;
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function InvestmentsPage() {
  const [activeFilter, setActiveFilter] = useState<AssetType>("Todos");
  const [sortField, setSortField] = useState<keyof Asset>("currentValue");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const totalInvested = assets.reduce((s, a) => s + a.investedValue, 0);
  const totalCurrent = assets.reduce((s, a) => s + a.currentValue, 0);
  const totalReturnBRL = totalCurrent - totalInvested;
  const totalReturnPct = (totalReturnBRL / totalInvested) * 100;

  const filtered = assets
    .filter((a) => activeFilter === "Todos" || a.type === activeFilter)
    .sort((a, b) => {
      const av = a[sortField] as number;
      const bv = b[sortField] as number;
      return sortDir === "desc" ? bv - av : av - bv;
    });

  const handleSort = (field: keyof Asset) => {
    if (field === sortField) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const SortIcon = ({ field }: { field: keyof Asset }) => {
    if (field !== sortField) return <ChevronUp className="w-3 h-3 text-slate-600" />;
    return sortDir === "desc" ? (
      <ChevronDown className="w-3 h-3 text-violet-400" />
    ) : (
      <ChevronUp className="w-3 h-3 text-violet-400" />
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-6 space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Investimentos</h1>
          <p className="text-sm text-slate-400 mt-0.5">Portfólio consolidado em tempo real</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-3.5 h-3.5" />
            Atualizar cotações
          </Button>
          <Button variant="default" size="sm">
            <Plus className="w-3.5 h-3.5" />
            Adicionar Investimento
          </Button>
        </div>
      </div>

      {/* ── Hero Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total investido */}
        <Card className="lg:col-span-2 bg-gradient-to-br from-violet-600/20 to-violet-900/10 border-violet-500/20">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-400 mb-1">Total Investido</p>
                <p className="text-3xl font-bold text-slate-100 tabular-nums">
                  {formatBRL(totalCurrent)}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className={`flex items-center gap-1 text-sm font-semibold ${
                      totalReturnPct >= 0 ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {totalReturnPct >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {formatPct(totalReturnPct)}
                  </span>
                  <span className="text-slate-500 text-sm">·</span>
                  <span
                    className={`text-sm font-medium tabular-nums ${
                      totalReturnBRL >= 0 ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {totalReturnBRL >= 0 ? "+" : ""}
                    {formatBRL(totalReturnBRL)}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Aportado: {formatBRL(totalInvested)}
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-violet-500/20 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-violet-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Melhor ativo */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-2">
              <p className="text-sm text-slate-400">Melhor Ativo</p>
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-base font-bold text-slate-100">Bitcoin (BTC)</p>
            <p className="text-2xl font-bold text-emerald-400 tabular-nums mt-1">+55,00%</p>
            <p className="text-xs text-slate-500 mt-1">+{formatBRL(2200)}</p>
          </CardContent>
        </Card>

        {/* Pior ativo */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-2">
              <p className="text-sm text-slate-400">Ativo em Queda</p>
              <ArrowDownRight className="w-4 h-4 text-red-400" />
            </div>
            <p className="text-base font-bold text-slate-100">Vale (VALE3)</p>
            <p className="text-2xl font-bold text-red-400 tabular-nums mt-1">-8,00%</p>
            <p className="text-xs text-slate-500 mt-1">{formatBRL(-384)}</p>
          </CardContent>
        </Card>
      </div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Donut — Alocação */}
        <Card>
          <CardHeader>
            <CardTitle>Alocação por Tipo</CardTitle>
            <CardDescription>Distribuição do portfólio</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Legend */}
            <div className="space-y-2 mt-2">
              {allocationData.map((item) => {
                const pct = ((item.value / totalCurrent) * 100).toFixed(1);
                return (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-xs text-slate-400">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-300 tabular-nums">{formatBRL(item.value)}</span>
                      <span className="text-xs text-slate-500 w-10 text-right">{pct}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Line — Performance 12 meses */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Evolução do Portfólio</CardTitle>
                <CardDescription>Últimos 12 meses</CardDescription>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <BarChart2 className="w-3.5 h-3.5" />
                <span>Valor total</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={performanceData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`}
                  width={52}
                />
                <Tooltip content={<LineTooltip />} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#8b5cf6"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5, fill: "#8b5cf6", stroke: "#1e1b4b", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* ── Asset Table ── */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Ativos</CardTitle>
              <CardDescription>
                {filtered.length} ativo{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-3.5 h-3.5" />
                Filtros
              </Button>
            </div>
          </div>
          {/* Filter tabs */}
          <div className="flex gap-1 flex-wrap pt-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeFilter === tab
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                    : "bg-slate-800/70 text-slate-400 hover:bg-slate-700/70 hover:text-slate-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent noPadding>
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800/70">
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">Ativo</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">Tipo</th>
                  <th
                    className="text-right px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-300 select-none"
                    onClick={() => handleSort("investedValue")}
                  >
                    <span className="flex items-center justify-end gap-1">
                      Investido <SortIcon field="investedValue" />
                    </span>
                  </th>
                  <th
                    className="text-right px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-300 select-none"
                    onClick={() => handleSort("currentValue")}
                  >
                    <span className="flex items-center justify-end gap-1">
                      Valor Atual <SortIcon field="currentValue" />
                    </span>
                  </th>
                  <th
                    className="text-right px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-300 select-none"
                    onClick={() => handleSort("returnPct")}
                  >
                    <span className="flex items-center justify-end gap-1">
                      Retorno % <SortIcon field="returnPct" />
                    </span>
                  </th>
                  <th
                    className="text-right px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-300 select-none"
                    onClick={() => handleSort("returnBRL")}
                  >
                    <span className="flex items-center justify-end gap-1">
                      Retorno R$ <SortIcon field="returnBRL" />
                    </span>
                  </th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((asset, idx) => (
                  <tr
                    key={asset.id}
                    className={`border-b border-slate-800/40 hover:bg-slate-800/30 transition-colors ${
                      idx % 2 === 0 ? "" : "bg-slate-900/30"
                    }`}
                  >
                    <td className="px-5 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-slate-100">{asset.ticker}</span>
                        <span className="text-xs text-slate-500 mt-0.5 max-w-[180px] truncate">{asset.name}</span>
                        <span className="text-xs text-slate-600">{asset.institution}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant={TYPE_BADGE_VARIANTS[asset.type]} size="sm">
                        {asset.type}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span className="text-sm text-slate-300 tabular-nums">{formatBRL(asset.investedValue)}</span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span className="text-sm font-semibold text-slate-100 tabular-nums">{formatBRL(asset.currentValue)}</span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span
                        className={`text-sm font-bold tabular-nums flex items-center justify-end gap-1 ${
                          asset.returnPct >= 0 ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {asset.returnPct >= 0 ? (
                          <TrendingUp className="w-3.5 h-3.5" />
                        ) : (
                          <TrendingDown className="w-3.5 h-3.5" />
                        )}
                        {formatPct(asset.returnPct)}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span
                        className={`text-sm font-semibold tabular-nums ${
                          asset.returnBRL >= 0 ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {asset.returnBRL >= 0 ? "+" : ""}
                        {formatBRL(asset.returnBRL)}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <button className="p-1.5 rounded-lg hover:bg-slate-700/60 text-slate-400 hover:text-slate-200 transition-colors">
                        <Info className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-slate-800/50">
            {filtered.map((asset) => (
              <div key={asset.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-100">{asset.ticker}</span>
                      <Badge variant={TYPE_BADGE_VARIANTS[asset.type]} size="sm">{asset.type}</Badge>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{asset.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-100 tabular-nums">{formatBRL(asset.currentValue)}</p>
                    <p
                      className={`text-xs font-semibold tabular-nums mt-0.5 ${
                        asset.returnPct >= 0 ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {formatPct(asset.returnPct)}
                    </p>
                  </div>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Investido: <span className="text-slate-300">{formatBRL(asset.investedValue)}</span></span>
                  <span
                    className={`font-semibold tabular-nums ${
                      asset.returnBRL >= 0 ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {asset.returnBRL >= 0 ? "+" : ""}
                    {formatBRL(asset.returnBRL)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Footer summary */}
          <div className="hidden md:flex items-center justify-between px-5 py-3 border-t border-slate-800/70 bg-slate-950/30">
            <span className="text-xs text-slate-500">
              Total: {filtered.length} ativo{filtered.length !== 1 ? "s" : ""} — {activeFilter}
            </span>
            <div className="flex items-center gap-6">
              <span className="text-xs text-slate-500">
                Investido:{" "}
                <span className="text-slate-300 font-semibold tabular-nums">
                  {formatBRL(filtered.reduce((s, a) => s + a.investedValue, 0))}
                </span>
              </span>
              <span className="text-xs text-slate-500">
                Atual:{" "}
                <span className="text-slate-100 font-bold tabular-nums">
                  {formatBRL(filtered.reduce((s, a) => s + a.currentValue, 0))}
                </span>
              </span>
              <span
                className={`text-xs font-bold tabular-nums ${
                  filtered.reduce((s, a) => s + a.returnBRL, 0) >= 0
                    ? "text-emerald-400"
                    : "text-red-400"
                }`}
              >
                {filtered.reduce((s, a) => s + a.returnBRL, 0) >= 0 ? "+" : ""}
                {formatBRL(filtered.reduce((s, a) => s + a.returnBRL, 0))}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
