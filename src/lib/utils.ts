// ============================================================
// FinFamília — Utility Functions
// ============================================================

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// ----------------------------------------------------------
// Class merging (Tailwind + clsx)
// ----------------------------------------------------------

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ----------------------------------------------------------
// Currency formatting
// ----------------------------------------------------------

/**
 * Formats a number as Brazilian Real (BRL).
 *
 * @param value       - The numeric value to format
 * @param showSymbol  - Whether to include the "R$" symbol (default: true)
 * @param compact     - Whether to abbreviate large numbers (e.g. "R$ 1,2M")
 */
export function formatCurrency(
  value: number,
  showSymbol = true,
  compact = false
): string {
  if (compact) {
    const abs = Math.abs(value);
    const sign = value < 0 ? "-" : "";
    const symbol = showSymbol ? "R$ " : "";
    if (abs >= 1_000_000) {
      return `${sign}${symbol}${(abs / 1_000_000).toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })}M`;
    }
    if (abs >= 1_000) {
      return `${sign}${symbol}${(abs / 1_000).toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })}k`;
    }
  }

  return new Intl.NumberFormat("pt-BR", {
    style: showSymbol ? "currency" : "decimal",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

// ----------------------------------------------------------
// Date formatting
// ----------------------------------------------------------

/**
 * Formats a Date object to a short pt-BR date string (dd/mm/yyyy).
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}

/**
 * Formats a Date to a medium readable form: "23 de mai. de 2026".
 */
export function formatDateLong(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
}

/**
 * Formats a Date to day + abbreviated month: "23 mai".
 */
export function formatShortDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
  }).format(d);
}

/**
 * Returns "Hoje", "Ontem", or a formatted date string.
 */
export function formatRelativeDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = (today.getTime() - target.getTime()) / (1000 * 60 * 60 * 24);

  if (diff === 0) return "Hoje";
  if (diff === 1) return "Ontem";
  if (diff === -1) return "Amanhã";
  return formatShortDate(d);
}

// ----------------------------------------------------------
// Percentage formatting
// ----------------------------------------------------------

/**
 * Formats a decimal value as a percentage string.
 *
 * @param value    - The numeric value (e.g. 0.1234 or 12.34 depending on isDecimal)
 * @param decimals - Number of decimal places (default: 1)
 * @param showSign - Whether to prefix positive values with "+" (default: false)
 */
export function formatPercentage(
  value: number,
  decimals = 1,
  showSign = false
): string {
  const formatted = value.toFixed(decimals);
  if (showSign && value > 0) return `+${formatted}%`;
  return `${formatted}%`;
}

/**
 * Formats a percentage change with a sign prefix.
 * Convenience wrapper around formatPercentage with showSign=true.
 */
export function formatChange(value: number, decimals = 1): string {
  return formatPercentage(value, decimals, true);
}

// ----------------------------------------------------------
// Month names (Portuguese)
// ----------------------------------------------------------

const MONTH_NAMES_FULL = [
  "Janeiro", "Fevereiro", "Março", "Abril",
  "Maio", "Junho", "Julho", "Agosto",
  "Setembro", "Outubro", "Novembro", "Dezembro",
] as const;

const MONTH_NAMES_SHORT = [
  "Jan", "Fev", "Mar", "Abr",
  "Mai", "Jun", "Jul", "Ago",
  "Set", "Out", "Nov", "Dez",
] as const;

/**
 * Returns the full Portuguese month name for a 1-based month number.
 * @param month - 1 (Janeiro) through 12 (Dezembro)
 */
export function getMonthName(month: number, short = false): string {
  const idx = Math.min(Math.max(month - 1, 0), 11);
  return short ? MONTH_NAMES_SHORT[idx] : MONTH_NAMES_FULL[idx];
}

// ----------------------------------------------------------
// Calculations
// ----------------------------------------------------------

/**
 * Calculates percentage change from a previous value to the current value.
 * Returns 0 when the previous value is 0 to avoid division by zero.
 */
export function calculatePercentageChange(
  current: number,
  previous: number
): number {
  if (previous === 0) return 0;
  return ((current - previous) / Math.abs(previous)) * 100;
}

/**
 * Clamps a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Returns the fraction of `current` relative to `target`, clamped to [0, 1].
 */
export function progressFraction(current: number, target: number): number {
  if (target <= 0) return 0;
  return clamp(current / target, 0, 1);
}

/**
 * Rounds a number to a specified number of decimal places.
 */
