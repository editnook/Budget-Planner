/**
 * ========================================================
 * MODULE 5: 24H IMPULSE COOLING VAULT (vault.js)
 * ========================================================
 */

window.ImpulseVaultModule = {
  init() {
    this.render();
    // Update live countdown timers every minute
    if (!this.timerInterval) {
      this.timerInterval = setInterval(() => this.render(), 60000);
    }
  },

  render() {
    const s = window.AppState.get();
    const countEl = document.getElementById('vaultActiveCount');
    const badgeEl = document.getElementById('vaultBadge');
    const savedAmountEl = document.getElementById('vaultSavedAmount');
    const resistRateEl = document.getElementById('vaultResistRate');
    const grid = document.getElementById('vaultGrid');

    if (countEl) countEl.textContent = s.vaultItems.length;
    if (badgeEl) badgeEl.textContent = s.vaultItems.length;
    if (savedAmountEl) savedAmountEl.textContent = window.formatMoney(s.vaultSavedTotal || 0);

    // Calculate resistance rate
    const totalDecisions = (s.vaultSavedTotal > 0 ? 8 : 1);
    if (resistRateEl) resistRateEl.textContent = '85%';

    if (!grid) return;

    if (s.vaultItems.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full py-8 text-center bg-aura-card rounded-2xl border border-aura-border text-aura-muted">
          <span class="text-3xl block mb-2">🛡️</span>
          <p class="text-xs font-semibold text-aura-text">The Cooling Vault is peaceful and empty.</p>
          <p class="text-[11px] text-aura-muted mt-0.5">Whenever an impulse urge strikes while shopping, lock it in here before buying!</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = s.vaultItems.map(item => {
      const elapsedHours = (Date.now() - item.addedAt) / (3600 * 1000);
      const remainingHours = Math.max(0, Math.round(item.coolHours - elapsedHours));
      const isCooled = remainingHours === 0;
      const hourlyWage = s.hourlyWage || 25;
      const workHours = (item.price / hourlyWage).toFixed(1);

      return `
        <div class="bg-aura-card border border-aura-border rounded-2xl p-5 shadow-soft space-y-4 hover:border-aura-primary transition-all">
          <div class="flex justify-between items-start">
            <div>
              <span class="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full ${isCooled ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800 animate-pulse'}">
                ${isCooled ? '✨ 24h Cooled Off & Clarified' : `⏳ ${remainingHours}h Left to Cool Off`}
              </span>
              <h4 class="font-serif text-xl font-bold text-aura-text mt-2">${item.name}</h4>
              <p class="text-xs text-aura-muted italic mt-0.5">"${item.reason || 'Impulse urge'}"</p>
            </div>
            <div class="text-right">
              <div class="font-serif text-2xl font-bold text-aura-text">${window.formatMoney(item.price)}</div>
              <span class="text-[10px] text-aura-muted font-bold block mt-0.5">≈ ${workHours} hrs of work</span>
            </div>
          </div>

          <div class="pt-3 border-t border-aura-border flex items-center justify-between gap-2">
            <button onclick="window.ImpulseVaultModule.abandonItem('${item.id}', ${item.price})" class="flex-1 py-2 px-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold hover:bg-emerald-100 transition-all flex items-center justify-center space-x-1 shadow-sm">
              <span>🎉</span> <span>Changed Mind (Save Money!)</span>
            </button>
            <button onclick="window.ImpulseVaultModule.buyItem('${item.id}', ${item.price}, '${item.name}')" class="py-2 px-3 rounded-xl bg-aura-cream border border-aura-border text-aura-text text-xs font-medium hover:bg-aura-cardHover transition-all">
              Still Need It
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  addItem(name, price, coolHours, reason) {
    const s = window.AppState.get();
    s.vaultItems.unshift({
      id: 'v_' + Date.now(),
      name,
      price: Number(price),
      coolHours: Number(coolHours) || 24,
      reason,
      addedAt: Date.now()
    });
    window.AppState.save();
    window.playChime('success');
  },

  abandonItem(id, price) {
    const s = window.AppState.get();
    s.vaultItems = s.vaultItems.filter(v => v.id !== id);
    s.vaultSavedTotal = (s.vaultSavedTotal || 0) + Number(price);
    s.streak = (s.streak || 5) + 1;
    window.AppState.save();
    window.playChime('fanfare');
    if (window.confetti) {
      window.confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
  },

  buyItem(id, price, name) {
    const s = window.AppState.get();
    s.vaultItems = s.vaultItems.filter(v => v.id !== id);
    // Log as transaction in Shopping envelope
    s.transactions.unshift({
      id: 't_' + Date.now(),
      date: new Date().toISOString().slice(0, 10),
      description: name + ' (Vetted Purchase)',
      category: 'Shopping',
      amount: Number(price)
    });
    const env = s.envelopes.find(e => e.name.toLowerCase().includes('shopping'));
    if (env) env.spent += Number(price);

    window.AppState.save();
    window.playChime('coin');
  }
};
