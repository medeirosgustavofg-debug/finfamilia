"use client";

import { useState } from "react";
import {
  CreditCard,
  Plus,
  AlertTriangle,
  ChevronRight,
  Eye,
  EyeOff,
  Calendar,
  TrendingUp,
  ShoppingCart,
  Utensils,
  Zap,
  Car,
  Gamepad2,
  Plane,
  CheckCircle2,
  Clock,
  Lock,
  Unlock,
  ArrowRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface MockCardTransaction {
  id: string;
  description: string;
  amount: number;
  date: Date;
  category: string;
  categoryIcon: React.ElementType;
  categoryColor: string;
  installmentLabel?: string;
}

interface MockInvoice {
  label: string;
  status: "paid" | "closed" | "open" | "projected";
  total: number;
  dueDate: Date;
  closingDate: Date;
}

interface MockCard {
  id: string;
  name: string;
  institution: string;
  brand: "mastercard" | "visa" | "amex" | "elo";
  lastFour: string;
  holderName: string;
  expiryMonth: string;
  expiryYear: string;
  creditLimit: number;
  usedAmount: number;
  closingDay: number;
  dueDay: number;
  gradientFrom: string;
  gradientVia?: string;
  gradientTo: string;
  accentColor: string;
  invoices: MockInvoice[];
  currentInvoiceTransactions: MockCardTransaction[];
  dueDate: Date;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_CARDS: MockCard[] = [
  {
    id: "card-1",
    name: "Nubank Ultravioleta",
    institution: "Nubank",
    brand: "mastercard",
    lastFour: "4521",
    holderName: "GUSTAVO F MEDEIROS",
    expiryMonth: "09",
    expiryYear: "28",
    creditLimit: 15000,
    usedAmount: 5250,
    closingDay: 23,
    dueDay: 2,
    gradientFrom: "from-violet-700",
    gradientVia: "via-purple-800",
    gradientTo: "to-slate-900",
    accentColor: "#8B5CF6",
    dueDate: new Date("2025-06-02"),
    invoices: [
      { label: "Abr/25",   status: "paid",      total: 4820.30, dueDate: new Date("2025-05-02"), closingDate: new Date("2025-04-23") },
      { label: "Mai/25",   status: "closed",    total: 5250.00, dueDate: new Date("2025-06-02"), closingDate: new Date("2025-05-23") },
      { label: "Jun/25",   status: "open",      total: 580.90,  dueDate: new Date("2025-07-02"), closingDate: new Date("2025-06-23") },
      { label: "Jul/25",   status: "projected", total: 220.00,  dueDate: new Date("2025-08-02"), closingDate: new Date("2025-07-23") },
    ],
    currentInvoiceTransactions: [
      { id: "ct1", description: "Supermercado Extra",      amount: 312.45, date: new Date("2025-05-23"), category: "Alimentação", categoryIcon: Utensils,     categoryColor: "text-orange-400" },
      { id: "ct2", description: "Aluguel — Maio",          amount: 1800.00, date: new Date("2025-05-20"), category: "Moradia",    categoryIcon: CreditCard,   categoryColor: "text-yellow-400" },
      { id: "ct3", description: "Netflix + Spotify",       amount: 55.90,  date: new Date("2025-05-15"), category: "Serviços",   categoryIcon: Zap,          categoryColor: "text-amber-400" },
      { id: "ct4", description: "Uber — Trabalho",         amount: 32.90,  date: new Date("2025-05-18"), category: "Transporte", categoryIcon: Car,          categoryColor: "text-blue-400" },
      { id: "ct5", description: "iFood — Pizzaria",        amount: 78.50,  date: new Date("2025-05-21"), category: "Alimentação",categoryIcon: Utensils,     categoryColor: "text-orange-400" },
      { id: "ct6", description: "Nike Air Max 270",        amount: 599.00, date: new Date("2025-05-02"), category: "Compras",    categoryIcon: ShoppingCart, categoryColor: "text-emerald-400", installmentLabel: "1/3" },
      { id: "ct7", description: "Plano de Saúde",          amount: 320.00, date: new Date("2025-05-10"), category: "Saúde",     categoryIcon: TrendingUp,   categoryColor: "text-red-400" },
      { id: "ct8", description: "Cinema — Filhos",         amount: 89.90,  date: new Date("2025-05-17"), category: "Lazer",     categoryIcon: Gamepad2,     categoryColor: "text-pink-400" },
    ],
  },
  {
    id: "card-2",
    name: "Inter Gold",
    institution: "Banco Inter",
    brand: "visa",
    lastFour: "8834",
    holderName: "GUSTAVO F MEDEIROS",
    expiryMonth: "12",
    expiryYear: "27",
    creditLimit: 8000,
    usedAmount: 2400,
    closingDay: 15,
    dueDay: 25,
    gradientFrom: "from-orange-600",
    gradientVia: "via-amber-700",
    gradientTo: "to-orange-900",
    accentColor: "#F97316",
    dueDate: new Date("2025-05-25"),
    invoices: [
      { label: "Abr/25",   status: "paid",      total: 1950.00, dueDate: new Date("2025-04-25"), closingDate: new Date("2025-04-15") },
      { label: "Mai/25",   status: "closed",    total: 2400.00, dueDate: new Date("2025-05-25"), closingDate: new Date("2025-05-15") },
      { label: "Jun/25",   status: "open",      total: 340.00,  dueDate: new Date("2025-06-25"), closingDate: new Date("2025-06-15") },
      { label: "Jul/25",   status: "projected", total: 100.00,  dueDate: new Date("2025-07-25"), closingDate: new Date("2025-07-15") },
    ],
    currentInvoiceTransactions: [
      { id: "ct9",  description: "Mercado Livre",      amount: 189.90, date: new Date("2025-05-14"), category: "Compras", categoryIcon: ShoppingCart, categoryColor: "text-emerald-400", installmentLabel: "3/6" },
      { id: "ct10", description: "Bar do Chico",       amount: 64.00,  date: new Date("2025-05-13"), category: "Lazer",  categoryIcon: Gamepad2,     categoryColor: "text-pink-400" },
      { id: "ct11", description: "Farmácia Droga Raia",amount: 87.30,  date: new Date("2025-05-17"), category: "Saúde", categoryIcon: TrendingUp,   categoryColor: "text-red-400" },
      { id: "ct12", description: "Academia Smart Fit", amount: 99.90,  date: new Date("2025-05-09"), category: "Saúde", categoryIcon: TrendingUp,   categoryColor: "text-red-400" },
    ],
  },
  {
    id: "card-3",
    name: "Itaú Personnalité",
    institution: "Itaú",
    brand: "visa",
    lastFour: "1195",
    holderName: "GUSTAVO F MEDEIROS",
    expiryMonth: "03",
    expiryYear: "26",
    creditLimit: 20000,
    usedAmount: 6600,
    closingDay: 10,
    dueDay: 20,
    gradientFrom: "from-amber-600",
    gradientVia: "via-yellow-700",
    gradientTo: "to-amber-900",
    accentColor: "#F59E0B",
    dueDate: new Date("2025-05-20"),
    invoices: [
      { label: "Abr/25",   status: "paid",      total: 5800.00, dueDate: new Date("2025-04-20"), closingDate: new Date("2025-04-10") },
      { label: "Mai/25",   status: "closed",    total: 6600.00, dueDate: new Date("2025-05-20"), closingDate: new Date("2025-05-10") },
      { label: "Jun/25",   status: "open",      total: 680.00,  dueDate: new Date("2025-06-20"), closingDate: new Date("2025-06-10") },
      { label: "Jul/25",   status: "projected", total: 300.00,  dueDate: new Date("2025-07-20"), closingDate: new Date("2025-07-10") },
    ],
    currentInvoiceTransactions: [
      { id: "ct13", description: "Viagem Brasília",     amount: 680.00, date: new Date("2025-05-05"), category: "Viagem",   categoryIcon: Plane,    categoryColor: "text-cyan-400" },
      { id: "ct14", description: "Jantar Fogo de Chão", amount: 189.80, date: new Date("2025-05-18"), category: "Lazer",    categoryIcon: Gamepad2, categoryColor: "text-pink-400" },
      { id: "ct15", description: "Apple One",           amount: 49.90,  date: new Date("2025-05-16"), category: "Serviços", categoryIcon: Zap,      categoryColor: "text-amber-400" },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatCurrency = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);

const formatDate = (d: Date) =>
  new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" }).format(d);

const formatDateFull = (d: Date) =>
  new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long" }).format(d);

const TODAY = new Date("2025-05-23");

const daysUntil = (d: Date): number =>
  Math.ceil((d.getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24));

const maskNumber = (four: string) => `•••• •••• •••• ${four}`;

// ─── Invoice Status Config ────────────────────────────────────────────────────

const INVOICE_STATUS_CONFIG = {
  paid:      { label: "Paga",      icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  closed:    { label: "Fechada",   icon: Lock,         color: "text-amber-400",   bg: "bg-amber-400/10",   border: "border-amber-400/20" },
  open:      { label: "Aberta",    icon: Unlock,       color: "text-blue-400",    bg: "bg-blue-400/10",    border: "border-blue-400/20" },
  projected: { label: "Projetada", icon: Clock,        color: "text-slate-400",   bg: "bg-slate-400/10",   border: "border-slate-400/20" },
} as const;

// ─── Circular Progress ────────────────────────────────────────────────────────

function CircularProgress({ percent, size = 80 }: { percent: number; size?: number }) {
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const dash = circ * Math.min(percent / 100, 1);
  const isHigh = percent >= 90;
  const isMed  = percent >= 70;
  const stroke = isHigh ? "#f87171" : isMed ? "#fbbf24" : "#a78bfa";

  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8" />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={stroke} strokeWidth="8" strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={circ - dash}
        style={{ transition: "stroke-dashoffset 0.8s ease" }}
      />
    </svg>
  );
}

// ─── Brand Badge ──────────────────────────────────────────────────────────────

function BrandBadge({ brand }: { brand: MockCard["brand"] }) {
  if (brand === "mastercard") {
    return (
      <div className="flex items-center">
        <div className="w-7 h-7 rounded-full bg-red-500/80 -mr-3" />
        <div className="w-7 h-7 rounded-full bg-amber-400/80" />
      </div>
    );
  }
  if (brand === "visa") return <span className="text-lg font-black italic text-white/90 tracking-tight">VISA</span>;
  if (brand === "amex") return <span className="text-xs font-bold text-white/90 tracking-widest">AMEX</span>;
  return <span className="text-xs font-bold text-white/90">ELO</span>;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function CardsPage() {
  const [selectedCardId, setSelectedCardId] = useState<string>(MOCK_CARDS[0].id);
  const [hideNumbers, setHideNumbers] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const selectedCard = MOCK_CARDS.find((c) => c.id === selectedCardId) ?? MOCK_CARDS[0];
  const usagePercent = (selectedCard.usedAmount / selectedCard.creditLimit) * 100;
  const available = selectedCard.creditLimit - selectedCard.usedAmount;
  const dueDays = daysUntil(selectedCard.dueDate);
  const isDueSoon = dueDays >= 0 && dueDays <= 7;
  const isOverdue = dueDays < 0;

  const totalLimit = MOCK_CARDS.reduce((s, c) => s + c.creditLimit, 0);
  const totalUsed  = MOCK_CARDS.reduce((s, c) => s + c.usedAmount, 0);

  const masked = (v: number) => (hideNumbers ? "R$ •••••" : formatCurrency(v));

  return (
    <div className="space-y-6">

      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Cartões de Crédito</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {MOCK_CARDS.length} cartões · Total usado {formatCurrency(totalUsed)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHideNumbers((v) => !v)}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-700/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-all"
            title={hideNumbers ? "Mostrar valores" : "Ocultar valores"}
          >
            {hideNumbers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 active:scale-95 text-white text-sm font-semibold rounded-xl transition-all duration-150 shadow-lg shadow-violet-900/30"
          >
            <Plus className="w-4 h-4" />
            Adicionar Cartão
          </button>
        </div>
      </div>

      {/* ── Overview Strip ──────────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-slate-900 border border-slate-800/60 rounded-2xl p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Limite</p>
          <p className="text-xl font-bold text-slate-100">{masked(totalLimit)}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800/60 rounded-2xl p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Faturas</p>
          <p className="text-xl font-bold text-red-400">{masked(totalUsed)}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800/60 rounded-2xl p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Disponível Total</p>
          <p className="text-xl font-bold text-emerald-400">{masked(totalLimit - totalUsed)}</p>
        </div>
      </div>

      {/* ── Card Selector Tabs ───────────────────────────────────────── */}
      <div className="flex gap-3 overflow-x-auto pb-1">
        {MOCK_CARDS.map((card) => {
          const due = daysUntil(card.dueDate);
          const alertSoon = due >= 0 && due <= 7;
          return (
            <button
              key={card.id}
              onClick={() => setSelectedCardId(card.id)}
              className={`shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-150 ${
                selectedCardId === card.id
                  ? "bg-violet-500/10 border-violet-500/50 text-violet-300"
                  : "bg-slate-900 border-slate-800/60 text-slate-400 hover:border-slate-700 hover:text-slate-300"
              }`}
            >
              <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${card.gradientFrom} ${card.gradientTo} flex items-center justify-center shrink-0`}>
                <CreditCard className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold">{card.institution}</p>
                <p className="text-[10px] opacity-70 font-mono">&bull;&bull;&bull;&bull; {card.lastFour}</p>
              </div>
              {alertSoon && <AlertTriangle className="w-3.5 h-3.5 text-amber-400 ml-1" />}
            </button>
          );
        })}
      </div>

      {/* ── Main Layout ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* Left: Card Visual + Limit + Timeline */}
        <div className="lg:col-span-2 space-y-5">

          {/* Physical card render */}
          <div
            className={`relative w-full aspect-[1.586] rounded-2xl overflow-hidden bg-gradient-to-br ${selectedCard.gradientFrom} ${selectedCard.gradientVia ?? ""} ${selectedCard.gradientTo} shadow-2xl`}
            style={{ boxShadow: `0 20px 60px ${selectedCard.accentColor}30` }}
          >
            {/* Decorative background */}
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 25% 75%, white 1.5px, transparent 1.5px), radial-gradient(circle at 75% 25%, white 1.5px, transparent 1.5px)",
                backgroundSize: "28px 28px",
              }}
            />
            <div className="absolute top-0 right-0 w-56 h-56 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-36 h-36 rounded-full bg-black/20 translate-y-1/3 -translate-x-1/4 pointer-events-none" />

            <div className="relative h-full flex flex-col justify-between p-6">
              {/* Top */}
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 mb-0.5">
                    {selectedCard.institution}
                  </p>
                  <p className="text-sm font-bold text-white/90">{selectedCard.name}</p>
                </div>
                <BrandBadge brand={selectedCard.brand} />
              </div>

              {/* EMV Chip */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-8 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-500 opacity-90">
                  <div className="grid grid-cols-2 gap-[2px] p-1 h-full">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className="bg-yellow-700/40 rounded-[1px]" />
                    ))}
                  </div>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-white/20 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full border border-white/20" />
                </div>
              </div>

              {/* Card number + info */}
              <div>
                <p className="text-sm font-mono tracking-[0.18em] text-white/80 mb-2.5">
                  {hideNumbers ? "•••• •••• •••• ••••" : maskNumber(selectedCard.lastFour)}
                </p>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[9px] text-white/30 uppercase tracking-wider mb-0.5">Titular</p>
                    <p className="text-[11px] font-bold text-white/70 tracking-widest">{selectedCard.holderName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-white/30 uppercase tracking-wider mb-0.5">Validade</p>
                    <p className="text-[11px] font-bold text-white/70">{selectedCard.expiryMonth}/{selectedCard.expiryYear}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Limit Usage */}
          <div className="bg-slate-900 border border-slate-800/60 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-200">Uso do Limite</h3>
              {(isOverdue || isDueSoon) && (
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                  isOverdue ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                }`}>
                  <AlertTriangle className="w-3 h-3" />
                  {isOverdue ? "Vencida!" : `Vence em ${dueDays}d`}
                </span>
              )}
            </div>
            <div className="flex items-center gap-5">
              <div className="relative shrink-0">
                <CircularProgress percent={usagePercent} size={80} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-sm font-black ${usagePercent >= 90 ? "text-red-400" : usagePercent >= 70 ? "text-amber-400" : "text-violet-400"}`}>
                    {usagePercent.toFixed(0)}%
                  </span>
                </div>
              </div>
              <div className="flex-1 space-y-2.5">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-slate-500">Utilizado</span>
                    <span className="text-sm font-bold text-red-400">{masked(selectedCard.usedAmount)}</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${usagePercent >= 90 ? "bg-red-500" : usagePercent >= 70 ? "bg-amber-500" : "bg-violet-500"}`}
                      style={{ width: `${Math.min(usagePercent, 100)}%` }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-800/40 rounded-lg p-2.5">
                    <p className="text-[9px] font-semibold text-slate-600 uppercase tracking-wider mb-0.5">Disponível</p>
                    <p className="text-xs font-bold text-emerald-400">{masked(available)}</p>
                  </div>
                  <div className="bg-slate-800/40 rounded-lg p-2.5">
                    <p className="text-[9px] font-semibold text-slate-600 uppercase tracking-wider mb-0.5">Limite</p>
                    <p className="text-xs font-bold text-slate-300">{masked(selectedCard.creditLimit)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Timeline */}
          <div className="bg-slate-900 border border-slate-800/60 rounded-2xl p-5">
            <h3 className="text-sm font-bold text-slate-200 mb-4">Timeline de Faturas</h3>
            <div className="space-y-2.5">
              {selectedCard.invoices.map((inv, idx) => {
                const cfg = INVOICE_STATUS_CONFIG[inv.status];
                const Icon = cfg.icon;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 p-3 rounded-xl border ${cfg.border} ${cfg.bg}`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-slate-900/60 flex items-center justify-center shrink-0">
                      <Icon className={`w-4 h-4 ${cfg.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-xs font-bold ${cfg.color}`}>{inv.label}</span>
                        <span className={`text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded-full bg-slate-900/60 ${cfg.color}`}>
                          {cfg.label}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-600">
                        Vence {formatDate(inv.dueDate)} · Fecha {formatDate(inv.closingDate)}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-slate-200 shrink-0">
                      {inv.status === "projected" ? "~" : ""}{masked(inv.total)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Alerts + Info + Transactions */}
        <div className="lg:col-span-3 space-y-5">

          {/* Due alert banner */}
          {(isDueSoon || isOverdue) && (
            <div className={`flex items-center gap-3 p-4 rounded-2xl border ${
              isOverdue ? "bg-red-500/10 border-red-500/20" : "bg-amber-500/10 border-amber-500/20"
            }`}>
              <AlertTriangle className={`w-5 h-5 shrink-0 ${isOverdue ? "text-red-400" : "text-amber-400"}`} />
              <div className="flex-1">
                <p className={`text-sm font-bold ${isOverdue ? "text-red-300" : "text-amber-300"}`}>
                  {isOverdue
                    ? `Fatura vencida há ${Math.abs(dueDays)} dia${Math.abs(dueDays) > 1 ? "s" : ""}`
                    : dueDays === 0
                    ? "Fatura vence hoje!"
                    : `Fatura vence em ${dueDays} dia${dueDays > 1 ? "s" : ""}`}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {formatDateFull(selectedCard.dueDate)} · {masked(selectedCard.usedAmount)}
                </p>
              </div>
              <button className={`shrink-0 text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                isOverdue ? "bg-red-500 hover:bg-red-400 text-white" : "bg-amber-500 hover:bg-amber-400 text-white"
              }`}>
                Pagar agora
              </button>
            </div>
          )}

          {/* Key dates grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Fechamento", value: `Dia ${selectedCard.closingDay}`, icon: Calendar, color: "text-blue-400",    bg: "bg-blue-400/10" },
              { label: "Vencimento", value: `Dia ${selectedCard.dueDay}`,     icon: Calendar, color: "text-amber-400",   bg: "bg-amber-400/10" },
              { label: "Próx. Fechamento", value: formatDate(selectedCard.invoices[2]?.closingDate ?? selectedCard.dueDate), icon: Lock,  color: "text-violet-400",  bg: "bg-violet-400/10" },
              { label: "Próx. Vencimento", value: formatDate(selectedCard.invoices[2]?.dueDate ?? selectedCard.dueDate),    icon: Clock, color: "text-emerald-400", bg: "bg-emerald-400/10" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="bg-slate-900 border border-slate-800/60 rounded-xl p-3.5">
                  <div className={`w-7 h-7 rounded-lg ${item.bg} flex items-center justify-center mb-2`}>
                    <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                  </div>
                  <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-0.5">{item.label}</p>
                  <p className="text-sm font-bold text-slate-200">{item.value}</p>
                </div>
              );
            })}
          </div>

          {/* Current invoice transactions */}
          <div className="bg-slate-900 border border-slate-800/60 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
              <div>
                <h3 className="text-sm font-bold text-slate-200">Fatura Atual</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedCard.currentInvoiceTransactions.length} lançamentos &middot;{" "}
                  {formatCurrency(selectedCard.currentInvoiceTransactions.reduce((s, t) => s + t.amount, 0))}
                </p>
              </div>
              <button className="flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors">
                Ver tudo <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-800/40">
              {selectedCard.currentInvoiceTransactions.map((tx) => {
                const Icon = tx.categoryIcon;
                return (
                  <div key={tx.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-800/20 transition-colors">
                    <div className="w-8 h-8 rounded-xl bg-slate-800/60 flex items-center justify-center shrink-0">
                      <Icon className={`w-4 h-4 ${tx.categoryColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-slate-200 truncate">{tx.description}</p>
                        {tx.installmentLabel && (
                          <span className="shrink-0 text-[9px] font-bold text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded-full border border-amber-400/20">
                            {tx.installmentLabel}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600">
                        {tx.category} &middot; {formatDate(tx.date)}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-red-400 shrink-0">
                      &minus;{formatCurrency(tx.amount)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="px-5 py-3.5 bg-slate-950/40 border-t border-slate-800/60 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">Total da Fatura</span>
              <span className="text-base font-black text-red-400">
                {masked(selectedCard.currentInvoiceTransactions.reduce((s, t) => s + t.amount, 0))}
              </span>
            </div>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-between gap-3 px-4 py-3.5 bg-slate-900 border border-slate-800/60 rounded-xl hover:border-violet-500/30 hover:bg-violet-500/5 transition-all group">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-violet-400" />
                </div>
                <span className="text-sm font-medium text-slate-400 group-hover:text-slate-200 transition-colors">
                  Ver histórico
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-violet-400 transition-colors" />
            </button>
            <button className="flex items-center justify-between gap-3 px-4 py-3.5 bg-slate-900 border border-slate-800/60 rounded-xl hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all group">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-sm font-medium text-slate-400 group-hover:text-slate-200 transition-colors">
                  Pagar fatura
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Add Card Modal ───────────────────────────────────────────── */}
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
                <h2 className="text-lg font-bold text-slate-100">Novo Cartão</h2>
                <p className="text-xs text-slate-500 mt-0.5">Adicione um cartão de crédito</p>
              </div>
              <button
                onClick={() => setAddModalOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-all"
              >
                &times;
              </button>
            </div>

            {/* Brand picker */}
            <div className="space-y-1 mb-4">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Bandeira</label>
              <div className="grid grid-cols-4 gap-2">
                {["Visa", "Master", "Amex", "Elo"].map((brand) => (
                  <button
                    key={brand}
                    className="py-2.5 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-slate-600 text-xs font-bold text-slate-400 hover:text-slate-200 transition-all"
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1 mb-4">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Últimos 4 dígitos</label>
              <input
                type="text"
                placeholder="0000"
                maxLength={4}
                className="w-full px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Limite</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-semibold select-none">R$</span>
                  <input
                    type="text"
                    placeholder="0,00"
                    className="w-full pl-10 pr-3 py-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Fechamento</label>
                <input
                  type="number"
                  placeholder="Dia (1-28)"
                  min={1} max={28}
                  className="w-full px-3 py-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1 mb-6">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Vencimento</label>
              <input
                type="number"
                placeholder="Dia (1-28)"
                min={1} max={28}
                className="w-full px-3 py-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60 transition-all"
              />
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
                Adicionar Cartão
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
