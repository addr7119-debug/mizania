'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Coins, ArrowRight } from 'lucide-react';
import { useFinancial } from '@/lib/context/financial-context';
import { Currency } from '@/types';

export default function RegisterPage() {
  const router = useRouter();
  const { updateUser, setCurrency } = useFinancial();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [preferredCurrency, setPreferredCurrency] = useState<Currency>('MAD');
  const [monthlyIncome, setMonthlyIncome] = useState('35000');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (fullName) {
      updateUser({
        fullName,
        email: email || 'user@mizania.ma',
        preferredCurrency,
        monthlyIncomeTarget: parseFloat(monthlyIncome) || 35000,
      });
      setCurrency(preferredCurrency);
    }

    setTimeout(() => {
      router.push('/dashboard');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-mizania-purple/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-mizania-cyan/15 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-3xl border border-slate-800 bg-[#111C32]/90 backdrop-blur-xl p-8 shadow-2xl relative z-10"
      >
        <div className="flex flex-col items-center text-center mb-6">
          <Link href="/" className="flex items-center gap-2.5 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#101C3A] via-mizania-electricBlue to-mizania-cyan p-[2px] shadow-thermal-glow">
              <div className="w-full h-full bg-[#0B1120] rounded-[10px] flex items-center justify-center font-black text-xl bg-gradient-to-r from-mizania-cyan to-mizania-electricBlue bg-clip-text text-transparent">
                M
              </div>
            </div>
            <span className="font-black text-xl tracking-wider text-white">MIZANIA</span>
          </Link>
          <h2 className="text-xl font-extrabold text-white">Créer votre Compte</h2>
          <p className="text-xs text-slate-400 mt-1">
            Démarrez la gestion intelligente de votre patrimoine
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Nom Complet *</label>
            <div className="relative">
              <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex: Karim Alami"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-mizania-cyan text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">E-mail *</label>
            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="karim@exemple.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-mizania-cyan text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Mot de Passe *</label>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="8 caractères minimum"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-mizania-cyan text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Devise Principale</label>
              <select
                value={preferredCurrency}
                onChange={(e) => setPreferredCurrency(e.target.value as Currency)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-mizania-cyan text-xs text-white focus:outline-none"
              >
                <option value="MAD">MAD (Dirham Marocain)</option>
                <option value="EUR">EUR (€ Euro)</option>
                <option value="USD">USD ($ Dollar US)</option>
                <option value="GBP">GBP (£ Livre Sterling)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Revenu Mensuel Cible</label>
              <input
                type="number"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-mizania-cyan text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95 transition-opacity flex items-center justify-center gap-2 mt-4"
          >
            {loading ? 'Création du profil...' : 'Créer mon Profil MIZANIA'}
            <ArrowRight size={14} />
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 mt-6">
          Déjà inscrit ?{' '}
          <Link href="/login" className="text-mizania-cyan font-bold hover:underline">
            Se connecter
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
