/**
 * ========================================================
 * MODULE 2: PAYCHECK & INCOME ALLOCATION (paycheck.js)
 * ========================================================
 */

window.PaycheckModule = {
  init() {
    this.render();
  },

  render() {
    const s = window.AppState.get();
    const totalIncome = s.incomes.reduce((sum, i) => sum + Number(i.amount), 0);

    // Update Overview Income Text
    const dashIncome = document.getElementById('dashTotalIncome');
    if (dashIncome) dashIncome.textContent = window.formatMoney(totalIncome);

    // Render Incomes List
    const incomeListEl = document.getElementById('incomeList');
    if (incomeListEl) {
      if (s.incomes.length === 0) {
        incomeListEl.innerHTML = `<div class="text-aura-muted text-center py-2">No income streams yet. Add one above!</div>`;
      } else {
        incomeListEl.innerHTML = s.incomes.map(inc => `
          <div class="flex justify-between items-center py-1.5 border-b border-aura-border last:border-none">
            <div>
              <span class="font-semibold text-aura-text">${inc.name}</span>
              <span class="text-[10px] text-aura-muted block">${inc.payPeriod === 'paycheck1' ? 'Paycheck 1 (1st-15th)' : inc.payPeriod === 'paycheck2' ? 'Paycheck 2 (16th-End)' : 'Full Cycle'}</span>
            </div>
            <div class="flex items-center space-x-2">
              <span class="font-bold text-aura-text">${window.formatMoney(inc.amount)}</span>
              <button onclick="window.PaycheckModule.deleteIncome('${inc.id}')" class="text-aura-muted hover:text-rose-500 text-xs transition-colors">&times;</button>
            </div>
          </div>
        `).join('');
      }
    }

    // 50/30/20 Rule Calculations
    if (totalIncome > 0) {
      const calc = window.SafeToSpendModule.calculate();
      const needsPct = Math.min(100, Math.round(((calc.totalBills + calc.essentialEnvelopes) / totalIncome) * 100));
      const wantsPct = Math.min(100, Math.round((calc.discretionaryPool / totalIncome) * 100));
      const savingsPct = Math.min(100, Math.round((calc.totalSavings / totalIncome) * 100));

      const ruleNeedsPct = document.getElementById('ruleNeedsPct');
      const ruleNeedsBar = document.getElementById('ruleNeedsBar');
      const ruleWantsPct = document.getElementById('ruleWantsPct');
      const ruleWantsBar = document.getElementById('ruleWantsBar');
      const ruleSavingsPct = document.getElementById('ruleSavingsPct');
      const ruleSavingsBar = document.getElementById('ruleSavingsBar');

      if (ruleNeedsPct) ruleNeedsPct.textContent = `${needsPct}%`;
      if (ruleNeedsBar) ruleNeedsBar.style.width = `${needsPct}%`;
      if (ruleWantsPct) ruleWantsPct.textContent = `${wantsPct}%`;
      if (ruleWantsBar) ruleWantsBar.style.width = `${wantsPct}%`;
      if (ruleSavingsPct) ruleSavingsPct.textContent = `${savingsPct}%`;
      if (ruleSavingsBar) ruleSavingsBar.style.width = `${savingsPct}%`;
    }

    // Render Accounts & Wallets Hub
    const accountsListEl = document.getElementById('accountsList');
    if (accountsListEl) {
      accountsListEl.innerHTML = s.accounts.map(acc => `
        <div class="flex justify-between items-center p-2.5 rounded-2xl bg-aura-cream border border-aura-border hover:border-aura-primary transition-all">
          <div class="flex items-center space-x-2.5">
            <span class="text-base">${acc.type === 'Checking' ? '💳' : acc.type === 'Savings' ? '🌱' : acc.type === 'Credit' ? '🏷️' : '💵'}</span>
            <div>
              <div class="font-semibold text-aura-text">${acc.name}</div>
              <div class="text-[10px] text-aura-muted">${acc.type}</div>
            </div>
          </div>
          <div class="text-right">
            <div class="font-serif text-sm font-bold text-aura-text">${window.formatMoney(acc.balance)}</div>
            <button onclick="window.PaycheckModule.deleteAccount('${acc.id}')" class="text-[10px] text-aura-muted hover:text-rose-500">Remove</button>
          </div>
        </div>
      `).join('');
    }
  },

  addIncome(name, amount, payPeriod = 'both') {
    const s = window.AppState.get();
    s.incomes.push({
      id: 'inc_' + Date.now(),
      name,
      amount: Number(amount),
      payPeriod
    });
    window.AppState.save();
    window.playChime('success');
  },

  deleteIncome(id) {
    const s = window.AppState.get();
    s.incomes = s.incomes.filter(i => i.id !== id);
    window.AppState.save();
  },

  addAccount(name, type, balance) {
    const s = window.AppState.get();
    s.accounts.push({
      id: 'acc_' + Date.now(),
      name,
      type,
      balance: Number(balance)
    });
    window.AppState.save();
    window.playChime('success');
  },

  deleteAccount(id) {
    const s = window.AppState.get();
    s.accounts = s.accounts.filter(a => a.id !== id);
    window.AppState.save();
  }
};
