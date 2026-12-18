// MIZANIA — CORE FINANCIAL DATA TYPES

export type Currency = 'MAD' | 'EUR' | 'USD' | 'GBP';

export type AccountType = 'checking' | 'savings' | 'cash' | 'investment' | 'credit_card' | 'gold_vault';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  currency: Currency;
  openingBalance: number;
  currentBalance: number;
  accountNumberMask?: string;
  institution: string;
  color?: string;
  isActive: boolean;
}

export type TransactionType = 'income' | 'expense' | 'transfer';

export type PaymentMethod = 'card' | 'cash' | 'bank_transfer' | 'check' | 'direct_debit' | 'other';

export interface Transaction {
  id: string;
  accountId: string;
  categoryId: string;
  type: TransactionType;
  amount: number;
  currency: Currency;
  date: string; // YYYY-MM-DD
  description: string;
  paymentMethod: PaymentMethod;
  reference?: string;
  isRecurring?: boolean;
  targetAccountId?: string; // If transfer
}

export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  icon: string;
  color: string;
  isSystem?: boolean;
}

export type RecurringType = 'salary' | 'fixed_charge' | 'variable_charge' | 'subscription';
export type Frequency = 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'quarterly' | 'yearly';

export interface RecurringTransaction {
  id: string;
  title: string;
  type: RecurringType;
  amount: number;
  currency: Currency;
  frequency: Frequency;
  billingDay: number; // 1-31
  nextDueDate: string;
  category: string;
  accountId?: string;
  isActive: boolean;
  autoRecord?: boolean;
}

export interface BudgetCategory {
  categoryId: string;
  categoryName: string;
  assignedAmount: number;
  spentAmount: number;
  alertThresholdPercent: number;
}

export interface MonthlyBudget {
  id: string;
  month: number; // 1-12
  year: number;
  totalLimit: number;
  categories: BudgetCategory[];
}

export interface SavingsGoal {
  id: string;
  name: string;
  category: string;
  targetAmount: number;
  currentAmount: number;
  targetDate?: string;
  color: string;
  icon: string;
  isCompleted: boolean;
  contributions: {
    id: string;
    amount: number;
    date: string;
    notes?: string;
  }[];
}

export interface SavingChallenge {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  durationDays: number;
  frequency: 'daily' | 'weekly';
  startDate: string;
  status: 'active' | 'completed' | 'paused';
}

export type AssetType = 'stock' | 'gold' | 'real_estate' | 'crypto' | 'fund' | 'other';

export interface InvestmentAsset {
  id: string;
  assetType: AssetType;
  name: string;
  symbol?: string;
  quantity: number;
  unitCost: number; // In MAD
  currentPrice: number; // In MAD
  acquisitionDate: string;
  rentalIncomeMonthly?: number; // for real estate
  maintenanceChargesMonthly?: number; // for real estate
  notes?: string;
}

export interface LoanDebt {
  id: string;
  lenderName: string;
  loanType: 'mortgage' | 'car_loan' | 'personal_loan' | 'student_loan' | 'family_debt';
  initialPrincipal: number;
  remainingPrincipal: number;
  interestRatePercent: number;
  monthlyPayment: number;
  startDate: string;
  endDate: string;
  nextDueDate: string;
  paymentsMade: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  amount?: number;
  eventType: 'salary' | 'bill' | 'debt_payment' | 'savings_deposit' | 'dividend' | 'tax' | 'reminder';
  isCompleted: boolean;
  color?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'budget_alert' | 'payment_due' | 'goal_milestone' | 'security' | 'anomaly_detected' | 'general';
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  avatarUrl?: string;
  contributionMonthly: number;
  status: 'active' | 'pending';
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatarUrl: string;
  preferredCurrency: Currency;
  language: string;
  theme: 'light' | 'dark' | 'system';
  monthlyIncomeTarget: number;
  monthlySavingsTarget: number;
}

export interface FinancialSummary {
  availableBalance: number;
  totalIncome: number;
  totalExpenses: number;
  totalSavings: number;
  totalInvestments: number;
  totalDebt: number;
  netWorth: number;
  savingsRate: number;
  budgetUtilization: number;
  incomeVsExpenseDelta: number;
}
