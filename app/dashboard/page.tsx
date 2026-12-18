'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  PiggyBank,
  LineChart as LineChartIcon,
  ShieldCheck,
  Calendar,
  AlertTriangle,
  Sparkles,
  ChevronRight,
  Plus,
  Eye,
  EyeOff,
  Building2,
  Coins,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';
import { TransactionModal } from '@/components/modals/transaction-modal';

export default function DashboardPage() {
  const {
    user,
    accounts,
    categories,
    transactions,
    budget,
    savingsGoals,
    investments,
    loans,
    calendarEvents,
    notifications,
    summary,
    currency,
  } = useFinancial();

  const [hideBalances, setHideBalances] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Chart data: Monthly Income vs Expenses
  const monthlyFlowData = [
    { month: 'Juin', income: 42000, expenses: 26500 },
    { month: 'Juil', income: 44500, expenses: 28000 },
    { month: 'Août', income: 48000, expenses: 31200 },
    { month: 'Sept', income: 46000, expenses: 25400 },
    { month: 'Oct', income: 49000, expenses: 27100 },
    { month: 'Nov', income: summary.totalIncome, expenses: summary.totalExpenses },
  ];

  // Category Expense Breakdown for Donut Chart
  const categoryExpenses = categories
    .filter((c) => c.type === 'expense')
    .map((c) => {
      const total = transactions
        .filter((t) => t.type === 'expense' && t.categoryId === c.id)
        .reduce((sum, t) => sum + t.amount, 0);
      return {
        name: c.name,
        value: total,
        color: c.color || '#367BFF',
      };
    })
    .filter((c) => c.value > 0);

  // Fallback if no category transactions
  const displayCategoryData =
    categoryExpenses.length > 0
      ? categoryExpenses
      : [
          { name: 'Logement', value: 7200, color: '#367BFF' },
          { name: 'Alimentation', value: 4700, color: '#F28C45' },
          { name: 'Shopping', value: 1800, color: '#F16C6C' },
          { name: 'Transport', value: 1100, color: '#22C7B8' },
          { name: 'Factures', value: 1250, color: '#F5C451' },
          { name: 'Santé & Autres', value: 1550, color: '#8B5CF6' },
        ];

  // Mini Sparkline Data
  const sparkIncome = [{ v: 38 }, { v: 42 }, { v: 45 }, { v: 52.5 }];
  const sparkExpense = [{ v: 24 }, { v: 26 }, { v: 22 }, { v: 20.8 }];
  const sparkSavings = [{ v: 50 }, { v: 62 }, { v: 68 }, { v: 72 }];
  const sparkInvest = [{ v: 820 }, { v: 860 }, { v: 890 }, { v: 926 }];

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* ==================================================================== */}
        {/* 1. MAIN FINANCIAL CARD — MY FINANCIAL OVERVIEW                        */}
        {/* ==================================================================== */}
        <div className="relative rounded-3xl overflow-hidden p-6 sm:p-8 bg-gradient-to-br from-[#101C3A] via-[#172554] to-[#2E1065] border border-slate-700/60 shadow-2xl text-white">
          {/* Subtle Ambient Orbs */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-mizania-cyan/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-mizania-purple/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[11px] font-bold tracking-wider uppercase text-mizania-cyan">
                  My Financial Overview
                </span>
                <button
                  onClick={() => setHideBalances(!hideBalances)}
                  className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  title={hideBalances ? 'Afficher les montants' : 'Masquer les montants'}
                >
                  {hideBalances ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              <h1 className="text-sm font-semibold text-slate-300">
                Solde Disponible Global (Liquidité Totale)
              </h1>

              <div className="text-3xl sm:text-5xl font-black font-mono tracking-tight mt-1 flex items-baseline gap-2">
                {hideBalances ? (
                  <span>•••••••• {currency}</span>
                ) : (
                  <CountUp value={summary.availableBalance} currency={currency} />
                )}
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-mizania-emerald/20 text-mizania-emerald flex items-center gap-1">
                  <TrendingUp size={12} /> +12.4%
                </span>
              </div>
            </div>

            {/* Quick Action CTA */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setModalOpen(true)}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-mizania-cyan to-mizania-electricBlue text-white font-bold text-xs shadow-thermal-glow hover:opacity-95 transition-opacity flex items-center gap-2"
              >
                <Plus size={16} /> Nouvelle Opération
              </button>
              <Link
                href="/smart-purchase"
                className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs backdrop-blur-md transition-colors flex items-center gap-1.5"
              >
                <Sparkles size={15} className="text-mizania-cyan" />
                <span>Simulateur d’Achat</span>
              </Link>
            </div>
          </div>

          {/* Submetrics Row: Income, Expenses, Savings, Net Worth */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
            <div>
              <p className="text-xs text-slate-400">Revenus Mensuels</p>
              <p className="text-lg sm:text-xl font-bold font-mono text-mizania-cyan mt-0.5">
                {hideBalances ? '••••' : formatCurrency(summary.totalIncome, currency)}
              </p>
              <span className="text-[10px] text-slate-400">Salaires & Dividendes</span>
            </div>

            <div>
              <p className="text-xs text-slate-400">Dépenses Mensuelles</p>
              <p className="text-lg sm:text-xl font-bold font-mono text-mizania-orange mt-0.5">
                {hideBalances ? '••••' : formatCurrency(summary.totalExpenses, currency)}
              </p>
              <span className="text-[10px] text-slate-400">Budget consommé 78%</span>
            </div>

            <div>
              <p className="text-xs text-slate-400">Épargne Constituée</p>
              <p className="text-lg sm:text-xl font-bold font-mono text-mizania-emerald mt-0.5">
                {hideBalances ? '••••' : formatCurrency(summary.totalSavings, currency)}
              </p>
              <span className="text-[10px] text-slate-400">3 objectifs actifs</span>
            </div>

            <div>
              <p className="text-xs text-slate-400">Patrimoine Net (Net Worth)</p>
              <p className="text-lg sm:text-xl font-bold font-mono text-mizania-purple mt-0.5">
                {hideBalances ? '••••' : formatCurrency(summary.netWorth, currency)}
              </p>
              <span className="text-[10px] text-slate-400">Actifs − Dettes</span>
            </div>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* 2. KPI CARDS (INCOME, EXPENSES, SAVINGS, INVESTMENTS)                */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Income KPI */}
          <SpringCard glow="cyan" className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Revenus du Mois
              </span>
              <div className="w-8 h-8 rounded-xl bg-mizania-cyan/15 text-mizania-cyan flex items-center justify-center">
                <ArrowDownLeft size={16} />
              </div>
            </div>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">
              {hideBalances ? '••••' : <CountUp value={summary.totalIncome} currency={currency} />}
            </div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <span className="text-mizania-cyan font-bold flex items-center gap-1">
                <TrendingUp size={12} /> +8.5%
              </span>
              <span className="text-slate-400 text-[11px]">vs mois précédent</span>
            </div>
          </SpringCard>

          {/* Expense KPI */}
          <SpringCard glow="heat" className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Dépenses Réalisées
              </span>
              <div className="w-8 h-8 rounded-xl bg-mizania-orange/15 text-mizania-orange flex items-center justify-center">
                <ArrowUpRight size={16} />
              </div>
            </div>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">
              {hideBalances ? '••••' : <CountUp value={summary.totalExpenses} currency={currency} />}
            </div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <span className="text-mizania-emerald font-bold flex items-center gap-1">
                <TrendingDown size={12} /> −4.2%
              </span>
              <span className="text-slate-400 text-[11px]">Sous contrôle</span>
            </div>
          </SpringCard>

          {/* Savings KPI */}
          <SpringCard glow="emerald" className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Épargne & Sécurité
              </span>
              <div className="w-8 h-8 rounded-xl bg-mizania-emerald/15 text-mizania-emerald flex items-center justify-center">
                <PiggyBank size={16} />
              </div>
            </div>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">
              {hideBalances ? '••••' : <CountUp value={summary.totalSavings} currency={currency} />}
            </div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <span className="text-mizania-emerald font-bold">Taux d’épargne : {summary.savingsRate}%</span>
              <span className="text-slate-400 text-[11px]">Cible: 25%</span>
            </div>
          </SpringCard>

          {/* Investment KPI */}
          <SpringCard glow="purple" className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Portefeuille Actifs
              </span>
              <div className="w-8 h-8 rounded-xl bg-mizania-purple/15 text-mizania-purple flex items-center justify-center">
                <LineChartIcon size={16} />
              </div>
            </div>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">
              {hideBalances ? '••••' : <CountUp value={summary.totalInvestments} currency={currency} />}
            </div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <span className="text-mizania-purple font-bold">+18.4% P&L</span>
              <span className="text-slate-400 text-[11px]">Or & Actions</span>
            </div>
          </SpringCard>
        </div>

        {/* ==================================================================== */}
        {/* 3. CHARTS ROW: INCOME VS EXPENSES & EXPENSE CATEGORIES              */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Widget 1 & 2: Income vs Expenses Dynamic Evolution */}
          <div className="lg:col-span-2 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Évolution Financière : Flux Mensuels
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Comparaison des encaissements et décaissements sur 6 mois
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-mizania-cyan">
                  <span className="w-3 h-3 rounded-full bg-mizania-cyan" /> Revenus
                </span>
                <span className="flex items-center gap-1.5 text-mizania-orange">
                  <span className="w-3 h-3 rounded-full bg-mizania-orange" /> Dépenses
                </span>
              </div>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyFlowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="incomeThermal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22C7D8" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#367BFF" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="expenseThermal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F28C45" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#F16C6C" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#64748B" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111C32',
                      borderColor: '#1E293B',
                      borderRadius: '12px',
                      color: '#FFF',
                      fontSize: '12px',
                    }}
                    formatter={(val: number) => [`${val.toLocaleString()} ${currency}`, '']}
                  />
                  <Area
                    type="monotone"
                    dataKey="income"
                    stroke="#22C7D8"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#incomeThermal)"
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    stroke="#F28C45"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#expenseThermal)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Widget 6: Expense Categories Donut */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm flex flex-col justify-between">
            <div className="mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Répartition des Dépenses
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pondération thermique par poste de coût
              </p>
            </div>

            <div className="h-52 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={displayCategoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {displayCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111C32',
                      borderColor: '#1E293B',
                      borderRadius: '12px',
                      color: '#FFF',
                      fontSize: '12px',
                    }}
                    formatter={(val: number) => [`${val.toLocaleString()} ${currency}`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Total</span>
                <span className="text-sm font-black font-mono text-slate-900 dark:text-white">
                  {summary.totalExpenses.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
              {displayCategoryData.slice(0, 4).map((item) => (
                <div key={item.name} className="flex items-center gap-2 truncate">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 dark:text-slate-300 truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* 4. MID ROW: BUDGET PROGRESS, SAVINGS GOALS & UPCOMING PAYMENTS      */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Widget 3: Budget Overview */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Budget Global du Mois
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {formatCurrency(summary.totalExpenses, currency)} sur {formatCurrency(budget.totalLimit, currency)}
                </p>
              </div>
              <Link href="/budget" className="text-xs font-bold text-mizania-cyan hover:underline">
                Gérer
              </Link>
            </div>

            {/* Master Progress Bar */}
            <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-6 relative">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  summary.budgetUtilization > 90
                    ? 'bg-gradient-to-r from-mizania-orange to-mizania-coralRed'
                    : 'bg-gradient-to-r from-mizania-cyan to-mizania-electricBlue'
                }`}
                style={{ width: `${Math.min(100, summary.budgetUtilization)}%` }}
              />
            </div>

            {/* Category breakdown bars */}
            <div className="space-y-4">
              {budget.categories.slice(0, 3).map((cat) => {
                const ratio = Math.round((cat.spentAmount / cat.assignedAmount) * 100);
                const isSpike = ratio >= cat.alertThresholdPercent;

                return (
                  <div key={cat.categoryId} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {cat.categoryName}
                      </span>
                      <span className={`font-mono font-bold ${isSpike ? 'text-mizania-coralRed' : 'text-slate-500'}`}>
                        {formatCurrency(cat.spentAmount, currency)} / {formatCurrency(cat.assignedAmount, currency)} ({ratio}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          isSpike ? 'bg-mizania-coralRed' : 'bg-mizania-cyan'
                        }`}
                        style={{ width: `${Math.min(100, ratio)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Widget 4: Savings Goals */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Objectifs d’Épargne
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Progression vers vos projets de vie
                </p>
              </div>
              <Link href="/savings" className="text-xs font-bold text-mizania-cyan hover:underline">
                Voir tout
              </Link>
            </div>

            <div className="space-y-4">
              {savingsGoals.map((goal) => {
                const pct = Math.round((goal.currentAmount / goal.targetAmount) * 100);
                return (
                  <div key={goal.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {goal.name}
                      </span>
                      <span className="text-xs font-mono font-bold text-mizania-emerald">
                        {pct}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                      <span>{formatCurrency(goal.currentAmount, currency)}</span>
                      <span>Cible : {formatCurrency(goal.targetAmount, currency)}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-mizania-turquoise transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Widget 7: Upcoming Payments & Calendar */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Échéances & Rappels
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Opérations programmées prochaines
                </p>
              </div>
              <Link href="/calendar" className="text-xs font-bold text-mizania-cyan hover:underline">
                Calendrier
              </Link>
            </div>

            <div className="space-y-3">
              {calendarEvents.slice(0, 4).map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-2.5 h-8 rounded-full"
                      style={{ backgroundColor: ev.color || '#367BFF' }}
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {ev.title}
                      </p>
                      <p className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Calendar size={11} /> {ev.date}
                      </p>
                    </div>
                  </div>
                  {ev.amount && (
                    <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                      {formatCurrency(ev.amount, currency)}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* 5. BOTTOM ROW: RECENT TRANSACTIONS & INTELLIGENCE WIDGETS           */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Widget 5: Recent Transactions Table */}
          <div className="lg:col-span-2 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Dernières Transactions
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Flux bancaires et opérations récentes
                </p>
              </div>
              <Link href="/expenses" className="text-xs font-bold text-mizania-cyan hover:underline">
                Historique complet
              </Link>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {transactions.slice(0, 5).map((tx) => {
                const isIncome = tx.type === 'income';
                return (
                  <div key={tx.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                          isIncome
                            ? 'bg-mizania-cyan/15 text-mizania-cyan'
                            : 'bg-mizania-orange/15 text-mizania-orange'
                        }`}
                      >
                        {isIncome ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">
                          {tx.description}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {tx.date} • {tx.paymentMethod}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p
                        className={`text-xs font-mono font-bold ${
                          isIncome ? 'text-mizania-emerald' : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {isIncome ? '+' : '−'}
                        {formatCurrency(tx.amount, currency)}
                      </p>
                      {tx.isRecurring && (
                        <span className="text-[9px] font-semibold text-mizania-cyan">Récurrent</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Widget 8 & 9: Wealth & Intelligence Callout */}
          <div className="space-y-6">
            {/* Wealth Breakdown Widget */}
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                Portefeuille Patrimonial
              </h3>
              <p className="text-xs text-slate-400 mb-4">Actifs diversifiés</p>

              <div className="space-y-3">
                <Link
                  href="/gold"
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between hover:border-mizania-warmYellow/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Coins size={18} className="text-mizania-warmYellow" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">Or Pur 24k</p>
                      <p className="text-[10px] text-slate-400">75g Lingotins en coffre</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-mizania-warmYellow">58 200 MAD</span>
                </Link>

                <Link
                  href="/real-estate"
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between hover:border-mizania-electricBlue/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Building2 size={18} className="text-mizania-electricBlue" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">Immobilier Casablanca</p>
                      <p className="text-[10px] text-slate-400">Appartement Racine (Locatif)</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-mizania-electricBlue">1 320 000 MAD</span>
                </Link>
              </div>
            </div>

            {/* AI Assistant Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 border border-mizania-purple/30 text-white shadow-lg relative overflow-hidden">
              <div className="flex items-center gap-2 text-mizania-cyan text-xs font-bold mb-2">
                <Sparkles size={16} /> Assistant IA Financier
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                « Votre capacité d’épargne ce mois est de 31%. Vos dépenses alimentaires ont ralenti de 8% par rapport à octobre. »
              </p>
              <Link
                href="/ai-assistant"
                className="inline-flex items-center gap-2 text-xs font-bold text-white bg-mizania-purple hover:bg-mizania-purple/80 px-4 py-2 rounded-xl transition-colors"
              >
                <span>Poser une question à l’IA</span>
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <TransactionModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </DashboardShell>
  );
}
