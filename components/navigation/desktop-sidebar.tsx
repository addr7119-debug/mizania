'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ArrowDownLeft,
  CalendarCheck,
  ArrowUpRight,
  PieChart,
  PiggyBank,
  Flame,
  Target,
  LineChart,
  Coins,
  TrendingUp,
  Building2,
  CreditCard,
  Scale,
  Users,
  Calendar,
  Bell,
  FileSpreadsheet,
  Compass,
  Sparkles,
  SearchCode,
  Bot,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: 'OVERVIEW',
    items: [
      { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'TRANSACTIONS',
    items: [
      { title: 'Gestion Revenus', href: '/income', icon: ArrowDownLeft },
      { title: 'Salaires & Charges', href: '/salary-charges', icon: CalendarCheck },
      { title: 'Gestion Dépenses', href: '/expenses', icon: ArrowUpRight },
    ],
  },
  {
    title: 'FINANCIAL PLANNING',
    items: [
      { title: 'Planification Budget', href: '/budget', icon: PieChart },
      { title: 'Épargne & Comptes', href: '/savings', icon: PiggyBank },
      { title: 'Défis d’Épargne', href: '/saving-challenges', icon: Flame, badge: 'HOT', badgeColor: 'bg-mizania-orange' },
      { title: 'Objectifs Personnels', href: '/goals', icon: Target },
    ],
  },
  {
    title: 'WEALTH & PATRIMOINE',
    items: [
      { title: 'Investissements', href: '/investments', icon: LineChart },
      { title: 'Investissement Or', href: '/gold', icon: Coins, badge: '24k', badgeColor: 'bg-mizania-warmYellow text-black' },
      { title: 'Portefeuille Bourse', href: '/stocks', icon: TrendingUp },
      { title: 'Patrimoine Immobilier', href: '/real-estate', icon: Building2 },
      { title: 'Crédits & Dettes', href: '/debts', icon: CreditCard },
      { title: 'Valeur Nette (Net Worth)', href: '/net-worth', icon: Scale },
    ],
  },
  {
    title: 'PERSONAL',
    items: [
      { title: 'Mode Famille', href: '/family', icon: Users },
      { title: 'Calendrier Financier', href: '/calendar', icon: Calendar },
      { title: 'Centre Notifications', href: '/notifications', icon: Bell },
      { title: 'Rapports & Bilans', href: '/reports', icon: FileSpreadsheet },
      { title: 'Prévisions Financières', href: '/forecast', icon: Compass },
    ],
  },
  {
    title: 'INTELLIGENCE',
    items: [
      { title: 'Smart Purchase', href: '/smart-purchase', icon: Sparkles, badge: 'IA' },
      { title: 'Détecteur de Dépenses', href: '/expense-detector', icon: SearchCode },
      { title: 'Assistant IA Mizania', href: '/ai-assistant', icon: Bot, badge: 'PRO', badgeColor: 'bg-mizania-purple' },
    ],
  },
  {
    title: 'SYSTEM',
    items: [
      { title: 'Paramètres & Profil', href: '/settings', icon: Settings },
    ],
  },
];

export function DesktopSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`relative hidden lg:flex flex-col border-r border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B1120] transition-all duration-300 z-30 select-none ${
        collapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Brand Header */}
      <div className="h-20 flex items-center justify-between px-5 border-b border-slate-200 dark:border-slate-800/80">
        <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#101C3A] via-mizania-electricBlue to-mizania-cyan p-[2px] shadow-thermal-glow flex-shrink-0">
            <div className="w-full h-full bg-[#0B1120] rounded-[10px] flex items-center justify-center">
              <span className="font-extrabold text-lg bg-gradient-to-r from-mizania-cyan to-mizania-electricBlue bg-clip-text text-transparent">
                M
              </span>
            </div>
          </div>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              <span className="font-black text-lg tracking-wider text-slate-900 dark:text-white uppercase">
                MIZANIA
              </span>
              <span className="text-[9px] font-semibold tracking-widest text-mizania-cyan uppercase">
                Smart Money
              </span>
            </motion.div>
          )}
        </Link>

        {/* Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
          title={collapsed ? 'Agrandir le menu' : 'Réduire le menu'}
        >
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </div>

      {/* Nav Items Container */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-800">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title} className="space-y-1">
            {!collapsed && (
              <p className="px-3 text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                {section.title}
              </p>
            )}
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-mizania-electricBlue/15 via-mizania-cyan/10 to-transparent text-mizania-electricBlue dark:text-mizania-cyan font-semibold shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50'
                  }`}
                >
                  {/* Left Active Indicator Bar */}
                  {isActive && (
                    <motion.div
                      layoutId="activeSideBarIndicator"
                      className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-gradient-to-b from-mizania-electricBlue to-mizania-cyan shadow-thermal-glow"
                    />
                  )}

                  <Icon
                    size={19}
                    className={`flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isActive
                        ? 'text-mizania-electricBlue dark:text-mizania-cyan'
                        : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300'
                    }`}
                  />

                  {!collapsed && (
                    <span className="flex-1 truncate">{item.title}</span>
                  )}

                  {!collapsed && item.badge && (
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                        item.badgeColor || 'bg-mizania-electricBlue text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer Info Card */}
      {!collapsed && (
        <div className="p-3 m-3 rounded-2xl bg-gradient-to-br from-[#101C3A] to-[#172554] border border-slate-700/50 text-white">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-mizania-emerald animate-ping" />
            <span className="text-xs font-semibold text-mizania-cyan">Sécurité Renforcée</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Chiffrement bancaire AES-256 & isolation stricte Row Level Security (RLS).
          </p>
        </div>
      )}
    </aside>
  );
}
