'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LineChart, Plus, TrendingUp, Coins, Building2, Layers, DollarSign } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency, calculateInvestmentSummary } from '@/lib/calculations/financial-engine';

export default function InvestmentsPage() {
  const { investments, currency } = useFinancial();
  const summary = calculateInvestmentSummary(investments);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-purple/15 text-mizania-purple">
                <LineChart size={22} />
              </span>
              Gestion des Investissements & Patrimoine
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Supervision consolidée : actions cotées, métaux précieux (or 24k) et actifs immobiliers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/gold"
              className="px-4 py-2.5 rounded-xl border border-mizania-warmYellow/30 bg-mizania-warmYellow/10 text-mizania-warmYellow text-xs font-bold hover:bg-mizania-warmYellow/20 transition-colors flex items-center gap-1.5"
            >
              <Coins size={14} /> Réserve Or 24k
            </Link>
            <Link
              href="/stocks"
              className="px-4 py-2.5 rounded-xl border border-mizania-cyan/30 bg-mizania-cyan/10 text-mizania-cyan text-xs font-bold hover:bg-mizania-cyan/20 transition-colors flex items-center gap-1.5"
            >
              <TrendingUp size={14} /> Actions Bourse
            </Link>
            <Link
              href="/real-estate"
              className="px-4 py-2.5 rounded-xl border border-mizania-electricBlue/30 bg-mizania-electricBlue/10 text-mizania-electricBlue text-xs font-bold hover:bg-mizania-electricBlue/20 transition-colors flex items-center gap-1.5"
            >
              <Building2 size={14} /> Immobilier
            </Link>
          </div>
        </div>

        {/* Investment KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <SpringCard glow="purple" className="p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Valeur Actuelle du Portefeuille
            </p>
            <p className="text-2xl font-black font-mono text-mizania-purple mt-1">
              <CountUp value={summary.currentValuation} currency={currency} />
            </p>
            <span className="text-[10px] text-slate-400">Évaluation globale marchande</span>
          </SpringCard>

          <SpringCard glow="blue" className="p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Capital Initial Investi
            </p>
            <p className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
              <CountUp value={summary.investedCapital} currency={currency} />
            </p>
            <span className="text-[10px] text-slate-400">Coût de revient historique</span>
          </SpringCard>

          <SpringCard glow="emerald" className="p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Plus-Value Nette Réalisée
            </p>
            <p className="text-2xl font-black font-mono text-mizania-emerald mt-1">
              +{formatCurrency(summary.gainLoss, currency)}
            </p>
            <span className="text-[10px] text-mizania-emerald font-bold">
              +{summary.gainLossPercent}% de rendement global
            </span>
          </SpringCard>

          <SpringCard glow="cyan" className="p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Revenus Locatifs Mensuels
            </p>
            <p className="text-2xl font-black font-mono text-mizania-cyan mt-1">
              6 500 MAD / mois
            </p>
            <span className="text-[10px] text-slate-400">Appartement Racine</span>
          </SpringCard>
        </div>

        {/* Asset Table */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Actifs Détenus & Répartition
            </h3>
            <p className="text-xs text-slate-400">Détail des positions et rendements</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                  <th className="py-3.5 px-6">Actif / Nom</th>
                  <th className="py-3.5 px-6">Type</th>
                  <th className="py-3.5 px-6">Quantité</th>
                  <th className="py-3.5 px-6">Prix Achat</th>
                  <th className="py-3.5 px-6">Cours Actuel</th>
                  <th className="py-3.5 px-6">Valeur Totale</th>
                  <th className="py-3.5 px-6 text-right">Plus-Value (P&L)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {investments.map((asset) => {
                  const cost = asset.quantity * asset.unitCost;
                  const val = asset.quantity * asset.currentPrice;
                  const pl = val - cost;
                  const plPct = Math.round((pl / cost) * 1000) / 10;

                  return (
                    <tr key={asset.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">
                        {asset.name}
                        {asset.symbol && (
                          <span className="ml-2 font-mono text-[10px] text-slate-400">
                            ({asset.symbol})
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <span className="capitalize px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-400">
                          {asset.assetType.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-mono">
                        {asset.quantity} {asset.assetType === 'gold' ? 'g' : ''}
                      </td>
                      <td className="py-4 px-6 font-mono text-slate-400">
                        {formatCurrency(asset.unitCost, currency)}
                      </td>
                      <td className="py-4 px-6 font-mono font-bold text-slate-900 dark:text-white">
                        {formatCurrency(asset.currentPrice, currency)}
                      </td>
                      <td className="py-4 px-6 font-mono font-bold text-mizania-cyan">
                        {formatCurrency(val, currency)}
                      </td>
                      <td className="py-4 px-6 text-right font-mono font-bold text-mizania-emerald">
                        +{formatCurrency(pl, currency)} (+{plPct}%)
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
