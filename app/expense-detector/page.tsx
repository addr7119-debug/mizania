'use client';

import React from 'react';
import { SearchCode, AlertTriangle, TrendingUp, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency, detectExpenseAnomalies } from '@/lib/calculations/financial-engine';

export default function ExpenseDetectorPage() {
  const { transactions, categories, currency } = useFinancial();
  const anomalies = detectExpenseAnomalies(transactions, categories);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="p-2 rounded-xl bg-mizania-orange/15 text-mizania-orange">
              <SearchCode size={22} />
            </span>
            Détecteur d’Anomalies & Tendances de Coûts
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Algorithme d’analyse comportementale : détection des hausses brutales, dérives récurrentes et transactions atypiques.
          </p>
        </div>

        {/* Top Summary Banner */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#101C3A] via-[#172554] to-[#1E293B] border border-slate-700/60 shadow-lg text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-mizania-cyan uppercase tracking-wider">
              Diagnostic Temps Réel
            </span>
            <h2 className="text-xl font-bold mt-1">
              {anomalies.length} Éléments d’Attention Détectés ce Mois
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Toutes les détections sont basées exclusivement sur vos relevés bancaires réels.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/20 text-mizania-emerald border border-emerald-500/30">
            <ShieldCheck size={16} /> Aucune fraude suspecte
          </div>
        </div>

        {/* Anomalies List */}
        <div className="space-y-4">
          {anomalies.map((ano) => (
            <SpringCard key={ano.id} glow={ano.severity === 'high' ? 'heat' : 'blue'} className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        ano.severity === 'high'
                          ? 'bg-red-500/20 text-mizania-coralRed'
                          : 'bg-orange-500/20 text-mizania-orange'
                      }`}
                    >
                      {ano.type.replace('_', ' ')}
                    </span>
                    <span className="text-xs font-bold text-slate-400">• Catégorie : {ano.category}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {ano.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {ano.description}
                  </p>

                  <div className="pt-2 text-xs font-medium text-mizania-cyan flex items-center gap-1.5">
                    <strong>Recommandation :</strong> {ano.recommendation}
                  </div>
                </div>

                <div className="sm:text-right">
                  <span className="text-xs text-slate-400">Montant Associé</span>
                  <p className="text-lg font-black font-mono text-mizania-coralRed">
                    {formatCurrency(ano.amount, currency)}
                  </p>
                </div>
              </div>
            </SpringCard>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
