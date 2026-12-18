'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  ArrowRight,
  ShieldAlert,
  Sliders,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { SpringCard } from '@/components/animations/spring-card';
import {
  formatCurrency,
  evaluateSmartPurchase,
  SmartPurchaseEvaluation,
} from '@/lib/calculations/financial-engine';

export default function SmartPurchasePage() {
  const { summary, budget, currency } = useFinancial();

  const [itemName, setItemName] = useState('Nouvel Ordinateur Portable MacBook Pro M3 Max');
  const [price, setPrice] = useState('28500');
  const [category, setCategory] = useState('Équipement Pro / High Tech');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [evaluation, setEvaluation] = useState<SmartPurchaseEvaluation | null>(null);

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(price);
    if (isNaN(p) || p <= 0) return;

    const remainingBudget = Math.max(0, budget.totalLimit - summary.totalExpenses);
    const result = evaluateSmartPurchase(
      p,
      category,
      summary.availableBalance,
      remainingBudget,
      summary.totalIncome,
      summary.totalExpenses
    );
    setEvaluation(result);
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="p-2 rounded-xl bg-mizania-purple/15 text-mizania-purple">
              <Sparkles size={22} />
            </span>
            Smart Purchase — Simulateur d’Achat Intelligent
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Évaluez l’impact d’un achat important sur votre trésorerie, vos plafonds budgétaires et vos objectifs d’épargne.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              Paramètres de l’Achat Envisagé
            </h3>

            <form onSubmit={handleSimulate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Désignation du Bien ou Service *
                </label>
                <input
                  type="text"
                  required
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Prix Estimé ({currency}) *
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Catégorie</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Priorité Ressentie</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                        priority === p
                          ? 'bg-mizania-purple text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-900 text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {p === 'low' ? 'Secondaire' : p === 'medium' ? 'Utile' : 'Essentiel'}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-mizania-purple via-indigo-600 to-mizania-cyan text-white text-xs font-bold shadow-lg hover:opacity-95 transition-opacity flex items-center justify-center gap-2 mt-4"
              >
                <Sparkles size={16} /> Analyser la Décision d’Achat
              </button>
            </form>
          </div>

          {/* Result Verdict Card */}
          <div className="lg:col-span-7">
            {evaluation ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 sm:p-8 shadow-sm space-y-6"
              >
                {/* Header status */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 ${
                        evaluation.status === 'compatible'
                          ? 'bg-mizania-emerald/20 text-mizania-emerald'
                          : evaluation.status === 'reconsider'
                          ? 'bg-mizania-orange/20 text-mizania-orange'
                          : 'bg-mizania-coralRed/20 text-mizania-coralRed'
                      }`}
                    >
                      {evaluation.status === 'compatible' && <CheckCircle2 size={14} />}
                      {evaluation.status === 'reconsider' && <AlertTriangle size={14} />}
                      {evaluation.status === 'high_risk' && <XCircle size={14} />}
                      Score de Viabilité : {evaluation.score} / 100
                    </span>

                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-2">
                      {evaluation.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-300 mt-1 leading-relaxed">
                      {evaluation.verdict}
                    </p>
                  </div>
                </div>

                {/* Quantitative Impact Breakdown */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-400">Solde Restant Après Achat</span>
                    <p className="text-lg font-black font-mono text-mizania-cyan mt-0.5">
                      {formatCurrency(evaluation.details.postPurchaseAvailable, currency)}
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-400">Impact Capacité d’Épargne</span>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-0.5">
                      {evaluation.details.impactOnSavingsCapacity}
                    </p>
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Conseils Financiers Personnalisés
                  </h4>
                  <ul className="space-y-2">
                    {evaluation.details.advice.map((adv, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <span className="text-mizania-cyan font-bold">•</span>
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[350px] rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center p-8 text-center text-slate-400">
                <Sparkles size={36} className="text-mizania-purple/60 mb-3" />
                <p className="text-sm font-bold text-slate-300">Aucune simulation en cours</p>
                <p className="text-xs max-w-sm mt-1">
                  Renseignez les détails d’un achat pour obtenir un audit instantané de faisabilité.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
