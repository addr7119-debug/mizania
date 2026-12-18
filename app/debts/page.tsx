'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Plus, CheckCircle2, Clock, Calendar, AlertTriangle } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function DebtsPage() {
  const { loans, recordLoanPayment, currency, summary } = useFinancial();

  const totalMonthlyPayments = loans.reduce((sum, l) => sum + l.monthlyPayment, 0);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="p-2 rounded-xl bg-mizania-coralRed/15 text-mizania-coralRed">
              <CreditCard size={22} />
            </span>
            Crédits, Dettes & Emprunts
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Gestion de vos passifs : capital restant dû, taux d’intérêt, amortissement et prochaines mensualités.
          </p>
        </div>

        {/* Debt KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <SpringCard glow="heat" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Dette Restante
            </span>
            <div className="text-2xl font-black font-mono text-mizania-coralRed mt-1">
              <CountUp value={summary.totalDebt} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Capital résiduel dû aux créanciers
            </p>
          </SpringCard>

          <SpringCard glow="blue" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Mensualités Globales Débitées
            </span>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
              <CountUp value={totalMonthlyPayments} currency={currency} /> / mois
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Prêt Immo (7 200) + Crédit Auto (1 850)
            </p>
          </SpringCard>

          <SpringCard glow="cyan" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Taux d’Endettement Global
            </span>
            <div className="text-2xl font-black font-mono text-mizania-cyan mt-1">
              {Math.round((totalMonthlyPayments / summary.totalIncome) * 100)}%
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Norme bancaire respectée (&lt; 33%)
            </p>
          </SpringCard>
        </div>

        {/* Loans List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Contrats de Crédits Actifs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loans.map((loan) => {
              const repaid = loan.initialPrincipal - loan.remainingPrincipal;
              const repaidPct = Math.round((repaid / loan.initialPrincipal) * 100);

              return (
                <SpringCard key={loan.id} glow="heat" className="p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 capitalize">
                        {loan.loanType.replace('_', ' ')}
                      </span>
                      <span className="text-xs font-mono font-bold text-mizania-coralRed">
                        Taux : {loan.interestRatePercent}%
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                      {loan.lenderName}
                    </h3>
                    <p className="text-xs text-slate-400 mb-4 flex items-center gap-1.5">
                      <Clock size={12} /> Prochaine échéance le {loan.nextDueDate}
                    </p>

                    <div className="grid grid-cols-2 gap-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 mb-4 text-xs">
                      <div>
                        <span className="text-slate-400">Capital Restant</span>
                        <p className="text-base font-black font-mono text-mizania-coralRed">
                          {formatCurrency(loan.remainingPrincipal, currency)}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-400">Mensualité</span>
                        <p className="text-base font-black font-mono text-slate-900 dark:text-white">
                          {formatCurrency(loan.monthlyPayment, currency)}
                        </p>
                      </div>
                    </div>

                    {/* Progress Bar of Repayment */}
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                      <span>Remboursé : {formatCurrency(repaid, currency)}</span>
                      <span className="font-bold text-mizania-emerald">{repaidPct}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-mizania-emerald to-mizania-cyan"
                        style={{ width: `${repaidPct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => recordLoanPayment(loan.id, loan.monthlyPayment)}
                    className="mt-6 w-full py-2.5 rounded-xl border border-mizania-cyan/40 bg-mizania-cyan/10 hover:bg-mizania-cyan/20 text-mizania-cyan text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 size={14} /> Enregistrer le Paiement de la Mensualité
                  </button>
                </SpringCard>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
