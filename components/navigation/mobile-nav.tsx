'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ArrowUpDown,
  PieChart,
  LineChart,
  Menu,
  X,
  Target,
  Coins,
  TrendingUp,
  Building2,
  CreditCard,
  Scale,
  Users,
  Calendar,
  Sparkles,
  SearchCode,
  Bot,
  Settings,
  FileSpreadsheet,
} from 'lucide-react';

export function MobileNav() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const mainTabs = [
    { title: 'Accueil', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Dépenses', href: '/expenses', icon: ArrowUpDown },
    { title: 'Budget', href: '/budget', icon: PieChart },
    { title: 'Patrimoine', href: '/net-worth', icon: LineChart },
  ];

  const extraLinks = [
    { title: 'Gestion Revenus', href: '/income' },
    { title: 'Salaires & Charges', href: '/salary-charges' },
    { title: 'Épargne & Comptes', href: '/savings' },
    { title: 'Défis d’Épargne', href: '/saving-challenges' },
    { title: 'Objectifs Personnels', href: '/goals' },
    { title: 'Investissements', href: '/investments' },
    { title: 'Investissement Or', href: '/gold' },
    { title: 'Portefeuille Bourse', href: '/stocks' },
    { title: 'Patrimoine Immobilier', href: '/real-estate' },
    { title: 'Crédits & Dettes', href: '/debts' },
    { title: 'Mode Famille', href: '/family' },
    { title: 'Calendrier Financier', href: '/calendar' },
    { title: 'Rapports & Bilans', href: '/reports' },
    { title: 'Prévisions Financières', href: '/forecast' },
    { title: 'Smart Purchase', href: '/smart-purchase' },
    { title: 'Détecteur de Dépenses', href: '/expense-detector' },
    { title: 'Assistant IA', href: '/ai-assistant' },
    { title: 'Paramètres', href: '/settings' },
  ];

  return (
    <>
      {/* Bottom Sticky Tab Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-around shadow-lg">
        {mainTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-1 text-[11px] font-semibold py-1 px-3 rounded-xl transition-colors ${
                isActive
                  ? 'text-mizania-electricBlue dark:text-mizania-cyan'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span>{tab.title}</span>
            </Link>
          );
        })}

        {/* More Drawer Trigger */}
        <button
          onClick={() => setDrawerOpen(true)}
          className="flex flex-col items-center gap-1 text-[11px] font-semibold py-1 px-3 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
        >
          <Menu size={20} />
          <span>Menu</span>
        </button>
      </nav>

      {/* Full Screen Menu Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden flex justify-end"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="w-4/5 max-w-sm h-full bg-white dark:bg-[#0B1120] border-l border-slate-200 dark:border-slate-800 p-6 overflow-y-auto flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-mizania-electricBlue to-mizania-cyan p-0.5">
                    <div className="w-full h-full bg-[#0B1120] rounded-[6px] flex items-center justify-center font-bold text-white text-sm">
                      M
                    </div>
                  </div>
                  <span className="font-black text-slate-900 dark:text-white">MIZANIA</span>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="py-4 space-y-1 flex-1">
                {extraLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? 'bg-mizania-electricBlue/10 text-mizania-cyan font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
