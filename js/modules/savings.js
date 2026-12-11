/**
 * ========================================================
 * MODULE 7: SINKING FUNDS & VISION BOARD (savings.js)
 * ========================================================
 */

window.SinkingFundsModule = {
  init() {
    this.render();
  },

  render() {
    const s = window.AppState.get();
    const totalStashed = s.savingsGoals.reduce((sum, g) => sum + Number(g.current), 0);
    const totalSavingsEl = document.getElementById('totalSavingsDisplay');
    if (totalSavingsEl) totalSavingsEl.textContent = window.formatMoney(totalStashed);

    const grid = document.getElementById('savingsGrid');
    if (!grid) return;

    if (s.savingsGoals.length === 0) {
      grid.innerHTML = `<div class="col-span-full py-8 text-center text-aura-muted bg-aura-card rounded-2xl border border-aura-border">No sinking funds yet. Click "+ New Sinking Fund" to start planning your dreams!</div>`;
      return;
    }

    grid.innerHTML = s.savingsGoals.map(g => {
      const target = Number(g.target) || 1;
      const current = Number(g.current) || 0;
      const pct = Math.min(100, Math.round((current / target) * 100));
      const remaining = Math.max(0, target - current);
      const isComplete = current >= target;

      return `
        <div class="bg-aura-card border border-aura-border rounded-2xl p-5 shadow-soft space-y-3 hover:border-aura-primary transition-all">
          <div class="flex justify-between items-start">
            <div>
              <h4 class="font-serif text-lg font-bold text-aura-text">${g.name}</h4>
              <span class="text-[10px] uppercase font-bold text-aura-muted">${g.category || 'Goal'}</span>
            </div>
            <div class="flex items-center space-x-1">
              <button onclick="window.SinkingFundsModule.quickDeposit('${g.id}')" title="Deposit Cash" class="text-xs px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100">+ Fund</button>
              <button onclick="window.SinkingFundsModule.deleteSavings('${g.id}')" class="text-xs text-aura-muted hover:text-rose-500 p-1">&times;</button>
            </div>
          </div>

          <div class="flex justify-between items-baseline pt-1">
            <span class="font-serif text-2xl font-bold ${isComplete ? 'text-emerald-600' : 'text-aura-text'}">
              ${window.formatMoney(current)}
            </span>
            <span class="text-xs text-aura-muted">of ${window.formatMoney(target)}</span>
          </div>

          <!-- Progress Bar -->
          <div class="space-y-1.5">
            <div class="w-full h-3 rounded-full bg-aura-cream overflow-hidden p-0.5 border border-aura-border">
              <div class="h-full rounded-full transition-all duration-500 ${isComplete ? 'bg-emerald-500' : 'bg-gradient-to-r from-emerald-400 to-aura-sage'}" style="width: ${pct}%;"></div>
            </div>
            <div class="flex justify-between text-[11px] text-aura-muted font-medium">
              <span>+${window.formatMoney(g.monthly)}/mo plan</span>
              <span class="font-bold ${isComplete ? 'text-emerald-600' : 'text-aura-text'}">${isComplete ? '🎉 Complete!' : `${pct}% Stashed`}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  addGoal(name, target, current, monthly, category = 'Dream') {
    const s = window.AppState.get();
    s.savingsGoals.push({
      id: 'sg_' + Date.now(),
      name,
      target: Number(target),
      current: Number(current) || 0,
      monthly: Number(monthly) || 50,
      category
    });
    window.AppState.save();
    window.playChime('success');
  },

  quickDeposit(id) {
    const s = window.AppState.get();
    const goal = s.savingsGoals.find(g => g.id === id);
    if (!goal) return;

    const amountStr = prompt(`Deposit funds into "${goal.name}"\nCurrent balance: ${window.formatMoney(goal.current)}\nEnter amount to add:`, goal.monthly || '50');
    if (!amountStr) return;

    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount <= 0) return;

    goal.current += amount;
    window.AppState.save();
    window.playChime('fanfare');
    if (window.confetti) {
      window.confetti({ particleCount: 50, spread: 50 });
    }
  },

  deleteSavings(id) {
    const s = window.AppState.get();
    s.savingsGoals = s.savingsGoals.filter(g => g.id !== id);
    window.AppState.save();
  }
};
