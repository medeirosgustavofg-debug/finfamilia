"use client";

import { useState, useMemo } from "react";
import {
  ArrowUpCircle,
  ArrowDownCircle,
  Search,
  Plus,
  Edit2,
  Trash2,
  CreditCard,
  Wallet,
  Building2,
  PiggyBank,
  ChevronLeft,
  ChevronRight,
  ArrowLeftRight,
  Filter,
  X,
  CalendarDays,
  Layers,
  TrendingUp,
  ShoppingCart,
  Car,
  Home,
  Utensils,
  Heart,
  GraduationCap,
  Plane,
  Gamepad2,
  Zap,
  Briefcase,
  Gift,
  MoreHorizontal,
  Repeat,
  FileX,
  SlidersHorizontal,
} from "lucide-react";
import TransactionModal from "@/components/transactions/TransactionModal";

// ─── Types ────────────────────────────────────────────────────────────────────

type TxType = "income" | "expense" | "transfer";

interface MockTransaction {
  id: string;
  date: Date;
  description: string;
  categoryId: string;
  accountId: string;
  type: TxType;
  amount: number;
  isRecurring: boolean;
  installmentNumber?: number;
  totalInstallments?: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_TRANSACTIONS: MockTransaction[] = [
  { id: "t01", date: new Date("2025-05-23"), description: "Supermercado Pão de Açúcar", categoryId: "alimentacao", accountId: "nubank", type: "expense", amount: 312.45, isRecurring: false },
  { id: "t02", date: new Date("2025-05-22"), description: "Salário — Empresa ABC", categoryId: "salario", accountId: "nubank", type: "income", amount: 8500.00, isRecurring: true },
  { id: "t03", date: new Date("2025-05-22"), description: "Uber — Centro", categoryId: "transporte", accountId: "nubank", type: "expense", amount: 32.90, isRecurring: false },
  { id: "t04", date: new Date("2025-05-21"), description: "iFood — Pizzaria", categoryId: "alimentacao", accountId: "nubank", type: "expense", amount: 78.50, isRecurring: false },
  { id: "t05", date: new Date("2025-05-21"), description: "Netflix + Spotify", categoryId: "servicos", accountId: "nubank", type: "expense", amount: 55.90, isRecurring: true },
  { id: "t06", date: new Date("2025-05-20"), description: "Aluguel — Maio/25", categoryId: "moradia", accountId: "nubank", type: "expense", amount: 1800.00, isRecurring: true },
  { id: "t07", date: new Date("2025-05-20"), description: "Freelance Design", categoryId: "freelance", accountId: "inter", type: "income", amount: 1200.00, isRecurring: false },
  { id: "t08", date: new Date("2025-05-19"), description: "Plano de Saúde Unimed", categoryId: "saude", accountId: "nubank", type: "expense", amount: 320.00, isRecurring: true },
  { id: "t09", date: new Date("2025-05-18"), description: "Jantar Fogo de Chão", categoryId: "lazer", accountId: "nubank", type: "expense", amount: 189.80, isRecurring: false },
  { id: "t10", date: new Date("2025-05-18"), description: "Gasolina Posto Shell", categoryId: "transporte", accountId: "carteira", type: "expense", amount: 145.00, isRecurring: false },
  { id: "t11", date: new Date("2025-05-17"), description: "Dividendos HGLG11", categoryId: "investimentos_rend", accountId: "xp", type: "income", amount: 213.50, isRecurring: false },
  { id: "t12", date: new Date("2025-05-17"), description: "Farmácia Droga Raia", categoryId: "saude", accountId: "nubank", type: "expense", amount: 87.30, isRecurring: false },
  { id: "t13", date: new Date("2025-05-16"), description: "Apple One — Família", categoryId: "servicos", accountId: "nubank", type: "expense", amount: 49.90, isRecurring: true },
  { id: "t14", date: new Date("2025-05-15"), description: "Curso Udemy — React", categoryId: "educacao", accountId: "nubank", type: "expense", amount: 29.90, isRecurring: false },
  { id: "t15", date: new Date("2025-05-15"), description: "Transferência para Inter", categoryId: "transferencia", accountId: "nubank", type: "transfer", amount: 500.00, isRecurring: false },
  { id: "t16", date: new Date("2025-05-14"), description: "Mercado Livre — Notebook Stand", categoryId: "compras", accountId: "nubank", type: "expense", amount: 189.90, isRecurring: false, installmentNumber: 3, totalInstallments: 6 },
  { id: "t17", date: new Date("2025-05-13"), description: "Bar do Chico", categoryId: "lazer", accountId: "carteira", type: "expense", amount: 64.00, isRecurring: false },
  { id: "t18", date: new Date("2025-05-12"), description: "Condomínio", categoryId: "moradia", accountId: "nubank", type: "expense", amount: 480.00, isRecurring: true },
  { id: "t19", date: new Date("2025-05-11"), description: "Presente Aniversário", categoryId: "presente", accountId: "carteira", type: "expense", amount: 150.00, isRecurring: false },
  { id: "t20", date: new Date("2025-05-10"), description: "Rendimento Poupança Inter", categoryId: "investimentos_rend", accountId: "inter", type: "income", amount: 89.43, isRecurring: false },
  { id: "t21", date: new Date("2025-05-09"), description: "Academia Smart Fit", categoryId: "saude", accountId: "nubank", type: "expense", amount: 99.90, isRecurring: true },
  { id: "t22", date: new Date("2025-05-08"), description: "99 Pop — Aeroporto", categoryId: "transporte", accountId: "nubank", type: "expense", amount: 78.60, isRecurring: false },
  { id: "t23", date: new Date("2025-05-08"), description: "Renda de Aluguel", categoryId: "outros_receita", accountId: "inter", type: "income", amount: 950.00, isRecurring: true },
  { id: "t24", date: new Date("2025-05-07"), description: "DASA — Exames Lab", categoryId: "saude", accountId: "nubank", type: "expense", amount: 210.00, isRecurring: false },
  { id: "t25", date: new Date("2025-05-06"), description: "Energia Enel — Fatura", categoryId: "moradia", accountId: "nubank", type: "expense", amount: 187.45, isRecurring: true },
  { id: "t26", date: new Date("2025-05-06"), description: "Amazon Prime", categoryId: "servicos", accountId: "nubank", type: "expense", amount: 19.90, isRecurring: true },
  { id: "t27", date: new Date("2025-05-05"), description: "Viagem de negócios — Brasília", categoryId: "viagem", accountId: "xp", type: "expense", amount: 680.00, isRecurring: false },
  { id: "t28", date: new Date("2025-05-04"), description: "Livros Cultura", categoryId: "educacao", accountId: "nubank", type: "expense", amount: 112.80, isRecurring: false },
  { id: "t29", date: new Date("2025-05-03"), description: "Bonus Trimestral", categoryId: "salario", accountId: "nubank", type: "income", amount: 2500.00, isRecurring: false },
  { id: "t30", date: new Date("2025-05-02"), description: "Shopping — Nike Air Max", categoryId: "compras", accountId: "nubank", type: "expense", amount: 599.00, isRecurring: false, installmentNumber: 1, totalInstallments: 3 },
];

// ─── Category Config ──────────────────────────────────────────────────────────

const CATEGORY_CONFIG: Record<string, { label: string; icon: React.ElementType; color: string; bg: string; dot: string }> = {
  alimentacao:        { label: "Alimentação",    icon: Utensils,       color: "text-orange-400",  bg: "bg-orange-400/10",  dot: "bg-orange-400" },
  transporte:         { label: "Transporte",      icon: Car,            color: "text-blue-400",    bg: "bg-blue-400/10",    dot: "bg-blue-400" },
  moradia:            { label: "Moradia",         icon: Home,           color: "text-yellow-400",  bg: "bg-yellow-400/10",  dot: "bg-yellow-400" },
  saude:              { label: "Saúde",           icon: Heart,          color: "text-red-400",     bg: "bg-red-400/10",     dot: "bg-red-400" },
  educacao:           { label: "Educação",        icon: GraduationCap,  color: "text-indigo-400",  bg: "bg-indigo-400/10",  dot: "bg-indigo-400" },
  lazer:              { label: "Lazer",           icon: Gamepad2,       color: "text-pink-400",    bg: "bg-pink-400/10",    dot: "bg-pink-400" },
  viagem:             { label: "Viagem",          icon: Plane,          color: "text-cyan-400",    bg: "bg-cyan-400/10",    dot: "bg-cyan-400" },
  compras:            { label: "Compras",         icon: ShoppingCart,   color: "text-emerald-400", bg: "bg-emerald-400/10", dot: "bg-emerald-400" },
  servicos:           { label: "Serviços",        icon: Zap,            color: "text-amber-400",   bg: "bg-amber-400/10",   dot: "bg-amber-400" },
  salario:            { label: "Salário",         icon: Briefcase,      color: "text-emerald-400", bg: "bg-emerald-400/10", dot: "bg-emerald-400" },
  freelance:          { label: "Freelance",       icon: TrendingUp,     color: "text-violet-400",  bg: "bg-violet-400/10",  dot: "bg-violet-400" },
  investimentos_rend: { label: "Investimentos",   icon: TrendingUp,     color: "text-blue-400",    bg: "bg-blue-400/10",    dot: "bg-blue-400" },
  presente:           { label: "Presente",        icon: Gift,           color: "text-pink-400",    bg: "bg-pink-400/10",    dot: "bg-pink-400" },
  outros_receita:     { label: "Outros",          icon: MoreHorizontal, color: "text-slate-400",   bg: "bg-slate-400/10",   dot: "bg-slate-400" },
  outros_despesa:     { label: "Outros",          icon: MoreHorizontal, color: "text-slate-400",   bg: "bg-slate-400/10",   dot: "bg-slate-400" },
  transferencia:      { label: "Transferência",   icon: ArrowLeftRight, color: "text-violet-400",  bg: "bg-violet-400/10",  dot: "bg-violet-400" },
};

// ─── Account Config ───────────────────────────────────────────────────────────

const ACCOUNT_CONFIG: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  nubank:   { label: "Nubank",       icon: CreditCard,  color: "bg-violet-500" },
  inter:    { label: "Inter",        icon: PiggyBank,   color: "bg-orange-500" },
  xp:       { label: "XP Invest.",   icon: Building2,   color: "bg-emerald-600" },
  carteira: { label: "Carteira",     icon: Wallet,      color: "bg-yellow-500" },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

const formatDateLabel = (date: Date) =>
  new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "long" }).format(date);

