'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Account,
  Transaction,
  Category,
  RecurringTransaction,
  MonthlyBudget,
  SavingsGoal,
  SavingChallenge,
  InvestmentAsset,
  LoanDebt,
  CalendarEvent,
  NotificationItem,
  FamilyMember,
  UserProfile,
  Currency,
  FinancialSummary,
} from '@/types';
import {
  INITIAL_USER,
  INITIAL_ACCOUNTS,
  INITIAL_CATEGORIES,
  INITIAL_TRANSACTIONS,
  INITIAL_RECURRING,
  INITIAL_BUDGET,
  INITIAL_SAVINGS_GOALS,
  INITIAL_SAVING_CHALLENGES,
  INITIAL_INVESTMENTS,
  INITIAL_LOANS,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_FAMILY,
} from '@/lib/storage/mock-data';
import { generateFinancialSummary } from '@/lib/calculations/financial-engine';

interface FinancialContextType {
  user: UserProfile;
  accounts: Account[];
  categories: Category[];
  transactions: Transaction[];
  recurring: RecurringTransaction[];
  budget: MonthlyBudget;
  savingsGoals: SavingsGoal[];
  challenges: SavingChallenge[];
  investments: InvestmentAsset[];
  loans: LoanDebt[];
  calendarEvents: CalendarEvent[];
  notifications: NotificationItem[];
  family: FamilyMember[];
  currency: Currency;
  theme: 'light' | 'dark';
  period: string;
  summary: FinancialSummary;
  
  // Actions
  setCurrency: (c: Currency) => void;
  setTheme: (t: 'light' | 'dark') => void;
  setPeriod: (p: string) => void;
  updateUser: (u: Partial<UserProfile>) => void;

  // Transactions
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, t: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;

  // Budget
  updateBudgetLimit: (limit: number) => void;
  updateBudgetCategory: (catId: string, assigned: number) => void;

  // Savings & Goals
  addSavingsGoal: (g: Omit<SavingsGoal, 'id' | 'currentAmount' | 'isCompleted' | 'contributions'>) => void;
  contributeToGoal: (goalId: string, amount: number, notes?: string) => void;
  deleteSavingsGoal: (id: string) => void;
  contributeToChallenge: (challengeId: string, amount: number) => void;

  // Investments
  addInvestment: (inv: Omit<InvestmentAsset, 'id'>) => void;
  updateInvestmentPrice: (id: string, newPrice: number) => void;
  deleteInvestment: (id: string) => void;

  // Debts
  addLoan: (loan: Omit<LoanDebt, 'id' | 'paymentsMade'>) => void;
  recordLoanPayment: (loanId: string, amount: number) => void;
  deleteLoan: (id: string) => void;

  // Calendar
  addCalendarEvent: (event: Omit<CalendarEvent, 'id' | 'isCompleted'>) => void;
  toggleCalendarEvent: (id: string) => void;
  deleteCalendarEvent: (id: string) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotification: (id: string) => void;

  // Family
  addFamilyMember: (member: Omit<FamilyMember, 'id' | 'status'>) => void;
  updateFamilyRole: (id: string, role: FamilyMember['role']) => void;
  removeFamilyMember: (id: string) => void;

  // Reset to seed data
  resetAllData: () => void;
}

const FinancialContext = createContext<FinancialContextType | undefined>(undefined);

