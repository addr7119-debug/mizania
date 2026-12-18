'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  PieChart,
  Coins,
  Bot,
  Users,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { PageLoader } from '@/components/animations/page-loader';
import { LineReveal, WordReveal } from '@/components/animations/text-reveal';
import { SpringCard } from '@/components/animations/spring-card';
import { CountUp } from '@/components/animations/count-up';

export default function LandingPage() {
  const [loaderComplete, setLoaderComplete] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0B1120] text-white selection:bg-mizania-cyan selection:text-black overflow-x-hidden">
      {/* Full-screen Lumora Page Loader */}
      <PageLoader onComplete={() => setLoaderComplete(true)} />

      {/* Ambient Thermal Background Orbs */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-gradient-radial from-mizania-electricBlue/20 via-mizania-cyan/10 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-10 right-10 w-[500px] h-[500px] bg-gradient-radial from-mizania-purple/20 via-pink-600/10 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed top-1/2 left-10 w-[400px] h-[400px] bg-gradient-radial from-mizania-emerald/15 to-transparent rounded-full blur-[100px] pointer-events-none" />

      {/* Navigation Header */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#101C3A] via-mizania-electricBlue to-mizania-cyan p-[2px] shadow-thermal-glow">
            <div className="w-full h-full bg-[#0B1120] rounded-[10px] flex items-center justify-center">
              <span className="font-black text-xl bg-gradient-to-r from-mizania-cyan to-mizania-electricBlue bg-clip-text text-transparent">
                M
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-wider text-white">MIZANIA</span>
            <span className="text-[9px] font-bold tracking-widest text-mizania-cyan uppercase">
              Smart Money Manager
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#features" className="hover:text-mizania-cyan transition-colors">
            Fonctionnalités
          </a>
          <a href="#thermal" className="hover:text-mizania-cyan transition-colors">
            Thermal Design
          </a>
          <a href="#intelligence" className="hover:text-mizania-cyan transition-colors">
            Intelligence IA
          </a>
          <a href="#security" className="hover:text-mizania-cyan transition-colors">
            Sécurité RLS
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition-colors"
          >
            Connexion
          </Link>
          <Link
            href="/dashboard"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white text-xs font-bold shadow-thermal-glow hover:opacity-95 transition-all flex items-center gap-1.5"
          >
            <span>Lancer la Démo</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-24 lg:pt-20">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={loaderComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-mizania-cyan/30 bg-mizania-cyan/10 text-mizania-cyan text-xs font-semibold mb-6 shadow-sm"
          >
            <Sparkles size={14} />
            <span>Thermal Gradients × Lumora-Inspired Motion Design</span>
          </motion.div>

          {/* Main Title with Line Reveal */}
          <LineReveal delay={0.2} className="mb-6">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-white">
              Your Money. Your Goals.{' '}
              <span className="bg-gradient-to-r from-[#22C7D8] via-[#367BFF] to-[#8B5CF6] bg-clip-text text-transparent">
                One Intelligent Platform.
              </span>
            </h1>
          </LineReveal>

          {/* Subtitle with Word Reveal */}
          <div className="max-w-2xl mb-10 text-slate-300 text-base sm:text-lg leading-relaxed">
            <WordReveal
              text="Take control of your finances with one connected platform designed to help you track spending, manage budgets, grow savings and understand your financial future."
              delay={0.4}
              staggerMs={25}
            />
          </div>

          {/* Hero CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={loaderComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/dashboard"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-mizania-electricBlue via-mizania-cyan to-mizania-purple text-white font-bold text-sm shadow-thermal-glow hover:scale-105 transition-all flex items-center gap-2 group"
            >
              <span>Accéder au Dashboard</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="/register"
              className="px-7 py-4 rounded-2xl border border-slate-700 hover:border-slate-500 bg-slate-900/60 text-slate-200 font-semibold text-sm hover:text-white transition-all backdrop-blur-md"
            >
              Créer un Compte
            </Link>
          </motion.div>
        </div>

        {/* Floating Financial Cards — Interactive Hero Visual */}
        <div className="relative mt-8 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Available Balance */}
            <SpringCard glow="cyan" className="p-6 bg-[#111C32]/90 backdrop-blur-xl border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Solde Disponible
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-mizania-cyan/20 text-mizania-cyan">
                  +12.4% ce mois
                </span>
              </div>
              <div className="text-3xl font-extrabold text-white mb-2 font-mono">
                <CountUp value={158250} currency="MAD" />
              </div>
              <p className="text-[11px] text-slate-400">
                Agrégé sur 4 comptes actifs (CIH, Attijari, Coffre-fort)
              </p>
              <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan w-4/5 rounded-full" />
              </div>
            </SpringCard>

            {/* Card 2: Savings Goal */}
            <SpringCard glow="emerald" className="p-6 bg-[#111C32]/90 backdrop-blur-xl border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Fonds d’Urgence
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-mizania-emerald/20 text-mizania-emerald">
                  80% Atteint
                </span>
              </div>
              <div className="text-3xl font-extrabold text-white mb-2 font-mono">
                <CountUp value={72000} currency="MAD" />
              </div>
              <p className="text-[11px] text-slate-400">
                Objectif : 90 000 MAD (Échéance Avril 2027)
              </p>
              <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-600 to-mizania-emerald w-4/5 rounded-full" />
              </div>
            </SpringCard>

            {/* Card 3: Wealth Valuation */}
            <SpringCard glow="purple" className="p-6 bg-[#111C32]/90 backdrop-blur-xl border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Patrimoine Net (Net Worth)
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-mizania-purple/20 text-mizania-purple">
                  Actifs &gt; Dettes
                </span>
              </div>
              <div className="text-3xl font-extrabold text-white mb-2 font-mono">
                <CountUp value={926450} currency="MAD" />
              </div>
              <p className="text-[11px] text-slate-400">
                Immobilier Casablanca, Or 24k, Bourse IAM & Attijari
              </p>
              <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-mizania-electricBlue to-mizania-purple w-[88%] rounded-full" />
              </div>
            </SpringCard>
          </div>
        </div>
      </section>

      {/* Section: The 5 Thermal Gradients */}
      <section id="thermal" className="py-20 border-t border-slate-800/80 relative z-10 bg-[#0B1120]/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              L’Identité Visuelle{' '}
              <span className="bg-gradient-to-r from-mizania-cyan to-mizania-electricBlue bg-clip-text text-transparent">
                Thermal Gradients
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Une visualisation thermique précise pour interpréter instantanément vos flux, la chaleur de vos dépenses et la croissance de vos investissements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="p-5 rounded-2xl bg-gradient-to-b from-[#101C3A] to-[#172554] border border-slate-700/60 flex flex-col justify-between h-48">
              <span className="text-[11px] font-bold text-mizania-cyan tracking-wider uppercase">01 • Financial Energy</span>
              <div>
                <p className="text-base font-bold text-white mb-1">Deep Navy → Cyan</p>
                <p className="text-xs text-slate-400">Solde disponible & Revenus</p>
              </div>
              <div className="h-2 rounded-full bg-gradient-to-r from-[#101C3A] via-[#367BFF] to-[#22C7D8]" />
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-b from-[#064E3B]/80 to-[#111C32] border border-slate-700/60 flex flex-col justify-between h-48">
              <span className="text-[11px] font-bold text-mizania-emerald tracking-wider uppercase">02 • Savings Growth</span>
              <div>
                <p className="text-base font-bold text-white mb-1">Deep Green → Turquoise</p>
                <p className="text-xs text-slate-400">Épargne & Rendements</p>
              </div>
              <div className="h-2 rounded-full bg-gradient-to-r from-[#064E3B] via-[#16A36A] to-[#22C7B8]" />
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-b from-orange-950/60 to-[#111C32] border border-slate-700/60 flex flex-col justify-between h-48">
              <span className="text-[11px] font-bold text-mizania-orange tracking-wider uppercase">03 • Spending Heat</span>
              <div>
                <p className="text-base font-bold text-white mb-1">Yellow → Coral Red</p>
                <p className="text-xs text-slate-400">Charges & Consommation</p>
              </div>
              <div className="h-2 rounded-full bg-gradient-to-r from-[#F5C451] via-[#F28C45] to-[#F16C6C]" />
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-b from-indigo-950/60 to-[#111C32] border border-slate-700/60 flex flex-col justify-between h-48">
              <span className="text-[11px] font-bold text-mizania-purple tracking-wider uppercase">04 • Investment Intel</span>
              <div>
                <p className="text-base font-bold text-white mb-1">Blue → Purple</p>
                <p className="text-xs text-slate-400">Bourse, Or & Actifs</p>
              </div>
              <div className="h-2 rounded-full bg-gradient-to-r from-[#367BFF] via-[#6366F1] to-[#8B5CF6]" />
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-b from-purple-950/60 to-[#111C32] border border-slate-700/60 flex flex-col justify-between h-48">
              <span className="text-[11px] font-bold text-pink-400 tracking-wider uppercase">05 • Premium Thermal</span>
              <div>
                <p className="text-base font-bold text-white mb-1">Midnight → Coral</p>
                <p className="text-xs text-slate-400">Synthèse & Cartes Clés</p>
              </div>
              <div className="h-2 rounded-full bg-gradient-to-r from-[#172554] via-[#7C3AED] to-[#F43F5E]" />
            </div>
          </div>
        </div>
      </section>

      {/* Section: Features Grid */}
      <section id="features" className="py-20 border-t border-slate-800/80 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              L’Écosystème Financier le Plus Complet
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Tout ce dont vous avez besoin pour piloter votre argent, de vos dépenses quotidiennes à vos actifs patrimoniaux complexes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#111C32]/80 border border-slate-800 hover:border-mizania-electricBlue/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-mizania-electricBlue/20 text-mizania-cyan flex items-center justify-center mb-4">
                <PieChart size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Budgets Thermiques & Alertes</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Suivez vos limites budgétaires par catégorie en temps réel. Recevez des notifications progressives dès 80% de consommation.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111C32]/80 border border-slate-800 hover:border-mizania-cyan/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-mizania-cyan/20 text-mizania-cyan flex items-center justify-center mb-4">
                <Coins size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Or, Bourse & Immobilier</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Suivez vos lingots 24k au gramme près, votre portefeuille d’actions (BVC / Wall Street) et la rentabilité locative de vos biens.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111C32]/80 border border-slate-800 hover:border-mizania-purple/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-mizania-purple/20 text-mizania-purple flex items-center justify-center mb-4">
                <Bot size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Assistant IA & Smart Purchase</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Simulez vos achats avant de dépenser : l’IA évalue l’impact sur votre épargne et analyse les anomalies de coûts cachés.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111C32]/80 border border-slate-800 hover:border-mizania-emerald/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-mizania-emerald/20 text-mizania-emerald flex items-center justify-center mb-4">
                <Users size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Mode Famille & Rôles</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Gérez les budgets communs avec votre conjoint ou vos enfants grâce aux permissions Owner, Admin, Member et Viewer.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111C32]/80 border border-slate-800 hover:border-mizania-orange/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-mizania-orange/20 text-mizania-orange flex items-center justify-center mb-4">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Prévisions à 3, 6 et 12 Mois</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Projetez votre trésorerie future en tenant compte de vos salaires, charges récurrentes et rendements d’investissements.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111C32]/80 border border-slate-800 hover:border-mizania-cyan/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-mizania-cyan/20 text-mizania-cyan flex items-center justify-center mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Sécurité RLS & Isolation Stricte</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Vos données bancaires ne sont jamais partagées. Architecture Supabase PostgreSQL avec Row Level Security impénétrable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <footer className="border-t border-slate-800/80 py-16 bg-[#080D1A] relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
            Prêt à reprendre le contrôle de votre argent ?
          </h3>
          <p className="text-slate-400 text-sm max-w-xl mx-auto mb-8">
            Rejoignez l’expérience FinTech Premium MIZANIA dès aujourd’hui avec notre démonstration interactive complète.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-mizania-electricBlue to-mizania-cyan text-white font-bold text-sm shadow-thermal-glow hover:opacity-95 transition-opacity"
          >
            <span>Démarrer Maintenant</span>
            <ArrowRight size={16} />
          </Link>
          <div className="mt-12 text-xs text-slate-500">
            © 2026 MIZANIA — Your Smart Money Manager. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
