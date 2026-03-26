// =============================================
// Fintrik Mock Data — Phase 1 (Static UI)
// =============================================

export interface Account {
  id: string;
  account_name: string;
  type: "savings" | "credit_card" | "investment" | "wallet";
  current_balance: number;
  bank_color: string;
  last_4: string;
}

export interface Transaction {
  id: string;
  account_id: string;
  amount: number;
  category: string;
  merchant: string;
  is_transfer: boolean;
  raw_text: string;
  created_at: string;
  type: "credit" | "debit";
  icon: string;
}

export interface Goal {
  id: string;
  goal_name: string;
  target_amount: number;
  current_amount: number;
  status: "active" | "completed" | "archived";
  emoji: string;
  color: string;
}

export interface AIInsight {
  id: string;
  message: string;
  type: "warning" | "tip" | "achievement";
  created_at: string;
}

export interface MonthlyTrend {
  month: string;
  assets: number;
  liabilities: number;
  netWorth: number;
}

// —— Accounts ——
export const accounts: Account[] = [
  {
    id: "acc-1",
    account_name: "HDFC Savings",
    type: "savings",
    current_balance: 284500.75,
    bank_color: "#004B87",
    last_4: "4521",
  },
  {
    id: "acc-2",
    account_name: "SBI Credit Card",
    type: "credit_card",
    current_balance: -42380.0,
    bank_color: "#1A4D8F",
    last_4: "9087",
  },
  {
    id: "acc-3",
    account_name: "Zerodha Investments",
    type: "investment",
    current_balance: 156200.0,
    bank_color: "#387ed1",
    last_4: "3340",
  },
  {
    id: "acc-4",
    account_name: "Paytm Wallet",
    type: "wallet",
    current_balance: 3200.5,
    bank_color: "#00B9F5",
    last_4: "7712",
  },
];

// —— Transactions ——
export const transactions: Transaction[] = [
  {
    id: "txn-1",
    account_id: "acc-1",
    amount: -549,
    category: "Food & Dining",
    merchant: "Zomato",
    is_transfer: false,
    raw_text: "Debited INR 549.00 from A/c XX4521 to Zomato UPI",
    created_at: "2026-03-26T14:30:00",
    type: "debit",
    icon: "🍕",
  },
  {
    id: "txn-2",
    account_id: "acc-1",
    amount: -1299,
    category: "Shopping",
    merchant: "Amazon",
    is_transfer: false,
    raw_text: "Debited INR 1299.00 from A/c XX4521 to Amazon Pay",
    created_at: "2026-03-26T11:15:00",
    type: "debit",
    icon: "🛒",
  },
  {
    id: "txn-3",
    account_id: "acc-1",
    amount: -15000,
    category: "Rent",
    merchant: "Landlord UPI",
    is_transfer: false,
    raw_text: "Debited INR 15000.00 from A/c XX4521 to UPI",
    created_at: "2026-03-25T09:00:00",
    type: "debit",
    icon: "🏠",
  },
  {
    id: "txn-4",
    account_id: "acc-2",
    amount: -899,
    category: "Food & Dining",
    merchant: "Swiggy",
    is_transfer: false,
    raw_text: "SBI CC XX9087 used at Swiggy for INR 899.00",
    created_at: "2026-03-25T20:45:00",
    type: "debit",
    icon: "🍔",
  },
  {
    id: "txn-5",
    account_id: "acc-1",
    amount: 75000,
    category: "Salary",
    merchant: "TechCorp Pvt Ltd",
    is_transfer: false,
    raw_text: "Credited INR 75000.00 to A/c XX4521 from NEFT TechCorp",
    created_at: "2026-03-24T10:00:00",
    type: "credit",
    icon: "💰",
  },
  {
    id: "txn-6",
    account_id: "acc-1",
    amount: -5000,
    category: "Internal Transfer",
    merchant: "Self Transfer → Zerodha",
    is_transfer: true,
    raw_text: "Debited INR 5000.00 from A/c XX4521 to XX3340",
    created_at: "2026-03-24T12:30:00",
    type: "debit",
    icon: "🔄",
  },
  {
    id: "txn-7",
    account_id: "acc-3",
    amount: 5000,
    category: "Internal Transfer",
    merchant: "Self Transfer ← HDFC",
    is_transfer: true,
    raw_text: "Credited INR 5000.00 to A/c XX3340 from XX4521",
    created_at: "2026-03-24T12:30:00",
    type: "credit",
    icon: "🔄",
  },
  {
    id: "txn-8",
    account_id: "acc-2",
    amount: -499,
    category: "Subscriptions",
    merchant: "Netflix",
    is_transfer: false,
    raw_text: "SBI CC XX9087 auto-debit Netflix INR 499.00",
    created_at: "2026-03-23T00:05:00",
    type: "debit",
    icon: "📺",
  },
  {
    id: "txn-9",
    account_id: "acc-1",
    amount: -2500,
    category: "Transport",
    merchant: "Uber",
    is_transfer: false,
    raw_text: "Debited INR 2500.00 from A/c XX4521 to Uber India",
    created_at: "2026-03-22T19:00:00",
    type: "debit",
    icon: "🚕",
  },
  {
    id: "txn-10",
    account_id: "acc-4",
    amount: -199,
    category: "Food & Dining",
    merchant: "Chai Point",
    is_transfer: false,
    raw_text: "Paytm Wallet debited INR 199.00 at Chai Point",
    created_at: "2026-03-22T08:30:00",
    type: "debit",
    icon: "☕",
  },
  {
    id: "txn-11",
    account_id: "acc-1",
    amount: -3200,
    category: "Health",
    merchant: "Apollo Pharmacy",
    is_transfer: false,
    raw_text: "Debited INR 3200.00 from A/c XX4521 to Apollo",
    created_at: "2026-03-21T15:00:00",
    type: "debit",
    icon: "💊",
  },
  {
    id: "txn-12",
    account_id: "acc-2",
    amount: -7999,
    category: "Shopping",
    merchant: "Flipkart",
    is_transfer: false,
    raw_text: "SBI CC XX9087 used at Flipkart for INR 7999.00",
    created_at: "2026-03-20T16:20:00",
    type: "debit",
    icon: "📦",
  },
];

