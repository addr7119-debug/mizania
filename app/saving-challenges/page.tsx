'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame,
  Plus,
  CheckCircle2,
  Calendar,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function SavingChallengesPage() {
  const { challenges, contributeToChallenge, currency } = useFinancial();
  const [activeDepositId, setActiveDepositId] = useState<string | null>(null);
  const [depositAmount, setDepositAmount] = useState('250');

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDepositId) return;
    const val = parseFloat(depositAmount);
    if (!isNaN(val) && val > 0) {
      contributeToChallenge(activeDepositId, val);
      setActiveDepositId(null);
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="p-2 rounded-xl bg-mizania-orange/15 text-mizania-orange">
              <Flame size={22} />
            </span>
            Défis d’Épargne & Gamification
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Relevez des défis financiers rythmés pour accélérer la constitution de votre patrimoine.
          </p>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {challenges.map((ch) => {
            const pct = Math.round((ch.currentAmount / ch.targetAmount) * 100);
            const isCompleted = ch.status === 'completed' || pct >= 100;

            return (
              <SpringCard
                key={ch.id}
                glow={isCompleted ? 'emerald' : 'heat'}
                className="p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-mizania-orange/15 text-mizania-orange">
                      <Flame size={14} /> Défi {ch.durationDays} Jours
                    </span>
                    {isCompleted ? (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-mizania-emerald/20 text-mizania-emerald flex items-center gap-1">
                        <Trophy size={14} /> Défi Relevé !
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-slate-400">
                        {ch.frequency === 'daily' ? 'Quotidien' : 'Hebdomadaire'}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {ch.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {ch.description}
                  </p>

                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-2xl font-black font-mono text-slate-900 dark:text-white">
                      {formatCurrency(ch.currentAmount, currency)}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Objectif : {formatCurrency(ch.targetAmount, currency)}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-2">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        isCompleted
                          ? 'bg-gradient-to-r from-emerald-500 to-mizania-turquoise'
                          : 'bg-gradient-to-r from-mizania-warmYellow via-mizania-orange to-mizania-coralRed'
                      }`}
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>
                  <div className="text-right text-xs font-mono font-bold text-mizania-orange">
                    {pct}% accompli
                  </div>
                </div>

                {!isCompleted && (
                  <button
                    onClick={() => {
                      setActiveDepositId(ch.id);
                      setDepositAmount(ch.frequency === 'daily' ? '250' : '1500');
                    }}
                    className="mt-6 w-full py-2.5 rounded-xl bg-gradient-to-r from-mizania-orange to-mizania-coralRed text-white text-xs font-bold shadow-thermal-heat hover:opacity-95 flex items-center justify-center gap-1.5"
                  >
                    <Plus size={14} /> Valider la Contribution du Jour
                  </button>
                )}
              </SpringCard>
            );
          })}
        </div>

        {/* Deposit Modal */}
        <AnimatePresence>
          {activeDepositId && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              onClick={() => setActiveDepositId(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C32] p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Valider le versement
                  </h3>
                  <button onClick={() => setActiveDepositId(null)} className="text-slate-400 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleDeposit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">
                      Montant du versement ({currency}) *
                    </label>
                    <input
                      type="number"
                      required
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono font-bold text-sm text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-mizania-orange to-mizania-coralRed text-white text-xs font-bold shadow-thermal-heat hover:opacity-95"
                  >
                    Enregistrer la progression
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
