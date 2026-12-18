'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar as CalendarIcon,
  Plus,
  CheckCircle2,
  Clock,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { SpringCard } from '@/components/animations/spring-card';
import { formatCurrency } from '@/lib/calculations/financial-engine';
import { CalendarEvent } from '@/types';

export default function CalendarPage() {
  const { calendarEvents, addCalendarEvent, toggleCalendarEvent, currency } = useFinancial();
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'list'>('month');
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-12-05');
  const [amount, setAmount] = useState('');
  const [eventType, setEventType] = useState<CalendarEvent['eventType']>('bill');

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addCalendarEvent({
      title: title.trim(),
      date,
      amount: amount ? parseFloat(amount) : undefined,
      eventType,
      color:
        eventType === 'salary'
          ? '#22C7D8'
          : eventType === 'debt_payment'
          ? '#F16C6C'
          : eventType === 'savings_deposit'
          ? '#16A36A'
          : '#F5C451',
    });

    setModalOpen(false);
    setTitle('');
    setAmount('');
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-cyan/15 text-mizania-cyan">
                <CalendarIcon size={22} />
              </span>
              Calendrier Financier & Échéances
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Anticipez chaque mouvement : salaires, prélèvements de crédits, factures et virements d’épargne.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
              <button
                onClick={() => setViewMode('month')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'month'
                    ? 'bg-mizania-cyan text-slate-950 shadow-sm'
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                Mois
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'list'
                    ? 'bg-mizania-cyan text-slate-950 shadow-sm'
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                Liste
              </button>
            </div>

            <button
              onClick={() => setModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95 flex items-center gap-1.5"
            >
              <Plus size={15} /> Ajouter un Événement
            </button>
          </div>
        </div>

        {/* Calendar Events Grid */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Décembre 2026
              </h2>
              <span className="text-xs text-slate-400">5 échéances programmées</span>
            </div>
          </div>

          <div className="space-y-3">
            {calendarEvents.map((ev) => (
              <div
                key={ev.id}
                onClick={() => toggleCalendarEvent(ev.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                  ev.isCompleted
                    ? 'bg-slate-50/50 dark:bg-slate-900/30 border-slate-100 dark:border-slate-800 opacity-60'
                    : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-mizania-cyan/40'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-3 h-10 rounded-full"
                    style={{ backgroundColor: ev.color || '#367BFF' }}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <p
                        className={`text-xs font-bold ${
                          ev.isCompleted
                            ? 'line-through text-slate-400'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {ev.title}
                      </p>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 uppercase">
                        {ev.eventType}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Clock size={12} /> Échéance le {ev.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {ev.amount && (
                    <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">
                      {formatCurrency(ev.amount, currency)}
                    </span>
                  )}
                  <button
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-colors ${
                      ev.isCompleted
                        ? 'bg-mizania-emerald border-mizania-emerald text-white'
                        : 'border-slate-400 text-transparent hover:border-white'
                    }`}
                  >
                    <CheckCircle2 size={16} />
                  </button>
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
                    Programmer une Échéance
                  </h3>
                  <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleAddEvent} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Titre de l’Échéance *</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Ex: Prime Trimestrielle, Assurance Auto..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Date</label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">Montant ({currency})</label>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Optionnel"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Type d’Événement</label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value as CalendarEvent['eventType'])}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
                    >
                      <option value="salary">Revenu / Salaire</option>
                      <option value="bill">Facture / Charge</option>
                      <option value="debt_payment">Mensualité Crédit</option>
                      <option value="savings_deposit">Versement Épargne</option>
                      <option value="reminder">Rappel Personnel</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95"
                  >
                    Ajouter au Calendrier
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
