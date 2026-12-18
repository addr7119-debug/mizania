'use client';

import React, { useState } from 'react';
import { DesktopSidebar } from '@/components/navigation/desktop-sidebar';
import { AppHeader } from '@/components/navigation/app-header';
import { MobileNav } from '@/components/navigation/mobile-nav';
import { TransactionModal } from '@/components/modals/transaction-modal';
import { Plus } from 'lucide-react';

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Collapsible Sidebar */}
      <DesktopSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Sticky App Header */}
        <AppHeader />

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-8 scrollbar-thin">
          {children}
        </main>
      </div>

      {/* Floating Action Button for Rapid Transaction Logging */}
      <button
        onClick={() => setIsTxModalOpen(true)}
        className="fixed bottom-20 lg:bottom-8 right-6 z-30 p-3.5 rounded-2xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white shadow-thermal-glow hover:scale-105 active:scale-95 transition-all flex items-center gap-2 font-bold text-xs"
        title="Ajouter une transaction"
      >
        <Plus size={18} />
        <span className="hidden sm:inline">Transaction</span>
      </button>

      {/* Mobile Navigation */}
      <MobileNav />

      {/* Global Quick Transaction Modal */}
      <TransactionModal
        isOpen={isTxModalOpen}
        onClose={() => setIsTxModalOpen(false)}
      />
    </div>
  );
}
