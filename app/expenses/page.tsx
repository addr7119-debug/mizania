'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Plus,
  Trash2,
  Download,
  Filter,
  Search,
  ShoppingCart,
  Calendar,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { CountUp } from '@/components/animations/count-up';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';
import { TransactionModal } from '@/components/modals/transaction-modal';

export default function ExpensesPage() {
  const { transactions, categories, accounts, deleteTransaction, currency, summary } = useFinancial();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  const expenseTransactions = transactions.filter((t) => t.type === 'expense');

  const filteredExpenses = expenseTransactions.filter((t) => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || t.categoryId === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const exportCSV = () => {
    const headers = ['Date', 'Description', 'Montant', 'Devise', 'Catégorie', 'Moyen'];
    const rows = filteredExpenses.map((t) => {
      const cat = categories.find((c) => c.id === t.categoryId)?.name || 'Dépense';
      return [t.date, `"${t.description}"`, t.amount, t.currency, `"${cat}"`, t.paymentMethod];
    });
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `mizania-depenses-${new Date().toISOString().slice(0, 10)}.csv`);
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
              <span className="p-2 rounded-xl bg-mizania-orange/15 text-mizania-orange">
                <ArrowUpRight size={22} />
              </span>
              Gestion des Dépenses
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Contrôlez vos sorties de fonds par catégorie, compte bancaire et moyen de paiement.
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
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-mizania-orange to-mizania-coralRed text-white text-xs font-bold shadow-thermal-heat hover:opacity-95 flex items-center gap-2"
            >
              <Plus size={16} /> Ajouter une Dépense
            </button>
          </div>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <SpringCard glow="heat" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Dépenses ce Mois
            </span>
            <div className="text-2xl font-black font-mono text-mizania-orange mt-1">
              <CountUp value={summary.totalExpenses} currency={currency} />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              {filteredExpenses.length} transactions enregistrées
            </p>
          </SpringCard>

          <SpringCard glow="blue" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Dépense Moyenne / Transaction
            </span>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
              <CountUp
                value={
                  filteredExpenses.length > 0
                    ? Math.round(summary.totalExpenses / filteredExpenses.length)
                    : 0
                }
                currency={currency}
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Régularité et discipline de panier
            </p>
          </SpringCard>

          <SpringCard glow="cyan" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Poste Principal de Coût
            </span>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              Logement (42%)
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Échéance crédit immobilier prépondérante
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
              placeholder="Rechercher une dépense (ex: Marjane, Uber, Lydec)..."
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
                .filter((c) => c.type === 'expense')
                .map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
            </select>
          </div>
        </div>

        {/* Expenses Table */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                  <th className="py-3.5 px-6">Description</th>
                  <th className="py-3.5 px-6">Catégorie</th>
                  <th className="py-3.5 px-6">Compte Débité</th>
                  <th className="py-3.5 px-6">Date</th>
                  <th className="py-3.5 px-6">Paiement</th>
                  <th className="py-3.5 px-6 text-right">Montant</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {filteredExpenses.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400">
                      Aucune dépense trouvée.
                    </td>
                  </tr>
                ) : (
                  filteredExpenses.map((item) => {
                    const cat = categories.find((c) => c.id === item.categoryId)?.name || 'Dépense';
                    const acc = accounts.find((a) => a.id === item.accountId)?.name || 'Compte Courant';

                    return (
                      <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">
                          {item.description}
                          {item.isRecurring && (
                            <span className="ml-2 text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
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
                        <td className="py-4 px-6 text-slate-400 capitalize">
                          {item.paymentMethod.replace('_', ' ')}
                        </td>
                        <td className="py-4 px-6 text-right font-mono font-bold text-mizania-coralRed text-sm">
                          −{formatCurrency(item.amount, currency)}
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
        defaultType="expense"
      />
    </DashboardShell>
  );
}
