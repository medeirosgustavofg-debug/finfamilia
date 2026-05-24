// ============================================================
// FinFamília — Core TypeScript Types
// ============================================================

// ----------------------------------------------------------
// Enums
// ----------------------------------------------------------

export enum TransactionType {
  INCOME = "income",
  EXPENSE = "expense",
  TRANSFER = "transfer",
}

export enum AccountType {
  CHECKING = "checking",
  SAVINGS = "savings",
  INVESTMENT = "investment",
  DIGITAL_WALLET = "digital_wallet",
  CASH = "cash",
  CREDIT = "credit",
}

export enum InvestmentType {
  FIXED_INCOME = "fixed_income",       // Renda Fixa
  VARIABLE_INCOME = "variable_income", // Renda Variável
  REAL_ESTATE_FUND = "real_estate_fund", // FII
  STOCK = "stock",                     // Ações
  ETF = "etf",
  CRYPTO = "crypto",
  TREASURY = "treasury",               // Tesouro Direto
  PENSION = "pension",                 // Previdência
  INTERNATIONAL = "international",
}

export enum GoalStatus {
  ON_TRACK = "on_track",
  BEHIND = "behind",
  AHEAD = "ahead",
  COMPLETED = "completed",
  PAUSED = "paused",
}

export enum CreditCardBrand {
  VISA = "visa",
  MASTERCARD = "mastercard",
  AMEX = "amex",
  ELO = "elo",
  HIPERCARD = "hipercard",
}

export enum BudgetPeriod {
  MONTHLY = "monthly",
  WEEKLY = "weekly",
  YEARLY = "yearly",
}

export enum ReportType {
  CASH_FLOW = "cash_flow",
  EXPENSE_BY_CATEGORY = "expense_by_category",
  INCOME_VS_EXPENSE = "income_vs_expense",
  NET_WORTH = "net_worth",
  INVESTMENT_PERFORMANCE = "investment_performance",
}

// ----------------------------------------------------------
// User & Authentication
// ----------------------------------------------------------

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  currency: string;   // "BRL"
  locale: string;     // "pt-BR"
  createdAt: Date;
  updatedAt: Date;
}

// ----------------------------------------------------------
// Accounts
// ----------------------------------------------------------