const formatDateShort = (date: Date) =>
  new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(date);

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const PAGE_SIZE = 10;

// ─── Component ────────────────────────────────────────────────────────────────

export default function TransactionsPage() {
  // ── State ────────────────────────────────────────────────────────────────
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"all" | TxType>("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterAccount, setFilterAccount] = useState("all");
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");
  const [groupByDate, setGroupByDate] = useState(true);
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // ── Filtered data ─────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return MOCK_TRANSACTIONS.filter((tx) => {
      if (search) {
        const q = search.toLowerCase();
        if (!tx.description.toLowerCase().includes(q)) return false;
      }
      if (filterType !== "all" && tx.type !== filterType) return false;
      if (filterCategory !== "all" && tx.categoryId !== filterCategory) return false;
      if (filterAccount !== "all" && tx.accountId !== filterAccount) return false;
      if (filterDateFrom) {
        const from = new Date(filterDateFrom + "T00:00:00");
        if (tx.date < from) return false;
      }
      if (filterDateTo) {
        const to = new Date(filterDateTo + "T23:59:59");
        if (tx.date > to) return false;
      }
      return true;
    }).sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [search, filterType, filterCategory, filterAccount, filterDateFrom, filterDateTo]);

  // ── Summary ───────────────────────────────────────────────────────────
  const summary = useMemo(() => {
    const income = filtered.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expenses = filtered.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { income, expenses, balance: income - expenses };
  }, [filtered]);

  // ── Pagination ────────────────────────────────────────────────────────
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // ── Grouped ───────────────────────────────────────────────────────────
  const grouped = useMemo(() => {
    const groups: { date: Date; transactions: MockTransaction[] }[] = [];
    for (const tx of paginated) {
      const last = groups[groups.length - 1];
      if (last && isSameDay(last.date, tx.date)) {
        last.transactions.push(tx);
      } else {
        groups.push({ date: tx.date, transactions: [tx] });
      }
    }
    return groups;
  }, [paginated]);

  // ── Handlers ──────────────────────────────────────────────────────────
  const handlePageChange = (next: number) => {
    setPage(Math.max(1, Math.min(totalPages, next)));
  };

  const handleClearFilters = () => {
    setSearch("");
    setFilterType("all");
    setFilterCategory("all");
    setFilterAccount("all");
    setFilterDateFrom("");
    setFilterDateTo("");
    setPage(1);
  };

  const hasActiveFilters =
    search || filterType !== "all" || filterCategory !== "all" ||
    filterAccount !== "all" || filterDateFrom || filterDateTo;

  // ── Render ────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6">

      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Transações</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {filtered.length} transaç{filtered.length === 1 ? "ão" : "ões"} encontrada{filtered.length === 1 ? "" : "s"}
          </p>
        </div>
        <button
          onClick={() => { setEditingId(null); setModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 active:scale-95 text-white text-sm font-semibold rounded-xl transition-all duration-150 shadow-lg shadow-violet-900/30"
        >
          <Plus className="w-4 h-4" />
          Nova Transação
        </button>
      </div>

      {/* ── Summary Bar ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3">
        {/* Income */}
        <div className="bg-slate-900 border border-slate-800/60 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/10 flex items-center justify-center">
              <ArrowUpCircle className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Receitas</span>
          </div>
          <p className="text-xl font-bold text-emerald-400">{formatCurrency(summary.income)}</p>
          <p className="text-xs text-slate-600 mt-0.5">
            {filtered.filter((t) => t.type === "income").length} transações
          </p>
        </div>

        {/* Expenses */}
        <div className="bg-slate-900 border border-slate-800/60 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-red-400/10 flex items-center justify-center">
              <ArrowDownCircle className="w-4 h-4 text-red-400" />
            </div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Despesas</span>
          </div>
          <p className="text-xl font-bold text-red-400">{formatCurrency(summary.expenses)}</p>
          <p className="text-xs text-slate-600 mt-0.5">
            {filtered.filter((t) => t.type === "expense").length} transações
          </p>
        </div>

        {/* Balance */}
        <div className="bg-slate-900 border border-slate-800/60 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${summary.balance >= 0 ? "bg-violet-500/10" : "bg-red-500/10"}`}>
              <TrendingUp className={`w-4 h-4 ${summary.balance >= 0 ? "text-violet-400" : "text-red-400"}`} />
            </div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Saldo</span>
          </div>
          <p className={`text-xl font-bold ${summary.balance >= 0 ? "text-violet-400" : "text-red-400"}`}>
            {formatCurrency(summary.balance)}
          </p>
          <p className="text-xs text-slate-600 mt-0.5">período filtrado</p>
        </div>
      </div>

      {/* ── Filter Bar ──────────────────────────────────────────────── */}
      <div className="bg-slate-900 border border-slate-800/60 rounded-2xl p-4 space-y-3">
        {/* Search + Toggle Filters row */}
        <div className="flex gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Buscar por descrição..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all"
            />
          </div>

          {/* Type filter pills */}
          <div className="flex gap-1.5 bg-slate-800/60 border border-slate-700/60 rounded-xl p-1">
            {(["all", "income", "expense", "transfer"] as const).map((t) => (
              <button
                key={t}
                onClick={() => { setFilterType(t); setPage(1); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
                  filterType === t
                    ? t === "income" ? "bg-emerald-500/20 text-emerald-400"
                    : t === "expense" ? "bg-red-500/20 text-red-400"
                    : t === "transfer" ? "bg-violet-500/20 text-violet-400"
                    : "bg-slate-700 text-slate-200"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {t === "all" ? "Todos" : t === "income" ? "Receitas" : t === "expense" ? "Despesas" : "Transf."}
              </button>
            ))}
          </div>

          {/* Filter toggle button */}
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150 ${
              showFilters
                ? "bg-violet-500/10 border-violet-500/40 text-violet-400"
                : "bg-slate-800/60 border-slate-700/60 text-slate-400 hover:text-slate-200 hover:border-slate-600"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filtros
          </button>

          {/* Group by date */}
          <button
            onClick={() => setGroupByDate((v) => !v)}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150 ${
              groupByDate
                ? "bg-violet-500/10 border-violet-500/40 text-violet-400"
                : "bg-slate-800/60 border-slate-700/60 text-slate-400 hover:text-slate-200 hover:border-slate-600"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">Agrupar</span>
          </button>
        </div>

        {/* Advanced filters (collapsible) */}
        {showFilters && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 border-t border-slate-800/60">
            {/* Date From */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">De</label>
              <div className="relative">
                <CalendarDays className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                <input
                  type="date"
                  value={filterDateFrom}
                  onChange={(e) => { setFilterDateFrom(e.target.value); setPage(1); }}
                  className="w-full pl-8 pr-2 py-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Date To */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Até</label>
              <div className="relative">
                <CalendarDays className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                <input
                  type="date"
                  value={filterDateTo}
                  onChange={(e) => { setFilterDateTo(e.target.value); setPage(1); }}
                  className="w-full pl-8 pr-2 py-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Categoria</label>
              <select
                value={filterCategory}
                onChange={(e) => { setFilterCategory(e.target.value); setPage(1); }}
                className="w-full px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all"
              >
                <option value="all">Todas</option>
                {Object.entries(CATEGORY_CONFIG).map(([id, c]) => (
                  <option key={id} value={id}>{c.label}</option>
                ))}
              </select>
            </div>

            {/* Account */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Conta</label>
              <select
                value={filterAccount}
                onChange={(e) => { setFilterAccount(e.target.value); setPage(1); }}
                className="w-full px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all"
              >
                <option value="all">Todas</option>
                {Object.entries(ACCOUNT_CONFIG).map(([id, a]) => (
                  <option key={id} value={id}>{a.label}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Active filter chips */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/60">
            <span className="text-xs text-slate-500 mr-1">Filtros ativos:</span>
            {search && (
              <FilterChip label={`Busca: "${search}"`} onRemove={() => setSearch("")} />
            )}
            {filterType !== "all" && (
              <FilterChip
                label={filterType === "income" ? "Receitas" : filterType === "expense" ? "Despesas" : "Transferências"}
                onRemove={() => setFilterType("all")}
              />
            )}
            {filterCategory !== "all" && (
              <FilterChip label={CATEGORY_CONFIG[filterCategory]?.label ?? filterCategory} onRemove={() => setFilterCategory("all")} />
            )}
            {filterAccount !== "all" && (
              <FilterChip label={ACCOUNT_CONFIG[filterAccount]?.label ?? filterAccount} onRemove={() => setFilterAccount("all")} />
            )}
            {filterDateFrom && (
              <FilterChip label={`De ${filterDateFrom}`} onRemove={() => setFilterDateFrom("")} />
            )}
            {filterDateTo && (
              <FilterChip label={`Até ${filterDateTo}`} onRemove={() => setFilterDateTo("")} />
            )}
            <button
              onClick={handleClearFilters}
              className="text-xs text-slate-500 hover:text-red-400 transition-colors ml-1 underline underline-offset-2"
            >
              Limpar tudo
            </button>
          </div>
        )}
      </div>

      {/* ── Transaction List ─────────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <EmptyState onClear={handleClearFilters} hasFilters={!!hasActiveFilters} />
      ) : (
        <div className="bg-slate-900 border border-slate-800/60 rounded-2xl overflow-hidden">
          {/* Table header */}
          <div className="hidden sm:grid grid-cols-[1fr_2fr_1.5fr_1.2fr_1fr_auto] gap-4 px-5 py-3 border-b border-slate-800/60 bg-slate-900/80">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Data</span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Descrição</span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Categoria</span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Conta</span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Valor</span>
            <span className="w-16" />
          </div>

          {/* Grouped or flat */}
          {groupByDate ? (
            grouped.map((group) => (
              <div key={group.date.toISOString()}>
                {/* Date group header */}
                <div className="flex items-center gap-3 px-5 py-2.5 bg-slate-950/40 border-b border-slate-800/40">
                  <CalendarDays className="w-3.5 h-3.5 text-slate-600" />
                  <span className="text-xs font-semibold text-slate-500 capitalize">
                    {formatDateLabel(group.date)}
                  </span>
                  <div className="flex-1 border-t border-slate-800/60" />
                  <span className="text-xs text-slate-600">
                    {group.transactions.length} transaç{group.transactions.length === 1 ? "ão" : "ões"}
                  </span>
                </div>
                {group.transactions.map((tx, idx) => (
                  <TransactionRow
                    key={tx.id}
                    tx={tx}
                    isLast={idx === group.transactions.length - 1}
                    onEdit={() => { setEditingId(tx.id); setModalOpen(true); }}
                    onDelete={() => {}}
                  />
                ))}
              </div>
            ))
          ) : (
            paginated.map((tx, idx) => (
              <TransactionRow
                key={tx.id}
                tx={tx}
                isLast={idx === paginated.length - 1}
                onEdit={() => { setEditingId(tx.id); setModalOpen(true); }}
                onDelete={() => {}}
              />
            ))
          )}
        </div>
      )}

      {/* ── Pagination ───────────────────────────────────────────────── */}
      {filtered.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Mostrando{" "}
            <span className="font-medium text-slate-300">
              {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)}
            </span>{" "}
            de{" "}
            <span className="font-medium text-slate-300">{filtered.length}</span>
          </p>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-700/60 text-slate-400 hover:text-slate-200 hover:border-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
                className={`w-9 h-9 flex items-center justify-center rounded-xl border text-sm font-medium transition-all ${
                  p === page
                    ? "bg-violet-600 border-violet-600 text-white"
                    : "border-slate-700/60 text-slate-400 hover:text-slate-200 hover:border-slate-600"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-700/60 text-slate-400 hover:text-slate-200 hover:border-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ── Modal ────────────────────────────────────────────────────── */}
      <TransactionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        mode={editingId ? "edit" : "create"}
        onSubmit={(data) => {
          console.log("Transaction submitted:", data);
        }}
      />
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 bg-violet-500/10 border border-violet-500/30 rounded-full text-xs text-violet-300">
      {label}
      <button onClick={onRemove} className="hover:text-white transition-colors">
        <X className="w-3 h-3" />
      </button>
    </span>
  );
}

interface TransactionRowProps {
  tx: MockTransaction;
  isLast: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

function TransactionRow({ tx, isLast, onEdit, onDelete }: TransactionRowProps) {
  const cat = CATEGORY_CONFIG[tx.categoryId] ?? CATEGORY_CONFIG["outros_despesa"];
  const acc = ACCOUNT_CONFIG[tx.accountId];
  const CatIcon = cat.icon;
  const AccIcon = acc?.icon ?? Wallet;

  return (
    <div
      className={`group px-5 py-3.5 hover:bg-slate-800/30 transition-colors duration-100 ${!isLast ? "border-b border-slate-800/40" : ""}`}
    >
      {/* Mobile layout */}
      <div className="flex items-center gap-3 sm:hidden">
        <div className={`w-9 h-9 rounded-xl ${cat.bg} flex items-center justify-center shrink-0`}>
          <CatIcon className={`w-4.5 h-4.5 ${cat.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-200 truncate">{tx.description}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${cat.bg} ${cat.color}`}>{cat.label}</span>
            <span className="text-[10px] text-slate-600">{formatDateShort(tx.date)}</span>
          </div>
        </div>
        <span className={`text-sm font-bold shrink-0 ${tx.type === "income" ? "text-emerald-400" : tx.type === "expense" ? "text-red-400" : "text-violet-400"}`}>
          {tx.type === "income" ? "+" : tx.type === "expense" ? "−" : ""}
          {formatCurrency(tx.amount)}
        </span>
      </div>

      {/* Desktop layout */}
      <div className="hidden sm:grid grid-cols-[1fr_2fr_1.5fr_1.2fr_1fr_auto] gap-4 items-center">
        {/* Date */}
        <span className="text-sm text-slate-400">{formatDateShort(tx.date)}</span>

        {/* Description */}
        <div className="flex items-center gap-2 min-w-0">
          <div className={`w-8 h-8 rounded-xl ${cat.bg} flex items-center justify-center shrink-0`}>
            <CatIcon className={`w-4 h-4 ${cat.color}`} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-200 truncate">{tx.description}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              {tx.isRecurring && (
                <span className="inline-flex items-center gap-0.5 text-[10px] text-violet-400">
                  <Repeat className="w-2.5 h-2.5" /> recorrente
                </span>
              )}
              {tx.totalInstallments && tx.totalInstallments > 1 && (
                <span className="text-[10px] text-amber-400">
                  {tx.installmentNumber}/{tx.totalInstallments}x
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Category badge */}
        <div>
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cat.bg} ${cat.color}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} />
            {cat.label}
          </span>
        </div>

        {/* Account */}
        {acc ? (
          <div className="flex items-center gap-1.5">
            <div className={`w-5 h-5 rounded-md ${acc.color} flex items-center justify-center`}>
              <AccIcon className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs text-slate-400 truncate">{acc.label}</span>
          </div>
        ) : (
          <span className="text-xs text-slate-600">—</span>
        )}

        {/* Amount */}
        <div className="text-right">
          <span className={`text-sm font-bold ${tx.type === "income" ? "text-emerald-400" : tx.type === "expense" ? "text-red-400" : "text-violet-400"}`}>
            {tx.type === "income" ? "+" : tx.type === "expense" ? "−" : ""}
            {formatCurrency(tx.amount)}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150 w-16 justify-end">
          <button
            onClick={onEdit}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-500 hover:text-violet-400 hover:bg-violet-500/10 transition-all duration-150"
            title="Editar"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onDelete}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150"
            title="Excluir"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ onClear, hasFilters }: { onClear: () => void; hasFilters: boolean }) {
  return (
    <div className="bg-slate-900 border border-slate-800/60 rounded-2xl p-12 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-800/60 flex items-center justify-center mb-4">
        <FileX className="w-8 h-8 text-slate-600" />
      </div>
      <h3 className="text-lg font-semibold text-slate-300 mb-1">
        {hasFilters ? "Nenhuma transação encontrada" : "Sem transações ainda"}
      </h3>
      <p className="text-sm text-slate-500 max-w-xs">
        {hasFilters
          ? "Tente ajustar os filtros para ver mais resultados."
          : "Registre sua primeira transação clicando no botão acima."}
      </p>
      {hasFilters && (
        <button
          onClick={onClear}
          className="mt-4 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm font-medium transition-all flex items-center gap-2"
        >
          <Filter className="w-4 h-4" />
          Limpar filtros
        </button>
      )}
    </div>
  );
}
