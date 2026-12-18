'use client';

import React, { useState } from 'react';
import { Target, Plus, CheckCircle2, Calendar, ShieldCheck, Home, Plane } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function GoalsPage() {
  const { savingsGoals, currency } = useFinancial();

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="p-2 rounded-xl bg-mizania-purple/15 text-mizania-purple">
              <Target size={22} />
            </span>
            Objectifs Personnels & Projets de Vie
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Visualisez et atteignez vos ambitions financières majeures à moyen et long terme.
          </p>
        </div>

        {/* Goals Grid with Circular Progress */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {savingsGoals.map((goal) => {
            const pct = Math.round((goal.currentAmount / goal.targetAmount) * 100);
            const strokeDashoffset = 251.2 - (251.2 * Math.min(100, pct)) / 100;

            return (
              <SpringCard key={goal.id} glow="purple" className="p-6 flex flex-col items-center text-center">
                {/* SVG Progress Ring */}
                <div className="relative w-32 h-32 flex items-center justify-center mb-4">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="text-slate-200 dark:text-slate-800"
                      strokeWidth="8"
                      stroke="currentColor"
                      fill="transparent"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="text-mizania-cyan transition-all duration-1000 ease-out"
                      strokeWidth="8"
                      strokeDasharray="251.2"
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      stroke="url(#ringGrad)"
                      fill="transparent"
                    />
                    <defs>
                      <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#367BFF" />
                        <stop offset="50%" stopColor="#22C7D8" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute font-mono font-black text-xl text-slate-900 dark:text-white">
                    {pct}%
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  {goal.name}
                </h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 mb-3">
                  {goal.category}
                </span>

                <div className="text-lg font-black font-mono text-slate-900 dark:text-white">
                  {formatCurrency(goal.currentAmount, currency)}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Cible : {formatCurrency(goal.targetAmount, currency)}
                </p>

                {goal.targetDate && (
                  <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-4">
                    <Calendar size={12} /> Date cible : {goal.targetDate}
                  </p>
                )}
              </SpringCard>
            );
          })}
        </div>
      </div>
    </DashboardShell>
  );
}
