/**
 * ========================================================
 * MODULE 3: RECURRING BILL RADAR & CALENDAR (bills.js)
 * ========================================================
 */

window.BillsRadarModule = {
  init() {
    this.render();
  },

  render() {
    const s = window.AppState.get();
    const tbody = document.getElementById('billsTableBody');
    if (!tbody) return;

    const totalShielded = s.bills.reduce((sum, b) => sum + Number(b.amount), 0);
    const billsShieldedEl = document.getElementById('billsShieldedAmount');
    if (billsShieldedEl) billsShieldedEl.textContent = window.formatMoney(totalShielded);

    const paidBills = s.bills.filter(b => b.paid);
    const paidStatusEl = document.getElementById('billsPaidStatus');
    if (paidStatusEl) paidStatusEl.textContent = `${paidBills.length} of ${s.bills.length} Paid`;

    // Upcoming in next 7 days calculation
    const currentDay = new Date().getDate();
    const next7DaysBills = s.bills.filter(b => !b.paid && b.dueDay >= currentDay && b.dueDay <= (currentDay + 7));
    const next7Amount = next7DaysBills.reduce((sum, b) => sum + Number(b.amount), 0);
    const billsDue7Days = document.getElementById('billsDue7Days');
    if (billsDue7Days) billsDue7Days.textContent = window.formatMoney(next7Amount);

    // Quarterly & Annual Amortized Reserves
    const quarterlySum = s.bills.filter(b => b.frequency === 'Quarterly').reduce((sum, b) => sum + (Number(b.amount) / 3), 0);
    const annualSum = s.bills.filter(b => b.frequency === 'Yearly').reduce((sum, b) => sum + (Number(b.amount) / 12), 0);
    const qEl = document.getElementById('billsQuarterlyReserve');
    const aEl = document.getElementById('billsAnnualReserve');
    if (qEl) qEl.textContent = window.formatMoney(quarterlySum);
    if (aEl) aEl.textContent = window.formatMoney(annualSum);

    if (s.bills.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-aura-muted">No recurring bills added yet. Shield your bills with the button above!</td></tr>`;
      return;
    }

    // Sort bills by dueDay
    const sorted = [...s.bills].sort((a, b) => a.dueDay - b.dueDay);

    tbody.innerHTML = sorted.map(b => {
      let isDueSoon = !b.paid && (b.dueDay >= currentDay && b.dueDay <= currentDay + 5);
      return `
        <tr class="hover:bg-aura-cream transition-colors ${isDueSoon ? 'bg-rose-50/40' : ''}">
          <td class="py-3">
            <label class="inline-flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" ${b.paid ? 'checked' : ''} onchange="window.BillsRadarModule.togglePaid('${b.id}')" class="w-4 h-4 rounded text-aura-primary focus:ring-aura-primary border-aura-border accent-aura-primary">
              <span class="text-[11px] font-bold ${b.paid ? 'text-emerald-600' : isDueSoon ? 'text-rose-600 animate-pulse' : 'text-aura-muted'}">
                ${b.paid ? '✓ Paid' : isDueSoon ? '⚠️ Due Soon' : 'Pending'}
              </span>
            </label>
          </td>
          <td class="py-3 font-semibold text-aura-text">
            ${b.name}
            ${b.assignedPaycheck ? `<span class="ml-1 text-[9px] px-1.5 py-0.2 rounded-full bg-aura-secondary text-aura-text">P${b.assignedPaycheck}</span>` : ''}
          </td>
          <td class="py-3 text-aura-muted text-[11px]">${b.category}</td>
          <td class="py-3">
            <span class="px-2 py-0.5 rounded-lg bg-aura-secondary text-[10px] font-bold text-aura-text">${b.frequency}</span>
          </td>
          <td class="py-3 font-bold text-aura-text">Day ${b.dueDay}</td>
          <td class="py-3 text-right font-serif font-bold ${b.paid ? 'line-through text-aura-muted' : 'text-rose-500'}">
            ${window.formatMoney(b.amount)}
          </td>
          <td class="py-3 text-center">
            <button onclick="window.BillsRadarModule.deleteBill('${b.id}')" class="text-aura-muted hover:text-rose-500 text-xs transition-colors">&times;</button>
          </td>
        </tr>
      `;
    }).join('');
  },

  togglePaid(id) {
    const s = window.AppState.get();
    const bill = s.bills.find(b => b.id === id);
    if (bill) {
      bill.paid = !bill.paid;
      window.AppState.save();
      window.playChime(bill.paid ? 'coin' : 'success');
    }
  },

  addBill(name, amount, frequency, dueDay, category, assignedPaycheck = 1) {
    const s = window.AppState.get();
    s.bills.push({
      id: 'b_' + Date.now(),
      name,
      amount: Number(amount),
      frequency,
      dueDay: Number(dueDay),
      category,
      assignedPaycheck: Number(assignedPaycheck),
      paid: false
    });
    window.AppState.save();
    window.playChime('success');
  },

  deleteBill(id) {
    const s = window.AppState.get();
    s.bills = s.bills.filter(b => b.id !== id);
    window.AppState.save();
  }
};
