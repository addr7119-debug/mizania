'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  CheckCheck,
  Trash2,
  ExternalLink,
  ShieldCheck,
  User,
  LogOut,
  RefreshCcw,
  Sparkles,
} from 'lucide-react';
import { useFinancial } from '@/lib/context/financial-context';
import { Currency } from '@/types';

export function AppHeader() {
  const router = useRouter();
  const {
    user,
    notifications,
    currency,
    setCurrency,
    theme,
    setTheme,
    period,
    setPeriod,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotification,
    resetAllData,
  } = useFinancial();

  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showPeriodMenu, setShowPeriodMenu] = useState(false);
  const [showCurrencyMenu, setShowCurrencyMenu] = useState(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const q = searchQuery.toLowerCase();
    if (q.includes('rev') || q.includes('sal')) router.push('/income');
    else if (q.includes('dep') || q.includes('ach')) router.push('/expenses');
    else if (q.includes('bud')) router.push('/budget');
    else if (q.includes('eparg') || q.includes('sav')) router.push('/savings');
    else if (q.includes('or') || q.includes('gold')) router.push('/gold');
    else if (q.includes('bourse') || q.includes('stock')) router.push('/stocks');
    else if (q.includes('immo')) router.push('/real-estate');
    else if (q.includes('dett') || q.includes('pret')) router.push('/debts');
    else if (q.includes('cal')) router.push('/calendar');
    else if (q.includes('ia') || q.includes('assist')) router.push('/ai-assistant');
    else router.push('/dashboard');
    setSearchQuery('');
  };

  const periodOptions = ['Novembre 2026', 'Octobre 2026', 'T4 2026', 'Année 2026'];
  const currencyOptions: Currency[] = ['MAD', 'EUR', 'USD', 'GBP'];

  return (
    <header className="h-20 border-b border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-[#0B1120]/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left: User Welcome & Period Selector */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            Bonjour, <span className="bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan bg-clip-text text-transparent">{user.fullName.split(' ')[0]}</span>
            <span className="text-sm">👋</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        {/* Period Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowPeriodMenu(!showPeriodMenu);
              setShowCurrencyMenu(false);
              setShowNotifications(false);
              setShowUserMenu(false);
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-mizania-cyan/50 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-mizania-cyan" />
            <span>{period}</span>
            <ChevronDown size={14} className="text-slate-400" />
          </button>

          <AnimatePresence>
            {showPeriodMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute left-0 mt-2 w-44 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C32] shadow-xl py-1 z-50"
              >
                {periodOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setPeriod(opt);
                      setShowPeriodMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors ${
                      period === opt
                        ? 'text-mizania-electricBlue dark:text-mizania-cyan bg-slate-50 dark:bg-slate-800/60 font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Middle: Live Search Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="hidden md:flex items-center relative w-72 lg:w-96"
      >
        <Search
          size={16}
          className="absolute left-3 text-slate-400 pointer-events-none"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher une transaction, budget, action..."
          className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-transparent focus:border-mizania-electricBlue dark:focus:border-mizania-cyan focus:outline-none text-slate-900 dark:text-white placeholder:text-slate-400 transition-all"
        />
      </form>

      {/* Right Actions: Currency, Theme, Notifications, Avatar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Currency Switcher */}
        <div className="relative">
          <button
            onClick={() => {
              setShowCurrencyMenu(!showCurrencyMenu);
              setShowPeriodMenu(false);
              setShowNotifications(false);
              setShowUserMenu(false);
            }}
            className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-xs font-bold text-slate-700 dark:text-slate-300 hover:border-mizania-electricBlue transition-colors flex items-center gap-1"
          >
            <span>{currency}</span>
            <ChevronDown size={12} className="text-slate-400" />
          </button>

          <AnimatePresence>
            {showCurrencyMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-28 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C32] shadow-xl py-1 z-50"
              >
                {currencyOptions.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setCurrency(c);
                      setShowCurrencyMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-medium transition-colors ${
                      currency === c
                        ? 'text-mizania-electricBlue dark:text-mizania-cyan bg-slate-50 dark:bg-slate-800 font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={theme === 'dark' ? 'Passer en Mode Clair' : 'Passer en Mode Sombre'}
        >
          {theme === 'dark' ? (
            <Sun size={17} className="text-mizania-warmYellow animate-spin-slow" />
          ) : (
            <Moon size={17} className="text-mizania-electricBlue" />
          )}
        </button>

        {/* Notification Center Button */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowPeriodMenu(false);
              setShowCurrencyMenu(false);
              setShowUserMenu(false);
            }}
            className="relative w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-mizania-coralRed text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Drawer Popover */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C32] shadow-2xl z-50 overflow-hidden"
              >
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      Notifications
                    </span>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-mizania-electricBlue/20 text-mizania-electricBlue dark:text-mizania-cyan">
                        {unreadCount} nouvelles
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-semibold text-mizania-cyan hover:underline flex items-center gap-1"
                    >
                      <CheckCheck size={13} /> Tout marquer lu
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
                  {notifications.length === 0 ? (
                    <p className="p-6 text-center text-xs text-slate-400">
                      Aucune notification pour le moment.
                    </p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => markNotificationRead(notif.id)}
                        className={`p-3.5 transition-colors cursor-pointer ${
                          notif.isRead
                            ? 'bg-transparent opacity-75'
                            : 'bg-mizania-electricBlue/5 dark:bg-mizania-cyan/5 font-medium'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-slate-900 dark:text-white">
                            {notif.title}
                          </p>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              clearNotification(notif.id);
                            }}
                            className="text-slate-400 hover:text-mizania-coralRed"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                          {notif.message}
                        </p>
                        {notif.actionUrl && (
                          <Link
                            href={notif.actionUrl}
                            onClick={() => setShowNotifications(false)}
                            className="inline-flex items-center gap-1 text-[10px] text-mizania-electricBlue dark:text-mizania-cyan font-bold mt-2 hover:underline"
                          >
                            Voir les détails <ExternalLink size={10} />
                          </Link>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Profile Avatar & Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowPeriodMenu(false);
              setShowCurrencyMenu(false);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden bg-gradient-to-tr from-mizania-electricBlue to-mizania-cyan p-[1.5px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className="w-full h-full object-cover rounded-[7px]"
              />
            </div>
            <ChevronDown size={14} className="text-slate-400 hidden sm:block" />
          </button>

          <AnimatePresence>
            {showUserMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-3 w-56 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C32] shadow-2xl py-2 z-50"
              >
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {user.fullName}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                </div>

                <div className="py-1">
                  <Link
                    href="/settings"
                    onClick={() => setShowUserMenu(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  >
                    <User size={14} /> Profil & Préférences
                  </Link>
                  <Link
                    href="/ai-assistant"
                    onClick={() => setShowUserMenu(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-mizania-purple hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  >
                    <Sparkles size={14} /> Assistant IA
                  </Link>
                  <button
                    onClick={() => {
                      resetAllData();
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-left"
                  >
                    <RefreshCcw size={14} /> Réinitialiser données démo
                  </button>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
                  <Link
                    href="/login"
                    onClick={() => setShowUserMenu(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-mizania-coralRed hover:bg-red-50 dark:hover:bg-red-950/20"
                  >
                    <LogOut size={14} /> Déconnexion
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
