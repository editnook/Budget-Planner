/**
 * ========================================================
 * MODULE 11: SETUP, THEMING, SETTINGS & CALM ONBOARDING (setup.js)
 * Fully Aligned with ADHD Anxiety-Free Principles & Teacher OS Docks
 * ========================================================
 */

window.SetupModule = {
  init() {
    this.bindEvents();
    this.syncUI();
  },

  syncUI() {
    const s = window.AppState.get();

    // 1. Sync theme selector
    const themeSel = document.getElementById('themeSelector');
    if (themeSel) themeSel.value = s.theme || 'slate';
    this.applyTheme(s.theme || 'slate');

    // 2. Sync currency selector
    const currSel = document.getElementById('currencySelector');
    if (currSel) currSel.value = s.currency || '$';

    // 3. Sync Cadence buttons
    document.querySelectorAll('.cadence-btn').forEach(btn => {
      if (btn.getAttribute('data-cadence') === s.cadence) {
        btn.classList.add('bg-aura-card', 'text-aura-text', 'shadow-sm');
        btn.classList.remove('text-aura-muted');
      } else {
        btn.classList.remove('bg-aura-card', 'text-aura-text', 'shadow-sm');
        btn.classList.add('text-aura-muted');
      }
    });

    const cadenceLabels = {
      monthly: 'Currently tracking: Full Monthly Cycle',
      biweekly: 'Currently tracking: Paycheck 1 of 2 (Day 1-14)',
      weekly: 'Currently tracking: Active Week Cycle',
      freelance: 'Currently tracking: Irregular Cash Flow Window'
    };
    const sub = document.getElementById('cadenceSubtitle');
    if (sub) sub.textContent = cadenceLabels[s.cadence] || cadenceLabels.monthly;

    // 4. Sync Demo toggle button text
    const btn = document.getElementById('demoToggleBtn');
    const icon = document.getElementById('demoIcon');
    const text = document.getElementById('demoText');
    if (btn && icon && text) {
      if (s.isDemo) {
        icon.textContent = '✨';
        text.textContent = 'Demo Mode (Click for Blank)';
        btn.classList.add('bg-aura-primary', 'text-white');
        btn.classList.remove('text-aura-primary');
      } else {
        icon.textContent = '⚡';
        text.textContent = 'Load Guided Sample';
        btn.classList.remove('bg-aura-primary', 'text-white');
        btn.classList.add('text-aura-primary');
      }
    }

    // 5. Sync Settings Screen Fields
    const pName = document.getElementById('settingsPreferredName');
    if (pName && document.activeElement !== pName) pName.value = s.userName || '';

    const pTitle = document.getElementById('settingsPlannerTitle');
    if (pTitle && document.activeElement !== pTitle) pTitle.value = s.plannerTitle || '';

    const pChecking = document.getElementById('settingsCheckingBalance');
    if (pChecking && document.activeElement !== pChecking) pChecking.value = s.checkingBalance !== undefined ? s.checkingBalance : 2100;

    const pBuffer = document.getElementById('settingsSetAsideBuffer');
    if (pBuffer && document.activeElement !== pBuffer) pBuffer.value = s.setAsideBuffer !== undefined ? s.setAsideBuffer : 150;

    const pWage = document.getElementById('settingsHourlyWage');
    if (pWage && document.activeElement !== pWage) pWage.value = s.hourlyWage || 25;

    const pCycle = document.getElementById('settingsPayCycle');
    if (pCycle) pCycle.value = s.payCycle || 'biweekly';

    const pAnchor = document.getElementById('settingsPayAnchor');
    if (pAnchor) pAnchor.value = s.payAnchor || '2026-07-01';

    const pWeekend = document.getElementById('settingsWeekendEarly');
    if (pWeekend) pWeekend.checked = s.weekendEarly !== false;

    // Header greeting personalization
    const brandGreeting = document.getElementById('brandGreeting');
    if (brandGreeting) {
      brandGreeting.textContent = s.userName ? `Welcome, ${s.userName} ✦` : 'Apex Financial OS ✦';
    }

    // 6. Sync Hero Wording & Balance Line Toggles
    const heroSafeBtn = document.getElementById('btnHeroSafe');
    const heroLeftBtn = document.getElementById('btnHeroLeft');
    if (heroSafeBtn && heroLeftBtn) {
      if (s.heroLabel === 'left') {
        heroLeftBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-aura-primary text-white shadow-soft transition-all';
        heroSafeBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-medium text-aura-muted hover:text-aura-text transition-all';
      } else {
        heroSafeBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-aura-primary text-white shadow-soft transition-all';
        heroLeftBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-medium text-aura-muted hover:text-aura-text transition-all';
      }
    }

    const heroLabelText = document.getElementById('heroLabelDisplay');
    if (heroLabelText) {
      heroLabelText.textContent = s.heroLabel === 'left' ? 'Left to spend' : 'Safe to spend';
    }

    const balanceLineToggle = document.getElementById('settingsBalanceLineToggle');
    if (balanceLineToggle) balanceLineToggle.checked = s.showBalanceLine !== false;

    const heroCheckingSubtitle = document.getElementById('heroCheckingSubtitle');
    if (heroCheckingSubtitle) {
      if (s.showBalanceLine === false) {
        heroCheckingSubtitle.classList.add('hidden');
      } else {
        heroCheckingSubtitle.classList.remove('hidden');
        const primaryAcc = s.accounts && s.accounts[0] ? s.accounts[0].balance : (s.checkingBalance || 0);
        const buf = s.setAsideBuffer || 0;
        heroCheckingSubtitle.innerHTML = `Starting checking: <strong>${window.formatMoney(primaryAcc)}</strong> <span class="opacity-70">(Cushion held back: ${window.formatMoney(buf)})</span>`;
      }
    }

    // 7. Sync Depth Mode (Simple vs Complete)
    this.applyDepthMode(s.depthMode || 'complete');

    // 8. Calculate Calm Onboarding 4-Step Progress
    this.calculateOnboardingProgress();
  },

  calculateOnboardingProgress() {
    const s = window.AppState.get();
    let completedSteps = 0;

    const step1Check = (s.accounts && s.accounts[0] && s.accounts[0].balance > 0) || (s.checkingBalance > 0);
    const step2Income = s.incomes && s.incomes.length > 0;
    const step3Payday = Boolean(s.payAnchor);
    const step4Bills = s.bills && s.bills.length > 0;

    if (step1Check) completedSteps++;
    if (step2Income) completedSteps++;
    if (step3Payday) completedSteps++;
    if (step4Bills) completedSteps++;

    const progressMeta = document.getElementById('setupProgressMeta');
    const progressBar = document.getElementById('setupProgressBar');
    if (progressMeta) progressMeta.textContent = `${completedSteps} of 4 completed`;
    if (progressBar) progressBar.style.width = `${(completedSteps / 4) * 100}%`;

    const s1 = document.getElementById('setupStep1');
    const s2 = document.getElementById('setupStep2');
    const s3 = document.getElementById('setupStep3');
    const s4 = document.getElementById('setupStep4');
    if (s1) s1.className = step1Check ? 'text-emerald-700 font-bold' : 'text-aura-muted';
    if (s2) s2.className = step2Income ? 'text-emerald-700 font-bold' : 'text-aura-muted';
    if (s3) s3.className = step3Payday ? 'text-emerald-700 font-bold' : 'text-aura-muted';
    if (s4) s4.className = step4Bills ? 'text-emerald-700 font-bold' : 'text-aura-muted';
  },

  applyDepthMode(depth) {
    const s = window.AppState.get();
    const btnSimple = document.getElementById('btnDepthSimple');
    const btnComplete = document.getElementById('btnDepthComplete');
    if (btnSimple && btnComplete) {
      if (depth === 'simple') {
        btnSimple.className = 'px-3.5 py-2 rounded-xl text-xs font-bold bg-aura-primary text-white shadow-soft transition-all';
        btnComplete.className = 'px-3.5 py-2 rounded-xl text-xs font-medium text-aura-muted hover:text-aura-text transition-all';
      } else {
        btnComplete.className = 'px-3.5 py-2 rounded-xl text-xs font-bold bg-aura-primary text-white shadow-soft transition-all';
        btnSimple.className = 'px-3.5 py-2 rounded-xl text-xs font-medium text-aura-muted hover:text-aura-text transition-all';
      }
    }

    // Hide or show advanced navigation tabs in simple mode
    const advancedTabs = ['envelopes', 'vault', 'debt', 'savings', 'annual'];
    advancedTabs.forEach(tabKey => {
      const navBtn = document.querySelector(`.sidebar-btn[data-tab="${tabKey}"]`);
      if (navBtn) {
        if (depth === 'simple') {
          navBtn.classList.add('hidden');
        } else {
          navBtn.classList.remove('hidden');
        }
      }
    });
  },

  setDepthMode(depth) {
    window.AppState.set({ depthMode: depth });
    window.playChime('success');
  },

  setHeroLabel(label) {
    window.AppState.set({ heroLabel: label });
    window.playChime('coin');
  },

  toggleBalanceLine(checked) {
    window.AppState.set({ showBalanceLine: checked });
    window.playChime('coin');
  },

  updateSetting(key, val) {
    const update = {};
    update[key] = val;
    window.AppState.set(update);
  },

  bindEvents() {
    window.AppState.subscribe(() => {
      window.SafeToSpendModule.render();
      window.PaycheckModule.render();
      window.BillsRadarModule.render();
      window.EnvelopesModule.render();
      window.ImpulseVaultModule.render();
      window.DebtPayoffModule.render();
      window.SinkingFundsModule.render();
      window.LedgerModule.render();
      window.GamificationModule.render();
      window.AnalyticsModule.render();
      window.AnalyticsModule.updateCharts();
      this.syncUI();
    });
  },

  applyTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
  },

  changeTheme(themeName) {
    window.AppState.set({ theme: themeName });
    this.applyTheme(themeName);
    window.AnalyticsModule.updateCharts();
  },

  changeCurrency(curr) {
    window.AppState.set({ currency: curr });
    window.playChime('coin');
  },

  setCadence(cadence) {
    let daysTotal = 30;
    let daysRemaining = 10;
    if (cadence === 'weekly') {
      daysTotal = 7;
      daysRemaining = 5;
    } else if (cadence === 'biweekly') {
      daysTotal = 14;
      daysRemaining = 8;
    }
    window.AppState.set({ cadence, cycleDaysTotal: daysTotal, cycleDaysRemaining: daysRemaining });
    window.playChime('success');
  },

  toggleDemoMode() {
    const s = window.AppState.get();
    if (s.isDemo) {
      if (confirm("Switch to Live Mode with fresh blank accounts and envelopes for your real life?")) {
        window.AppState.resetToFresh();
        window.playChime('fanfare');
        if (window.confetti) window.confetti({ particleCount: 70, spread: 60 });
      }
    } else {
      if (confirm("Load Guided Sample Data? This will populate the app with aesthetic sample data.")) {
        window.AppState.resetToDemo();
        window.playChime('fanfare');
        if (window.confetti) window.confetti({ particleCount: 70, spread: 60 });
      }
    }
  },

  exportJSON() {
    const s = window.AppState.get();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(s, null, 2));
    const a = document.createElement('a');
    a.setAttribute("href", dataStr);
    a.setAttribute("download", `Aura_Budget_Backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.playChime('coin');
  },

  importJSON(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
      try {
        const parsed = JSON.parse(evt.target.result);
        window.AppState.set(parsed);
        alert("Backup successfully restored! ✨");
        window.playChime('fanfare');
      } catch (err) {
        alert("Invalid backup file format.");
      }
    };
    reader.readAsText(file);
  },

  resetAll() {
    if (confirm("Reset everything to fresh blank sheets? Any unsaved live data will be cleared.")) {
      window.AppState.resetToFresh();
      location.reload();
    }
  }
};
