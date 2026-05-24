"use client";

import { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Switch from "@radix-ui/react-switch";
import * as Select from "@radix-ui/react-select";
import {
  X,
  Plus,
  ChevronDown,
  Check,
  DollarSign,
  Calendar,
  FileText,
  AlignLeft,
  Repeat,
  CreditCard,
  Wallet,
  Building2,
  PiggyBank,
  ShoppingCart,
  Car,
  Home,
  Utensils,
  Heart,
  GraduationCap,
  Plane,
  Gamepad2,
  Zap,
  TrendingUp,
  ArrowLeftRight,
  Briefcase,
  Gift,
  MoreHorizontal,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────────

export type TransactionType = "income" | "expense" | "transfer";

export interface TransactionFormData {
  type: TransactionType;
  amount: string;
  date: string;
  description: string;
  categoryId: string;
  accountId: string;
  isRecurring: boolean;
  installments: string;
  notes: string;
}

interface TransactionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: Partial<TransactionFormData>;
  mode?: "create" | "edit";
  onSubmit?: (data: TransactionFormData) => void;
}

// ── Mock data ──────────────────────────────────────────────────────────────────

const CATEGORIES = {
  expense: [
    { id: "alimentacao", label: "Alimentação", icon: Utensils, color: "text-orange-400", bg: "bg-orange-400/10" },
    { id: "transporte", label: "Transporte", icon: Car, color: "text-blue-400", bg: "bg-blue-400/10" },
    { id: "moradia", label: "Moradia", icon: Home, color: "text-yellow-400", bg: "bg-yellow-400/10" },
    { id: "saude", label: "Saúde", icon: Heart, color: "text-red-400", bg: "bg-red-400/10" },
    { id: "educacao", label: "Educação", icon: GraduationCap, color: "text-indigo-400", bg: "bg-indigo-400/10" },
    { id: "lazer", label: "Lazer", icon: Gamepad2, color: "text-pink-400", bg: "bg-pink-400/10" },
    { id: "viagem", label: "Viagem", icon: Plane, color: "text-cyan-400", bg: "bg-cyan-400/10" },
    { id: "compras", label: "Compras", icon: ShoppingCart, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { id: "servicos", label: "Serviços", icon: Zap, color: "text-amber-400", bg: "bg-amber-400/10" },
    { id: "outros_despesa", label: "Outros", icon: MoreHorizontal, color: "text-slate-400", bg: "bg-slate-400/10" },
  ],
  income: [
    { id: "salario", label: "Salário", icon: Briefcase, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { id: "freelance", label: "Freelance", icon: DollarSign, color: "text-violet-400", bg: "bg-violet-400/10" },
    { id: "investimentos_rend", label: "Investimentos", icon: TrendingUp, color: "text-blue-400", bg: "bg-blue-400/10" },
    { id: "presente", label: "Presente", icon: Gift, color: "text-pink-400", bg: "bg-pink-400/10" },
    { id: "outros_receita", label: "Outros", icon: MoreHorizontal, color: "text-slate-400", bg: "bg-slate-400/10" },
  ],
  transfer: [
    { id: "transferencia", label: "Transferência", icon: ArrowLeftRight, color: "text-violet-400", bg: "bg-violet-400/10" },
  ],
};

const ACCOUNTS = [
  { id: "nubank", label: "Nubank", icon: CreditCard, color: "bg-violet-500" },
  { id: "bradesco", label: "Bradesco Poupança", icon: PiggyBank, color: "bg-red-500" },
  { id: "mercadopago", label: "Mercado Pago", icon: Wallet, color: "bg-sky-500" },
  { id: "carteira", label: "Carteira (Dinheiro)", icon: Wallet, color: "bg-emerald-500" },
  { id: "xp", label: "XP Investimentos", icon: Building2, color: "bg-amber-500" },
];

// ── Helper ─────────────────────────────────────────────────────────────────────

function today(): string {
  return new Date().toISOString().split("T")[0];
}

function formatAmountInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  const num = parseInt(digits, 10) / 100;
  return num.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ── Sub-components ─────────────────────────────────────────────────────────────

interface TypeTabProps {
  value: TransactionType;
  current: TransactionType;
  onClick: (v: TransactionType) => void;
  label: string;
}

function TypeTab({ value, current, onClick, label }: TypeTabProps) {
  const active = value === current;
  const colors: Record<TransactionType, string> = {
    income: active
      ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/50"
      : "text-slate-500 border-slate-800 hover:border-slate-700 hover:text-slate-300",
    expense: active
      ? "bg-red-500/20 text-red-400 border-red-500/50"
      : "text-slate-500 border-slate-800 hover:border-slate-700 hover:text-slate-300",
    transfer: active
      ? "bg-violet-500/20 text-violet-400 border-violet-500/50"
      : "text-slate-500 border-slate-800 hover:border-slate-700 hover:text-slate-300",
  };

  return (
    <button
      type="button"
      onClick={() => onClick(value)}
      className={`flex-1 py-2.5 text-sm font-semibold rounded-lg border transition-all duration-150 ${colors[value]}`}
    >
      {label}
    </button>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export default function TransactionModal({
  open,
  onOpenChange,
  initialData,
  mode = "create",
  onSubmit,
}: TransactionModalProps) {
  const defaultForm: TransactionFormData = {
    type: "expense",
    amount: "",
    date: today(),
    description: "",
    categoryId: "",
    accountId: "",
    isRecurring: false,
    installments: "1",
    notes: "",
  };

  const [form, setForm] = useState<TransactionFormData>({
    ...defaultForm,
    ...initialData,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof TransactionFormData, string>>>({});
  const [showInstallments, setShowInstallments] = useState(false);

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      setForm({ ...defaultForm, ...initialData });
      setErrors({});
      setShowInstallments(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Reset category when type changes
  useEffect(() => {
    setForm((prev) => ({ ...prev, categoryId: "" }));
  }, [form.type]);

  const categories = CATEGORIES[form.type];

  const set = <K extends keyof TransactionFormData>(key: K, value: TransactionFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatAmountInput(e.target.value);
    set("amount", formatted);
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof TransactionFormData, string>> = {};
    if (!form.amount) newErrors.amount = "Informe o valor";
    if (!form.description.trim()) newErrors.description = "Informe a descrição";
    if (!form.categoryId) newErrors.categoryId = "Selecione uma categoria";
    if (!form.accountId) newErrors.accountId = "Selecione uma conta";
    if (!form.date) newErrors.date = "Informe a data";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit?.(form);
    onOpenChange(false);
  };

  const selectedCategory = categories.find((c) => c.id === form.categoryId);
  const selectedAccount = ACCOUNTS.find((a) => a.id === form.accountId);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        {/* Overlay */}
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        {/* Content */}
        <Dialog.Content
          className="
            fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2
            w-full max-w-lg max-h-[90vh] overflow-y-auto
            bg-slate-900 border border-slate-800/80
            rounded-2xl shadow-2xl shadow-black/50
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
            data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95
            data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]
            data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]
            duration-200
          "
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-slate-900 border-b border-slate-800/60 px-6 py-4 flex items-center justify-between rounded-t-2xl">
            <div>
              <Dialog.Title className="text-lg font-bold text-slate-100">
                {mode === "edit" ? "Editar Transação" : "Nova Transação"}
              </Dialog.Title>
              <Dialog.Description className="text-xs text-slate-500 mt-0.5">
                {mode === "edit"
                  ? "Altere os dados da transação abaixo"
                  : "Preencha os dados para registrar a transação"}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-colors duration-150"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </Dialog.Close>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">

            {/* Transaction Type Tabs */}
            <div className="flex gap-2">
              <TypeTab value="expense" current={form.type} onClick={(v) => set("type", v)} label="Despesa" />
              <TypeTab value="income" current={form.type} onClick={(v) => set("type", v)} label="Receita" />
              <TypeTab value="transfer" current={form.type} onClick={(v) => set("type", v)} label="Transferência" />
            </div>

            {/* Amount */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Valor
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-semibold select-none">
                  R$
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="0,00"
                  value={form.amount}
                  onChange={handleAmountChange}
                  className={`
                    w-full pl-10 pr-4 py-3 rounded-xl
                    bg-slate-800/60 border
                    text-slate-100 text-lg font-bold placeholder:text-slate-600
                    focus:outline-none focus:ring-2 transition-all duration-150
                    ${errors.amount
                      ? "border-red-500/60 focus:ring-red-500/30"
                      : "border-slate-700/60 focus:border-violet-500/60 focus:ring-violet-500/20"
                    }
                  `}
                />
              </div>
              {errors.amount && <p className="text-xs text-red-400">{errors.amount}</p>}
            </div>

            {/* Date & Description row */}
            <div className="grid grid-cols-2 gap-3">
              {/* Date */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Data
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => set("date", e.target.value)}
                    className={`
                      w-full pl-9 pr-3 py-3 rounded-xl
                      bg-slate-800/60 border
                      text-slate-100 text-sm placeholder:text-slate-600
                      focus:outline-none focus:ring-2 transition-all duration-150
                      [color-scheme:dark]
                      ${errors.date
                        ? "border-red-500/60 focus:ring-red-500/30"
                        : "border-slate-700/60 focus:border-violet-500/60 focus:ring-violet-500/20"
                      }
                    `}
                  />
                </div>
                {errors.date && <p className="text-xs text-red-400">{errors.date}</p>}
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Descrição
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Ex: Supermercado"
                    value={form.description}
                    onChange={(e) => set("description", e.target.value)}
                    className={`
                      w-full pl-9 pr-3 py-3 rounded-xl
                      bg-slate-800/60 border
                      text-slate-100 text-sm placeholder:text-slate-600
                      focus:outline-none focus:ring-2 transition-all duration-150
                      ${errors.description
                        ? "border-red-500/60 focus:ring-red-500/30"
                        : "border-slate-700/60 focus:border-violet-500/60 focus:ring-violet-500/20"
                      }
                    `}
                  />
                </div>
                {errors.description && <p className="text-xs text-red-400">{errors.description}</p>}
              </div>
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Categoria
              </label>
              <div className="grid grid-cols-5 gap-2">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isSelected = form.categoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => set("categoryId", cat.id)}
                      className={`
                        flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all duration-150
                        ${isSelected
                          ? `${cat.bg} border-current ${cat.color} ring-1 ring-current/30`
                          : "bg-slate-800/40 border-slate-700/50 text-slate-500 hover:border-slate-600 hover:text-slate-300"
                        }
                      `}
                    >
                      <Icon className={`w-5 h-5 ${isSelected ? cat.color : ""}`} />
                      <span className={`text-[10px] font-medium text-center leading-tight ${isSelected ? cat.color : ""}`}>
                        {cat.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.categoryId && <p className="text-xs text-red-400">{errors.categoryId}</p>}
            </div>

            {/* Account */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Conta
              </label>
              <div className="grid grid-cols-1 gap-2">
                {ACCOUNTS.map((acc) => {
                  const Icon = acc.icon;
                  const isSelected = form.accountId === acc.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => set("accountId", acc.id)}
                      className={`
                        flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-150
                        ${isSelected
                          ? "bg-violet-500/10 border-violet-500/50 text-violet-300"
                          : "bg-slate-800/40 border-slate-700/50 text-slate-400 hover:border-slate-600 hover:text-slate-300"
                        }
                      `}
                    >
                      <div className={`w-7 h-7 rounded-lg ${acc.color} flex items-center justify-center shrink-0`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium">{acc.label}</span>
                      {isSelected && <Check className="w-4 h-4 ml-auto text-violet-400" />}
                    </button>
                  );
                })}
              </div>
              {errors.accountId && <p className="text-xs text-red-400">{errors.accountId}</p>}
            </div>

            {/* Recorrente & Parcelamento */}
            {form.type !== "transfer" && (
              <div className="space-y-3">
                {/* Recorrente toggle */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                      <Repeat className="w-4 h-4 text-violet-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-200">Recorrente</p>
                      <p className="text-xs text-slate-500">Repetir automaticamente</p>
                    </div>
                  </div>
                  <Switch.Root
                    checked={form.isRecurring}
                    onCheckedChange={(checked) => {
                      set("isRecurring", checked);
                      if (checked) setShowInstallments(false);
                    }}
                    className={`
                      w-11 h-6 rounded-full outline-none cursor-pointer transition-colors duration-200
                      ${form.isRecurring ? "bg-violet-600" : "bg-slate-700"}
                    `}
                  >
                    <Switch.Thumb
                      className={`
                        block w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200
                        ${form.isRecurring ? "translate-x-[22px]" : "translate-x-[2px]"}
                      `}
                    />
                  </Switch.Root>
                </div>

                {/* Parcelamento (only for expenses, non-recurring) */}
                {form.type === "expense" && !form.isRecurring && (
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <CreditCard className="w-4 h-4 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">Parcelamento</p>
                        <p className="text-xs text-slate-500">Dividir em parcelas</p>
                      </div>
                    </div>
                    <Switch.Root
                      checked={showInstallments}
                      onCheckedChange={setShowInstallments}
                      className={`
                        w-11 h-6 rounded-full outline-none cursor-pointer transition-colors duration-200
                        ${showInstallments ? "bg-amber-600" : "bg-slate-700"}
                      `}
                    >
                      <Switch.Thumb
                        className={`
                          block w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200
                          ${showInstallments ? "translate-x-[22px]" : "translate-x-[2px]"}
                        `}
                      />
                    </Switch.Root>
                  </div>
                )}

                {/* Number of installments */}
                {showInstallments && form.type === "expense" && !form.isRecurring && (
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Número de Parcelas
                    </label>
                    <div className="flex gap-2">
                      {[2, 3, 6, 10, 12, 18, 24].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => set("installments", String(n))}
                          className={`
                            flex-1 py-2 rounded-lg text-sm font-medium border transition-all duration-150
                            ${form.installments === String(n)
                              ? "bg-amber-500/20 text-amber-400 border-amber-500/50"
                              : "bg-slate-800/40 text-slate-500 border-slate-700/50 hover:text-slate-300 hover:border-slate-600"
                            }
                          `}
                        >
                          {n}x
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Notes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Observações
                <span className="ml-1 text-slate-600 normal-case font-normal">(opcional)</span>
              </label>
              <div className="relative">
                <AlignLeft className="absolute left-3 top-3 w-4 h-4 text-slate-500 pointer-events-none" />
                <textarea
                  placeholder="Alguma nota adicional..."
                  value={form.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  rows={2}
                  className="
                    w-full pl-9 pr-4 py-3 rounded-xl
                    bg-slate-800/60 border border-slate-700/60
                    text-slate-100 text-sm placeholder:text-slate-600
                    focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/60
                    transition-all duration-150 resize-none
                  "
                />
              </div>
            </div>

            {/* Summary preview */}
            {form.amount && (form.categoryId || form.description) && (
              <div className={`
                p-3.5 rounded-xl border flex items-center gap-3
                ${form.type === "income"
                  ? "bg-emerald-500/5 border-emerald-500/20"
                  : form.type === "expense"
                  ? "bg-red-500/5 border-red-500/20"
                  : "bg-violet-500/5 border-violet-500/20"
                }
              `}>
                {selectedCategory && (
                  <div className={`w-8 h-8 rounded-lg ${selectedCategory.bg} flex items-center justify-center shrink-0`}>
                    <selectedCategory.icon className={`w-4 h-4 ${selectedCategory.color}`} />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate">
                    {form.description || selectedCategory?.label || "Transação"}
                  </p>
                  <p className="text-xs text-slate-500">
                    {selectedAccount?.label ?? "Conta não selecionada"} ·{" "}
                    {form.date
                      ? new Date(form.date + "T12:00:00").toLocaleDateString("pt-BR", {
                          day: "2-digit",
                          month: "short",
                        })
                      : ""}
                  </p>
                </div>
                <span className={`text-base font-bold shrink-0 ${
                  form.type === "income"
                    ? "text-emerald-400"
                    : form.type === "expense"
                    ? "text-red-400"
                    : "text-violet-400"
                }`}>
                  {form.type === "income" ? "+" : form.type === "expense" ? "-" : ""}
                  R$ {form.amount}
                </span>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="
                    flex-1 py-3 rounded-xl border border-slate-700/60
                    text-slate-400 text-sm font-semibold
                    hover:border-slate-600 hover:text-slate-200 hover:bg-slate-800/50
                    transition-all duration-150
                  "
                >
                  Cancelar
                </button>
              </Dialog.Close>
              <button
                type="submit"
                className={`
                  flex-[2] py-3 rounded-xl
                  text-white text-sm font-bold
                  flex items-center justify-center gap-2
                  transition-all duration-150 active:scale-[0.98]
                  ${form.type === "income"
                    ? "bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/30"
                    : form.type === "expense"
                    ? "bg-red-600 hover:bg-red-500 shadow-lg shadow-red-900/30"
                    : "bg-violet-600 hover:bg-violet-500 shadow-lg shadow-violet-900/30"
                  }
                `}
              >
                <Plus className="w-4 h-4" />
                {mode === "edit" ? "Salvar Alterações" : "Registrar Transação"}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
