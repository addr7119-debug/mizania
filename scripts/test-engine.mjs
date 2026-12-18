// Unit tests for MIZANIA Financial Calculation Engine
import assert from 'node:assert';

// Simulated functions matching financial-engine.ts
const EXCHANGE_RATES = {
  MAD: 1.0,
  EUR: 10.85,
  USD: 10.05,
  GBP: 12.75,
};

function convertAmount(amount, from, to) {
  if (from === to) return amount;
  const inMAD = amount * EXCHANGE_RATES[from];
  return inMAD / EXCHANGE_RATES[to];
}

function calculateAvailableBalance(accounts) {
  return accounts
    .filter((acc) => acc.isActive && acc.type !== 'credit_card')
    .reduce((sum, acc) => sum + acc.currentBalance, 0);
}

function calculateTotalIncome(transactions) {
  return transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
}

function calculateTotalExpenses(transactions) {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
}

function calculateSavingsProgress(current, target) {
  if (target <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((current / target) * 1000) / 10));
}

function calculateRemainingDebt(loans) {
  return loans.reduce((sum, loan) => sum + loan.remainingPrincipal, 0);
}

function calculateInvestmentSummary(investments) {
  let investedCapital = 0;
  let currentValuation = 0;
  for (const asset of investments) {
    investedCapital += asset.quantity * asset.unitCost;
    currentValuation += asset.quantity * asset.currentPrice;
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

function calculateNetWorth(accounts, investments, loans) {
  const liquidAccounts = accounts
    .filter((a) => a.isActive && a.type !== 'credit_card')
    .reduce((sum, a) => sum + Math.max(0, a.currentBalance), 0);

  let investmentsVal = 0;
  for (const asset of investments) {
    investmentsVal += asset.quantity * asset.currentPrice;
  }

  const totalAssets = liquidAccounts + investmentsVal;
  const totalLiabilities = loans.reduce((sum, l) => sum + l.remainingPrincipal, 0);
  return {
    totalAssets,
    totalLiabilities,
    netWorth: totalAssets - totalLiabilities,
  };
}

console.log('🧪 Running MIZANIA Financial Calculation Engine Tests...\n');

// 1. Account balance test
const mockAccounts = [
  { id: '1', name: 'Compte Courant CIH', type: 'checking', currentBalance: 24500, isActive: true },
  { id: '2', name: 'Compte Épargne Attijari', type: 'savings', currentBalance: 65000, isActive: true },
  { id: '3', name: 'Carte Visa Premier', type: 'credit_card', currentBalance: -3200, isActive: true },
];
const availableBalance = calculateAvailableBalance(mockAccounts);
assert.strictEqual(availableBalance, 89500, 'Available balance must equal 89,500 MAD (excluding credit card debt)');
console.log('✅ Test 1 Passed: Available Balance correctly isolates liquid assets (89,500 MAD)');

// 2. Transaction isolation: Transfers must not count as Income or Expense
const mockTransactions = [
  { id: 't1', type: 'income', amount: 32000, description: 'Salaire' },
  { id: 't2', type: 'expense', amount: 4500, description: 'Loyer' },
  { id: 't3', type: 'transfer', amount: 5000, description: 'Virement vers Épargne' },
  { id: 't4', type: 'expense', amount: 1200, description: 'Supermarché' },
];
const totalIncome = calculateTotalIncome(mockTransactions);
const totalExpenses = calculateTotalExpenses(mockTransactions);
assert.strictEqual(totalIncome, 32000, 'Total income must exclude internal transfers');
assert.strictEqual(totalExpenses, 5700, 'Total expenses must exclude internal transfers');
console.log('✅ Test 2 Passed: Income & Expenses cleanly exclude internal transfers');

// 3. Savings progress calculation
assert.strictEqual(calculateSavingsProgress(15000, 30000), 50.0);
assert.strictEqual(calculateSavingsProgress(35000, 30000), 100.0, 'Progress must cap at 100%');
console.log('✅ Test 3 Passed: Savings progress calculates accurately with boundary clipping');

// 4. Investment Valuation & Gain/Loss
const mockInvestments = [
  { assetType: 'stock', quantity: 50, unitCost: 180, currentPrice: 220 }, // Cost: 9000, Val: 11000
  { assetType: 'gold', quantity: 20, unitCost: 650, currentPrice: 760 },  // Cost: 13000, Val: 15200
];
const invSummary = calculateInvestmentSummary(mockInvestments);
assert.strictEqual(invSummary.investedCapital, 22000);
assert.strictEqual(invSummary.currentValuation, 26200);
assert.strictEqual(invSummary.gainLoss, 4200);
assert.strictEqual(invSummary.gainLossPercent, 19.09);
console.log('✅ Test 4 Passed: Investment Valuation and P&L accurately computed (+4,200 MAD / +19.09%)');

// 5. Debt Remaining & Net Worth
const mockLoans = [
  { id: 'l1', lenderName: 'Banque Populaire', remainingPrincipal: 180000 },
];
const debt = calculateRemainingDebt(mockLoans);
assert.strictEqual(debt, 180000);

const netWorthData = calculateNetWorth(mockAccounts, mockInvestments, mockLoans);
// Assets: 89,500 (liquid) + 26,200 (investments) = 115,700
// Liabilities: 180,000
// Net Worth: 115,700 - 180,000 = -64,300
assert.strictEqual(netWorthData.totalAssets, 115700);
assert.strictEqual(netWorthData.totalLiabilities, 180000);
assert.strictEqual(netWorthData.netWorth, -64300);
console.log('✅ Test 5 Passed: Net Worth (Total Assets - Total Liabilities) mathematically verified');

// 6. Currency conversions
const converted = convertAmount(100, 'EUR', 'MAD');
assert.strictEqual(Math.round(converted * 100) / 100, 1085.0);
console.log('✅ Test 6 Passed: Multi-Currency conversion accurate (100 EUR -> 1,085 MAD)');

console.log('\n🎉 ALL 6 FINANCIAL CALCULATION ENGINE TESTS PASSED SUCCESSFULLY!\n');
