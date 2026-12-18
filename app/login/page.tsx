'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useFinancial } from '@/lib/context/financial-context';

export default function LoginPage() {
  const router = useRouter();
  const { user } = useFinancial();
  const [email, setEmail] = useState('amine.bennani@mizania.ma');
  const [password, setPassword] = useState('••••••••••••');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      router.push('/dashboard');
    }, 600);
  };

  const handleDemoLogin = () => {
    setLoading(true);
    setTimeout(() => {
      router.push('/dashboard');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Thermal Ambient Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-mizania-electricBlue/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-mizania-cyan/15 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
        className="w-full max-w-md rounded-3xl border border-slate-800 bg-[#111C32]/90 backdrop-blur-xl p-8 shadow-2xl relative z-10"
      >
        {/* Brand */}
        <div className="flex flex-col items-center text-center mb-8">
          <Link href="/" className="flex items-center gap-2.5 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#101C3A] via-mizania-electricBlue to-mizania-cyan p-[2px] shadow-thermal-glow">
              <div className="w-full h-full bg-[#0B1120] rounded-[10px] flex items-center justify-center font-black text-xl bg-gradient-to-r from-mizania-cyan to-mizania-electricBlue bg-clip-text text-transparent">
                M
              </div>
            </div>
            <span className="font-black text-xl tracking-wider text-white">MIZANIA</span>
          </Link>
          <h2 className="text-xl font-extrabold text-white">Connexion Sécurisée</h2>
          <p className="text-xs text-slate-400 mt-1">
            Accédez à votre espace financier intelligent
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Adresse E-mail
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-mizania-cyan text-xs text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-300">
                Mot de Passe
              </label>
              <Link
                href="/forgot-password"
                className="text-[11px] text-mizania-cyan hover:underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-mizania-cyan text-xs text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95 transition-opacity flex items-center justify-center gap-2 mt-2"
          >
            {loading ? 'Connexion en cours...' : 'Se Connecter'}
            <ArrowRight size={14} />
          </button>
        </form>

        {/* Demo Mode Button */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-800" />
          </div>
          <span className="relative bg-[#111C32] px-3 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            Ou accès instantané
          </span>
        </div>

        <button
          onClick={handleDemoLogin}
          type="button"
          className="w-full py-2.5 rounded-xl border border-mizania-cyan/40 bg-mizania-cyan/10 hover:bg-mizania-cyan/20 text-mizania-cyan text-xs font-bold transition-all flex items-center justify-center gap-2"
        >
          <Sparkles size={14} />
          <span>Accéder en Mode Démo Interactive</span>
        </button>

        <p className="text-center text-xs text-slate-400 mt-6">
          Pas encore de compte ?{' '}
          <Link href="/register" className="text-mizania-cyan font-bold hover:underline">
            Créer un compte MIZANIA
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
