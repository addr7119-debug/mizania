'use client';

import React from 'react';
import { Scale, TrendingUp, ShieldCheck, ArrowUpRight, ArrowDownRight, Layers } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency, calculateNetWorth } from '@/lib/calculations/financial-engine';

export default function NetWorthPage() {
  const { accounts, investments, loans, currency } = useFinancial();
  const netWorthData = calculateNetWorth(accounts, investments, loans);

  const netWorthHistory = [
    { date: 'Juin 2026', value: 710000 },
    { date: 'Juil 2026', value: 745000 },
    { date: 'Août 2026', value: 790000 },
    { date: 'Sept 2026', value: 830000 },
    { date: 'Oct 2026', value: 880000 },
    { date: 'Nov 2026', value: netWorthData.netWorth },
  ];

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="p-2 rounded-xl bg-mizania-purple/15 text-mizania-purple">
              <Scale size={22} />
            </span>
            Valeur Nette du Patrimoine (Net Worth)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Formule mathématique maîtresse : Total des Actifs (Liquidités + Titres + Or + Biens) − Total des Passifs (Dettes résiduelles).
          </p>
        </div>

        {/* Master Net Worth Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#101C3A] via-[#172554] to-[#2E1065] border border-slate-700/60 shadow-xl text-white">
          <span className="text-xs font-bold uppercase tracking-wider text-mizania-cyan">
            Patrimoine Net Global Consolidé
          </span>
          <div className="text-4xl sm:text-6xl font-black font-mono tracking-tight mt-1 mb-4">
            <CountUp value={netWorthData.netWorth} currency={currency} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5">
              <span className="text-slate-300">Total des Actifs Brut</span>
              <span className="font-mono font-bold text-mizania-cyan text-base">
                +{formatCurrency(netWorthData.totalAssets, currency)}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5">
              <span className="text-slate-300">Total des Passifs (Dettes)</span>
              <span className="font-mono font-bold text-mizania-coralRed text-base">
                −{formatCurrency(netWorthData.totalLiabilities, currency)}
              </span>
            </div>
          </div>
        </div>

        {/* Asset Distribution */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <SpringCard glow="cyan" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Liquidités en Comptes
            </span>
            <div className="text-xl font-black font-mono text-mizania-cyan mt-1">
              {formatCurrency(netWorthData.assetBreakdown.liquidAccounts, currency)}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">CIH + Attijari Épargne</p>
          </SpringCard>

          <SpringCard glow="heat" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Or Physique 24k
            </span>
            <div className="text-xl font-black font-mono text-mizania-warmYellow mt-1">
              {formatCurrency(netWorthData.assetBreakdown.gold, currency)}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">75g Lingotins en coffre</p>
          </SpringCard>

          <SpringCard glow="purple" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Actions Bourse (BVC/US)
            </span>
            <div className="text-xl font-black font-mono text-mizania-purple mt-1">
              {formatCurrency(netWorthData.assetBreakdown.stocks, currency)}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">IAM, ATW, AAPL</p>
          </SpringCard>

          <SpringCard glow="blue" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Immobilier Locatif
            </span>
            <div className="text-xl font-black font-mono text-mizania-electricBlue mt-1">
              {formatCurrency(netWorthData.assetBreakdown.realEstate, currency)}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Appartement Racine</p>
          </SpringCard>
        </div>

        {/* Trajectory Area Chart */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Trajectoire d’Enrichissement Net (6 Derniers Mois)
              </h3>
              <p className="text-xs text-slate-400">Croissance soutenue par le remboursement du capital et l’appréciation des actifs</p>
            </div>
            <span className="text-xs font-bold text-mizania-cyan bg-mizania-cyan/10 px-3 py-1 rounded-full flex items-center gap-1">
              <TrendingUp size={14} /> +26.8% ce semestre
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={netWorthHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="netWorthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#367BFF" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111C32',
                    borderColor: '#1E293B',
                    borderRadius: '12px',
                    color: '#FFF',
                    fontSize: '12px',
                  }}
                  formatter={(val: number) => [`${val.toLocaleString()} ${currency}`, 'Net Worth']}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#8B5CF6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#netWorthGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