export function FinancialProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [accounts, setAccounts] = useState<Account[]>(INITIAL_ACCOUNTS);
  const [categories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [recurring, setRecurring] = useState<RecurringTransaction[]>(INITIAL_RECURRING);
  const [budget, setBudget] = useState<MonthlyBudget>(INITIAL_BUDGET);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(INITIAL_SAVINGS_GOALS);
  const [challenges, setChallenges] = useState<SavingChallenge[]>(INITIAL_SAVING_CHALLENGES);
  const [investments, setInvestments] = useState<InvestmentAsset[]>(INITIAL_INVESTMENTS);
  const [loans, setLoans] = useState<LoanDebt[]>(INITIAL_LOANS);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(INITIAL_CALENDAR_EVENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [family, setFamily] = useState<FamilyMember[]>(INITIAL_FAMILY);

  const [currency, setCurrencyState] = useState<Currency>('MAD');
  const [theme, setThemeState] = useState<'light' | 'dark'>('dark');
  const [period, setPeriod] = useState<string>('Novembre 2026');

  // Load from localStorage if present
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('mizania_theme') as 'light' | 'dark' | null;
      if (savedTheme) {
        setThemeState(savedTheme);
        if (savedTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } else {
        document.documentElement.classList.add('dark');
      }

      const savedTx = localStorage.getItem('mizania_transactions');
      if (savedTx) setTransactions(JSON.parse(savedTx));

      const savedBudget = localStorage.getItem('mizania_budget');
      if (savedBudget) setBudget(JSON.parse(savedBudget));

      const savedGoals = localStorage.getItem('mizania_goals');
      if (savedGoals) setSavingsGoals(JSON.parse(savedGoals));

      const savedInvest = localStorage.getItem('mizania_investments');
      if (savedInvest) setInvestments(JSON.parse(savedInvest));
    } catch {
      // Local storage unparsed
    }
    setMounted(true);
  }, []);

  // Sync theme changes to DOM
  const setTheme = (t: 'light' | 'dark') => {
    setThemeState(t);
    if (typeof window !== 'undefined') {
      localStorage.setItem('mizania_theme', t);
      if (t === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  };

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
  };

  const updateUser = (u: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...u }));
  };

  // Live memoized financial summary
  const summary = useMemo(() => {
    return generateFinancialSummary(
      accounts,
      transactions,
      budget,
      savingsGoals,
      investments,
      loans
    );
  }, [accounts, transactions, budget, savingsGoals, investments, loans]);

  // Transaction mutations
  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...t,
      id: `tx-${Date.now()}`,
    };
    const updated = [newTx, ...transactions];
    setTransactions(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('mizania_transactions', JSON.stringify(updated));
    }

    // Auto-update account balance
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id === t.accountId) {
          const delta = t.type === 'income' ? t.amount : -t.amount;
          return { ...acc, currentBalance: acc.currentBalance + delta };
        }
        return acc;
      })
    );
  };

  const updateTransaction = (id: string, updatedFields: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...updatedFields } : tx))
    );
  };

  const deleteTransaction = (id: string) => {
    const toDelete = transactions.find((t) => t.id === id);
    if (toDelete) {
      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.id === toDelete.accountId) {
            const rollbackDelta = toDelete.type === 'income' ? -toDelete.amount : toDelete.amount;
            return { ...acc, currentBalance: acc.currentBalance + rollbackDelta };
          }
          return acc;
        })
      );
    }
    const filtered = transactions.filter((t) => t.id !== id);
    setTransactions(filtered);
    if (typeof window !== 'undefined') {
      localStorage.setItem('mizania_transactions', JSON.stringify(filtered));
    }
  };

  // Budget
  const updateBudgetLimit = (limit: number) => {
    setBudget((prev) => ({ ...prev, totalLimit: limit }));
  };

  const updateBudgetCategory = (catId: string, assigned: number) => {
    setBudget((prev) => ({
      ...prev,
      categories: prev.categories.map((c) =>
        c.categoryId === catId ? { ...c, assignedAmount: assigned } : c
      ),
    }));
  };

  // Savings & Goals
  const addSavingsGoal = (
    g: Omit<SavingsGoal, 'id' | 'currentAmount' | 'isCompleted' | 'contributions'>
  ) => {
    const newGoal: SavingsGoal = {
      ...g,
      id: `svg-${Date.now()}`,
      currentAmount: 0,
      isCompleted: false,
      contributions: [],
    };
    setSavingsGoals((prev) => [newGoal, ...prev]);
  };

  const contributeToGoal = (goalId: string, amount: number, notes?: string) => {
    setSavingsGoals((prev) =>
      prev.map((g) => {
        if (g.id === goalId) {
          const updatedAmount = g.currentAmount + amount;
          return {
            ...g,
            currentAmount: updatedAmount,
            isCompleted: updatedAmount >= g.targetAmount,
            contributions: [
              ...g.contributions,
              {
                id: `c-${Date.now()}`,
                amount,
                date: new Date().toISOString().split('T')[0],
                notes,
              },
            ],
          };
        }
        return g;
      })
    );
  };

  const deleteSavingsGoal = (id: string) => {
    setSavingsGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const contributeToChallenge = (challengeId: string, amount: number) => {
    setChallenges((prev) =>
      prev.map((ch) => {
        if (ch.id === challengeId) {
          const updated = ch.currentAmount + amount;
          return {
            ...ch,
            currentAmount: updated,
            status: updated >= ch.targetAmount ? 'completed' : 'active',
          };
        }
        return ch;
      })
    );
  };

  // Investments
  const addInvestment = (inv: Omit<InvestmentAsset, 'id'>) => {
    const newAsset: InvestmentAsset = {
      ...inv,
      id: `inv-${Date.now()}`,
    };
    setInvestments((prev) => [newAsset, ...prev]);
  };

  const updateInvestmentPrice = (id: string, newPrice: number) => {
    setInvestments((prev) =>
      prev.map((i) => (i.id === id ? { ...i, currentPrice: newPrice } : i))
    );
  };

  const deleteInvestment = (id: string) => {
    setInvestments((prev) => prev.filter((i) => i.id !== id));
  };

  // Loans
  const addLoan = (loan: Omit<LoanDebt, 'id' | 'paymentsMade'>) => {
    const newLoan: LoanDebt = {
      ...loan,
      id: `loan-${Date.now()}`,
      paymentsMade: 0,
    };
    setLoans((prev) => [...prev, newLoan]);
  };

  const recordLoanPayment = (loanId: string, amount: number) => {
    setLoans((prev) =>
      prev.map((l) => {
        if (l.id === loanId) {
          return {
            ...l,
            remainingPrincipal: Math.max(0, l.remainingPrincipal - amount),
            paymentsMade: l.paymentsMade + 1,
          };
        }
        return l;
      })
    );
  };

  const deleteLoan = (id: string) => {
    setLoans((prev) => prev.filter((l) => l.id !== id));
  };

  // Calendar
  const addCalendarEvent = (event: Omit<CalendarEvent, 'id' | 'isCompleted'>) => {
    const newEv: CalendarEvent = {
      ...event,
      id: `ev-${Date.now()}`,
      isCompleted: false,
    };
    setCalendarEvents((prev) => [...prev, newEv]);
  };

  const toggleCalendarEvent = (id: string) => {
    setCalendarEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, isCompleted: !ev.isCompleted } : ev))
    );
  };

  const deleteCalendarEvent = (id: string) => {
    setCalendarEvents((prev) => prev.filter((ev) => ev.id !== id));
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const clearNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Family
  const addFamilyMember = (member: Omit<FamilyMember, 'id' | 'status'>) => {
    const newMember: FamilyMember = {
      ...member,
      id: `fam-${Date.now()}`,
      status: 'active',
    };
    setFamily((prev) => [...prev, newMember]);
  };

  const updateFamilyRole = (id: string, role: FamilyMember['role']) => {
    setFamily((prev) =>
      prev.map((f) => (f.id === id ? { ...f, role } : f))
    );
  };

  const removeFamilyMember = (id: string) => {
    setFamily((prev) => prev.filter((f) => f.id !== id));
  };

  const resetAllData = () => {
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }
    setTransactions(INITIAL_TRANSACTIONS);
    setBudget(INITIAL_BUDGET);
    setSavingsGoals(INITIAL_SAVINGS_GOALS);
    setChallenges(INITIAL_SAVING_CHALLENGES);
    setInvestments(INITIAL_INVESTMENTS);
    setLoans(INITIAL_LOANS);
    setCalendarEvents(INITIAL_CALENDAR_EVENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setFamily(INITIAL_FAMILY);
  };

  return (
    <FinancialContext.Provider
      value={{
        user,
        accounts,
        categories,
        transactions,
        recurring,
        budget,
        savingsGoals,
        challenges,
        investments,
        loans,
        calendarEvents,
        notifications,
        family,
        currency,
        theme,
        period,
        summary,
        setCurrency,
        setTheme,
        setPeriod,
        updateUser,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        updateBudgetLimit,
        updateBudgetCategory,
        addSavingsGoal,
        contributeToGoal,
        deleteSavingsGoal,
        contributeToChallenge,
        addInvestment,
        updateInvestmentPrice,
        deleteInvestment,
        addLoan,
        recordLoanPayment,
        deleteLoan,
        addCalendarEvent,
        toggleCalendarEvent,
        deleteCalendarEvent,
        markNotificationRead,
        markAllNotificationsRead,
        clearNotification,
        addFamilyMember,
        updateFamilyRole,
        removeFamilyMember,
        resetAllData,
      }}
    >
      {children}
    </FinancialContext.Provider>
  );
}

export function useFinancial() {
  const context = useContext(FinancialContext);
  if (!context) {
    throw new Error('useFinancial must be used within a FinancialProvider');
  }
  return context;
}
