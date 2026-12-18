'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PieChart,
  AlertTriangle,
  CheckCircle2,
  Sliders,
  DollarSign,
  TrendingDown,
  Sparkles,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function BudgetPage() {
  const { budget, updateBudgetLimit, updateBudgetCategory, currency, summary } = useFinancial();
  const [editingLimit, setEditingLimit] = useState(false);
  const [newLimit, setNewLimit] = useState(budget.totalLimit.toString());

  const remainingBudget = Math.max(0, budget.totalLimit - summary.totalExpenses);
  const budgetUtilization = Math.round((summary.totalExpenses / budget.totalLimit) * 100);

  const handleSaveTotalLimit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(newLimit);
    if (!isNaN(val) && val > 0) {
      updateBudgetLimit(val);
      setEditingLimit(false);
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-cyan/15 text-mizania-cyan">
                <PieChart size={22} />
              </span>
              Planification Budgétaire
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Fixez vos plafonds de dépenses mensuels et préservez votre marge d’épargne.
            </p>
          </div>

          <button
            onClick={() => setEditingLimit(!editingLimit)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
          >
            <Sliders size={15} /> Ajuster Plafond Global
          </button>
        </div>

        {/* Global Edit Form if Open */}
        {editingLimit && (
          <form
            onSubmit={handleSaveTotalLimit}
            className="p-5 rounded-2xl bg-white dark:bg-mizania-darkCard border border-mizania-cyan/40 shadow-lg flex flex-wrap items-center gap-4"
          >
            <span className="text-xs font-bold text-slate-800 dark:text-white">
              Nouveau Plafond Mensuel Global ({currency}) :
            </span>
            <input
              type="number"
              value={newLimit}
              onChange={(e) => setNewLimit(e.target.value)}
              className="px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold focus:outline-none focus:border-mizania-cyan w-48 text-slate-900 dark:text-white"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-mizania-cyan text-slate-950 text-xs font-bold hover:opacity-90"
            >
              Enregistrer
            </button>
            <button
              type="button"
              onClick={() => setEditingLimit(false)}
              className="px-3 py-2 text-xs text-slate-400 hover:text-white"
            >
              Annuler
            </button>
          </form>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <SpringCard glow="blue" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Budget Total Alloué
            </span>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
              <CountUp value={budget.totalLimit} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Période : Mois en cours
            </p>
          </SpringCard>

          <SpringCard glow="heat" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Dépenses Consommées
            </span>
            <div className="text-2xl font-black font-mono text-mizania-orange mt-1">
              <CountUp value={summary.totalExpenses} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Taux d’utilisation : {budgetUtilization}%
            </p>
          </SpringCard>

          <SpringCard glow="emerald" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Enveloppe Restante
            </span>
            <div className="text-2xl font-black font-mono text-mizania-emerald mt-1">
              <CountUp value={remainingBudget} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Solde tampon disponible
            </p>
          </SpringCard>
        </div>

        {/* Main Budget Progress Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-mizania-darkCard border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Progression Globale du Budget
              </h3>
              <p className="text-xs text-slate-400">
                {budgetUtilization}% consommé — reste {formatCurrency(remainingBudget, currency)}
              </p>
            </div>
            {budgetUtilization > 85 ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-mizania-coralRed/20 text-mizania-coralRed flex items-center gap-1.5">
                <AlertTriangle size={14} /> Tension Budgétaire
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-mizania-emerald/20 text-mizania-emerald flex items-center gap-1.5">
                <CheckCircle2 size={14} /> Budget Bien Maîtrisé
              </span>
            )}
          </div>

          <div className="w-full h-4 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                budgetUtilization > 90
                  ? 'bg-gradient-to-r from-mizania-orange to-mizania-coralRed shadow-thermal-heat'
                  : 'bg-gradient-to-r from-mizania-electricBlue via-mizania-cyan to-mizania-emerald shadow-thermal-glow'
              }`}
              style={{ width: `${Math.min(100, budgetUtilization)}%` }}
            />
          </div>
        </div>

        {/* Categories Thermal Cards Grid */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Limites par Catégorie & Alertes de Consommation
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {budget.categories.map((cat) => {
              const pct = Math.round((cat.spentAmount / cat.assignedAmount) * 100);
              const isOver = pct > 100;
              const isAlert = pct >= cat.alertThresholdPercent;

              return (
                <SpringCard
                  key={cat.categoryId}
                  glow={isOver ? 'heat' : isAlert ? 'heat' : 'cyan'}
                  className="p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {cat.categoryName}
                    </span>
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
                        isOver
                          ? 'bg-red-500/20 text-mizania-coralRed'
                          : isAlert
                          ? 'bg-orange-500/20 text-mizania-orange'
                          : 'bg-emerald-500/20 text-mizania-emerald'
                      }`}
                    >
                      {pct}% consommé
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                    <span>Dépensé : {formatCurrency(cat.spentAmount, currency)}</span>
                    <span>Plafond : {formatCurrency(cat.assignedAmount, currency)}</span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOver
                          ? 'bg-mizania-coralRed'
                          : isAlert
                          ? 'bg-mizania-orange'
                          : 'bg-gradient-to-r from-mizania-cyan to-mizania-electricBlue'
                      }`}
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>

                  {isAlert && (
                    <div className="mt-3 text-[11px] text-mizania-orange flex items-center gap-1.5 font-medium">
                      <AlertTriangle size={13} /> Seuil d’alerte de {cat.alertThresholdPercent}% franchi.
                    </div>
                  )}
                </SpringCard>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
