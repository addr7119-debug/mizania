# MIZANIA — YOUR SMART MONEY MANAGER
### "Understand Your Money. Control Your Future."
#### Premium FinTech Experience — Thermal Gradients × Lumora-Inspired Motion Design

---

## 🌟 Overview

**MIZANIA** is a comprehensive, production-ready Full-Stack Personal Finance & Wealth Management web application designed for high standards of financial intelligence, visual refinement, and performance.

Combining an artistic identity built on **Thermal Gradients** (Financial Energy, Savings Growth, Spending Heat, Investment Intelligence, Premium Thermal) with a **Lumora-inspired motion engine** (interactive PageLoader, spring physics, line/word reveals, cursor thermal glow, and count-up KPI counters), MIZANIA delivers a smooth SaaS experience tailored to modern finance.

---

## 🚀 Key Functional Modules

1. **Animated PageLoader & Landing Page**
   - Fullscreen intro with 000 → 100 progress counter and easeInOutCubic curve.
   - Interactive hero with floating spring cards and ambient thermal orbs.
2. **Secure Authentication & Onboarding**
   - Login, Register, Forgot Password, and 1-Click Interactive Demo Mode.
   - User profile customization and preferred currency selector (default **MAD** with multi-currency conversion to EUR, USD, GBP).
3. **Main Shell & Navigation**
   - Collapsible desktop sidebar with Lucide iconography, spring active indicators, and grouped categories.
   - Responsive header with notification drawer, live search, currency switcher, and Light/Dark mode toggles.
   - Responsive mobile navigation bar.
4. **My Financial Overview (The Crown Jewel Dashboard)**
   - Grand available balance card in deep thermal gradient.
   - 4 dynamic KPI cards with smooth animated count-ups and variation metrics.
   - 10 interactive widgets: Income vs. Expenses flow, Expense categories donut, Budget progress bars, Savings goals, Recent transactions table, Upcoming payments, Wealth portfolio preview, and AI insights.
5. **Income Management**
   - Full CRUD, category tagging, recurring flags, search, filter, and CSV data export.
6. **Salary & Charges**
   - Fixed vs. variable recurring expenses, billing dates, and cashflow protection avoiding double counting with expense management.
7. **Expense Management**
   - Comprehensive cost tracking, category breakdowns, payment methods, search, and CSV export.
8. **Budget Planning**
   - Monthly limits, category envelopes, thermal progress bars, and overspending warnings (>80% warning, >100% alert).
9. **Savings Management & Saving Challenges**
   - Savings accounts (Checking, Savings, Gold Vault), target deadlines, and 30-day/weekly gamified savings challenges.
10. **Personal Goals**
    - High-ambition life projects with circular SVG progress rings and contribution tracking.
11. **Wealth Management (Investments, Gold, Stocks, Real Estate)**
    - **Gold Investment:** 24k physical gold bars tracked by weight (grams), spot prices, and appreciation charts.
    - **Stock Market:** Casablance Stock Exchange (BVC) & US equities tracking (IAM, Attijariwafa, Apple) with real-time P&L calculations.
    - **Real Estate:** Rental property yields, syndic charges, and net rental returns.
12. **Credits & Debts**
    - Loan management, interest rates, amortization progress, and monthly payment tracking.
13. **Net Worth (Valeur Nette du Patrimoine)**
    - Strict mathematical core: $\text{Net Worth} = \text{Total Assets} - \text{Total Liabilities}$.
14. **Family Mode (Mode Famille)**
    - Multi-user family groups with role-based permissions (Owner, Admin, Member, Viewer) and shared budgets.
15. **Financial Calendar**
    - Timeline view of salaries, bills, debt due dates, and reminders with one-click completion toggles.
16. **Notification Center**
    - Real-time alerts for budget thresholds, upcoming debits, and milestones with mark-as-read and filtering.
17. **Financial Reports & Statement Generator**
    - Print-ready certified financial reports and CSV export.
18. **Financial Forecast**
    - 3, 6, and 12-month projections based on recurring salaries and charges with standard, optimistic, and prudent scenario models.
19. **Smart Purchase Simulator**
    - Purchase viability engine assessing budget impact, free cashflow, and emergency reserves with clear verdicts ("Compatible", "À reconsidérer", "Risqué").
20. **Expense Detector & Anomaly Scanner**
    - Behavioral algorithm identifying unusual cost spikes and recurring creep based exclusively on real transaction data.
21. **AI Financial Assistant**
    - Interactive assistant with contextual awareness of user balances, budgets, top expense categories, and savings progress.
22. **Settings & Financial Profile**
    - Full profile configuration, currency switcher, instant Light/Dark mode, JSON backup export, and demo data reset.

---

## 🎨 Design System: Thermal Gradients

```css
:root {
  --deep-navy: #101C3A;
  --midnight-blue: #172554;
  --electric-blue: #367BFF;
  --cyan: #22C7D8;
  --turquoise: #22C7B8;
  --emerald: #16A36A;
  --warm-yellow: #F5C451;
  --orange: #F28C45;
  --coral-red: #F16C6C;
  --thermal-purple: #8B5CF6;
  --soft-background: #F5F7FC;
  --dark-background: #0B1120;
}
```

* **Gradient 01 — Financial Energy:** Deep Navy → Electric Blue → Cyan
* **Gradient 02 — Savings Growth:** Deep Green → Emerald → Turquoise
* **Gradient 03 — Spending Heat:** Warm Yellow → Orange → Coral Red
* **Gradient 04 — Investment Intelligence:** Electric Blue → Violet → Purple
* **Gradient 05 — Premium Thermal:** Midnight Blue → Purple → Magenta → Coral

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 App Router (React 18, TypeScript)
- **Styling:** Tailwind CSS with custom Thermal Glow utilities
- **Motion Engine:** Framer Motion (spring curves, line reveals, word reveals, page loader) & Lenis smooth scroll
- **Charts:** Recharts (AreaChart, BarChart, PieChart with responsive containers)
- **Icons:** Lucide React
- **Database & Architecture:** PostgreSQL with Row Level Security (RLS) schema (`database/schema.sql`)
- **Backend / Storage:** Supabase client with seamless local state fallback for instant out-of-the-box demo execution

---

## 💻 Installation & Quickstart

```bash
# 1. Clone repository & install dependencies
npm install

# 2. Run unit tests for the financial calculation engine
npm test

# 3. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Testing the Financial Engine

Run the built-in calculation engine tests:
```bash
npm test
```
Validates:
- Available liquid balance isolation (excluding credit card debt)
- Transaction transfer isolation (internal transfers do not create artificial income/expense)
- Savings progress calculation
- Investment valuation and capital gains / losses
- Net Worth formula ($\text{Assets} - \text{Liabilities}$)
- Multi-currency conversions

---

## 🔒 Security & Row Level Security (RLS)

The database schema in `database/schema.sql` enforces strict PostgreSQL Row Level Security (RLS) policies ensuring users can never view or mutate another account's financial assets.
