'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  CheckCheck,
  Trash2,
  ExternalLink,
  AlertTriangle,
  Clock,
  Sparkles,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { SpringCard } from '@/components/animations/spring-card';

export default function NotificationsPage() {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotification,
  } = useFinancial();

  const [filter, setFilter] = useState<string>('all');

  const filteredNotifs = notifications.filter((n) => {
    if (filter === 'unread') return !n.isRead;
    if (filter !== 'all') return n.type === filter;
    return true;
  });

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span className="p-2 rounded-xl bg-mizania-cyan/15 text-mizania-cyan">
                <Bell size={22} />
              </span>
              Centre de Notifications & Alertes
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Historique et alertes en direct : dépassements budgétaires, échéances de crédit et jalons d’épargne.
            </p>
          </div>

          <button
            onClick={markAllNotificationsRead}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
          >
            <CheckCheck size={16} /> Tout marquer comme lu
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
          {['all', 'unread', 'budget_alert', 'payment_due', 'goal_milestone'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-xl transition-all whitespace-nowrap ${
                filter === tab
                  ? 'bg-mizania-cyan text-slate-950 font-bold shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {tab === 'all'
                ? 'Toutes'
                : tab === 'unread'
                ? 'Non lues'
                : tab === 'budget_alert'
                ? 'Alertes Budget'
                : tab === 'payment_due'
                ? 'Échéances'
                : 'Jalons Épargne'}
            </button>
          ))}
        </div>

        {/* Notification Cards */}
        <div className="space-y-3">
          {filteredNotifs.length === 0 ? (
            <div className="p-12 text-center text-slate-400 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard">
              <Bell size={32} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm font-bold">Aucune notification dans cette vue</p>
            </div>
          ) : (
            filteredNotifs.map((notif) => (
              <SpringCard
                key={notif.id}
                glow={notif.type === 'budget_alert' ? 'heat' : 'blue'}
                className={`p-5 transition-all ${
                  notif.isRead ? 'opacity-70 bg-white/60 dark:bg-mizania-darkCard/60' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        notif.type === 'budget_alert'
                          ? 'bg-mizania-orange/20 text-mizania-orange'
                          : notif.type === 'goal_milestone'
                          ? 'bg-mizania-emerald/20 text-mizania-emerald'
                          : 'bg-mizania-cyan/20 text-mizania-cyan'
                      }`}
                    >
                      {notif.type === 'budget_alert' && <AlertTriangle size={18} />}
                      {notif.type === 'goal_milestone' && <Sparkles size={18} />}
                      {notif.type === 'payment_due' && <Clock size={18} />}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                          {notif.title}
                        </h3>
                        {!notif.isRead && (
                          <span className="w-2 h-2 rounded-full bg-mizania-cyan animate-ping" />
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                        {notif.message}
                      </p>
                      {notif.actionUrl && (
                        <Link
                          href={notif.actionUrl}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-mizania-cyan hover:underline mt-2"
                        >
                          Voir la section concernée <ExternalLink size={12} />
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!notif.isRead && (
                      <button
                        onClick={() => markNotificationRead(notif.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-mizania-cyan hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Marquer comme lu"
                      >
                        <Check size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => clearNotification(notif.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-mizania-coralRed hover:bg-slate-100 dark:hover:bg-slate-800"
                      title="Supprimer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </SpringCard>
            ))
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
