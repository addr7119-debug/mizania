'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PiggyBank,
  Plus,
  Target,
  ShieldCheck,
  Building2,
  Plane,
  X,
  Check,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function SavingsPage() {
  const { savingsGoals, accounts, contributeToGoal, addSavingsGoal, currency, summary } = useFinancial();
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);
  const [depositAmount, setDepositAmount] = useState('');
  const [depositNotes, setDepositNotes] = useState('');

  // New Goal Modal state
  const [newGoalModal, setNewGoalModal] = useState(false);
  const [goalName, setGoalName] = useState('');
  const [goalCategory, setGoalCategory] = useState('Projet');
  const [targetAmount, setTargetAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');

  const savingsAccounts = accounts.filter((a) => a.type === 'savings' || a.type === 'gold_vault');

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGoalId) return;
    const amount = parseFloat(depositAmount);
    if (!isNaN(amount) && amount > 0) {
      contributeToGoal(selectedGoalId, amount, depositNotes || 'Versement d’épargne');
      setSelectedGoalId(null);
      setDepositAmount('');
      setDepositNotes('');
    }
  };

  const handleNewGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(targetAmount);
    if (!isNaN(amount) && amount > 0 && goalName.trim()) {
      addSavingsGoal({
        name: goalName.trim(),
        category: goalCategory,
        targetAmount: amount,
        targetDate: targetDate || undefined,
        color: '#16A36A',
        icon: 'Target',
      });
      setNewGoalModal(false);
      setGoalName('');
      setTargetAmount('');
      setTargetDate('');
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-emerald/15 text-mizania-emerald">
                <PiggyBank size={22} />
              </span>
              Gestion de l’Épargne & Objectifs
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Fonds d’urgence, investissements futurs et versements programmés.
            </p>
          </div>

          <button
            onClick={() => setNewGoalModal(true)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-mizania-emerald to-mizania-turquoise text-white text-xs font-bold shadow-thermal-emerald hover:opacity-95 flex items-center gap-2"
          >
            <Plus size={16} /> Nouvel Objectif d’Épargne
          </button>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <SpringCard glow="emerald" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Épargne Mobilisée
            </span>
            <div className="text-2xl font-black font-mono text-mizania-emerald mt-1">
              <CountUp value={summary.totalSavings} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Répartie sur vos objectifs prioritaires
            </p>
          </SpringCard>

          <SpringCard glow="cyan" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Solde des Comptes Épargne & Coffre
            </span>
            <div className="text-2xl font-black font-mono text-mizania-cyan mt-1">
              <CountUp
                value={savingsAccounts.reduce((sum, a) => sum + a.currentBalance, 0)}
                currency={currency}
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Attijariwafa Épargne + Coffre-Fort Or
            </p>
          </SpringCard>

          <SpringCard glow="blue" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Taux d’Épargne Actuel
            </span>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
              {summary.savingsRate}%
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Recommandation FinTech : &gt; 20%
            </p>
          </SpringCard>
        </div>

        {/* Goals List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Vos Objectifs Financiers en Cours
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savingsGoals.map((goal) => {
              const pct = Math.round((goal.currentAmount / goal.targetAmount) * 100);
              const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

              return (
                <SpringCard key={goal.id} glow="emerald" className="p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-mizania-emerald/15 text-mizania-emerald">
                        {goal.category}
                      </span>
                      {goal.isCompleted && (
                        <span className="text-xs font-bold text-mizania-emerald flex items-center gap-1">
                          <Check size={14} /> Atteint !
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                      {goal.name}
                    </h3>

                    {goal.targetDate && (
                      <p className="text-[11px] text-slate-400 flex items-center gap-1 mb-4">
                        <Calendar size={12} /> Échéance visée : {goal.targetDate}
                      </p>
                    )}

                    <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mb-1">
                      {formatCurrency(goal.currentAmount, currency)}
                    </div>

                    <p className="text-xs text-slate-400 mb-3">
                      Sur un objectif de {formatCurrency(goal.targetAmount, currency)} (Reste {formatCurrency(remaining, currency)})
                    </p>

                    {/* Progress Bar */}
                    <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-2">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-mizania-turquoise transition-all duration-700"
                        style={{ width: `${Math.min(100, pct)}%` }}
                      />
                    </div>
                    <div className="text-right text-xs font-mono font-bold text-mizania-emerald">
                      {pct}%
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedGoalId(goal.id)}
                    className="mt-6 w-full py-2.5 rounded-xl border border-mizania-emerald/30 hover:bg-mizania-emerald/10 text-mizania-emerald text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Plus size={14} /> Enregistrer un Versement
                  </button>
                </SpringCard>
              );
            })}
          </div>
        </div>

        {/* Deposit Modal */}
        <AnimatePresence>
          {selectedGoalId && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedGoalId(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C32] p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Versement sur Objectif
                  </h3>
                  <button onClick={() => setSelectedGoalId(null)} className="text-slate-400 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleDepositSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">
                      Montant du Versement ({currency}) *
                    </label>
                    <input
                      type="number"
                      required
                      step="0.01"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      placeholder="Ex: 5000"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono font-bold text-sm text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">
                      Notes / Origine du versement
                    </label>
                    <input
                      type="text"
                      value={depositNotes}
                      onChange={(e) => setDepositNotes(e.target.value)}
                      placeholder="Ex: Virement début de mois, prime..."
                      className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-mizania-turquoise text-white text-xs font-bold shadow-thermal-emerald hover:opacity-95"
                  >
                    Confirmer le Versement
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* New Goal Modal */}
        <AnimatePresence>
          {newGoalModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              onClick={() => setNewGoalModal(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C32] p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Créer un Nouvel Objectif d’Épargne
                  </h3>
                  <button onClick={() => setNewGoalModal(false)} className="text-slate-400 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleNewGoalSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">
                      Intitulé du Projet *
                    </label>
                    <input
                      type="text"
                      required
                      value={goalName}
                      onChange={(e) => setGoalName(e.target.value)}
                      placeholder="Ex: Achat Voiture Hybride, Voyage Japon..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">
                      Montant Cible ({currency}) *
                    </label>
                    <input
                      type="number"
                      required
                      value={targetAmount}
                      onChange={(e) => setTargetAmount(e.target.value)}
                      placeholder="Ex: 80000"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Catégorie</label>
                      <select
                        value={goalCategory}
                        onChange={(e) => setGoalCategory(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                      >
                        <option value="Sécurité">Sécurité</option>
                        <option value="Immobilier">Immobilier</option>
                        <option value="Voyages">Voyages</option>
                        <option value="Véhicule">Véhicule</option>
                        <option value="Famille">Famille</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Échéance</label>
                      <input
                        type="date"
                        value={targetDate}
                        onChange={(e) => setTargetDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95"
                  >
                    Créer l’Objectif
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardShell>
  );
}
