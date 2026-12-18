'use client';

import React, { useState } from 'react';
import { Compass, TrendingUp, AlertCircle, Calendar, Sparkles } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function ForecastPage() {
  const { summary, recurring, currency } = useFinancial();
  const [horizon, setHorizon] = useState<3 | 6 | 12>(6);

  const monthlyNetRecurring =
    recurring.filter((r) => r.type === 'salary').reduce((sum, s) => sum + s.amount, 0) -
    recurring.filter((r) => r.type !== 'salary').reduce((sum, c) => sum + c.amount, 0);

  // Generate projections based on horizon
  const monthsNames = [
    'Déc 2026', 'Jan 2027', 'Fév 2027', 'Mar 2027', 'Avr 2027', 'Mai 2027',
    'Juin 2027', 'Juil 2027', 'Août 2027', 'Sept 2027', 'Oct 2027', 'Nov 2027'
  ];

  const forecastData = [];
  let runningBalance = summary.availableBalance;

  for (let i = 0; i < horizon; i++) {
    runningBalance += monthlyNetRecurring;
    forecastData.push({
      month: monthsNames[i],
      balance: Math.round(runningBalance),
      optimistic: Math.round(runningBalance * 1.08),
      prudent: Math.round(runningBalance * 0.94),
    });
  }

  const finalEstimatedBalance = forecastData[forecastData.length - 1]?.balance || 0;

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-cyan/15 text-mizania-cyan">
                <Compass size={22} />
              </span>
              Prévisions Financières & Scénarios
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Simulation dynamique de votre trésorerie future basée sur vos récurrences contractuelles et capacités d’épargne.
            </p>
          </div>

          {/* Horizon Switcher */}
          <div className="flex items-center p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            {([3, 6, 12] as const).map((h) => (
              <button
                key={h}
                onClick={() => setHorizon(h)}
                className={`px-4 py-2 rounded-xl transition-all ${
                  horizon === h
                    ? 'bg-mizania-cyan text-slate-950 font-bold shadow-sm'
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                {h} Mois
              </button>
            ))}
          </div>
        </div>

        {/* Projection KPI */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <SpringCard glow="cyan" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Solde Projeté à {horizon} Mois
            </span>
            <div className="text-2xl font-black font-mono text-mizania-cyan mt-1">
              <CountUp value={finalEstimatedBalance} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Scénario de référence (Tendance actuelle)
            </p>
          </SpringCard>

          <SpringCard glow="emerald" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Flux Net Récurrent / Mois
            </span>
            <div className="text-2xl font-black font-mono text-mizania-emerald mt-1">
              +{formatCurrency(monthlyNetRecurring, currency)}
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Revenus contractuels − Charges incompressibles
            </p>
          </SpringCard>

          <SpringCard glow="purple" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Gain de Trésorerie Cumulé
            </span>
            <div className="text-2xl font-black font-mono text-mizania-purple mt-1">
              +{formatCurrency(monthlyNetRecurring * horizon, currency)}
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Sur l’horizon des {horizon} prochains mois
            </p>
          </SpringCard>
        </div>

        {/* Forecast Chart */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Trajectoire Projetée de Liquidité ({horizon} Mois)
              </h3>
              <p className="text-xs text-slate-400">
                Comparatif Scénario Standard, Optimiste (+8%) et Prudent (−6%)
              </p>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C7D8" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#367BFF" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111C32',
                    borderColor: '#1E293B',
                    borderRadius: '12px',
                    color: '#FFF',
                    fontSize: '12px',
                  }}
                  formatter={(val: number) => [`${val.toLocaleString()} ${currency}`, '']}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  name="Scénario Standard"
                  stroke="#22C7D8"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#forecastGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Disclaimer Note */}
        <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3 text-xs text-slate-500">
          <AlertCircle size={18} className="text-mizania-cyan flex-shrink-0" />
          <p>
            <strong>Note de transparence :</strong> Les projections financières constituent des estimations probabilistes fondées sur vos récurrences déclarées. Elles ne constituent en aucun cas une garantie de performance.
          </p>
        </div>
      </div>
    </DashboardShell>
  );
}
