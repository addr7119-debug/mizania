'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownLeft,
  Plus,
  Trash2,
  Download,
  Filter,
  Search,
  Briefcase,
  Home,
  Code,
  TrendingUp,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';
import { TransactionModal } from '@/components/modals/transaction-modal';

export default function IncomePage() {
  const { transactions, categories, accounts, deleteTransaction, currency, summary } = useFinancial();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  const incomeTransactions = transactions.filter((t) => t.type === 'income');

  const filteredIncomes = incomeTransactions.filter((t) => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || t.categoryId === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const exportCSV = () => {
    const headers = ['Date', 'Description', 'Montant', 'Devise', 'Méthode'];
    const rows = filteredIncomes.map((t) => [
      t.date,
      `"${t.description}"`,
      t.amount,
      t.currency,
      t.paymentMethod,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `mizania-revenus-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-cyan/15 text-mizania-cyan">
                <ArrowDownLeft size={22} />
              </span>
              Gestion des Revenus
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Suivi exhaustif de vos salaires, revenus locatifs, dividendes et missions freelance.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={exportCSV}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
            >
              <Download size={15} /> Exporter CSV
            </button>
            <button
              onClick={() => setModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95 flex items-center gap-2"
            >
              <Plus size={16} /> Ajouter un Revenu
            </button>
          </div>
        </div>

        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <SpringCard glow="cyan" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Revenus Encaissés
            </span>
            <div className="text-2xl font-black font-mono text-mizania-cyan mt-1">
              <CountUp value={summary.totalIncome} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Exclut les virements internes d’épargne
            </p>
          </SpringCard>

          <SpringCard glow="blue" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Revenus Récurrents Mensuels
            </span>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
              <CountUp value={44500} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Salaire Tech Corp (38k) + Loyer Racine (6.5k)
            </p>
          </SpringCard>

          <SpringCard glow="emerald" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Capacité Nette d’Épargne
            </span>
            <div className="text-2xl font-black font-mono text-mizania-emerald mt-1">
              <CountUp value={summary.incomeVsExpenseDelta} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Trésorerie positive après charges
            </p>
          </SpringCard>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-mizania-darkCard border border-slate-200 dark:border-slate-800">
          <div className="relative w-full sm:w-80">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher un revenu..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:border-mizania-cyan"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter size={15} className="text-slate-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-mizania-cyan"
            >
              <option value="all">Toutes les catégories</option>
              {categories
                .filter((c) => c.type === 'income')
                .map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
            </select>
          </div>
        </div>

        {/* Incomes Table */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                  <th className="py-3.5 px-6">Description</th>
                  <th className="py-3.5 px-6">Catégorie</th>
                  <th className="py-3.5 px-6">Compte Récepteur</th>
                  <th className="py-3.5 px-6">Date</th>
                  <th className="py-3.5 px-6 text-right">Montant</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {filteredIncomes.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400">
                      Aucun revenu ne correspond à vos filtres.
                    </td>
                  </tr>
                ) : (
                  filteredIncomes.map((item) => {
                    const cat = categories.find((c) => c.id === item.categoryId)?.name || 'Revenu';
                    const acc = accounts.find((a) => a.id === item.accountId)?.name || 'Compte Principal';

                    return (
                      <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">
                          {item.description}
                          {item.isRecurring && (
                            <span className="ml-2 text-[9px] font-bold px-2 py-0.5 rounded-full bg-mizania-cyan/15 text-mizania-cyan">
                              Récurrent
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-slate-600 dark:text-slate-300">
                          {cat}
                        </td>
                        <td className="py-4 px-6 text-slate-500">
                          {acc}
                        </td>
                        <td className="py-4 px-6 font-mono text-slate-400">
                          {item.date}
                        </td>
                        <td className="py-4 px-6 text-right font-mono font-bold text-mizania-emerald text-sm">
                          +{formatCurrency(item.amount, currency)}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => deleteTransaction(item.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-mizania-coralRed hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultType="income"
      />
    </DashboardShell>
  );
}
