'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Plus, ArrowUpRight, ArrowDownRight, BarChart2 } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function StocksPage() {
  const { investments, currency } = useFinancial();
  const stocks = investments.filter((i) => i.assetType === 'stock');

  const totalCost = stocks.reduce((sum, s) => sum + s.quantity * s.unitCost, 0);
  const totalValuation = stocks.reduce((sum, s) => sum + s.quantity * s.currentPrice, 0);
  const profitLoss = totalValuation - totalCost;
  const profitLossPercent = totalCost > 0 ? Math.round((profitLoss / totalCost) * 1000) / 10 : 0;

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-cyan/15 text-mizania-cyan">
                <TrendingUp size={22} />
              </span>
              Portefeuille Boursier & Actions
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Actions cotées à la Bourse de Casablanca (BVC) et valeurs technologiques internationales.
            </p>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <SpringCard glow="cyan" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Valeur des Titres Détenus
            </span>
            <div className="text-2xl font-black font-mono text-mizania-cyan mt-1">
              <CountUp value={totalValuation} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              {stocks.length} lignes en portefeuille
            </p>
          </SpringCard>

          <SpringCard glow="blue" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Montant Global Investi
            </span>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
              <CountUp value={totalCost} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Prix de revient moyen
            </p>
          </SpringCard>

          <SpringCard glow="emerald" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Performance Globale (P&L)
            </span>
            <div className="text-2xl font-black font-mono text-mizania-emerald mt-1">
              +{formatCurrency(profitLoss, currency)}
            </div>
            <p className="text-[11px] text-mizania-emerald font-bold mt-2">
              +{profitLossPercent}% de plus-value latente
            </p>
          </SpringCard>
        </div>

        {/* Stocks Table */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Lignes d’Actions en Portefeuille
              </h3>
              <p className="text-xs text-slate-400">Cotations et valorisations temps réel simulées</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                  <th className="py-3.5 px-6">Titre / Symbole</th>
                  <th className="py-3.5 px-6">Actions</th>
                  <th className="py-3.5 px-6">PRU (Achat)</th>
                  <th className="py-3.5 px-6">Cours Actuel</th>
                  <th className="py-3.5 px-6">Valorisation</th>
                  <th className="py-3.5 px-6 text-right">Plus-Value Latente</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {stocks.map((stock) => {
                  const cost = stock.quantity * stock.unitCost;
                  const val = stock.quantity * stock.currentPrice;
                  const pl = val - cost;
                  const plPct = Math.round((pl / cost) * 1000) / 10;
                  const isPositive = pl >= 0;

                  return (
                    <tr key={stock.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-900 dark:text-white">{stock.name}</div>
                        <div className="font-mono text-[10px] text-mizania-cyan font-bold">{stock.symbol}</div>
                      </td>
                      <td className="py-4 px-6 font-mono font-bold">
                        {stock.quantity}
                      </td>
                      <td className="py-4 px-6 font-mono text-slate-400">
                        {formatCurrency(stock.unitCost, currency)}
                      </td>
                      <td className="py-4 px-6 font-mono font-bold text-slate-900 dark:text-white">
                        {formatCurrency(stock.currentPrice, currency)}
                      </td>
                      <td className="py-4 px-6 font-mono font-bold text-mizania-cyan">
                        {formatCurrency(val, currency)}
                      </td>
                      <td className="py-4 px-6 text-right font-mono font-bold text-mizania-emerald">
                        <span className="flex items-center justify-end gap-1">
                          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                          +{formatCurrency(pl, currency)} (+{plPct}%)
                        </span>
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
