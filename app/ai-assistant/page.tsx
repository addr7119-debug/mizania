'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Sparkles, User, RefreshCcw } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { useFinancial } from '@/lib/context/financial-context';
import { formatCurrency } from '@/lib/calculations/financial-engine';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export default function AIAssistantPage() {
  const { user, summary, budget, savingsGoals, currency, transactions } = useFinancial();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: `Bonjour ${user.fullName.split(' ')[0]} ! Je suis votre Assistant Financier Intelligent MIZANIA. J'ai accès à vos comptes en temps réel. Comment puis-je vous aider aujourd'hui ?`,
      timestamp: '10:00',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts = [
    'Combien ai-je dépensé ce mois-ci ?',
    'Quel est mon plus gros poste de dépenses ?',
    'Suis-je en bonne voie pour mon épargne ?',
    'Quelle est la valeur de mon patrimoine net ?',
  ];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Context-aware dynamic responses
    setTimeout(() => {
      let reply = '';
      const q = text.toLowerCase();

      if (q.includes('dépens') || q.includes('depens')) {
        reply = `Ce mois-ci, vous avez dépensé un total de ${formatCurrency(
          summary.totalExpenses,
          currency
        )} sur un budget alloué de ${formatCurrency(
          budget.totalLimit,
          currency
        )}. Votre taux d'utilisation budgétaire est de ${summary.budgetUtilization}%. Il vous reste ${formatCurrency(
          Math.max(0, budget.totalLimit - summary.totalExpenses),
          currency
        )} de marge.`;
      } else if (q.includes('gros') || q.includes('poste') || q.includes('catégorie')) {
        reply = `Votre poste de dépenses numéro 1 est le Logement & Loyer (7 200 MAD), suivi par l'Alimentation & Courses (4 700 MAD) et le Shopping (1 800 MAD). Le logement représente à lui seul ~42% de vos décaissements du mois.`;
      } else if (q.includes('épargn') || q.includes('epargn') || q.includes('objectif')) {
        const topGoal = savingsGoals[0];
        reply = `Votre taux d'épargne ce mois atteint ${summary.savingsRate}%, ce qui est excellent. Concernant votre ${topGoal?.name || 'Fonds d’urgence'}, vous avez déjà réuni ${formatCurrency(topGoal?.currentAmount || 0, currency)} sur un objectif de ${formatCurrency(topGoal?.targetAmount || 0, currency)}, soit ${Math.round(((topGoal?.currentAmount || 0) / (topGoal?.targetAmount || 1)) * 100)}% de progression !`;
      } else if (q.includes('patrimoine') || q.includes('net worth') || q.includes('valeur')) {
        reply = `Votre Patrimoine Net (Net Worth) s'élève à ${formatCurrency(
          summary.netWorth,
          currency
        )}. Il se compose de vos avoirs bancaires, de votre bien immobilier à Casablanca, de 75g d'or pur 24k et de vos actions en bourse, déduction faite de vos emprunts résiduels.`;
      } else {
        reply = `D'après vos flux récents, votre solde liquide disponible est de ${formatCurrency(
          summary.availableBalance,
          currency
        )} et votre trésorerie nette est positive de ${formatCurrency(
          summary.incomeVsExpenseDelta,
          currency
        )}. Vos finances sont bien équilibrées. Souhaitez-vous des détails sur un poste précis ?`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'assistant',
          text: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 650);
  };

  return (
    <DashboardShell>
      <div className="h-[calc(100vh-140px)] flex flex-col rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-mizania-darkCard shadow-sm overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-mizania-purple to-indigo-600 text-white flex items-center justify-center shadow-lg">
              <Bot size={22} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                MIZANIA AI Financial Assistant
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-mizania-cyan/20 text-mizania-cyan">
                  Connecté
                </span>
              </h2>
              <p className="text-[11px] text-slate-400">
                Analyse contextuelle temps réel de vos données financières
              </p>
            </div>
          </div>
        </div>

        {/* Message History */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 max-w-2xl ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                  msg.sender === 'user'
                    ? 'bg-mizania-electricBlue text-white'
                    : 'bg-mizania-purple/20 text-mizania-purple'
                }`}
              >
                {msg.sender === 'user' ? <User size={15} /> : <Bot size={15} />}
              </div>

              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-mizania-electricBlue text-white rounded-tr-none'
                    : 'bg-slate-100 dark:bg-slate-900/80 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-800'
                }`}
              >
                {msg.text}
                <div
                  className={`text-[9px] mt-1.5 text-right ${
                    msg.sender === 'user' ? 'text-white/70' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Bot size={16} className="text-mizania-purple animate-bounce" />
              <span>L’assistant analyse vos données...</span>
            </div>
          )}
        </div>

        {/* Quick Prompts */}
        <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/20 flex gap-2 overflow-x-auto scrollbar-none">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSendMessage(prompt)}
              className="px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-mizania-cyan whitespace-nowrap transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-white dark:bg-mizania-darkCard"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Posez une question sur votre budget, vos dépenses, votre épargne..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-mizania-cyan"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-2.5 rounded-xl bg-gradient-to-r from-mizania-purple to-mizania-cyan text-white hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </DashboardShell>
  );
}