// —— Goals ——
export const goals: Goal[] = [
  {
    id: "goal-1",
    goal_name: "New MacBook Pro",
    target_amount: 200000,
    current_amount: 90000,
    status: "active",
    emoji: "💻",
    color: "#6366f1",
  },
  {
    id: "goal-2",
    goal_name: "Emergency Fund",
    target_amount: 300000,
    current_amount: 216000,
    status: "active",
    emoji: "🛡️",
    color: "#10b981",
  },
  {
    id: "goal-3",
    goal_name: "Goa Trip",
    target_amount: 50000,
    current_amount: 50000,
    status: "completed",
    emoji: "🏖️",
    color: "#06b6d4",
  },
];

// —— AI Insights ——
export const aiInsights: AIInsight[] = [
  {
    id: "ai-1",
    message:
      "Your food delivery spend is ₹1,447 this week — 38% higher than your monthly average. Consider cooking at home twice more this week.",
    type: "warning",
    created_at: "2026-03-26T15:00:00",
  },
  {
    id: "ai-2",
    message:
      "Netflix auto-debited ₹499. Your subscription spending is ₹1,847/month across 4 services. Want me to identify unused ones?",
    type: "tip",
    created_at: "2026-03-25T10:00:00",
  },
  {
    id: "ai-3",
    message:
      "🎉 Emergency Fund is now 72% complete! At your current pace, you'll reach your goal by August 2026.",
    type: "achievement",
    created_at: "2026-03-24T08:00:00",
  },
];

// —— Monthly Trend (for Net Worth Chart) ——
export const monthlyTrend: MonthlyTrend[] = [
  { month: "Oct", assets: 350000, liabilities: 55000, netWorth: 295000 },
  { month: "Nov", assets: 365000, liabilities: 48000, netWorth: 317000 },
  { month: "Dec", assets: 380000, liabilities: 60000, netWorth: 320000 },
  { month: "Jan", assets: 395000, liabilities: 52000, netWorth: 343000 },
  { month: "Feb", assets: 420000, liabilities: 45000, netWorth: 375000 },
  { month: "Mar", assets: 443901, liabilities: 42380, netWorth: 401521 },
];

// —— Budget ——
export const monthlyBudget = 60000;
export const currentSpend = 39645;

// —— Helper functions ——
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
};

export const getNetWorth = (): number => {
  return accounts.reduce((sum, acc) => sum + acc.current_balance, 0);
};

export const getTotalAssets = (): number => {
  return accounts
    .filter((acc) => acc.current_balance > 0)
    .reduce((sum, acc) => sum + acc.current_balance, 0);
};

export const getTotalLiabilities = (): number => {
  return Math.abs(
    accounts
      .filter((acc) => acc.current_balance < 0)
      .reduce((sum, acc) => sum + acc.current_balance, 0)
  );
};

export const getAccountName = (accountId: string): string => {
  return accounts.find((a) => a.id === accountId)?.account_name ?? "Unknown";
};
