/**
 * ========================================================
 * MODULE 6: DEBT FREEDOM & AVALANCHE/SNOWBALL (debt.js)
 * ========================================================
 */

window.DebtPayoffModule = {
  init() {
    this.render();
  },

  render() {
    const s = window.AppState.get();
    const totalDebt = s.debts.reduce((sum, d) => sum + Number(d.balance), 0);
    const totalDebtEl = document.getElementById('totalDebtDisplay');
    if (totalDebtEl) totalDebtEl.textContent = window.formatMoney(totalDebt);

    // Sort by chosen strategy
    let sorted = [...s.debts];
    if (s.debtStrategy === 'snowball') {
      sorted.sort((a, b) => a.balance - b.balance);
    } else {
      sorted.sort((a, b) => b.apr - a.apr);
    }

    const tbody = document.getElementById('debtTableBody');
    if (tbody) {
      if (s.debts.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-aura-muted">No debts recorded! You are 100% debt-free, Queen! 👑</td></tr>`;
      } else {
        tbody.innerHTML = sorted.map((d, idx) => `
          <tr class="hover:bg-aura-cream transition-colors">
            <td class="py-3 font-bold text-aura-primary">#${idx + 1} Target</td>
            <td class="py-3 font-semibold text-aura-text">${d.name}</td>
            <td class="py-3 text-aura-muted text-[11px]">${d.type}</td>
            <td class="py-3 font-bold">${d.apr}% APR</td>
            <td class="py-3 font-serif font-medium">${window.formatMoney(d.minPayment)}</td>
            <td class="py-3 text-right font-serif font-bold text-rose-500">${window.formatMoney(d.balance)}</td>
            <td class="py-3 text-center">
              <button onclick="window.DebtPayoffModule.deleteDebt('${d.id}')" class="text-aura-muted hover:text-rose-500 text-xs transition-colors">&times;</button>
            </td>
          </tr>
        `).join('');
      }
    }

    // Debt Free Countdown Calculation
    const totalMinPayment = s.debts.reduce((sum, d) => sum + Number(d.minPayment), 0);
    const extra = Number(s.extraDebtPayment || 100);
    const monthlyTotal = totalMinPayment + extra;

    let monthsLeft = 1;
    if (monthlyTotal > 0 && totalDebt > 0) {
      monthsLeft = Math.ceil(totalDebt / monthlyTotal);
    }

    const projectedDate = new Date();
    projectedDate.setMonth(projectedDate.getMonth() + monthsLeft);
    const dateStr = projectedDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });

    const debtFreeDateEl = document.getElementById('debtFreeDateDisplay');
    const countdownDaysEl = document.getElementById('debtCountdownDays');
    if (debtFreeDateEl) debtFreeDateEl.textContent = totalDebt === 0 ? '100% Debt Free!' : dateStr;
    if (countdownDaysEl) countdownDaysEl.textContent = totalDebt === 0 ? '✨ Debt Free' : `~${monthsLeft} Months (${Math.round(monthsLeft * 30.4)} Days) Remaining`;
  },

  setStrategy(strategy) {
    const s = window.AppState.get();
    s.debtStrategy = strategy;
    window.AppState.save();

    const btnSnow = document.getElementById('btnSnowball');
    const btnAva = document.getElementById('btnAvalanche');
    const desc = document.getElementById('strategyDescription');

    if (btnSnow && btnAva && desc) {
      if (strategy === 'snowball') {
        btnSnow.className = 'flex-1 py-1.5 text-xs font-bold rounded-lg transition-all bg-aura-card text-aura-text shadow-sm';
        btnAva.className = 'flex-1 py-1.5 text-xs font-bold rounded-lg transition-all text-aura-muted';
        desc.textContent = 'Snowball focuses on paying off the smallest balance first for rapid dopamine boosts!';
      } else {
        btnAva.className = 'flex-1 py-1.5 text-xs font-bold rounded-lg transition-all bg-aura-card text-aura-text shadow-sm';
        btnSnow.className = 'flex-1 py-1.5 text-xs font-bold rounded-lg transition-all text-aura-muted';
        desc.textContent = 'Avalanche tackles the highest interest rate first to mathematically save the most cash!';
      }
    }
    this.render();
  },

  updateSimulation(extraVal) {
    const s = window.AppState.get();
    s.extraDebtPayment = Number(extraVal);
    window.AppState.save();

    const displayEl = document.getElementById('extraPaymentDisplay');
    const impactEl = document.getElementById('simulatorImpactText');

    if (displayEl) displayEl.textContent = `+${window.formatMoney(extraVal)} / month`;
    const monthsSaved = Math.round(extraVal / 10);
    const interestSaved = Math.round(extraVal * 8.2);
    if (impactEl) impactEl.textContent = `✨ Saves ~${window.formatMoney(interestSaved)} interest & ${monthsSaved} months faster!`;

    this.render();
  },

  addDebt(name, balance, apr, minPayment, type = 'General Loan') {
    const s = window.AppState.get();
    s.debts.push({
      id: 'd_' + Date.now(),
      name,
      balance: Number(balance),
      apr: Number(apr),
      minPayment: Number(minPayment),
      type
    });
    window.AppState.save();
    window.playChime('success');
  },

  deleteDebt(id) {
    const s = window.AppState.get();
    s.debts = s.debts.filter(d => d.id !== id);
    window.AppState.save();
  }
};
