'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-[#111C32]/90 backdrop-blur-xl p-8 shadow-2xl relative z-10">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6"
        >
          <ArrowLeft size={14} /> Retour à la connexion
        </Link>

        <h2 className="text-xl font-extrabold text-white mb-2">Récupération de Compte</h2>
        <p className="text-xs text-slate-400 mb-6">
          Saisissez votre e-mail pour recevoir les instructions sécurisées de réinitialisation.
        </p>

        {submitted ? (
          <div className="p-4 rounded-2xl bg-mizania-emerald/10 border border-mizania-emerald/30 text-center">
            <CheckCircle2 size={32} className="mx-auto text-mizania-emerald mb-2" />
            <p className="text-xs font-bold text-white mb-1">E-mail de confirmation envoyé !</p>
            <p className="text-[11px] text-slate-300">
              Vérifiez votre boîte de réception <strong>{email}</strong> pour renouveler votre mot de passe.
            </p>
          </div>
        ) : (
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
                  placeholder="votre.email@exemple.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-mizania-cyan text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95 transition-opacity"
            >
              Envoyer le lien de réinitialisation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
