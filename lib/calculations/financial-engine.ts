import {
  Account,
  Transaction,
  MonthlyBudget,
  SavingsGoal,
  InvestmentAsset,
  LoanDebt,
  FinancialSummary,
  Currency,
} from '@/types';

export type { Currency };

// Standard conversion rates to MAD baseline
export const EXCHANGE_RATES: Record<Currency, number> = {
  MAD: 1.0,
  EUR: 10.85,
  USD: 10.05,
  GBP: 12.75,
};

export function convertAmount(amount: number, from: Currency, to: Currency): number {
  if (from === to) return amount;
  const inMAD = amount * EXCHANGE_RATES[from];
  return inMAD / EXCHANGE_RATES[to];
}

export function formatCurrency(
  amount: number,
  currency: Currency = 'MAD',
  showSymbol: boolean = true
): string {
  const rounded = Math.round(amount * 100) / 100;
  const formatted = new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(rounded);

  if (!showSymbol) return formatted;

  switch (currency) {
    case 'MAD':
      return `${formatted} MAD`;
    case 'EUR':
      return `${formatted} €`;
    case 'USD':
      return `$${formatted}`;
    case 'GBP':
      return `£${formatted}`;
    default:
      return `${formatted} ${currency}`;
  }
}

/**
 * Calculates total available balance across liquid accounts (checking, cash, savings)
 * Internal transfers do NOT artificially modify net wealth.
 */
export function calculateAvailableBalance(accounts: Account[]): number {
  return accounts
    .filter((acc) => acc.isActive && acc.type !== 'credit_card')
    .reduce((sum, acc) => sum + acc.currentBalance, 0);
}

/**
 * Calculates total income for a given transaction list.
 * Internal transfers are strictly excluded.
 */
