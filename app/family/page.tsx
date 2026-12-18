'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, ShieldCheck, Mail, Trash2, X, Check } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';
import { FamilyMember } from '@/types';

export default function FamilyPage() {
  const { family, addFamilyMember, removeFamilyMember, currency } = useFinancial();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<FamilyMember['role']>('member');
  const [contribution, setContribution] = useState('0');

  const totalFamilyIncome = family.reduce((sum, f) => sum + f.contributionMonthly, 0);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    addFamilyMember({
      name: name.trim(),
      email: email.trim(),
      role,
      contributionMonthly: parseFloat(contribution) || 0,
      avatarUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?w=150`,
    });
    setModalOpen(false);
    setName('');
    setEmail('');
    setContribution('0');
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-cyan/15 text-mizania-cyan">
                <Users size={22} />
              </span>
              Mode Famille & Gestion Multi-Comptes
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Partagez les budgets du foyer, définissez les rôles d’accès (Owner, Admin, Member, Viewer) en toute sécurité.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95 flex items-center gap-2"
          >
            <Plus size={16} /> Inviter un Membre
          </button>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <SpringCard glow="cyan" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Revenus Cumulés du Foyer
            </span>
            <div className="text-2xl font-black font-mono text-mizania-cyan mt-1">
              {formatCurrency(totalFamilyIncome, currency)} / mois
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Cotisations mensuelles déclarées par les membres
            </p>
          </SpringCard>

          <SpringCard glow="blue" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Membres Rattachés
            </span>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
              {family.length} Personnes
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              1 Propriétaire, 1 Administrateur, 1 Lecteur
            </p>
          </SpringCard>

          <SpringCard glow="emerald" className="p-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Isolation des Données
            </span>
            <div className="text-2xl font-black font-mono text-mizania-emerald mt-1">
              100% Cloisonné
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Seules les dépenses partagées sont visibles
            </p>
          </SpringCard>
        </div>

        {/* Members List */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Composition du Groupe Familial
            </h3>
            <p className="text-xs text-slate-400">Permissions et contributions respectives</p>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {family.map((member) => (
              <div key={member.id} className="p-4 sm:p-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{member.name}</p>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 uppercase">
                        {member.role}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{member.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block">
                    <span className="text-xs text-slate-400">Apport Mensuel</span>
                    <p className="text-sm font-bold font-mono text-mizania-cyan">
                      {formatCurrency(member.contributionMonthly, currency)}
                    </p>
                  </div>

                  {member.role !== 'owner' && (
                    <button
                      onClick={() => removeFamilyMember(member.id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-mizania-coralRed hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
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
                    Inviter un Membre de la Famille
                  </h3>
                  <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleInvite} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Nom Complet *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Sara Bennani"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">E-mail *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sara@mizania.ma"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Rôle d’Accès</label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value as FamilyMember['role'])}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                      >
                        <option value="admin">Administrateur</option>
                        <option value="member">Membre Actif</option>
                        <option value="viewer">Observateur (Viewer)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Cotisation ({currency})</label>
                      <input
                        type="number"
                        value={contribution}
                        onChange={(e) => setContribution(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95"
                  >
                    Envoyer l’Invitation Sécurisée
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