export interface Account {
  id: string;
  userId: string;
  name: string;
  institution: string;
  type: AccountType;
  balance: number;
  initialBalance: number;
  color: string;          // hex color for UI
  icon: string;           // icon identifier
  isActive: boolean;
  includeInTotal: boolean;
  currency: string;
  lastSyncedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ----------------------------------------------------------
// Categories
// ----------------------------------------------------------

export interface Category {
  id: string;
  userId?: string;        // undefined = system default
  name: string;
  type: TransactionType;
  color: string;
  icon: string;
  parentId?: string;      // for subcategories
  isDefault: boolean;
  createdAt: Date;
}

// ----------------------------------------------------------
// Transactions
// ----------------------------------------------------------

export interface Transaction {
  id: string;
  userId: string;
  accountId: string;
  categoryId: string;
  creditCardId?: string;  // if paid via credit card
  type: TransactionType;
  amount: number;         // always positive
  description: string;
  notes?: string;
  date: Date;
  dueDate?: Date;
  paidAt?: Date;
  isRecurring: boolean;
  recurringId?: string;   // groups recurring transactions
  installmentNumber?: number;
  totalInstallments?: number;
  tags: string[];
  attachments?: string[]; // file URLs
  latitude?: number;
  longitude?: number;
  isConfirmed: boolean;   // scheduled vs confirmed
  transferDestinationAccountId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface RecurringTransaction {
  id: string;
  userId: string;
  accountId: string;
  categoryId: string;
  type: TransactionType;
  amount: number;
  description: string;
  frequency:
    | "daily"
    | "weekly"
    | "biweekly"
    | "monthly"
    | "bimonthly"
    | "quarterly"
    | "semiannual"
    | "annual";
  startDate: Date;
  endDate?: Date;
  nextOccurrence: Date;
  isActive: boolean;
  createdAt: Date;
}

// ----------------------------------------------------------
// Credit Cards
// ----------------------------------------------------------

export interface CreditCard {
  id: string;
  userId: string;
  accountId?: string;             // linked account for payment
  name: string;
  institution: string;
  brand: CreditCardBrand;
  lastFourDigits: string;
  creditLimit: number;
  availableCredit: number;
  currentInvoiceAmount: number;
  closingDay: number;             // day of month invoice closes
  dueDay: number;                 // day of month payment is due
  color: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreditCardInvoice {
  id: string;
  creditCardId: string;
  month: number;                  // 1-12
  year: number;
  openingDate: Date;
  closingDate: Date;
  dueDate: Date;
  totalAmount: number;
  paidAmount: number;
  isPaid: boolean;
  transactions: Transaction[];
}

// ----------------------------------------------------------
// Investments
// ----------------------------------------------------------

export interface Investment {
  id: string;
  userId: string;
  accountId: string;
  name: string;
  ticker?: string;                // e.g. "PETR4", "HGLG11"
  type: InvestmentType;
  institution: string;
  quantity: number;
  averagePrice: number;           // average purchase price per unit
  currentPrice: number;
  currentValue: number;           // quantity * currentPrice
  totalInvested: number;          // total amount paid
  grossReturn: number;            // currentValue - totalInvested
  grossReturnPercent: number;
  netReturn?: number;             // after taxes and fees
  netReturnPercent?: number;
  currency: string;
  maturityDate?: Date;            // for fixed income
  interestRate?: number;          // annual rate for fixed income
  indexer?: string;               // "CDI", "IPCA", "Selic"
  lastUpdatedAt: Date;
  createdAt: Date;
}

export interface InvestmentTransaction {
  id: string;
  investmentId: string;
  type: "buy" | "sell" | "dividend" | "interest" | "amortization";
  quantity: number;
  price: number;
  totalAmount: number;
  fees: number;
  taxes: number;
  date: Date;
  notes?: string;
}

// ----------------------------------------------------------
// Goals
// ----------------------------------------------------------

export interface Goal {
  id: string;
  userId: string;
  name: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  status: GoalStatus;
  icon: string;
  color: string;
  linkedAccountId?: string;       // dedicated savings account
  monthlyContribution?: number;
  autoContribute: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface GoalContribution {
  id: string;
  goalId: string;
  amount: number;
  date: Date;
  notes?: string;
}

// ----------------------------------------------------------
// Budgets
// ----------------------------------------------------------

export interface Budget {
  id: string;
  userId: string;
  categoryId: string;
  name: string;
  amount: number;         // budget limit
  spent: number;          // amount used so far
  period: BudgetPeriod;
  month?: number;         // for monthly budgets
  year?: number;
  alertThreshold: number; // percentage (e.g. 0.8 = 80%)
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ----------------------------------------------------------
// Reports & Analytics
// ----------------------------------------------------------

export interface MonthlyCashFlow {
  month: number;          // 1-12
  year: number;
  monthName: string;      // "Janeiro", "Fevereiro", etc.
  income: number;
  expenses: number;
  netFlow: number;        // income - expenses
  balance: number;        // cumulative balance
}

export interface CategoryBreakdown {
  categoryId: string;
  categoryName: string;
  icon: string;
  color: string;
  amount: number;
  percentage: number;     // % of total expenses
  transactionCount: number;
  budgetAmount?: number;
  budgetPercent?: number; // spent / budget
}

export interface Report {
  id: string;
  userId: string;
  type: ReportType;
  title: string;
  period: {
    startDate: Date;
    endDate: Date;
  };
  data: MonthlyCashFlow[] | CategoryBreakdown[] | Record<string, unknown>;
  generatedAt: Date;
}

export interface NetWorthSnapshot {
  date: Date;
  totalAssets: number;      // accounts + investments
  totalLiabilities: number; // credit card debt + loans
  netWorth: number;         // assets - liabilities
  breakdown: {
    checking: number;
    savings: number;
    investments: number;
    creditCards: number;
  };
}

// ----------------------------------------------------------
// Dashboard summary types
// ----------------------------------------------------------

export interface DashboardSummary {
  totalBalance: number;
  totalIncome: number;              // current month
  totalExpenses: number;            // current month
  netFlow: number;                  // income - expenses
  totalInvested: number;
  totalInvestmentReturn: number;
  investmentReturnPercent: number;
  upcomingBills: Transaction[];
  recentTransactions: Transaction[];
  budgetAlerts: Budget[];
  goalProgress: Goal[];
}

// ----------------------------------------------------------
// Notification
// ----------------------------------------------------------

export interface Notification {
  id: string;
  userId: string;
  type:
    | "budget_alert"
    | "bill_due"
    | "goal_reached"
    | "large_expense"
    | "low_balance"
    | "info";
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  actionUrl?: string;
}
