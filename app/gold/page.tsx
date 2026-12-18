'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, Plus, TrendingUp, ShieldCheck, X, Check } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';

export default function GoldPage() {
  const { investments, addInvestment, currency } = useFinancial();
  const goldAsset = investments.find((i) => i.assetType === 'gold') || {
    id: 'gold-mock',
    name: 'Or Pur 24 Carats (999.9)',
    quantity: 75,
    unitCost: 620,
    currentPrice: 776,
  };

  const [modalOpen, setModalOpen] = useState(false);
  const [grams, setGrams] = useState('');
  const [pricePerGram, setPricePerGram] = useState('776');

  const totalCost = goldAsset.quantity * goldAsset.unitCost;
  const totalValuation = goldAsset.quantity * goldAsset.currentPrice;
  const profitLoss = totalValuation - totalCost;
  const profitLossPercent = Math.round((profitLoss / totalCost) * 1000) / 10;

  // Gold spot price historical curve
  const goldPriceHistory = [
    { date: 'Jan 2024', price: 620 },
    { date: 'Avr 2024', price: 655 },
    { date: 'Juil 2024', price: 690 },
    { date: 'Oct 2024', price: 730 },
    { date: 'Jan 2025', price: 745 },
    { date: 'Juil 2025', price: 760 },
    { date: 'Nov 2026', price: 776 },
  ];

  const handleAddGold = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseFloat(grams);
    const p = parseFloat(pricePerGram);
    if (!isNaN(g) && g > 0 && !isNaN(p) && p > 0) {
      addInvestment({
        assetType: 'gold',
        name: `Lingotins Or 24k (${g}g)`,
        symbol: 'XAU/MAD',
        quantity: g,
        unitCost: p,
        currentPrice: p,
        acquisitionDate: new Date().toISOString().split('T')[0],
        notes: 'Achat physique certifié en coffre',
      });
      setModalOpen(false);
      setGrams('');
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-warmYellow/15 text-mizania-warmYellow">
                <Coins size={22} />
              </span>
              Investissement dans l’Or (24 Carats)
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Valeur refuge : suivi au gramme près de vos réserves d’or physique 999.9 conservées en coffre.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-600 via-mizania-warmYellow to-amber-500 text-slate-950 text-xs font-bold shadow-lg hover:opacity-95 flex items-center gap-2"
          >
            <Plus size={16} /> Enregistrer un Achat d’Or
          </button>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <SpringCard glow="heat" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Quantité d’Or Détenue
            </span>
            <div className="text-2xl font-black font-mono text-mizania-warmYellow mt-1">
              {goldAsset.quantity} Grammes
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Lingotins 24 Carats (Pureté 99.99%)
            </p>
          </SpringCard>

          <SpringCard glow="heat" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Cours Actuel Spot
            </span>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
              {formatCurrency(goldAsset.currentPrice, currency)} / g
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Données de marché simulées (Démonstration)
            </p>
          </SpringCard>

          <SpringCard glow="blue" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Valeur Totale en Coffre
            </span>
            <div className="text-2xl font-black font-mono text-mizania-cyan mt-1">
              <CountUp value={totalValuation} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Prix de revient : {formatCurrency(totalCost, currency)}
            </p>
          </SpringCard>

          <SpringCard glow="emerald" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Plus-Value Réalisée
            </span>
            <div className="text-2xl font-black font-mono text-mizania-emerald mt-1">
              +{formatCurrency(profitLoss, currency)}
            </div>
            <p className="text-[11px] text-mizania-emerald font-bold mt-2">
              +{profitLossPercent}% depuis l’achat
            </p>
          </SpringCard>
        </div>

        {/* Gold Chart */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Évolution Historique du Cours de l’Or (MAD / Gramme)
              </h3>
              <p className="text-xs text-slate-400">Progression continue de la valeur refuge sur 2 ans</p>
            </div>
            <span className="text-xs font-bold text-mizania-warmYellow bg-mizania-warmYellow/15 px-3 py-1 rounded-full flex items-center gap-1">
              <TrendingUp size={14} /> +25.1% depuis Janv 2024
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={goldPriceHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="goldThermal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F5C451" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#F5C451" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis domain={['dataMin - 50', 'dataMax + 50']} stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111C32',
                    borderColor: '#1E293B',
                    borderRadius: '12px',
                    color: '#FFF',
                    fontSize: '12px',
                  }}
                  formatter={(val: number) => [`${val} MAD / g`, 'Cours']}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="#F5C451"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#goldThermal)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Modal */}
        <AnimatePresence>
          {modalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              onClick={() => setModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C32] p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Enregistrer un Achat d’Or
                  </h3>
                  <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleAddGold} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">
                      Poids en Grammes *
                    </label>
                    <input
                      type="number"
                      required
                      step="0.1"
                      value={grams}
                      onChange={(e) => setGrams(e.target.value)}
                      placeholder="Ex: 50"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono font-bold text-sm text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">
                      Prix d’Achat par Gramme ({currency}) *
                    </label>
                    <input
                      type="number"
                      required
                      step="0.1"
                      value={pricePerGram}
                      onChange={(e) => setPricePerGram(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono font-bold text-sm text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-mizania-warmYellow to-amber-500 text-slate-950 text-xs font-bold shadow-lg hover:opacity-95"
                  >
                    Ajouter au Coffre
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardShell>
  );
}