export function round(value: number, decimals = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

// ----------------------------------------------------------
// Category helpers
// ----------------------------------------------------------

/**
 * Map of category IDs to hex colors.
 * Falls back to a neutral gray when the category is unknown.
 */
const CATEGORY_COLORS: Record<string, string> = {
  "cat-001": "#F97316", // Moradia
  "cat-002": "#EF4444", // Alimentação
  "cat-003": "#3B82F6", // Transporte
  "cat-004": "#10B981", // Saúde
  "cat-005": "#8B5CF6", // Educação
  "cat-006": "#EC4899", // Lazer
  "cat-007": "#F59E0B", // Vestuário
  "cat-008": "#6366F1", // Tecnologia
  "cat-009": "#14B8A6", // Assinaturas
  "cat-010": "#78716C", // Impostos e Taxas
  "cat-011": "#84CC16", // Supermercado
  "cat-012": "#FB923C", // Restaurante
  "cat-013": "#22C55E", // Salário
  "cat-014": "#10B981", // Freelance
  "cat-015": "#06B6D4", // Rendimentos
  "cat-016": "#94A3B8", // Outros
};

/**
 * Returns the hex color for a given category ID.
 */
export function getCategoryColor(categoryId: string): string {
  return CATEGORY_COLORS[categoryId] ?? "#94A3B8";
}

/**
 * Map of category IDs to lucide-react icon names.
 */
const CATEGORY_ICONS: Record<string, string> = {
  "cat-001": "home",
  "cat-002": "utensils",
  "cat-003": "car",
  "cat-004": "heart-pulse",
  "cat-005": "graduation-cap",
  "cat-006": "gamepad-2",
  "cat-007": "shirt",
  "cat-008": "monitor",
  "cat-009": "repeat",
  "cat-010": "receipt",
  "cat-011": "shopping-cart",
  "cat-012": "chef-hat",
  "cat-013": "briefcase",
  "cat-014": "laptop",
  "cat-015": "trending-up",
  "cat-016": "plus-circle",
};

/**
 * Returns the icon name (lucide-react) for a given category ID.
 */
export function getCategoryIcon(categoryId: string): string {
  return CATEGORY_ICONS[categoryId] ?? "circle-dot";
}

// ----------------------------------------------------------
// Investment type helpers
// ----------------------------------------------------------

const INVESTMENT_TYPE_LABELS: Record<string, string> = {
  fixed_income: "Renda Fixa",
  variable_income: "Renda Variável",
  real_estate_fund: "FII",
  stock: "Ações",
  etf: "ETF",
  crypto: "Cripto",
  treasury: "Tesouro Direto",
  pension: "Previdência",
  international: "Internacional",
};

export function getInvestmentTypeLabel(type: string): string {
  return INVESTMENT_TYPE_LABELS[type] ?? type;
}

// ----------------------------------------------------------
// Account type helpers
// ----------------------------------------------------------

const ACCOUNT_TYPE_LABELS: Record<string, string> = {
  checking: "Conta Corrente",
  savings: "Poupança",
  investment: "Investimentos",
  digital_wallet: "Carteira Digital",
  cash: "Dinheiro",
  credit: "Crédito",
};

export function getAccountTypeLabel(type: string): string {
  return ACCOUNT_TYPE_LABELS[type] ?? type;
}

// ----------------------------------------------------------
// Goal status helpers
// ----------------------------------------------------------

const GOAL_STATUS_LABELS: Record<string, string> = {
  on_track: "No prazo",
  behind: "Atrasado",
  ahead: "Adiantado",
  completed: "Concluído",
  paused: "Pausado",
};

const GOAL_STATUS_COLORS: Record<string, string> = {
  on_track: "#22C55E",
  behind: "#EF4444",
  ahead: "#3B82F6",
  completed: "#8B5CF6",
  paused: "#94A3B8",
};

export function getGoalStatusLabel(status: string): string {
  return GOAL_STATUS_LABELS[status] ?? status;
}

export function getGoalStatusColor(status: string): string {
  return GOAL_STATUS_COLORS[status] ?? "#94A3B8";
}

// ----------------------------------------------------------
// Misc string helpers
// ----------------------------------------------------------

/**
 * Truncates a string to a maximum length and appends "..." if needed.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return `${str.slice(0, maxLength - 3)}...`;
}

/**
 * Returns the initials of a person's name (up to 2 characters).
 * "Gustavo Medeiros" → "GM"
 */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join("");
}

/**
 * Returns a CSS variable string for use with dynamic color variables.
 */
export function cssVar(name: string): string {
  return `var(--${name})`;
}
