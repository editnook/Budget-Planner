/**
 * ========================================================
 * AURA BUDGET PRO • CENTRAL REACTIVE STATE ENGINE (state.js)
 * Fully Aligned with Apex Executive Financial OS Architecture
 * Master Multi-Year Dataset (2024, 2025, 2026+)
 * ========================================================
 */

// Universal currency formatter
window.formatMoney = function(amount, showDecimals = true) {
  const sym = (window.AppState && window.AppState.state && (window.AppState.state.currency || window.AppState.state.currencySymbol)) || '$';
  const val = Number(amount) || 0;
  return sym + val.toLocaleString('en-US', {
    minimumFractionDigits: showDecimals ? (val % 1 === 0 ? 0 : 2) : 0,
    maximumFractionDigits: 2
  });
};
const STORAGE_KEY = 'AURA_BUDGET_PRO_STATE_V5';

// Master Data aligned with user's Google Sheet & Executive Fintech OS
const GUIDED_DEMO_DATA = {
  isDemo: true,
  currency: '$',
  theme: 'slate',
  cadence: 'biweekly',
  hourlyWage: 28,
  cycleDaysTotal: 30,
  cycleDaysRemaining: 14,
  budgetYear: 2026,
  selectedMonth: 'July',
  userName: 'Alex Vance',
  userProfile: {
    name: 'Alex Vance',
    role: 'Wealth Architect ⚡',
    email: 'alex@apexfinancial.io',
    workspace: 'Personal Wealth Command Center',
    avatar: '',
    presetAvatar: '',
    currency: 'USD',
    monthlyTarget: 1850
  },
  plannerTitle: 'Apex Financial OS',
  checkingBalance: 4200.00,
  setAsideBuffer: 250.00,
  payCycle: 'biweekly',
  payAnchor: '2026-07-01',
  weekendEarly: true,
  depthMode: 'complete',
  heroLabel: 'safe',
  showBalanceLine: true,
  manualSafePool: null,
  
  // Income Streams (Diverse 5 Inflow Channels: Total $6,430/mo)
  incomes: [
    { id: 'inc1', name: 'Primary Career Salary (Tech / Architecture)', amount: 4200, payPeriod: 'both' },
    { id: 'inc2', name: 'Freelance UX Design & Architecture Retainer', amount: 850, payPeriod: 'paycheck2' },
    { id: 'inc3', name: 'Digital Store & Template Royalties (Etsy / Gumroad)', amount: 650, payPeriod: 'paycheck1' },
    { id: 'inc4', name: 'Stock Index Dividends & Yield', amount: 280, payPeriod: 'paycheck3' },
    { id: 'inc5', name: 'Quarterly Advisory Performance Bonus', amount: 450, payPeriod: 'paycheck1' }
  ],

  // Accounts & Balances (Total Cash/Assets: $28,550)
  accounts: [
    { id: 'acc1', name: 'Main Liquid Checking (Salary & Operating)', type: 'Checking', balance: 4200.00 },
    { id: 'acc2', name: 'High-Yield Emergency Shield Pot (HYSA 4.85%)', type: 'Savings', balance: 12500.00 },
    { id: 'acc3', name: 'Vanguard Total Stock Market Index (VTSAX)', type: 'Investment', balance: 8600.00 },
    { id: 'acc4', name: 'Dream Vacation & Travel Stash', type: 'Savings', balance: 2400.00 },
    { id: 'acc5', name: 'Premier Cash-Back Rewards Card', type: 'Credit', balance: 850.00 }
  ],

  // Recurring Bills Radar (10 Real-World Diverse Categories: Total $2,015)
  bills: [
    { id: 'b1', name: 'Executive Apartment Lease / Mortgage', amount: 1200, frequency: 'Monthly', dueDay: 1, category: 'Housing', paid: true, assignedPaycheck: 1 },
    { id: 'b2', name: 'High-Speed Fiber Optic WiFi (Gigabit)', amount: 70, frequency: 'Monthly', dueDay: 5, category: 'Utilities', paid: false, assignedPaycheck: 1 },
    { id: 'b3', name: 'Electric Grid & Clean Power Utility', amount: 145, frequency: 'Monthly', dueDay: 8, category: 'Utilities', paid: false, assignedPaycheck: 1 },
    { id: 'b4', name: 'Comprehensive Auto & Transit Insurance', amount: 180, frequency: 'Monthly', dueDay: 12, category: 'Insurance', paid: false, assignedPaycheck: 1 },
    { id: 'b5', name: '5G Unlimited Mobile Phone Network', amount: 65, frequency: 'Monthly', dueDay: 15, category: 'Phone', paid: false, assignedPaycheck: 2 },
    { id: 'b6', name: 'Media Streaming & Cloud Storage Hub', amount: 45, frequency: 'Monthly', dueDay: 18, category: 'Subscriptions', paid: false, assignedPaycheck: 2 },
    { id: 'b7', name: 'Equinox Health & Fitness Gym Club', amount: 60, frequency: 'Monthly', dueDay: 22, category: 'Fitness', paid: false, assignedPaycheck: 2 },
    { id: 'b8', name: 'Student Loan Consolidation Amortization', amount: 150, frequency: 'Monthly', dueDay: 25, category: 'Loan', paid: false, assignedPaycheck: 2 },
    { id: 'b9', name: 'Professional SaaS & AI Productivity Suite', amount: 35, frequency: 'Monthly', dueDay: 28, category: 'Software', paid: false, assignedPaycheck: 2 },
    { id: 'b10', name: 'City Municipal Water, Trash & Services', amount: 65, frequency: 'Monthly', dueDay: 30, category: 'Utilities', paid: false, assignedPaycheck: 2 }
  ],

  // Spending Envelopes (10 Comprehensive Everyday Living Categories: Total Budget $2,190)
  envelopes: [
    { id: 'env1', name: 'Groceries & Whole Foods 🛒', budget: 650, spent: 340, type: 'Needs' },
    { id: 'env2', name: 'Dining Out & Specialty Coffee ☕', budget: 280, spent: 145, type: 'Wants' },
    { id: 'env3', name: 'Fuel & EV Charging 🚗', budget: 220, spent: 110, type: 'Needs' },
    { id: 'env4', name: 'Shopping & Wardrobe Apparel 👗', budget: 180, spent: 85, type: 'Wants' },
    { id: 'env5', name: 'Entertainment & Weekend Events 🎟️', budget: 150, spent: 65, type: 'Wants' },
    { id: 'env6', name: 'Healthcare, Vitamins & Pharmacy 💊', budget: 120, spent: 50, type: 'Needs' },
    { id: 'env7', name: 'Personal Grooming & Care 💈', budget: 90, spent: 45, type: 'Wants' },
    { id: 'env8', name: 'Home Decor & Plant Sanctuary 🏡', budget: 140, spent: 70, type: 'Needs' },
    { id: 'env9', name: 'Tech Gear & Accessories 💻', budget: 160, spent: 90, type: 'Wants' },
    { id: 'env10', name: 'Books, Audiobooks & Mentorship 📚', budget: 100, spent: 35, type: 'Wants' }
  ],

  // ADHD 24h-72h Impulse Cooling Vault (Wishlist Pacing)
  vaultItems: [
    { 
      id: 'v1', 
      name: 'Full-Grain Italian Leather Weekender', 
      price: 195, 
      coolHours: 48, 
      addedAt: Date.now() - (36 * 3600 * 1000), 
      reason: 'Saw on summer travel Instagram story, tempting urge',
      hourlyWageEquivalent: 7.0,
      stars: 4
    },
    { 
      id: 'v2', 
      name: 'Studio Wireless ANC Noise-Cancelling Headphones', 
      price: 280, 
      coolHours: 72, 
      addedAt: Date.now() - (54 * 3600 * 1000), 
      reason: 'Aesthetic minimal desk tour video',
      hourlyWageEquivalent: 10.0,
      stars: 3
    },
    { 
      id: 'v3', 
      name: '4K Ultrawide Curved Productivity Display', 
      price: 450, 
      coolHours: 96, 
      addedAt: Date.now() - (20 * 3600 * 1000), 
      reason: 'Multitasking trading & budget cockpit workflow',
      hourlyWageEquivalent: 16.0,
      stars: 5
    }
  ],

  // Debt Freedom Snowball Engine
  debts: [
    { id: 'd1', name: 'Premier Cashback Card (Rewards)', balance: 850, apr: 18.99, minPayment: 100, extraPayment: 100, type: 'Credit Card' },
    { id: 'd2', name: 'Student Loan Consolidation', balance: 4200, apr: 4.8, minPayment: 150, extraPayment: 50, type: 'Student Loan' },
    { id: 'd3', name: 'Low-APR Clean Auto Financing', balance: 6800, apr: 3.9, minPayment: 220, extraPayment: 0, type: 'Auto Loan' }
  ],
  debtStrategy: 'snowball',
  extraDebtPayment: 150,

  // Sinking Funds & Vision Board Wealth Pots (Total Saved: $20,300)
  savingsGoals: [
    { id: 'sg1', name: 'Emergency Shield Cushion (6 Months) 🛡️', target: 15000, current: 12500, monthly: 350, category: 'Security', targetDate: '2026-12-31' },
    { id: 'sg2', name: 'Dream Bali & Tokyo Adventure ✈️', target: 4000, current: 2400, monthly: 250, category: 'Travel', targetDate: '2026-10-15' },
    { id: 'sg3', name: 'Future Clean Vehicle Replacement 🚗', target: 10000, current: 3200, monthly: 200, category: 'Asset', targetDate: '2027-06-30' },
    { id: 'sg4', name: 'Next-Gen M3 Studio Workstation 💻', target: 2500, current: 1450, monthly: 150, category: 'Tech', targetDate: '2026-11-25' },
    { id: 'sg5', name: 'Holiday Giving & Family Celebrations 🎁', target: 1500, current: 750, monthly: 100, category: 'Personal', targetDate: '2026-12-20' }
  ],

// Master Multi-Year Transaction Ledger (2024, 2025, 2026 Complete Across All 12 Months)
  transactions: [
    // =========================================================================
    // 2026 (MASTER ACTIVE / STRATEGIC WEALTH YEAR)
    // =========================================================================
    // DECEMBER 2026 (Projected Year-End Triumphs)
    { id: 't26_dec_1', date: '2026-12-01', description: 'Primary Career Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_dec_2', date: '2026-12-01', description: 'Apartment Lease & Housing Shield', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_dec_3', date: '2026-12-10', description: 'Annual Executive Performance Bonus', category: 'Bonus', amount: 3000.00, type: 'Income', cleared: true },
    { id: 't26_dec_4', date: '2026-12-15', description: 'Mid-Month Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_dec_5', date: '2026-12-18', description: 'Holiday Giving & Family Celebrations Goal Met! 🎁', category: 'Personal', amount: 750.00, type: 'Savings', cleared: true },
    { id: 't26_dec_6', date: '2026-12-24', description: 'Emergency Shield 6-Month Full Target Reached ($15k) 🛡️', category: 'Emergency Fund', amount: 500.00, type: 'Savings', cleared: true },

    // NOVEMBER 2026 (Tech Milestone & Workstation Upgrade)
    { id: 't26_nov_1', date: '2026-11-01', description: 'Primary Career Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_nov_2', date: '2026-11-01', description: 'Apartment Lease & Housing Shield', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_nov_3', date: '2026-11-08', description: 'Freelance Design Retainer Milestone', category: 'Freelance', amount: 850.00, type: 'Income', cleared: true },
    { id: 't26_nov_4', date: '2026-11-15', description: 'Mid-Month Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_nov_5', date: '2026-11-20', description: 'Next-Gen M3 Studio Workstation Goal Complete 💻', category: 'Tech', amount: 1450.00, type: 'Savings', cleared: true },
    { id: 't26_nov_6', date: '2026-11-28', description: 'Black Friday Whole Foods Pantry Stockup', category: 'Groceries', amount: 285.00, type: 'Expense', cleared: true },

    // OCTOBER 2026 (Dream Vacation Goal Attained)
    { id: 't26_oct_1', date: '2026-10-01', description: 'Primary Career Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_oct_2', date: '2026-10-01', description: 'Apartment Lease & Housing Shield', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_oct_3', date: '2026-10-12', description: 'Dream Bali & Tokyo Adventure Goal Complete ($4k) ✈️', category: 'Travel', amount: 1600.00, type: 'Savings', cleared: true },
    { id: 't26_oct_4', date: '2026-10-15', description: 'Mid-Month Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_oct_5', date: '2026-10-22', description: 'Digital Template Store Autumn Royalties', category: 'Digital Store', amount: 650.00, type: 'Income', cleared: true },
    { id: 't26_oct_6', date: '2026-10-25', description: 'Student Loan Consolidation Regular Payment', category: 'Loan', amount: 150.00, type: 'Debt', cleared: true },

    // SEPTEMBER 2026
    { id: 't26_sep_1', date: '2026-09-01', description: 'Primary Career Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_sep_2', date: '2026-09-01', description: 'Apartment Lease & Housing Shield', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_sep_3', date: '2026-09-05', description: 'High-Speed Fiber Optic Internet', category: 'Utilities', amount: 70.00, type: 'Bill', cleared: true },
    { id: 't26_sep_4', date: '2026-09-12', description: 'Organic Bulk Groceries & Produce', category: 'Groceries', amount: 165.00, type: 'Expense', cleared: true },
    { id: 't26_sep_5', date: '2026-09-15', description: 'Mid-Month Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_sep_6', date: '2026-09-20', description: 'Stock Index Quarterly Dividends', category: 'Dividends', amount: 280.00, type: 'Income', cleared: true },

    // AUGUST 2026 (Active Live Cycle)
    { id: 't26_aug_1', date: '2026-08-01', description: 'Primary Career Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_aug_2', date: '2026-08-01', description: 'Apartment Lease & Housing Shield', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_aug_3', date: '2026-08-03', description: 'Whole Foods Fresh Market Batch', category: 'Groceries', amount: 142.50, type: 'Expense', cleared: true },
    { id: 't26_aug_4', date: '2026-08-04', description: 'High-Speed Fiber Internet Bill', category: 'Utilities', amount: 70.00, type: 'Bill', cleared: true },
    { id: 't26_aug_5', date: '2026-08-05', description: 'Specialty Espresso & Artisan Pastry', category: 'Dining Out', amount: 14.50, type: 'Expense', cleared: true },
    { id: 't26_aug_6', date: '2026-08-06', description: 'Clean Transit EV Supercharger Station', category: 'Fuel', amount: 48.00, type: 'Expense', cleared: true },
    { id: 't26_aug_7', date: '2026-08-07', description: 'Digital Template Store Licensing Sale', category: 'Digital Store', amount: 185.00, type: 'Income', cleared: true },
    { id: 't26_aug_8', date: '2026-08-15', description: 'Mid-Month Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_aug_9', date: '2026-08-20', description: 'Equinox Fitness Club Membership', category: 'Fitness', amount: 60.00, type: 'Bill', cleared: true },

    // JULY 2026 (Master Pic 2 Harmonious Baseline Cycle)
    { id: 't26_jul_1', date: '2026-07-01', description: 'Primary Bi-Weekly Career Salary Payout', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_jul_2', date: '2026-07-01', description: 'Residential Rent / Mortgage Shield', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_jul_3', date: '2026-07-02', description: 'Trader Joe\'s Organic Market Restock', category: 'Groceries', amount: 64.20, type: 'Expense', cleared: true },
    { id: 't26_jul_4', date: '2026-07-02', description: 'Blue Bottle Single-Origin Coffee Roasters', category: 'Dining Out', amount: 8.50, type: 'Expense', cleared: true },
    { id: 't26_jul_5', date: '2026-07-04', description: 'Independence Day Weekend Dinner Gathering', category: 'Dining Out', amount: 78.00, type: 'Expense', cleared: true },
    { id: 't26_jul_6', date: '2026-07-05', description: 'Organic Bulk Groceries & Produce', category: 'Groceries', amount: 185.00, type: 'Expense', cleared: true },
    { id: 't26_jul_7', date: '2026-07-07', description: 'Freelance Design Retainer Milestone #1', category: 'Freelance', amount: 450.00, type: 'Income', cleared: true },
    { id: 't26_jul_8', date: '2026-07-08', description: 'EV Highway Charging Top-Up', category: 'Fuel', amount: 55.00, type: 'Expense', cleared: true },
    { id: 't26_jul_9', date: '2026-07-10', description: 'Creative Cloud Pro Tools Subscription', category: 'Subscriptions', amount: 35.00, type: 'Bill', cleared: true },
    { id: 't26_jul_10', date: '2026-07-12', description: 'Summer Wardrobe & Breathable Linen Shirts', category: 'Shopping', amount: 85.00, type: 'Expense', cleared: true },
    { id: 't26_jul_11', date: '2026-07-14', description: 'High-Yield Savings Monthly Shield Sweep', category: 'Emergency Fund', amount: 350.00, type: 'Savings', cleared: true },
    { id: 't26_jul_12', date: '2026-07-15', description: 'Career Mid-Month Salary Direct Deposit', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_jul_13', date: '2026-07-16', description: 'Vitamins, Supplements & Pharmacy Refill', category: 'Healthcare', amount: 50.00, type: 'Expense', cleared: true },
    { id: 't26_jul_14', date: '2026-07-18', description: 'Premier Card Balance Accelerated Paydown', category: 'Credit Card', amount: 200.00, type: 'Debt', cleared: true },
    { id: 't26_jul_15', date: '2026-07-20', description: 'Etsy Digital Planner Royalty Payout', category: 'Digital Store', amount: 320.00, type: 'Income', cleared: true },

    // JUNE 2026
    { id: 't26_jun_1', date: '2026-06-01', description: 'Primary Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_jun_2', date: '2026-06-01', description: 'Apartment Housing Lease', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_jun_3', date: '2026-06-06', description: 'Farmer Market Fruit & Vegetable Crates', category: 'Groceries', amount: 145.00, type: 'Expense', cleared: true },
    { id: 't26_jun_4', date: '2026-06-12', description: 'Auto Insurance Comprehensive Premium', category: 'Insurance', amount: 180.00, type: 'Bill', cleared: true },
    { id: 't26_jun_5', date: '2026-06-15', description: 'Mid-Month Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_jun_6', date: '2026-06-25', description: 'Quarterly Dividends Portfolio Reinvestment', category: 'Dividends', amount: 280.00, type: 'Income', cleared: true },

    // MAY 2026
    { id: 't26_may_1', date: '2026-05-01', description: 'Primary Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_may_2', date: '2026-05-01', description: 'Apartment Housing Lease', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_may_3', date: '2026-05-08', description: 'Botanical Plant Sanctuary & Herb Pots', category: 'Home', amount: 110.00, type: 'Expense', cleared: true },
    { id: 't26_may_4', date: '2026-05-15', description: 'Mid-Month Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_may_5', date: '2026-05-18', description: 'High-Yield Emergency Shield Stash', category: 'Emergency Fund', amount: 350.00, type: 'Savings', cleared: true },

    // APRIL 2026
    { id: 't26_apr_1', date: '2026-04-01', description: 'Primary Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_apr_2', date: '2026-04-01', description: 'Apartment Housing Lease', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_apr_3', date: '2026-04-10', description: 'Organic Bulk Groceries & Produce', category: 'Groceries', amount: 155.00, type: 'Expense', cleared: true },
    { id: 't26_apr_4', date: '2026-04-15', description: 'Mid-Month Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_apr_5', date: '2026-04-20', description: 'Design Retainer Milestone Payout', category: 'Freelance', amount: 850.00, type: 'Income', cleared: true },

    // MARCH 2026
    { id: 't26_mar_1', date: '2026-03-01', description: 'Primary Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_mar_2', date: '2026-03-01', description: 'Apartment Housing Lease', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_mar_3', date: '2026-03-09', description: 'Whole Foods Healthy Kitchen Batch', category: 'Groceries', amount: 140.00, type: 'Expense', cleared: true },
    { id: 't26_mar_4', date: '2026-03-15', description: 'Mid-Month Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_mar_5', date: '2026-03-24', description: 'Index Stock Dividend Yield', category: 'Dividends', amount: 280.00, type: 'Income', cleared: true },

    // FEBRUARY 2026
    { id: 't26_feb_1', date: '2026-02-01', description: 'Primary Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_feb_2', date: '2026-02-01', description: 'Apartment Housing Lease', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_feb_3', date: '2026-02-12', description: 'Clean Transit EV Charging', category: 'Fuel', amount: 45.00, type: 'Expense', cleared: true },
    { id: 't26_feb_4', date: '2026-02-15', description: 'Mid-Month Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_feb_5', date: '2026-02-22', description: 'Digital Store Licensing Royalties', category: 'Digital Store', amount: 420.00, type: 'Income', cleared: true },

    // JANUARY 2026
    { id: 't26_jan_1', date: '2026-01-02', description: 'Primary Career Salary Inaugural 2026', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_jan_2', date: '2026-01-02', description: 'Apartment Housing Lease', category: 'Housing', amount: 1200.00, type: 'Bill', cleared: true },
    { id: 't26_jan_3', date: '2026-01-08', description: 'New Year Goal Wealth Seed Deposit', category: 'Emergency Fund', amount: 500.00, type: 'Savings', cleared: true },
    { id: 't26_jan_4', date: '2026-01-15', description: 'Mid-Month Career Salary', category: 'Salary', amount: 2100.00, type: 'Income', cleared: true },
    { id: 't26_jan_5', date: '2026-01-20', description: 'Supermarket Nutrition & Greens', category: 'Groceries', amount: 160.00, type: 'Expense', cleared: true },

    // =========================================================================
    // 2025 (ACCELERATION & DEBT FREEDOM YEAR - ALL 12 MONTHS)
    // =========================================================================
    // DECEMBER 2025
    { id: 't25_dec_1', date: '2025-12-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4200.00, type: 'Income', cleared: true },
    { id: 't25_dec_2', date: '2025-12-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_dec_3', date: '2025-12-18', description: 'Holiday Family Gifts & Feast Catering', category: 'Personal', amount: 450.00, type: 'Expense', cleared: true },
    { id: 't25_dec_4', date: '2025-12-24', description: 'Year-End Senior Performance Enterprise Bonus', category: 'Bonus', amount: 2400.00, type: 'Income', cleared: true },
    { id: 't25_dec_5', date: '2025-12-28', description: 'Annual Sinking Fund Surplus Stash', category: 'Emergency Fund', amount: 1000.00, type: 'Savings', cleared: true },

    // NOVEMBER 2025
    { id: 't25_nov_1', date: '2025-11-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4200.00, type: 'Income', cleared: true },
    { id: 't25_nov_2', date: '2025-11-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_nov_3', date: '2025-11-12', description: 'Winter Wardrobe Warm Coats & Boots', category: 'Shopping', amount: 220.00, type: 'Expense', cleared: true },
    { id: 't25_nov_4', date: '2025-11-15', description: 'Digital Template Store Sales Surge', category: 'Digital Store', amount: 480.00, type: 'Income', cleared: true },
    { id: 't25_nov_5', date: '2025-11-28', description: 'Black Friday High-End Ergonomic Work Chair', category: 'Shopping', amount: 380.00, type: 'Expense', cleared: true },

    // OCTOBER 2025
    { id: 't25_oct_1', date: '2025-10-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4200.00, type: 'Income', cleared: true },
    { id: 't25_oct_2', date: '2025-10-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_oct_3', date: '2025-10-15', description: 'Automated High-Yield Savings Sweep', category: 'Emergency Fund', amount: 500.00, type: 'Savings', cleared: true },
    { id: 't25_oct_4', date: '2025-10-20', description: 'Groceries Restock Trader Joe\'s', category: 'Groceries', amount: 185.00, type: 'Expense', cleared: true },
    { id: 't25_oct_5', date: '2025-10-25', description: 'Student Loan Accelerated Amortization', category: 'Student Loan', amount: 250.00, type: 'Debt', cleared: true },

    // SEPTEMBER 2025
    { id: 't25_sep_1', date: '2025-09-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4200.00, type: 'Income', cleared: true },
    { id: 't25_sep_2', date: '2025-09-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_sep_3', date: '2025-09-14', description: 'Fall Vacation Mountain Retreat Lodge 🌲', category: 'Travel', amount: 620.00, type: 'Expense', cleared: true },
    { id: 't25_sep_4', date: '2025-09-22', description: 'Clean Transit EV Charging & Tolls', category: 'Fuel', amount: 75.00, type: 'Expense', cleared: true },

    // AUGUST 2025 (DEBT ZERO BALANCE CELEBRATION!)
    { id: 't25_aug_1', date: '2025-08-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4200.00, type: 'Income', cleared: true },
    { id: 't25_aug_2', date: '2025-08-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_aug_3', date: '2025-08-10', description: 'Digital Template Store Launch Revenue', category: 'Digital Store', amount: 380.00, type: 'Income', cleared: true },
    { id: 't25_aug_4', date: '2025-08-15', description: 'Credit Card 2 Final Snowball Payoff (Zero Balance!) 🏆', category: 'Credit Card', amount: 1650.00, type: 'Debt', cleared: true },
    { id: 't25_aug_5', date: '2025-08-20', description: 'Organic Bulk Groceries & Produce', category: 'Groceries', amount: 175.00, type: 'Expense', cleared: true },

    // JULY 2025 (COMPENSATION INCREMENT)
    { id: 't25_jul_1', date: '2025-07-01', description: 'Promotion & Base Compensation Increment', category: 'Salary', amount: 4200.00, type: 'Income', cleared: true },
    { id: 't25_jul_2', date: '2025-07-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_jul_3', date: '2025-07-12', description: 'Summer Wardrobe & Breathable Attire', category: 'Shopping', amount: 120.00, type: 'Expense', cleared: true },
    { id: 't25_jul_4', date: '2025-07-18', description: 'Emergency Shield Cushion Top-up', category: 'Emergency Fund', amount: 400.00, type: 'Savings', cleared: true },

    // JUNE 2025
    { id: 't25_jun_1', date: '2025-06-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4000.00, type: 'Income', cleared: true },
    { id: 't25_jun_2', date: '2025-06-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_jun_3', date: '2025-06-15', description: 'Vehicle Brakes & Synthetic Oil Service', category: 'Transit', amount: 210.00, type: 'Expense', cleared: true },
    { id: 't25_jun_4', date: '2025-06-22', description: 'Local Coffee & Creative Brunches', category: 'Dining Out', amount: 85.00, type: 'Expense', cleared: true },

    // MAY 2025
    { id: 't25_may_1', date: '2025-05-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4000.00, type: 'Income', cleared: true },
    { id: 't25_may_2', date: '2025-05-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_may_3', date: '2025-05-18', description: 'Enterprise Brand Identity Milestone Payout', category: 'Freelance', amount: 950.00, type: 'Income', cleared: true },
    { id: 't25_may_4', date: '2025-05-25', description: 'Whole Foods Kitchen Stockup', category: 'Groceries', amount: 190.00, type: 'Expense', cleared: true },

    // APRIL 2025
    { id: 't25_apr_1', date: '2025-04-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4000.00, type: 'Income', cleared: true },
    { id: 't25_apr_2', date: '2025-04-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_apr_3', date: '2025-04-10', description: 'Spring Farmer\'s Market Organic Haul', category: 'Groceries', amount: 180.00, type: 'Expense', cleared: true },
    { id: 't25_apr_4', date: '2025-04-20', description: 'Credit Card Debt Accelerated Reduction', category: 'Debt', amount: 400.00, type: 'Debt', cleared: true },

    // MARCH 2025
    { id: 't25_mar_1', date: '2025-03-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4000.00, type: 'Income', cleared: true },
    { id: 't25_mar_2', date: '2025-03-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_mar_3', date: '2025-03-15', description: 'Student Loan Accelerated Amortization Payment', category: 'Student Loan', amount: 300.00, type: 'Debt', cleared: true },
    { id: 't25_mar_4', date: '2025-03-24', description: 'Groceries & Household Cleaners', category: 'Groceries', amount: 165.00, type: 'Expense', cleared: true },

    // FEBRUARY 2025
    { id: 't25_feb_1', date: '2025-02-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4000.00, type: 'Income', cleared: true },
    { id: 't25_feb_2', date: '2025-02-01', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_feb_3', date: '2025-02-18', description: 'Winter Heat & Gas Utility Peak Bill', category: 'Utilities', amount: 215.00, type: 'Bill', cleared: true },
    { id: 't25_feb_4', date: '2025-02-22', description: 'Dining Out Weekend Gathering', category: 'Dining Out', amount: 70.00, type: 'Expense', cleared: true },

    // JANUARY 2025
    { id: 't25_jan_1', date: '2025-01-02', description: '2025 Annual Financial Blueprint Goal Seed', category: 'Savings', amount: 600.00, type: 'Savings', cleared: true },
    { id: 't25_jan_2', date: '2025-01-02', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 4000.00, type: 'Income', cleared: true },
    { id: 't25_jan_3', date: '2025-01-02', description: 'Apartment Housing Rent', category: 'Housing', amount: 1180.00, type: 'Bill', cleared: true },
    { id: 't25_jan_4', date: '2025-01-15', description: 'Groceries & Whole Foods Market', category: 'Groceries', amount: 175.00, type: 'Expense', cleared: true },

    // =========================================================================
    // 2024 (FOUNDATION BASELINE YEAR - ALL 12 MONTHS)
    // =========================================================================
    // DECEMBER 2024
    { id: 't24_dec_1', date: '2024-12-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 3800.00, type: 'Income', cleared: true },
    { id: 't24_dec_2', date: '2024-12-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_dec_3', date: '2024-12-15', description: 'Year-End Annual Holiday Bonus', category: 'Bonus', amount: 1200.00, type: 'Income', cleared: true },
    { id: 't24_dec_4', date: '2024-12-20', description: 'Family Holiday Gifts & Dinner Feast', category: 'Personal', amount: 350.00, type: 'Expense', cleared: true },
    { id: 't24_dec_5', date: '2024-12-28', description: 'Credit Card Debt Extra Paydown', category: 'Debt', amount: 500.00, type: 'Debt', cleared: true },

    // NOVEMBER 2024
    { id: 't24_nov_1', date: '2024-11-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 3800.00, type: 'Income', cleared: true },
    { id: 't24_nov_2', date: '2024-11-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_nov_3', date: '2024-11-12', description: 'Groceries & Autumn Baking Supplies', category: 'Groceries', amount: 165.00, type: 'Expense', cleared: true },
    { id: 't24_nov_4', date: '2024-11-20', description: 'Black Friday Essential Software License', category: 'Shopping', amount: 190.00, type: 'Expense', cleared: true },

    // OCTOBER 2024
    { id: 't24_oct_1', date: '2024-10-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 3800.00, type: 'Income', cleared: true },
    { id: 't24_oct_2', date: '2024-10-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_oct_3', date: '2024-10-15', description: 'First $1,000 Emergency Buffer Achieved! 🛡️', category: 'Emergency Fund', amount: 500.00, type: 'Savings', cleared: true },
    { id: 't24_oct_4', date: '2024-10-22', description: 'Automobile Winter Service & Battery', category: 'Transit', amount: 180.00, type: 'Expense', cleared: true },

    // SEPTEMBER 2024
    { id: 't24_sep_1', date: '2024-09-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 3800.00, type: 'Income', cleared: true },
    { id: 't24_sep_2', date: '2024-09-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_sep_3', date: '2024-09-12', description: 'Student Loan Regular Principal Payment', category: 'Student Loan', amount: 200.00, type: 'Debt', cleared: true },
    { id: 't24_sep_4', date: '2024-09-18', description: 'Supermarket Groceries Restock', category: 'Groceries', amount: 155.00, type: 'Expense', cleared: true },

    // AUGUST 2024
    { id: 't24_aug_1', date: '2024-08-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 3800.00, type: 'Income', cleared: true },
    { id: 't24_aug_2', date: '2024-08-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_aug_3', date: '2024-08-05', description: 'Bulk Supermarket Monthly Restock', category: 'Groceries', amount: 260.00, type: 'Expense', cleared: true },
    { id: 't24_aug_4', date: '2024-08-18', description: 'Laptop Maintenance & RAM Upgrade', category: 'Tech', amount: 120.00, type: 'Expense', cleared: true },

    // JULY 2024
    { id: 't24_jul_1', date: '2024-07-01', description: 'Career Salary (Mid-Year Raise to $3,800)', category: 'Salary', amount: 3800.00, type: 'Income', cleared: true },
    { id: 't24_jul_2', date: '2024-07-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_jul_3', date: '2024-07-15', description: 'Consulting Retainer First Repeat Client', category: 'Freelance', amount: 500.00, type: 'Income', cleared: true },
    { id: 't24_jul_4', date: '2024-07-20', description: 'Summer Outdoor Dining & Social', category: 'Dining Out', amount: 80.00, type: 'Expense', cleared: true },

    // JUNE 2024
    { id: 't24_jun_1', date: '2024-06-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 3600.00, type: 'Income', cleared: true },
    { id: 't24_jun_2', date: '2024-06-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_jun_3', date: '2024-06-22', description: 'Quarterly Auto Insurance Renewal', category: 'Insurance', amount: 175.00, type: 'Bill', cleared: true },
    { id: 't24_jun_4', date: '2024-06-28', description: 'Student Loan Payment', category: 'Student Loan', amount: 200.00, type: 'Debt', cleared: true },

    // MAY 2024
    { id: 't24_may_1', date: '2024-05-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 3600.00, type: 'Income', cleared: true },
    { id: 't24_may_2', date: '2024-05-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_may_3', date: '2024-05-14', description: 'Client Dinner & Creative Project Kickoff', category: 'Dining Out', amount: 75.00, type: 'Expense', cleared: true },
    { id: 't24_may_4', date: '2024-05-22', description: 'Whole Foods Kitchen Groceries', category: 'Groceries', amount: 150.00, type: 'Expense', cleared: true },

    // APRIL 2024
    { id: 't24_apr_1', date: '2024-04-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 3600.00, type: 'Income', cleared: true },
    { id: 't24_apr_2', date: '2024-04-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_apr_3', date: '2024-04-10', description: 'Home Fiber WiFi & Mobile Plan', category: 'Utilities', amount: 130.00, type: 'Bill', cleared: true },
    { id: 't24_apr_4', date: '2024-04-18', description: 'Emergency Shield Cushion First Deposit', category: 'Emergency Fund', amount: 300.00, type: 'Savings', cleared: true },

    // MARCH 2024
    { id: 't24_mar_1', date: '2024-03-01', description: 'Career Elevation Starting Compensation Check', category: 'Salary', amount: 3600.00, type: 'Income', cleared: true },
    { id: 't24_mar_2', date: '2024-03-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_mar_3', date: '2024-03-14', description: 'Supermarket Groceries & Greens', category: 'Groceries', amount: 145.00, type: 'Expense', cleared: true },
    { id: 't24_mar_4', date: '2024-03-20', description: 'Clean Transit EV Charging', category: 'Fuel', amount: 45.00, type: 'Expense', cleared: true },

    // FEBRUARY 2024
    { id: 't24_feb_1', date: '2024-02-01', description: 'Career Salary Monthly Deposit', category: 'Salary', amount: 3600.00, type: 'Income', cleared: true },
    { id: 't24_feb_2', date: '2024-02-01', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_feb_3', date: '2024-02-15', description: 'Home Workstation Standing Desk Setup', category: 'Shopping', amount: 310.00, type: 'Expense', cleared: true },
    { id: 't24_feb_4', date: '2024-02-20', description: 'Fiber Optic High-Speed Internet', category: 'Utilities', amount: 65.00, type: 'Bill', cleared: true },

    // JANUARY 2024
    { id: 't24_jan_1', date: '2024-01-02', description: 'Career Elevation Starting Compensation', category: 'Salary', amount: 3600.00, type: 'Income', cleared: true },
    { id: 't24_jan_2', date: '2024-01-02', description: 'Apartment Rent Foundation Baseline', category: 'Housing', amount: 1150.00, type: 'Bill', cleared: true },
    { id: 't24_jan_3', date: '2024-01-10', description: 'Apex Financial OS Initial Ledger Inauguration', category: 'System', amount: 0.00, type: 'Income', cleared: true },
    { id: 't24_jan_4', date: '2024-01-15', description: 'Pantry Bulk Groceries Restock', category: 'Groceries', amount: 160.00, type: 'Expense', cleared: true }
  ],

    // Paycheck 1, 2, 3 Budgets
  paychecks: {
    p1: { expectedIncome: 2100, actualIncome: 2285, payDate: '2026-07-01' },
    p2: { expectedIncome: 2100, actualIncome: 2100, payDate: '2026-07-15' },
    p3: { expectedIncome: 650, actualIncome: 650, payDate: '2026-07-25' }
  },

  // Insurance Policies Hub (Connected with Insurance Tracker)
  insurancePolicies: [
    { id: 'ins1', name: 'Health & Dental Coverage', provider: 'Blue Cross Premier', policyNo: 'BC-849204-D', monthlyPremium: 120, renewalDate: 'December 15', claimPhone: '1-800-555-0192', icon: '🩺' },
    { id: 'ins2', name: 'Auto & Transit Insurance', provider: 'Geico SafeDriver Plus', policyNo: 'GA-99124-AUTO', monthlyPremium: 180, renewalDate: 'November 01', claimPhone: '1-800-841-3000', icon: '🚗' }
  ],

  // Gamification, Streaks & No-Spend Challenge
  streak: 12,
  vaultSavedTotal: 925,
  noSpendDays: [1, 2, 4, 7, 8, 10, 11, 13, 15, 18, 21, 24]
};

class StateManager {
  constructor() {
    this.state = this.loadState();
    this.listeners = [];
  }

  loadState() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Storage read unavailable, using default session state:', e);
    }
    let st = null;
    if (saved) {
      try {
        st = JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing saved state, falling back to demo', e);
      }
    }
    if (!st || typeof st !== 'object') {
      st = JSON.parse(JSON.stringify(GUIDED_DEMO_DATA));
    }
    // Ensure required collections & nested objects always exist after reload from older saved states
    const arrayKeys = ['incomes', 'accounts', 'bills', 'envelopes', 'vaultItems', 'debts', 'savingsGoals', 'transactions', 'noSpendDays', 'receipts', 'insurancePolicies'];
    arrayKeys.forEach(k => {
      if (!Array.isArray(st[k])) st[k] = JSON.parse(JSON.stringify(GUIDED_DEMO_DATA[k] || []));
    });
    if (!st.paychecks || typeof st.paychecks !== 'object') {
      st.paychecks = JSON.parse(JSON.stringify(GUIDED_DEMO_DATA.paychecks || {}));
    }
    if (!st.userProfile || typeof st.userProfile !== 'object') {
      st.userProfile = {
        name: st.userName || 'Alex Vance',
        role: 'Wealth Architect ⚡',
        email: 'alex@apexfinancial.io',
        workspace: 'Personal Wealth Command Center',
        avatar: '',
        presetAvatar: '',
        currency: st.currency || 'USD',
        monthlyTarget: 1850
      };
    }
    return st;
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Storage save unavailable:', e);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  notify() {
    this.listeners.forEach(fn => fn(this.state));
  }

  get() {
    return this.state;
  }

  set(updater) {
    if (typeof updater === 'function') {
      this.state = updater(this.state);
    } else {
      this.state = { ...this.state, ...updater };
    }
    this.save();
  }

  resetToFresh() {
    this.state = {
      isDemo: false,
      currency: this.state.currency || '$',
      theme: this.state.theme || 'slate',
      cadence: 'biweekly',
      hourlyWage: 28,
      cycleDaysTotal: 30,
      cycleDaysRemaining: 30,
      budgetYear: 2026,
      selectedMonth: 'July',
      userName: '',
      plannerTitle: 'Apex Financial OS',
      checkingBalance: 1500.00,
      setAsideBuffer: 100.00,
      payCycle: 'biweekly',
      payAnchor: new Date().toISOString().slice(0, 10),
      weekendEarly: true,
      depthMode: 'complete',
      heroLabel: 'safe',
      showBalanceLine: true,
      incomes: [{ id: 'inc1', name: 'Primary Career Salary', amount: 3500, payPeriod: 'both' }],
      accounts: [{ id: 'acc1', name: 'Checking Account', type: 'Checking', balance: 1500 }],
      bills: [],
      envelopes: [
        { id: 'env1', name: 'Groceries 🛒', budget: 550, spent: 0, type: 'Needs' },
        { id: 'env2', name: 'Dining & Cafes ☕', budget: 200, spent: 0, type: 'Wants' },
        { id: 'env3', name: 'Fuel & Transit 🚗', budget: 180, spent: 0, type: 'Needs' },
        { id: 'env4', name: 'Shopping & Discretionary 🛍️', budget: 150, spent: 0, type: 'Wants' }
      ],
      vaultItems: [],
      debts: [],
      debtStrategy: 'snowball',
      extraDebtPayment: 0,
      savingsGoals: [{ id: 'sg1', name: 'Emergency Cushion 🛡️', target: 5000, current: 500, monthly: 200, category: 'Security' }],
      transactions: [],
      paychecks: {
        p1: { expectedIncome: 1750, actualIncome: 1750, payDate: '' },
        p2: { expectedIncome: 1750, actualIncome: 1750, payDate: '' },
        p3: { expectedIncome: 0, actualIncome: 0, payDate: '' }
      },
      streak: 1,
      vaultSavedTotal: 0,
      noSpendDays: []
    };
    this.save();
  }

  resetToDemo() {
    this.state = JSON.parse(JSON.stringify(GUIDED_DEMO_DATA));
    this.save();
  }
}

// Master Global Singleton Instance
window.AppState = new StateManager();


// Master UI Reactive Auto-Sync: Guarantees that any change to state in ANY module
// triggers an immediate, seamless re-render of the Dashboard, Widgets, and Modals!
window.AppState.subscribe(function(state) {
  const safeRun = (label, fn) => {
    try {
      fn();
    } catch (err) {
      console.warn(`Auto-sync [${label}] warning:`, err);
    }
  };
  safeRun('SafeToSpend', () => window.SafeToSpendModule && typeof window.SafeToSpendModule.render === 'function' && window.SafeToSpendModule.render());
  safeRun('BillsRadar', () => window.BillsRadarModule && typeof window.BillsRadarModule.render === 'function' && window.BillsRadarModule.render());
  safeRun('BillsSubViews', () => typeof window.renderBillsSubViews === 'function' && window.renderBillsSubViews());
  safeRun('DebtPayoff', () => window.DebtPayoffModule && typeof window.DebtPayoffModule.render === 'function' && window.DebtPayoffModule.render());
  safeRun('SinkingFunds', () => window.SinkingFundsModule && typeof window.SinkingFundsModule.render === 'function' && window.SinkingFundsModule.render());
  safeRun('Envelopes', () => window.EnvelopesModule && typeof window.EnvelopesModule.render === 'function' && window.EnvelopesModule.render());
  safeRun('Analytics', () => window.AnalyticsModule && typeof window.AnalyticsModule.render === 'function' && window.AnalyticsModule.render());
  safeRun('UpcomingBills', () => typeof window.renderDashboardUpcomingBills === 'function' && window.renderDashboardUpcomingBills());
  safeRun('SavingsGoals', () => typeof window.renderDashboardSavingsGoals === 'function' && window.renderDashboardSavingsGoals());
  safeRun('BudgetProgress', () => typeof window.renderDashboardBudgetProgress === 'function' && window.renderDashboardBudgetProgress());
  safeRun('DebtCard', () => typeof window.renderDashboardDebt === 'function' && window.renderDashboardDebt());
  safeRun('SpendingOverview', () => typeof window.renderSpendingOverview === 'function' && window.renderSpendingOverview());
  safeRun('CashFlowTrend', () => typeof window.switchCashFlowYear === 'function' && window.switchCashFlowYear((state && state.budgetYear) || 2026, false));
  safeRun('Ledger', () => window.LedgerModule && typeof window.LedgerModule.render === 'function' && window.LedgerModule.render());
  safeRun('ExpensesVariance', () => typeof window.renderExpensesBudgetVariance === 'function' && window.renderExpensesBudgetVariance());
  safeRun('ExpensesAllocations', () => typeof window.renderExpensesAllocations === 'function' && window.renderExpensesAllocations());
  safeRun('ReceiptsVault', () => typeof window.renderReceiptsVault === 'function' && window.renderReceiptsVault());
  safeRun('ExpenseCategoryDropdown', () => typeof window.populateExpenseCategoriesSelect === 'function' && window.populateExpenseCategoriesSelect());
  safeRun('RecentTransactions', () => typeof window.renderDashboardRecentTransactions === 'function' && window.renderDashboardRecentTransactions());
  safeRun('HeaderGreeting', () => typeof window.updateHeaderGreeting === 'function' && window.updateHeaderGreeting());
});