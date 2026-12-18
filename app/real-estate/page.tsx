'use client';

import React from 'react';
import { Building2, Plus, TrendingUp, Home, CheckCircle2, ShieldCheck } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function RealEstatePage() {
  const { investments, currency } = useFinancial();
  const property = investments.find((i) => i.assetType === 'real_estate') || {
    id: 'prop-1',
    name: 'Appartement 2 Pièces Racine Casablanca',
    unitCost: 1150000,
    currentPrice: 1320000,
    rentalIncomeMonthly: 6500,
    maintenanceChargesMonthly: 450,
  };

  const capitalGain = property.currentPrice - property.unitCost;
  const netMonthlyIncome = (property.rentalIncomeMonthly || 0) - (property.maintenanceChargesMonthly || 0);
  const netAnnualIncome = netMonthlyIncome * 12;
  const netYieldPercent = Math.round((netAnnualIncome / property.unitCost) * 1000) / 10;

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-electricBlue/15 text-mizania-electricBlue">
                <Building2 size={22} />
              </span>
              Patrimoine Immobilier & Rendements
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Valorisation d’actifs, loyers encaissés, charges de copropriété et rendement locatif net.
            </p>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <SpringCard glow="blue" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Valeur Vénale Estimée
            </span>
            <div className="text-2xl font-black font-mono text-mizania-electricBlue mt-1">
              <CountUp value={property.currentPrice} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Quartier Racine, Casablanca
            </p>
          </SpringCard>

          <SpringCard glow="emerald" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Plus-Value Immobilière
            </span>
            <div className="text-2xl font-black font-mono text-mizania-emerald mt-1">
              +{formatCurrency(capitalGain, currency)}
            </div>
            <p className="text-[11px] text-mizania-emerald font-bold mt-2">
              +14.8% d’appréciation foncière
            </p>
          </SpringCard>

          <SpringCard glow="cyan" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Loyer Net Encaissé
            </span>
            <div className="text-2xl font-black font-mono text-mizania-cyan mt-1">
              {formatCurrency(netMonthlyIncome, currency)} / mois
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              6 500 brut − 450 charges syndic
            </p>
          </SpringCard>

          <SpringCard glow="purple" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Rendement Locatif Net
            </span>
            <div className="text-2xl font-black font-mono text-mizania-purple mt-1">
              {netYieldPercent}% / an
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Sur base du prix d’acquisition
            </p>
          </SpringCard>
        </div>

        {/* Property Detail Card */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-mizania-electricBlue/15 text-mizania-electricBlue">
                Investissement Locatif Actif
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-2">
                {property.name}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Bail d’habitation meublé longue durée • Locataire vérifié et à jour
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400">Valeur Patrimoniale</span>
              <p className="text-3xl font-black font-mono text-slate-900 dark:text-white">
                {formatCurrency(property.currentPrice, currency)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 text-xs">
            <div>
              <p className="font-semibold text-slate-400 mb-1">Prix d’Acquisition (2022)</p>
              <p className="text-base font-bold font-mono text-slate-900 dark:text-white">
                {formatCurrency(property.unitCost, currency)}
              </p>
            </div>

            <div>
              <p className="font-semibold text-slate-400 mb-1">Loyer Brut Mensuel</p>
              <p className="text-base font-bold font-mono text-mizania-cyan">
                {formatCurrency(property.rentalIncomeMonthly || 0, currency)}
              </p>
            </div>

            <div>
              <p className="font-semibold text-slate-400 mb-1">Charges Syndic / Entretien</p>
              <p className="text-base font-bold font-mono text-mizania-coralRed">
                {formatCurrency(property.maintenanceChargesMonthly || 0, currency)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
