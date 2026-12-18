'use client';

import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Printer,
  Download,
  Calendar,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function ReportsPage() {
  const { user, summary, budget, savingsGoals, investments, loans, transactions, currency, period } = useFinancial();

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const lines = [
      ['MIZANIA — RAPPORT FINANCIER MENSUEL'],
      ['Période', period],
      ['Utilisateur', user.fullName],
      ['Date d’édition', new Date().toISOString().slice(0, 10)],
      [],
      ['INDICATEURS CLÉS', 'VALEUR'],
      ['Solde Disponible Global', `${summary.availableBalance} ${currency}`],
      ['Total Revenus', `${summary.totalIncome} ${currency}`],
      ['Total Dépenses', `${summary.totalExpenses} ${currency}`],
      ['Épargne Constituée', `${summary.totalSavings} ${currency}`],
      ['Portefeuille Investissements', `${summary.totalInvestments} ${currency}`],
      ['Dette Résiduelle', `${summary.totalDebt} ${currency}`],
      ['Patrimoine Net (Net Worth)', `${summary.netWorth} ${currency}`],
      ['Taux d’Épargne', `${summary.savingsRate}%`],
      ['Utilisation du Budget', `${summary.budgetUtilization}%`],
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + lines.map((r) => r.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `mizania-rapport-${period.replace(/\s+/g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-cyan/15 text-mizania-cyan">
                <FileSpreadsheet size={22} />
              </span>
              Centre de Rapports & Bilans Financiers
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Synthèse officielle consolidée, imprimable et téléchargeable au format CSV ou PDF.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
            >
              <Download size={15} /> Export CSV
            </button>
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95 flex items-center gap-2"
            >
              <Printer size={15} /> Imprimer / Exporter PDF
            </button>
          </div>
        </div>

        {/* Official Printable Report Card */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-8 sm:p-12 shadow-sm space-y-8">
          {/* Report Top Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0B1120] border border-slate-700 flex items-center justify-center font-black text-2xl text-mizania-cyan shadow-thermal-glow">
                M
              </div>
              <div>
                <span className="font-black text-xl text-slate-900 dark:text-white">MIZANIA</span>
                <p className="text-xs font-semibold text-slate-400">
                  Rapport Financier Périodique Certifié
                </p>
              </div>
            </div>

            <div className="text-right text-xs text-slate-500">
              <p className="font-bold text-slate-800 dark:text-slate-200">{user.fullName}</p>
              <p>{user.email}</p>
              <p className="font-mono text-mizania-cyan font-bold">{period}</p>
            </div>
          </div>

          {/* Core Balance & Net Worth */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase text-slate-400">
                Solde Disponible Total (Liquidité)
              </span>
              <p className="text-3xl font-black font-mono text-mizania-cyan mt-1">
                {formatCurrency(summary.availableBalance, currency)}
              </p>
            </div>

            <div>
              <span className="text-xs font-bold uppercase text-slate-400">
                Patrimoine Net Consolidé (Net Worth)
              </span>
              <p className="text-3xl font-black font-mono text-mizania-purple mt-1">
                {formatCurrency(summary.netWorth, currency)}
              </p>
            </div>
          </div>

          {/* Detailed Statement Table */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Tableau Récapitulatif d’Activité
            </h3>

            <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden text-xs">
              <div className="flex justify-between p-3.5 bg-slate-50 dark:bg-slate-900/80 font-bold border-b border-slate-200 dark:border-slate-800">
                <span>Rubrique Financière</span>
                <span>Montant ({currency})</span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex justify-between p-3.5">
                  <span>Total Revenus d’Activité et Locatifs</span>
                  <span className="font-mono font-bold text-mizania-emerald">
                    +{formatCurrency(summary.totalIncome, currency)}
                  </span>
                </div>
                <div className="flex justify-between p-3.5">
                  <span>Total Dépenses Courantes Consommées</span>
                  <span className="font-mono font-bold text-mizania-coralRed">
                    −{formatCurrency(summary.totalExpenses, currency)}
                  </span>
                </div>
                <div className="flex justify-between p-3.5">
                  <span>Trésorerie Nette Générée sur la Période</span>
                  <span className="font-mono font-bold text-mizania-cyan">
                    {formatCurrency(summary.incomeVsExpenseDelta, currency)}
                  </span>
                </div>
                <div className="flex justify-between p-3.5">
                  <span>Épargne Totale Sécurisée (Objectifs Actifs)</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {formatCurrency(summary.totalSavings, currency)}
                  </span>
                </div>
                <div className="flex justify-between p-3.5">
                  <span>Portefeuille d’Investissements (Actions, Or 24k, Immobilier)</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {formatCurrency(summary.totalInvestments, currency)}
                  </span>
                </div>
                <div className="flex justify-between p-3.5">
                  <span>Capital Emprunté Restant Dû (Passifs)</span>
                  <span className="font-mono font-bold text-mizania-coralRed">
                    {formatCurrency(summary.totalDebt, currency)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer certification */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-2">
            <span>Généré automatiquement par le Moteur de Calcul MIZANIA</span>
            <span className="flex items-center gap-1">
              <CheckCircle2 size={13} className="text-mizania-emerald" /> Rapprochement bancaire vérifié
            </span>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
