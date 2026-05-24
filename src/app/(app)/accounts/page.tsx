"use client";

import { useState } from "react";
import {
  CreditCard,
  Wallet,
  Building2,
  PiggyBank,
  TrendingUp,
  Plus,
  ArrowUpCircle,
  ArrowDownCircle,
  ChevronRight,
  Eye,
  EyeOff,
  Banknote,
  ArrowLeftRight,
  MoreVertical,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface MockAccount {
  id: string;
  name: string;
  institution: string;
  type: "checking" | "savings" | "investment" | "digital_wallet" | "cash";
  balance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  icon: React.ElementType;
  recentTransactions: MockTx[];
  lastSync?: string;
}

interface MockTx {
  id: string;
  description: string;
  amount: number;
  type: "income" | "expense" | "transfer";
  date: Date;
  categoryIcon: React.ElementType;
  categoryColor: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_ACCOUNTS: MockAccount[] = [
  {
    id: "acc-1",
    name: "Conta Corrente",
    institution: "Nubank",
    type: "checking",
    balance: 8450.32,
    monthlyIncome: 9700.00,
    monthlyExpenses: 5320.45,
    color: "#8B5CF6",
    gradientFrom: "from-violet-600",
    gradientTo: "to-purple-800",
    icon: CreditCard,
    lastSync: "há 2 min",
    recentTransactions: [
      { id: "r1", description: "Salário — Empresa ABC", amount: 8500, type: "income", date: new Date("2025-05-22"), categoryIcon: TrendingUp, categoryColor: "text-emerald-400" },
      { id: "r2", description: "Supermercado Pão de Açúcar", amount: 312.45, type: "expense", date: new Date("2025-05-23"), categoryIcon: Wallet, categoryColor: "text-orange-400" },
      { id: "r3", description: "Netflix + Spotify", amount: 55.90, type: "expense", date: new Date("2025-05-21"), categoryIcon: Wallet, categoryColor: "text-amber-400" },
    ],
  },
  {
    id: "acc-2",
    name: "Poupança",
    institution: "Bradesco",
    type: "savings",
    balance: 22000.00,
    monthlyIncome: 89.43,
    monthlyExpenses: 0,
    color: "#EF4444",
    gradientFrom: "from-red-500",
    gradientTo: "to-rose-700",
    icon: PiggyBank,
    lastSync: "há 1h",
    recentTransactions: [
      { id: "r4", description: "Rendimento Poupança", amount: 89.43, type: "income", date: new Date("2025-05-20"), categoryIcon: TrendingUp, categoryColor: "text-emerald-400" },
      { id: "r5", description: "Depósito mensal", amount: 1000, type: "income", date: new Date("2025-05-10"), categoryIcon: ArrowDownCircle, categoryColor: "text-blue-400" },
    ],
  },
  {
    id: "acc-3",
    name: "Carteira Digital",
    institution: "Mercado Pago",
    type: "digital_wallet",
    balance: 1240.00,
    monthlyIncome: 500.00,
    monthlyExpenses: 320.00,
    color: "#3B9EDD",
    gradientFrom: "from-sky-500",
    gradientTo: "to-blue-700",
    icon: Wallet,
    lastSync: "há 5min",
    recentTransactions: [
      { id: "r6", description: "PIX recebido — João", amount: 200, type: "income", date: new Date("2025-05-21"), categoryIcon: ArrowUpCircle, categoryColor: "text-emerald-400" },
      { id: "r7", description: "iFood Entrega", amount: 42.90, type: "expense", date: new Date("2025-05-20"), categoryIcon: Wallet, categoryColor: "text-orange-400" },
    ],
  },
  {
    id: "acc-4",
    name: "Dinheiro",
    institution: "Carteira Física",
    type: "cash",
    balance: 350.00,
    monthlyIncome: 200.00,
    monthlyExpenses: 180.00,
    color: "#EAB308",
    gradientFrom: "from-yellow-500",
    gradientTo: "to-amber-600",
    icon: Banknote,
    recentTransactions: [
      { id: "r8", description: "Bar do Chico", amount: 64, type: "expense", date: new Date("2025-05-17"), categoryIcon: Wallet, categoryColor: "text-pink-400" },
      { id: "r9", description: "Saque ATM", amount: 200, type: "income", date: new Date("2025-05-15"), categoryIcon: ArrowUpCircle, categoryColor: "text-emerald-400" },
    ],
  },
  {
    id: "acc-5",
    name: "Investimentos",
    institution: "XP",
    type: "investment",
    balance: 87000.00,
    monthlyIncome: 213.50,
    monthlyExpenses: 0,
    color: "#22C55E",
    gradientFrom: "from-emerald-500",
    gradientTo: "to-green-700",
    icon: Building2,
    lastSync: "há 30min",
    recentTransactions: [
      { id: "r10", description: "Dividendos HGLG11", amount: 213.50, type: "income", date: new Date("2025-05-17"), categoryIcon: TrendingUp, categoryColor: "text-emerald-400" },
      { id: "r11", description: "Aplicação CDB 115% CDI", amount: 5000, type: "expense", date: new Date("2025-05-10"), categoryIcon: ArrowLeftRight, categoryColor: "text-blue-400" },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

const formatDateShort = (date: Date) =>
  new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }).format(date);

const ACCOUNT_TYPE_LABEL: Record<MockAccount["type"], string> = {
  checking: "Conta Corrente",
  savings: "Poupança",
  investment: "Investimentos",
  digital_wallet: "Carteira Digital",
  cash: "Dinheiro",
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function AccountsPage() {
  const [hideBalances, setHideBalances] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const totalBalance = MOCK_ACCOUNTS.reduce((s, a) => s + a.balance, 0);
  const totalMonthlyIncome = MOCK_ACCOUNTS.reduce((s, a) => s + a.monthlyIncome, 0);
  const totalMonthlyExpenses = MOCK_ACCOUNTS.reduce((s, a) => s + a.monthlyExpenses, 0);

  const masked = (value: number) =>
    hideBalances ? "R$ •••••" : formatCurrency(value);

  const selected = MOCK_ACCOUNTS.find((a) => a.id === selectedAccount);

  return (
    <div className="space-y-6">

      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Contas</h1>
          <p className="text-sm text-slate-500 mt-0.5">{MOCK_ACCOUNTS.length} contas ativas</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHideBalances((v) => !v)}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-700/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-all"
            title={hideBalances ? "Mostrar saldos" : "Ocultar saldos"}
          >
            {hideBalances ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 active:scale-95 text-white text-sm font-semibold rounded-xl transition-all duration-150 shadow-lg shadow-violet-900/30"
          >
            <Plus className="w-4 h-4" />
            Adicionar Conta
          </button>
        </div>
      </div>

      {/* ── Hero: Total Balance ──────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-violet-900/50 via-slate-900 to-slate-900 border border-violet-500/20 rounded-2xl p-6">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-violet-600/5 rounded-full blur-2xl pointer-events-none" />

        <div className="relative">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-slate-400">Patrimônio Total</span>
            <span className="text-xs text-slate-600 bg-slate-800/60 px-2 py-0.5 rounded-full">
              {MOCK_ACCOUNTS.length} contas
            </span>
          </div>
          <p className="text-4xl font-black text-slate-100 tracking-tight mb-4">
            {masked(totalBalance)}
          </p>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <ArrowUpCircle className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Receitas/mês</p>
                <p className="text-sm font-bold text-emerald-400">{masked(totalMonthlyIncome)}</p>
              </div>
            </div>
            <div className="w-px h-10 bg-slate-800" />
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-red-500/10 flex items-center justify-center">
                <ArrowDownCircle className="w-4 h-4 text-red-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Despesas/mês</p>
                <p className="text-sm font-bold text-red-400">{masked(totalMonthlyExpenses)}</p>
              </div>
            </div>
            <div className="w-px h-10 bg-slate-800" />
            <div>
              <p className="text-xs text-slate-500">Fluxo líquido</p>
              <p className={`text-sm font-bold ${(totalMonthlyIncome - totalMonthlyExpenses) >= 0 ? "text-violet-400" : "text-red-400"}`}>
                {masked(totalMonthlyIncome - totalMonthlyExpenses)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Account Cards Grid ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_ACCOUNTS.map((account) => {
          const Icon = account.icon;
          const isSelected = selectedAccount === account.id;
          return (
            <div
              key={account.id}
              onClick={() => setSelectedAccount(isSelected ? null : account.id)}
              className={`group relative cursor-pointer bg-slate-900 rounded-2xl border transition-all duration-200 overflow-hidden ${
                isSelected
                  ? "border-violet-500/50 ring-1 ring-violet-500/20"
                  : "border-slate-800/60 hover:border-slate-700/80"
              }`}
            >
              {/* Colored top stripe */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${account.gradientFrom} ${account.gradientTo}`} />

              <div className="p-5">
                {/* Account header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${account.gradientFrom} ${account.gradientTo} flex items-center justify-center shadow-lg`}
                      style={{ boxShadow: `0 4px 14px ${account.color}30` }}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-100">{account.institution}</p>
                      <p className="text-xs text-slate-500">{ACCOUNT_TYPE_LABEL[account.type]}</p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); }}
                    className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-300 hover:bg-slate-800 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                {/* Account name */}
                <p className="text-xs font-medium text-slate-500 mb-1">{account.name}</p>

                {/* Balance */}
                <p className="text-2xl font-black text-slate-100 tracking-tight mb-4">
                  {masked(account.balance)}
                </p>

                {/* Monthly stats */}
                <div className="grid grid-cols-2 gap-3 p-3 bg-slate-800/40 rounded-xl mb-4">
                  <div>
                    <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-0.5">Receitas/mês</p>
                    <p className="text-sm font-bold text-emerald-400">
                      {hideBalances ? "•••" : `+${formatCurrency(account.monthlyIncome)}`}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-0.5">Despesas/mês</p>
                    <p className="text-sm font-bold text-red-400">
                      {hideBalances ? "•••" : account.monthlyExpenses > 0 ? `−${formatCurrency(account.monthlyExpenses)}` : "—"}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {account.lastSync && (
                      <>
                        <RefreshCw className="w-3 h-3 text-slate-600" />
                        <span className="text-[10px] text-slate-600">Atualizado {account.lastSync}</span>
                      </>
                    )}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedAccount(account.id); }}
                    className="flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    Ver extrato
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Add Account card */}
        <button
          onClick={() => setAddModalOpen(true)}
          className="group min-h-[220px] flex flex-col items-center justify-center gap-3 bg-slate-900/50 border-2 border-dashed border-slate-800 hover:border-violet-500/40 hover:bg-violet-500/5 rounded-2xl transition-all duration-200"
        >
          <div className="w-12 h-12 rounded-2xl bg-slate-800 group-hover:bg-violet-500/10 border border-slate-700 group-hover:border-violet-500/30 flex items-center justify-center transition-all duration-200">
            <Plus className="w-5 h-5 text-slate-500 group-hover:text-violet-400 transition-colors" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-400 group-hover:text-slate-200 transition-colors">Nova Conta</p>
            <p className="text-xs text-slate-600 mt-0.5">Banco, carteira, etc.</p>
          </div>
        </button>
      </div>

      {/* ── Account Statement ────────────────────────────────────────── */}
      {selected && (
        <div className="bg-slate-900 border border-slate-800/60 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-xl bg-gradient-to-br ${selected.gradientFrom} ${selected.gradientTo} flex items-center justify-center`}
              >
                <selected.icon className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-200">Extrato — {selected.institution}</h2>
                <p className="text-xs text-slate-500">Últimas transações</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedAccount(null)}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Fechar
            </button>
          </div>

          <div className="divide-y divide-slate-800/40">
            {selected.recentTransactions.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-slate-600">Nenhuma transação recente.</p>
            ) : (
              selected.recentTransactions.map((tx) => {
                const CatIcon = tx.categoryIcon;
                return (
                  <div key={tx.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-800/20 transition-colors">
                    <div className={`w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center shrink-0`}>
                      <CatIcon className={`w-4 h-4 ${tx.categoryColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-200 truncate">{tx.description}</p>
                      <p className="text-xs text-slate-600">{formatDateShort(tx.date)}</p>
                    </div>
                    <span className={`text-sm font-bold shrink-0 ${
                      tx.type === "income" ? "text-emerald-400" :
                      tx.type === "expense" ? "text-red-400" : "text-violet-400"
                    }`}>
                      {tx.type === "income" ? "+" : tx.type === "expense" ? "−" : ""}
                      {formatCurrency(tx.amount)}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          <div className="px-5 py-3 border-t border-slate-800/60 flex items-center justify-end">
            <button className="flex items-center gap-1.5 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors">
              Ver extrato completo <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* ── Quick Actions ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Transferir", icon: ArrowLeftRight, color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
          { label: "Editar conta", icon: Pencil, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
          { label: "Sincronizar", icon: RefreshCw, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
          { label: "Remover", icon: Trash2, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20" },
        ].map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl bg-slate-900 border ${action.border} hover:${action.bg} transition-all duration-150 group`}
            >
              <div className={`w-8 h-8 rounded-lg ${action.bg} flex items-center justify-center shrink-0`}>
                <Icon className={`w-4 h-4 ${action.color}`} />
              </div>
              <span className="text-sm font-medium text-slate-400 group-hover:text-slate-200 transition-colors">{action.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── Add Account Modal placeholder ───────────────────────────── */}
      {addModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={() => setAddModalOpen(false)}
        >
          <div
            className="bg-slate-900 border border-slate-800/80 rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-100">Nova Conta</h2>
                <p className="text-xs text-slate-500 mt-0.5">Adicione uma nova conta bancária</p>
              </div>
              <button
                onClick={() => setAddModalOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-all"
              >
                ✕
              </button>
            </div>

            {/* Account type selector */}
            <div className="space-y-2 mb-4">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tipo de Conta</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Corrente", icon: CreditCard, color: "text-violet-400" },
                  { label: "Poupança", icon: PiggyBank, color: "text-red-400" },
                  { label: "Carteira", icon: Wallet, color: "text-yellow-400" },
                  { label: "Digital", icon: Wallet, color: "text-sky-400" },
                  { label: "Invest.", icon: Building2, color: "text-emerald-400" },
                  { label: "Dinheiro", icon: Banknote, color: "text-amber-400" },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.label}
                      className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-slate-600 transition-all"
                    >
                      <Icon className={`w-5 h-5 ${t.color}`} />
                      <span className="text-[10px] font-medium text-slate-400">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name field */}
            <div className="space-y-1 mb-4">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Nome</label>
              <input
                type="text"
                placeholder="Ex: Nubank Pessoal"
                className="w-full px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all"
              />
            </div>

            {/* Balance field */}
            <div className="space-y-1 mb-6">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Saldo Inicial</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-semibold">R$</span>
                <input
                  type="text"
                  placeholder="0,00"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setAddModalOpen(false)}
                className="flex-1 py-3 rounded-xl border border-slate-700/60 text-slate-400 text-sm font-semibold hover:border-slate-600 hover:text-slate-200 transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={() => setAddModalOpen(false)}
                className="flex-[2] py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Adicionar Conta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
