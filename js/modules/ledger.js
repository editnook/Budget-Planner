/**
 * ========================================================
 * MODULE 8: MASTER TRANSACTION LEDGER & CSV (ledger.js)
 * ========================================================
 */

window.LedgerModule = {
  init() {
    this.render();
  },

  render(filterText = '') {
    const s = window.AppState.get();
    const tbodyPrimary = document.getElementById('ledgerTableBody');
    const tbodyAlt = document.getElementById('transactionTableBody');
    const targets = [tbodyPrimary, tbodyAlt].filter(Boolean);
    if (targets.length === 0) return;

    const q = (filterText || (document.getElementById('ledgerSearchInput')?.value || '')).toLowerCase();
    const filtered = (s.transactions || []).filter(t =>
      (t.description || '').toLowerCase().includes(q) ||
      (t.category || '').toLowerCase().includes(q) ||
      (t.type || '').toLowerCase().includes(q)
    );

    const html = filtered.length === 0
      ? `<tr><td colspan="5" class="py-6 text-center text-aura-muted">No transactions found matching your search.</td></tr>`
      : filtered.map(t => {
          const isIncome = t.type === 'Income';
          const isSavings = t.type === 'Savings';
          const sign = isIncome ? '+' : '-';
          const amtColor = isIncome ? 'text-[#1D7A65]' : (isSavings ? 'text-[#7C3AED]' : 'text-aura-text');
          const badgeCls = isIncome
            ? 'bg-[#E5F9F4] text-[#1D7A65]'
            : (t.type === 'Bill' ? 'bg-[#F5EFF9] text-[#6E4E7E]' : (isSavings ? 'bg-[#FFF8E6] text-[#946505]' : 'bg-[#FFF0F4] text-[#8E2856]'));
          return `
            <tr class="hover:bg-aura-cream transition-colors">
              <td class="py-2.5 font-medium text-aura-muted whitespace-nowrap">${t.date || ''}</td>
              <td class="py-2.5 font-semibold text-aura-text">${t.description || 'Transaction'}</td>
              <td class="py-2.5">
                <span class="px-2 py-0.5 rounded-full ${badgeCls} text-[10px] font-bold">${t.category || 'General'}</span>
              </td>
              <td class="py-2.5 text-right font-mono font-bold ${amtColor} whitespace-nowrap">${sign}${window.formatMoney(t.amount)}</td>
              <td class="py-2.5 text-center">
                <button type="button" onclick="window.LedgerModule.deleteTransaction('${t.id}')" class="text-aura-muted hover:text-rose-500 text-sm font-bold px-2 cursor-pointer transition-colors" title="Delete entry">&times;</button>
              </td>
            </tr>
          `;
        }).join('');

    targets.forEach(tb => { tb.innerHTML = html; });
  },

  filter(text) {
    this.render(text);
  },

  addTransaction(amount, category, description, date = null, type = 'Expense') {
    const s = window.AppState.get();
    const numAmount = Number(amount);
    const localDate = typeof window.getLocalDateISO === 'function'
      ? window.getLocalDateISO()
      : new Date().toISOString().slice(0, 10);
    const newTx = {
      id: 't_' + Date.now(),
      date: date || localDate,
      description: description || 'Transaction',
      category: category || 'General',
      amount: numAmount,
      type: type || 'Expense'
    };

    if (type === 'Expense') {
      const words = (category || '').toLowerCase().replace(/[^\w\s]/g, ' ').split(/\s+/).filter(w => w.length > 2);
      const env = s.envelopes
        ? s.envelopes.find(e => words.some(w => e.name.toLowerCase().includes(w)))
        : null;
      if (env) {
        env.spent = Number(env.spent || 0) + numAmount;
        newTx.envelopeId = env.id;
      } else if (s.envelopes && s.envelopes.length > 0) {
        const fallback = s.envelopes[s.envelopes.length - 1];
        fallback.spent = Number(fallback.spent || 0) + numAmount;
        newTx.envelopeId = fallback.id;
      }
      if (s.manualSafePool !== null && s.manualSafePool !== undefined) {
        s.manualSafePool = Math.max(0, Number(s.manualSafePool) - numAmount);
      }
      if (s.checkingBalance !== undefined) s.checkingBalance = Math.max(0, s.checkingBalance - numAmount);
    } else if (type === 'Income') {
      if (s.incomes) {
        s.incomes.push({ id: 'inc_' + Date.now(), name: description || category || 'Extra Income', amount: numAmount, payPeriod: 'both' });
      }
      if (s.manualSafePool !== null && s.manualSafePool !== undefined) {
        s.manualSafePool = Number(s.manualSafePool) + numAmount;
      }
      if (s.checkingBalance !== undefined) s.checkingBalance += numAmount;
    } else if (type === 'Bill') {
      const bill = s.bills ? s.bills.find(b => b.name.toLowerCase().includes(category.toLowerCase()) || b.name.toLowerCase().includes(description.toLowerCase())) : null;
      if (bill) bill.paid = true;
      if (s.checkingBalance !== undefined) s.checkingBalance = Math.max(0, s.checkingBalance - numAmount);
    } else if (type === 'Savings') {
      const goals = s.savingsGoals || s.sinkingFunds || [];
      const fund = goals.find(f => f.name.toLowerCase().includes(category.toLowerCase()));
      if (fund) fund.current += numAmount;
      if (s.checkingBalance !== undefined) s.checkingBalance = Math.max(0, s.checkingBalance - numAmount);
    }

    s.transactions.unshift(newTx);
    window.AppState.save();
    if (typeof window.playChime === 'function') window.playChime('success');
    if (typeof window.renderDashboardRecentTransactions === 'function') window.renderDashboardRecentTransactions();
    this.render();
  },

  deleteTransaction(id) {
    const s = window.AppState.get();
    const target = (s.transactions || []).find(t => t.id === id);
    if (target && target.type === 'Expense' && target.envelopeId && s.envelopes) {
      const env = s.envelopes.find(e => e.id === target.envelopeId);
      if (env) env.spent = Math.max(0, Number(env.spent || 0) - Number(target.amount || 0));
    }
    s.transactions = (s.transactions || []).filter(t => t.id !== id);
    window.AppState.save();
    if (typeof window.renderDashboardRecentTransactions === 'function') window.renderDashboardRecentTransactions();
    this.render();
  },

  exportCSV() {
    const s = window.AppState.get();
    let csv = "Date,Description,Category,Amount\n";
    s.transactions.forEach(t => {
      csv += `"${t.date}","${t.description.replace(/"/g, '""')}","${t.category}",-${t.amount}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `Aura_Transactions_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.playChime('coin');
  }
};
