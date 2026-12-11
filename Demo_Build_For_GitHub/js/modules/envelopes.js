/**
 * ========================================================
 * MODULE 4: SPENDING ENVELOPES & TRANSFERS (envelopes.js)
 * ========================================================
 */

window.EnvelopesModule = {
  init() {
    this.render();
  },

  render() {
    const s = window.AppState.get();
    const grid = document.getElementById('envelopesGrid');
    if (!grid) return;

    if (s.envelopes.length === 0) {
      grid.innerHTML = `<div class="col-span-full py-8 text-center text-aura-muted bg-aura-card rounded-2xl border border-aura-border">No envelopes created yet. Click "+ New Envelope" to start budgeting!</div>`;
      return;
    }

    grid.innerHTML = s.envelopes.map(env => {
      const budget = Number(env.budget) || 1;
      const spent = Number(env.spent) || 0;
      const pct = Math.min(100, Math.round((spent / budget) * 100));
      const remaining = Math.max(0, budget - spent);
      const isOver = spent > budget;

      return `
        <div class="bg-aura-card border border-aura-border rounded-2xl p-5 shadow-soft space-y-3 hover:border-aura-primary transition-all">
          <div class="flex justify-between items-start">
            <div>
              <h4 class="font-serif text-lg font-bold text-aura-text">${env.name}</h4>
              <span class="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${env.type === 'Needs' ? 'bg-amber-100 text-amber-800' : 'bg-aura-secondary text-aura-text'}">
                ${env.type} (50/30/20)
              </span>
            </div>
            <div class="flex items-center space-x-1">
              <button onclick="window.EnvelopesModule.openTransferModal('${env.id}')" title="Transfer funds" class="text-xs text-aura-muted hover:text-aura-primary p-1">⇄</button>
              <button onclick="window.EnvelopesModule.deleteEnvelope('${env.id}')" title="Delete" class="text-xs text-aura-muted hover:text-rose-500 p-1">&times;</button>
            </div>
          </div>

          <div class="flex justify-between items-baseline pt-1">
            <span class="font-serif text-2xl font-bold ${isOver ? 'text-rose-500 animate-pulse' : 'text-aura-text'}">
              ${window.formatMoney(remaining)}
            </span>
            <span class="text-xs text-aura-muted">left of ${window.formatMoney(budget)}</span>
          </div>

          <!-- Liquid Progress Bar -->
          <div class="space-y-1.5">
            <div class="w-full h-3 rounded-full bg-aura-cream overflow-hidden p-0.5 border border-aura-border">
              <div class="h-full rounded-full transition-all duration-500 ${isOver ? 'bg-rose-500' : 'bg-gradient-to-r from-emerald-500 to-slate-800'}" style="width: ${pct}%;"></div>
            </div>
            <div class="flex justify-between text-[11px] text-aura-muted font-medium">
              <span>Spent: ${window.formatMoney(spent)}</span>
              <span class="${isOver ? 'text-rose-500 font-bold' : ''}">${pct}% used</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  addEnvelope(name, budget, type = 'Wants') {
    const s = window.AppState.get();
    s.envelopes.push({
      id: 'env_' + Date.now(),
      name,
      budget: Number(budget),
      spent: 0,
      type
    });
    window.AppState.save();
    window.playChime('success');
  },

  deleteEnvelope(id) {
    const s = window.AppState.get();
    s.envelopes = s.envelopes.filter(e => e.id !== id);
    window.AppState.save();
  },

  openTransferModal(fromEnvId) {
    const s = window.AppState.get();
    const fromEnv = s.envelopes.find(e => e.id === fromEnvId);
    if (!fromEnv) return;

    const amountStr = prompt(`Transfer funds from "${fromEnv.name}"\nAvailable remaining: ${window.formatMoney(fromEnv.budget - fromEnv.spent)}\nEnter amount to transfer:`);
    if (!amountStr) return;

    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount <= 0) return;

    const otherEnvelopes = s.envelopes.filter(e => e.id !== fromEnvId);
    if (otherEnvelopes.length === 0) {
      alert("No other envelope to transfer to.");
      return;
    }

    const optionsText = otherEnvelopes.map((e, i) => `${i + 1}. ${e.name}`).join('\n');
    const pickIndex = prompt(`Select target envelope (enter number):\n${optionsText}`);
    const chosen = otherEnvelopes[parseInt(pickIndex) - 1];

    if (chosen) {
      fromEnv.budget = Math.max(0, fromEnv.budget - amount);
      chosen.budget += amount;
      window.AppState.save();
      window.playChime('coin');
      alert(`Transferred ${window.formatMoney(amount)} from "${fromEnv.name}" to "${chosen.name}"! ✨`);
    }
  }
};