export function calculateTotalIncome(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * Calculates total expenses for a given transaction list.
 * Internal transfers are strictly excluded.
 */
export function calculateTotalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * Calculates Remaining Budget
 */
export function calculateRemainingBudget(budget: MonthlyBudget, totalSpent: number): number {
  return Math.max(0, budget.totalLimit - totalSpent);
}

/**
 * Calculates Savings Goal Progress percentage (0 - 100)
 */
export function calculateSavingsProgress(current: number, target: number): number {
  if (target <= 0) return 0;
  const percent = (current / target) * 100;
  return Math.min(100, Math.max(0, Math.round(percent * 10) / 10));
}

/**
 * Calculates Total Remaining Debt from active loans
 */
export function calculateRemainingDebt(loans: LoanDebt[]): number {
  return loans.reduce((sum, loan) => sum + loan.remainingPrincipal, 0);
}

/**
 * Calculates Investment Portfolio Valuation, Invested Capital, and Gain/Loss
 */
export function calculateInvestmentSummary(investments: InvestmentAsset[]) {
  let investedCapital = 0;
  let currentValuation = 0;

  for (const asset of investments) {
    const cost = asset.quantity * asset.unitCost;
    const value = asset.quantity * asset.currentPrice;
    investedCapital += cost;
    currentValuation += value;
  }

  const gainLoss = currentValuation - investedCapital;
  const gainLossPercent = investedCapital > 0 ? (gainLoss / investedCapital) * 100 : 0;

  return {
    investedCapital,
    currentValuation,
    gainLoss,
    gainLossPercent: Math.round(gainLossPercent * 100) / 100,
  };
}

/**
 * Net Worth = Total Assets - Total Liabilities
 * Assets = Accounts balances + Investments (Stocks, Gold, Crypto) + Real Estate value
 * Liabilities = Remaining Loans & Debts + Credit card balances
 */
export function calculateNetWorth(
  accounts: Account[],
  investments: InvestmentAsset[],
  loans: LoanDebt[]
): {
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  assetBreakdown: {
    liquidAccounts: number;
    stocks: number;
    gold: number;
    realEstate: number;
    cryptoAndOther: number;
  };
} {
  const liquidAccounts = accounts
    .filter((a) => a.isActive && a.type !== 'credit_card')
    .reduce((sum, a) => sum + Math.max(0, a.currentBalance), 0);

  let stocks = 0;
  let gold = 0;
  let realEstate = 0;
  let cryptoAndOther = 0;

  for (const asset of investments) {
    const val = asset.quantity * asset.currentPrice;
    if (asset.assetType === 'stock') stocks += val;
    else if (asset.assetType === 'gold') gold += val;
    else if (asset.assetType === 'real_estate') realEstate += val;
    else cryptoAndOther += val;
  }

  const totalAssets = liquidAccounts + stocks + gold + realEstate + cryptoAndOther;

  const totalLoans = loans.reduce((sum, l) => sum + l.remainingPrincipal, 0);
  const creditCardDebts = accounts
    .filter((a) => a.type === 'credit_card' && a.currentBalance < 0)
    .reduce((sum, a) => sum + Math.abs(a.currentBalance), 0);

  const totalLiabilities = totalLoans + creditCardDebts;
  const netWorth = totalAssets - totalLiabilities;

  return {
    totalAssets,
    totalLiabilities,
    netWorth,
    assetBreakdown: {
      liquidAccounts,
      stocks,
      gold,
      realEstate,
      cryptoAndOther,
    },
  };
}

/**
 * Generates Full Financial Summary
 */
export function generateFinancialSummary(
  accounts: Account[],
  transactions: Transaction[],
  budget: MonthlyBudget,
  savingsGoals: SavingsGoal[],
  investments: InvestmentAsset[],
  loans: LoanDebt[]
): FinancialSummary {
  const availableBalance = calculateAvailableBalance(accounts);
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  const totalSavings = savingsGoals.reduce((sum, g) => sum + g.currentAmount, 0);
  const { currentValuation } = calculateInvestmentSummary(investments);
  const totalDebt = calculateRemainingDebt(loans);
  const { netWorth } = calculateNetWorth(accounts, investments, loans);

  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;
  const budgetUtilization = budget.totalLimit > 0 ? (totalExpenses / budget.totalLimit) * 100 : 0;

  return {
    availableBalance,
    totalIncome,
    totalExpenses,
    totalSavings,
    totalInvestments: currentValuation,
    totalDebt,
    netWorth,
    savingsRate: Math.max(0, Math.round(savingsRate * 10) / 10),
    budgetUtilization: Math.round(budgetUtilization * 10) / 10,
    incomeVsExpenseDelta: totalIncome - totalExpenses,
  };
}

/**
 * SMART PURCHASE SIMULATOR
 * Evaluates whether a planned purchase can be safely afforded without breaking budget or emergency buffer
 */
export interface SmartPurchaseEvaluation {
  status: 'compatible' | 'reconsider' | 'high_risk';
  score: number; // 0 to 100
  title: string;
  verdict: string;
  details: {
    currentAvailable: number;
    postPurchaseAvailable: number;
    impactOnBudgetPercent: number;
    impactOnSavingsCapacity: string;
    advice: string[];
  };
}

export function evaluateSmartPurchase(
  price: number,
  category: string,
  availableBalance: number,
  monthlyRemainingBudget: number,
  monthlyIncome: number,
  monthlyExpenses: number
): SmartPurchaseEvaluation {
  const freeMonthlyCashflow = Math.max(0, monthlyIncome - monthlyExpenses);
  const postPurchaseAvailable = availableBalance - price;

  // Analysis ratios
  const priceToAvailable = price / Math.max(1, availableBalance);
  const priceToRemainingBudget = monthlyRemainingBudget > 0 ? price / monthlyRemainingBudget : 2.0;

  if (price > availableBalance) {
    return {
      status: 'high_risk',
      score: 15,
      title: 'Achat Risqué — Solde Insuffisant',
      verdict: 'Cet achat excède votre solde disponible actuel ou entraînerait un découvert immédiat.',
      details: {
        currentAvailable: availableBalance,
        postPurchaseAvailable,
        impactOnBudgetPercent: Math.round(priceToRemainingBudget * 100),
        impactOnSavingsCapacity: 'Nulle — risque d’endettement',
        advice: [
          'Évitez le découvert bancaire ou les crédits à la consommation à taux élevé.',
          'Créez un objectif d’épargne dédié pour différer l’achat de 2 à 3 mois.',
          'Vérifiez s’il existe des alternatives reconditionnées ou en promotion.',
        ],
      },
    };
  }

  if (priceToAvailable > 0.4 || (monthlyRemainingBudget > 0 && price > monthlyRemainingBudget)) {
    return {
      status: 'reconsider',
      score: 55,
      title: 'À Reconsidérer — Tension Budgétaire',
      verdict: 'Cet achat est techniquement possible mais il consommera une part importante de votre marge de sécurité mensuelle.',
      details: {
        currentAvailable: availableBalance,
        postPurchaseAvailable,
        impactOnBudgetPercent: Math.round(priceToRemainingBudget * 100),
        impactOnSavingsCapacity: 'Réduction temporaire de 40% à 70% de votre épargne mensuelle',
        advice: [
          'Assurez-vous de préserver au moins 3 mois de charges fixes de réserve.',
          'Considérez de reporter l’achat au début du mois suivant après encaissement du salaire.',
          'Si prioritaire, réduisez les dépenses variables de loisirs et shopping.',
        ],
      },
    };
  }

  return {
    status: 'compatible',
    score: 92,
    title: 'Achat Compatible & Responsable',
    verdict: 'Votre santé financière absorbe cet achat sans compromettre vos objectifs d’épargne ni votre budget.',
    details: {
      currentAvailable: availableBalance,
      postPurchaseAvailable,
      impactOnBudgetPercent: Math.round(priceToRemainingBudget * 100),
      impactOnSavingsCapacity: 'Impact minime — épargne préservée',
      advice: [
        'Votre trésorerie reste largement positive après la dépense.',
        'La transaction s’inscrit dans vos limites budgétaires normales.',
        'Paiement comptant recommandé par carte bancaire ou virement.',
      ],
    },
  };
}

/**
 * EXPENSE DETECTOR & ANOMALY ANALYSIS
 */
export interface ExpenseAnomaly {
  id: string;
  type: 'spike' | 'recurring_creep' | 'unusual_large';
  title: string;
  category: string;
  description: string;
  amount: number;
  severity: 'high' | 'medium' | 'low';
  recommendation: string;
}

export function detectExpenseAnomalies(
  transactions: Transaction[],
  categories: { id: string; name: string }[]
): ExpenseAnomaly[] {
  const anomalies: ExpenseAnomaly[] = [];
  const expenses = transactions.filter((t) => t.type === 'expense');

  // Check for unusually large transactions (> 4,000 MAD)
  const largeExpenses = expenses.filter((e) => e.amount >= 4000);
  for (const large of largeExpenses.slice(0, 3)) {
    const cat = categories.find((c) => c.id === large.categoryId)?.name || 'Général';
    anomalies.push({
      id: `large-${large.id}`,
      type: 'unusual_large',
      title: `Dépense majeure détectée : ${large.description}`,
      category: cat,
      description: `Montant unitaire élevé de ${formatCurrency(large.amount, large.currency)} constaté le ${large.date}.`,
      amount: large.amount,
      severity: 'medium',
      recommendation: 'Validez si cette dépense exceptionnelle est couverte par un amortissement ou un budget prévisionnel.',
    });
  }

  // Check category grouping
  const categoryTotals: Record<string, number> = {};
  for (const exp of expenses) {
    categoryTotals[exp.categoryId] = (categoryTotals[exp.categoryId] || 0) + exp.amount;
  }

  for (const [catId, total] of Object.entries(categoryTotals)) {
    if (total > 8000) {
      const catName = categories.find((c) => c.id === catId)?.name || 'Inconnue';
      anomalies.push({
        id: `cat-spike-${catId}`,
        type: 'spike',
        title: `Concentration élevée sur la catégorie ${catName}`,
        category: catName,
        description: `Le total cumulé atteint ${formatCurrency(total, 'MAD')}, représentant une part prépondérante du budget mensuel.`,
        amount: total,
        severity: 'high',
        recommendation: `Optimisez ou renégociez les postes de coûts dans "${catName}" pour rétablir l'équilibre budgétaire.`,
      });
    }
  }

  return anomalies;
}
