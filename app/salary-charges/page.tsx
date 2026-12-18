'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  CreditCard,
  Zap,
  Home,
  ShieldAlert,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function SalaryChargesPage() {
  const { recurring, currency } = useFinancial();

  const salaries = recurring.filter((r) => r.type === 'salary');
  const fixedCharges = recurring.filter((r) => r.type === 'fixed_charge');
  const variableCharges = recurring.filter((r) => r.type === 'variable_charge' || r.type === 'subscription');

  const totalSalaries = salaries.reduce((sum, s) => sum + s.amount, 0);
  const totalFixed = fixedCharges.reduce((sum, f) => sum + f.amount, 0);
  const totalVariable = variableCharges.reduce((sum, v) => sum + v.amount, 0);
  const netRemaining = totalSalaries - (totalFixed + totalVariable);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="p-2 rounded-xl bg-mizania-electricBlue/15 text-mizania-electricBlue">
              <CalendarCheck size={22} />
            </span>
            Salaires & Charges Récurrentes
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Modélisation de vos flux contractuels mensuels : salaires prévisibles et charges incompressibles.
          </p>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <SpringCard glow="cyan" className="p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Salaires & Revenus Fixes
            </p>
            <p className="text-2xl font-black font-mono text-mizania-cyan mt-1">
              <CountUp value={totalSalaries} currency={currency} />
            </p>
            <span className="text-[10px] text-slate-400">Total récurrent garanti</span>
          </SpringCard>

          <SpringCard glow="heat" className="p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Charges Fixes (Crédits & Loyer)
            </p>
            <p className="text-2xl font-black font-mono text-mizania-coralRed mt-1">
              <CountUp value={totalFixed} currency={currency} />
            </p>
            <span className="text-[10px] text-slate-400">Prélèvements automatiques</span>
          </SpringCard>

          <SpringCard glow="blue" className="p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Abonnements & Énergie
            </p>
            <p className="text-2xl font-black font-mono text-mizania-warmYellow mt-1">
              <CountUp value={totalVariable} currency={currency} />
            </p>
            <span className="text-[10px] text-slate-400">Fibre, Lydec, Salles de sport</span>
          </SpringCard>

          <SpringCard glow="emerald" className="p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Reste à Vivre Net Prévisionnel
            </p>
            <p className="text-2xl font-black font-mono text-mizania-emerald mt-1">
              <CountUp value={netRemaining} currency={currency} />
            </p>
            <span className="text-[10px] text-slate-400">Disponible pour épargne & vie</span>
          </SpringCard>
        </div>

        {/* Breakdown Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Salaries & Inflows */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-mizania-cyan" />
              Revenus Mensuels Programmés
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Dates d’encaissement et périodicité
            </p>

            <div className="space-y-3">
              {salaries.map((s) => (
                <div
                  key={s.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{s.title}</p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                      <Clock size={12} /> Prévu le {s.billingDay} de chaque mois (Prochaine: {s.nextDueDate})
                    </p>
                  </div>
                  <span className="text-sm font-mono font-bold text-mizania-cyan">
                    +{formatCurrency(s.amount, currency)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Fixed & Variable Charges */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-mizania-coralRed" />
              Charges Récurrentes Détectées
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Prélèvements bancaires obligatoires
            </p>

            <div className="space-y-3">
              {[...fixedCharges, ...variableCharges].map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{c.title}</p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                      <Clock size={12} /> Débit le {c.billingDay} du mois • {c.category}
                    </p>
                  </div>
                  <span className="text-sm font-mono font-bold text-mizania-coralRed">
                    −{formatCurrency(c.amount, currency)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Protection Note */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 to-slate-900/60 border border-slate-800 flex items-center gap-4 text-xs text-slate-300">
          <ShieldAlert size={24} className="text-mizania-cyan flex-shrink-0" />
          <p className="leading-relaxed">
            <strong>Intégrité Financière MIZANIA :</strong> Les charges récurrentes constituent des modèles d’échéancier. Lorsqu’un débit se produit réellement sur votre compte, il est enregistré dans <em>Gestion Dépenses</em> sans risque de double comptage.
          </p>
        </div>
      </div>
    </DashboardShell>
  );
}
