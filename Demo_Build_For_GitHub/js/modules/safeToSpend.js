/**
 * ========================================================
 * MODULE 1: SAFE-TO-SPEND & PACING ENGINE (safeToSpend.js)
 * ========================================================
 */

window.SafeToSpendModule = {
  init() {
    this.render();
  },

  calculate() {
    const s = window.AppState.get();
    const totalIncome = s.incomes.reduce((sum, i) => sum + Number(i.amount), 0);

    // Calculate monthly equivalent for all bills
    const totalBills = s.bills.reduce((sum, b) => {
      let monthly = Number(b.amount);
      if (b.frequency === 'Weekly') monthly *= 4.33;
      if (b.frequency === 'Biweekly') monthly *= 2.16;
      if (b.frequency === 'PayIn4') monthly *= 2;
      if (b.frequency === 'Quarterly') monthly /= 3;
      if (b.frequency === 'Yearly') monthly /= 12;
      return sum + monthly;
    }, 0);

    // Essential envelope allocations (Needs)
    const essentialEnvelopes = s.envelopes
      .filter(e => e.type === 'Needs')
      .reduce((sum, e) => sum + Number(e.budget), 0);

    // Monthly savings commitments
    const totalSavings = s.savingsGoals.reduce((sum, g) => sum + Number(g.monthly), 0);

    // Buffer cushion set aside (Oops fund / protective reserve)
    const setAsideBuffer = Number(s.setAsideBuffer) || 0;

    // Discretionary allowance for entire cycle
    const discretionaryPool = Math.max(0, totalIncome - totalBills - essentialEnvelopes - totalSavings - setAsideBuffer);

    // Actual spent from discretionary envelopes + any overspend in Needs envelopes
    const discretionarySpent = s.envelopes
      .filter(e => e.type === 'Wants')
      .reduce((sum, e) => sum + Number(e.spent), 0);
    const needsOverspend = s.envelopes
      .filter(e => e.type === 'Needs')
      .reduce((sum, e) => sum + Math.max(0, Number(e.spent) - Number(e.budget)), 0);

    const totalEnvBudget = s.envelopes.reduce((sum, e) => sum + Number(e.budget || 0), 0);
    const totalEnvSpent = s.envelopes.reduce((sum, e) => sum + Number(e.spent || 0), 0);

    const computedRemaining = Math.max(0, discretionaryPool - discretionarySpent - needsOverspend);
    const remainingDiscretionary = (s.manualSafePool !== null && s.manualSafePool !== undefined)
      ? Math.max(0, Number(s.manualSafePool))
      : computedRemaining;

    const now = new Date();
    const realMonthDays = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const realDayOfMonth = now.getDate();
    const realDaysRemaining = Math.max(1, realMonthDays - realDayOfMonth + 1);
    const hasCustomRecovery = (s.manualSafePool !== null && s.manualSafePool !== undefined);

    const daysTotal = hasCustomRecovery
      ? Math.max(1, Number(s.cycleDaysTotal) || realMonthDays)
      : realMonthDays;
    const daysRemaining = hasCustomRecovery
      ? Math.max(1, Math.min(daysTotal, Number(s.cycleDaysRemaining) || realDaysRemaining))
      : realDaysRemaining;
    const daysElapsed = hasCustomRecovery
      ? Math.max(1, daysTotal - daysRemaining + 1)
      : realDayOfMonth;
    const currentDateShort = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const safeDaily = remainingDiscretionary / daysRemaining;

    const pacingPct = discretionaryPool > 0 
      ? Math.min(100, Math.max(0, Math.round((remainingDiscretionary / discretionaryPool) * 100))) 
      : 0;

    // Live Calm Score (0-100)
    const unpaidBills = (s.bills || []).filter(b => !b.paid);
    const billsPaidRatio = (s.bills && s.bills.length > 0)
      ? ((s.bills.length - unpaidBills.length) / s.bills.length)
      : 1;
    const savingsRatePct = totalIncome > 0
      ? Math.min(100, Math.max(0, ((totalSavings + Math.max(0, totalIncome - totalBills - totalEnvSpent - totalSavings)) / totalIncome) * 100))
      : 0;
    const envBudgetAdherence = totalEnvBudget > 0
      ? Math.max(0, 1 - Math.max(0, totalEnvSpent - totalEnvBudget) / totalEnvBudget)
      : 1;
    const bufferPoints = setAsideBuffer > 0 ? 20 : 10;
    const rawCalmScore = Math.round(
      bufferPoints +
      Math.min(25, (savingsRatePct / 35) * 25) +
      (billsPaidRatio * 20) +
      (envBudgetAdherence * 20) +
      (remainingDiscretionary > 0 ? 15 : 0)
    );
    const calmScore = Math.min(100, Math.max(15, rawCalmScore));

    return {
      totalIncome,
      totalBills,
      essentialEnvelopes,
      totalSavings,
      totalEnvBudget,
      totalEnvSpent,
      discretionaryPool,
      remainingDiscretionary,
      safeDaily,
      daysTotal,
      daysRemaining,
      daysElapsed,
      currentDateShort,
      pacingPct,
      calmScore,
      savingsRatePct
    };
  },

  render() {
    const calc = this.calculate();
    const s = window.AppState.get();
    const fmt = (val, dec = false) => window.formatMoney ? window.formatMoney(val, dec) : ('$' + Math.round(val).toLocaleString());

    // DOM Updates
    const safeDailyEl = document.getElementById('safeToSpendDisplay');
    const safeCycleEl = document.getElementById('safeToSpendCycleDisplay');
    const safeDayProgEl = document.getElementById('safeToSpendDayProgress');
    const heroCycleBar = document.getElementById('heroCycleProgressBar');
    const heroMonthlyPool = document.getElementById('heroMonthlyPool');
    const heroDailyTarget = document.getElementById('heroDailyTarget');
    const heroCyclePaceText = document.getElementById('heroCyclePaceText');
    const heroCyclePaceDot = document.getElementById('heroCyclePaceDot');

    const safeSubEl = document.getElementById('safeToSpendSub');
    const hudIncome = document.getElementById('hudIncome');
    const hudBills = document.getElementById('hudBills');
    const hudEssentials = document.getElementById('hudEssentials');
    const hudSavings = document.getElementById('hudSavings');
    const pacingPercent = document.getElementById('pacingPercent');
    const pacingProgressBar = document.getElementById('pacingProgressBar');

    const displaySafeTotal = Math.round(calc.remainingDiscretionary);
    const displayDaily = Math.round(calc.safeDaily);
    const daysLeft = calc.daysRemaining;
    const daysTotal = calc.daysTotal;
    const daysElapsed = calc.daysElapsed;
    const elapsedPct = Math.min(100, Math.max(3, Math.round((daysElapsed / daysTotal) * 100)));

    if (safeDailyEl) safeDailyEl.textContent = fmt(displaySafeTotal, false);
    if (safeCycleEl) safeCycleEl.textContent = `${fmt(displayDaily, false)} a day for ${daysLeft} more ${daysLeft === 1 ? 'day' : 'days'}`;
    if (safeDayProgEl) safeDayProgEl.textContent = `Day ${daysElapsed} of ${daysTotal} • ${calc.currentDateShort}`;
    if (heroCycleBar) heroCycleBar.style.width = `${elapsedPct}%`;
    if (heroMonthlyPool) heroMonthlyPool.textContent = fmt(calc.discretionaryPool, false);
    if (heroDailyTarget) heroDailyTarget.textContent = `${fmt(displayDaily, false)} / day`;

    if (heroCyclePaceText && heroCyclePaceDot) {
      if (displaySafeTotal <= 0) {
        heroCyclePaceText.textContent = 'Over Budget';
        heroCyclePaceDot.className = 'w-2 h-2 rounded-full bg-rose-300';
      } else if (displayDaily < 20) {
        heroCyclePaceText.textContent = 'Tight Pace';
        heroCyclePaceDot.className = 'w-2 h-2 rounded-full bg-[#FFDD94]';
      } else {
        heroCyclePaceText.textContent = 'On Track';
        heroCyclePaceDot.className = 'w-2 h-2 rounded-full bg-[#86E3CE]';
      }
    }

    if (safeSubEl) {
      safeSubEl.innerHTML = 'or <strong class="text-aura-text">' + fmt(displaySafeTotal, false) + '</strong> left across the next ' + daysLeft + ' days of this pay cycle.';
    }

    // Calm Score & Companion Pills Live Update
    const calmRingCircle = document.getElementById('calmScoreRingCircle');
    const calmRingText = document.getElementById('calmScoreRingText');
    const calmStatusText = document.getElementById('calmScoreStatusText');
    const calmStatusDot = document.getElementById('calmScoreStatusDot');
    const calmBadge = document.getElementById('calmScoreBadge');
    const calmSavingsRate = document.getElementById('calmSavingsRate');
    const calmRunwayLeft = document.getElementById('calmRunwayLeft');

    const circumference = 157.08;
    const score = calc.calmScore;
    if (calmRingCircle) calmRingCircle.setAttribute('stroke-dashoffset', (circumference * (1 - score / 100)).toFixed(2));
    if (calmRingText) calmRingText.textContent = String(score);
    if (calmStatusText && calmStatusDot && calmBadge) {
      if (score >= 75) {
        calmStatusText.textContent = 'You are on track';
        calmStatusDot.className = 'w-2 h-2 rounded-full bg-[#10B981]';
        calmBadge.textContent = '✦ Healthy Pace';
      } else if (score >= 50) {
        calmStatusText.textContent = 'Steady momentum';
        calmStatusDot.className = 'w-2 h-2 rounded-full bg-amber-500';
        calmBadge.textContent = '⚡ Watch Pace';
      } else {
        calmStatusText.textContent = 'Needs gentle focus';
        calmStatusDot.className = 'w-2 h-2 rounded-full bg-rose-500';
        calmBadge.textContent = '🩹 Recalibrate';
      }
    }
    if (calmSavingsRate) calmSavingsRate.textContent = `${calc.savingsRatePct.toFixed(1)}%`;
    if (calmRunwayLeft) calmRunwayLeft.textContent = `${daysLeft} ${daysLeft === 1 ? 'Day' : 'Days'}`;

    const totalOutflow = calc.totalBills + calc.totalEnvSpent;
    const netSurplus = calc.totalIncome - totalOutflow;
    const netPct = calc.totalIncome > 0 ? Math.max(0, (netSurplus / calc.totalIncome) * 100) : 0;

    if (hudIncome) hudIncome.textContent = fmt(calc.totalIncome, false);
    if (hudBills) hudBills.textContent = '-' + fmt(totalOutflow, false);
    if (hudEssentials) hudEssentials.textContent = '-' + fmt(calc.essentialEnvelopes, true);
    if (hudSavings) hudSavings.textContent = (netSurplus >= 0 ? '+' : '-') + fmt(Math.abs(netSurplus), false);

    const trendBadge = document.getElementById('monthlySummaryTrendBadge');
    if (trendBadge) {
      trendBadge.textContent = netSurplus >= 0
        ? `↑ ${netPct.toFixed(1)}% Net Saved ↗`
        : `↓ Deficit Alert`;
    }

    // 4 Horizontal KPI Cards Updates (Value + Live Detail)
    const kpiSafeSpend = document.getElementById('kpiSafeSpend');
    if (kpiSafeSpend) kpiSafeSpend.textContent = fmt(displaySafeTotal, false);

    const kpiTotalInflow = document.getElementById('kpiTotalInflow');
    const kpiInflowDetail = document.getElementById('kpiInflowDetail');
    if (kpiTotalInflow) kpiTotalInflow.textContent = fmt(calc.totalIncome, false);
    if (kpiInflowDetail) {
      const streamCount = (s.incomes || []).length;
      kpiInflowDetail.textContent = `↑ ${streamCount} active ${streamCount === 1 ? 'stream' : 'streams'}`;
    }

    const kpiBillsTotal = document.getElementById('kpiBillsTotal');
    const kpiBillsDetail = document.getElementById('kpiBillsDetail');
    if (kpiBillsTotal) kpiBillsTotal.textContent = fmt(calc.totalBills, false);
    if (kpiBillsDetail) {
      const unpaid = (s.bills || []).filter(b => !b.paid);
      const unpaidSum = unpaid.reduce((sum, b) => sum + Number(b.amount || 0), 0);
      kpiBillsDetail.textContent = unpaid.length > 0
        ? `${unpaid.length} due • ${fmt(unpaidSum, false)} left`
        : 'All bills paid ✓';
    }

    const kpiSavingsTotal = document.getElementById('kpiSavingsTotal');
    const kpiSavingsDetail = document.getElementById('kpiSavingsDetail');
    const totalJarsSaved = (s.savingsGoals || []).reduce((sum, g) => sum + Number(g.current || 0), 0);
    if (kpiSavingsTotal) kpiSavingsTotal.textContent = fmt(calc.totalSavings, false);
    if (kpiSavingsDetail) {
      const jarCount = (s.savingsGoals || []).length;
      kpiSavingsDetail.textContent = `${jarCount} jars • ${fmt(totalJarsSaved, false)} saved`;
    }

    const kpiEnvelopesSpent = document.getElementById('kpiEnvelopesSpent');
    const kpiSpentDetail = document.getElementById('kpiSpentDetail');
    if (kpiEnvelopesSpent) kpiEnvelopesSpent.textContent = fmt(calc.totalEnvSpent, false);
    if (kpiSpentDetail) {
      const envPct = calc.totalEnvBudget > 0 ? Math.round((calc.totalEnvSpent / calc.totalEnvBudget) * 100) : 0;
      kpiSpentDetail.textContent = `${envPct}% of ${fmt(calc.totalEnvBudget, false)} cap`;
    }

    if (typeof window.updateQuickAnswer === 'function') {
      window.updateQuickAnswer();
    }

    const kpiDebtRemaining = document.getElementById('kpiDebtRemaining');
    if (kpiDebtRemaining) {
      const totalDebt = s.debts ? s.debts.reduce((sum, d) => sum + Number(d.balance), 0) : 0;
      kpiDebtRemaining.textContent = fmt(totalDebt, false);
    }

    const kpiSavingsRate = document.getElementById('kpiSavingsRate');
    if (kpiSavingsRate) {
      const totalIncome = Number(calc.totalIncome) || 5050;
      const totalSavings = s.savingsGoals.reduce((sum, g) => sum + Number(g.monthly), 0);
      const rate = totalIncome > 0 ? Math.round((totalSavings / totalIncome) * 100) : 26;
      kpiSavingsRate.textContent = `${rate}%`;
    }

    const kpiBudgetUsed = document.getElementById('kpiBudgetUsed');
    if (kpiBudgetUsed) {
      const totalIncome = Number(calc.totalIncome) || 4200;
      const totalSpent = (s.envelopes.reduce((sum, e) => sum + Number(e.spent), 0)) || 2650;
      const usedPct = totalIncome > 0 ? Math.min(100, Math.round((totalSpent / totalIncome) * 100)) : 95;
      kpiBudgetUsed.textContent = `${usedPct}%`;
    }

    if (pacingPercent) {
      let statusColor = 'text-emerald-600';
      if (calc.pacingPct < 25) statusColor = 'text-rose-500';
      else if (calc.pacingPct < 50) statusColor = 'text-amber-600';
      pacingPercent.className = `font-bold ${statusColor}`;
      pacingPercent.textContent = `${calc.pacingPct}% Allowance Remaining`;
    }

    if (pacingProgressBar) {
      pacingProgressBar.style.width = `${calc.pacingPct}%`;
      if (calc.pacingPct < 25) {
        pacingProgressBar.className = 'h-full rounded-full bg-rose-500 transition-all duration-500';
      } else if (calc.pacingPct < 50) {
        pacingProgressBar.className = 'h-full rounded-full bg-amber-400 transition-all duration-500';
      } else {
        pacingProgressBar.className = 'h-full rounded-full bg-gradient-to-r from-emerald-400 to-aura-primary transition-all duration-500';
      }
    }
  },

  // 1-Click Quick Chip Spend
  logQuickChip(amount, category, description) {
    const s = window.AppState.get();
    const now = new Date();
    const newTx = {
      id: 't_' + Date.now(),
      date: typeof window.getLocalDateISO === 'function' ? window.getLocalDateISO(now) : `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`,
      description: description,
      category: category,
      amount: Number(amount)
    };

    // Deduct from matching envelope
    const env = s.envelopes.find(e => e.name.toLowerCase().includes(category.toLowerCase()));
    if (env) {
      env.spent += Number(amount);
    }

    // Deduct from primary checking account if available
    if (s.accounts && s.accounts[0]) {
      s.accounts[0].balance = Math.max(0, s.accounts[0].balance - Number(amount));
    }

    s.transactions.unshift(newTx);
    window.AppState.save();
    window.playChime('success');
  },

  // Smooth Recovery (Rough Day Recalibration)
  handleSmoothRecovery(newBalance, daysLeft) {
    const s = window.AppState.get();
    const cleanDays = Math.max(1, Number(daysLeft) || 10);
    const cleanBal = Math.max(0, Number(newBalance) || 0);
    s.cycleDaysRemaining = cleanDays;
    if (cleanDays > (Number(s.cycleDaysTotal) || 0)) {
      s.cycleDaysTotal = cleanDays;
    }
    s.manualSafePool = cleanBal;
    s.checkingBalance = cleanBal;
    if (s.accounts && s.accounts[0]) {
      s.accounts[0].balance = cleanBal;
    }
    window.AppState.save();
    if (typeof window.playChime === 'function') window.playChime('fanfare');
    if (window.confetti) {
      window.confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
    }
  }
};
