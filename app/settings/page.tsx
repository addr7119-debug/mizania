'use client';

import React, { useState } from 'react';
import {
  Settings,
  User,
  Globe,
  Moon,
  Sun,
  ShieldCheck,
  RefreshCcw,
  Download,
  Trash2,
  Check,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { SpringCard } from '@/components/animations/spring-card';
import { Currency } from '@/types';

export default function SettingsPage() {
  const {
    user,
    updateUser,
    currency,
    setCurrency,
    theme,
    setTheme,
    resetAllData,
  } = useFinancial();

  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [incomeTarget, setIncomeTarget] = useState(user.monthlyIncomeTarget.toString());
  const [savingsTarget, setSavingsTarget] = useState(user.monthlySavingsTarget.toString());
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      fullName,
      email,
      monthlyIncomeTarget: parseFloat(incomeTarget) || user.monthlyIncomeTarget,
      monthlySavingsTarget: parseFloat(savingsTarget) || user.monthlySavingsTarget,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExportFullJSON = () => {
    const fullData = {
      user,
      currency,
      timestamp: new Date().toISOString(),
      platform: 'MIZANIA SMART MONEY MANAGER',
    };
    const blob = new Blob([JSON.stringify(fullData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mizania-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardShell>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              <Settings size={22} />
            </span>
            Paramètres & Profil Financier
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Configurez votre identité, devise de base, préférences d’apparence et gérez vos données privées.
          </p>
        </div>

        {savedSuccess && (
          <div className="p-4 rounded-2xl bg-mizania-emerald/15 border border-mizania-emerald/30 text-xs font-bold text-mizania-emerald flex items-center gap-2">
            <Check size={16} /> Modifications enregistrées avec succès !
          </div>
        )}

        {/* Profile Card */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 sm:p-8 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <User size={18} className="text-mizania-cyan" /> Informations Personnelles
          </h2>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Nom Complet</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Adresse E-mail</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Objectif Revenu Mensuel ({currency})
                </label>
                <input
                  type="number"
                  value={incomeTarget}
                  onChange={(e) => setIncomeTarget(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Objectif Épargne Mensuelle ({currency})
                </label>
                <input
                  type="number"
                  value={savingsTarget}
                  onChange={(e) => setSavingsTarget(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95"
            >
              Enregistrer les Modifications
            </button>
          </form>
        </div>

        {/* Preferences & Appearance */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe size={18} className="text-mizania-cyan" /> Préférences & Thème
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Currency selector */}
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-2">
                Devise Principale d’Affichage
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['MAD', 'EUR', 'USD', 'GBP'] as Currency[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      currency === c
                        ? 'bg-mizania-cyan/20 border-mizania-cyan text-mizania-cyan'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                    }`}
                  >
                    {c} {c === 'MAD' ? '(Par défaut)' : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme switcher */}
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-2">
                Mode d’Affichage (Thème)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition-all ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-mizania-cyan text-mizania-cyan shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Moon size={15} /> Mode Sombre
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition-all ${
                    theme === 'light'
                      ? 'bg-slate-100 border-mizania-electricBlue text-mizania-electricBlue shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Sun size={15} /> Mode Clair
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Data & Security */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck size={18} className="text-mizania-emerald" /> Confidentialité & Sauvegarde
          </h2>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Vos données financières vous appartiennent intégralement. Vous pouvez exporter une copie complète de vos transactions ou réinitialiser les données locales de démonstration à tout moment.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={handleExportFullJSON}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
            >
              <Download size={15} /> Exporter Sauvegarde Complète (JSON)
            </button>

            <button
              onClick={() => {
                if (confirm('Voulez-vous réinitialiser toutes les données aux valeurs de démonstration ?')) {
                  resetAllData();
                }
              }}
              className="px-4 py-2.5 rounded-xl border border-red-500/30 text-xs font-bold text-mizania-coralRed hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center gap-2 transition-colors"
            >
              <RefreshCcw size={15} /> Réinitialiser Données Démo
            </button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
