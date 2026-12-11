/**
 * ========================================================
 * MODULE 9: GAMIFICATION & FINANCIAL PEACE (gamification.js)
 * ========================================================
 */

window.GamificationModule = {
  init() {
    this.render();
  },

  calculatePeaceScore() {
    const s = window.AppState.get();
    const calc = window.SafeToSpendModule.calculate();

    let score = 50; // base score

    // Pillar 1: Discretionary Pacing (Max +20)
    if (calc.pacingPct >= 60) score += 20;
    else if (calc.pacingPct >= 35) score += 10;
    else if (calc.pacingPct > 0) score += 5;

    // Pillar 2: Bills Paid & Shielded (Max +15)
    if (s.bills.length > 0) {
      const paidPct = s.bills.filter(b => b.paid).length / s.bills.length;
      score += Math.round(paidPct * 15);
    } else {
      score += 10;
    }

    // Pillar 3: Sinking Funds Active (Max +15)
    if (s.savingsGoals.length >= 3) score += 15;
    else if (s.savingsGoals.length >= 1) score += 8;

    // Pillar 4: Impulse Vault Usage & Rescued Cash (Max +10)
    if (s.vaultSavedTotal > 200) score += 10;
    else if (s.vaultItems.length > 0) score += 5;

    score = Math.min(99, Math.max(30, score));

    let grade = 'Level 3 • Capital Optimizer';
    if (score >= 90) grade = 'Level 5 • Wealth Strategist 🏆';
    else if (score >= 80) grade = 'Level 4 • Wealth Architect ⚡';
    else if (score >= 65) grade = 'Level 3 • Capital Optimizer 📊';
    else if (score >= 50) grade = 'Level 2 • Budget Disciplined 🌱';
    else grade = 'Level 1 • Calibrating OS';

    return { score, grade };
  },

  render() {
    const s = window.AppState.get();
    const { score, grade } = this.calculatePeaceScore();

    const peaceScoreNum = document.getElementById('peaceScoreNum');
    const peaceScoreGrade = document.getElementById('peaceScoreGrade');
    const streakCount = document.getElementById('streakCount');
    const scoreRing = document.getElementById('scoreRing');

    if (peaceScoreNum) peaceScoreNum.textContent = score;
    if (peaceScoreGrade) peaceScoreGrade.textContent = grade;
    if (streakCount) streakCount.textContent = `${s.streak || 5} Days Streak`;

    if (scoreRing) {
      const circumference = 2 * Math.PI * 32; // r=32
      const offset = circumference - (score / 100) * circumference;
      scoreRing.style.strokeDashoffset = offset;
    }

    this.renderNoSpendGrid();
  },

  renderNoSpendGrid() {
    const s = window.AppState.get();
    const gridEl = document.getElementById('noSpendGrid');
    if (!gridEl) return;

    const days = Array.from({ length: 30 }, (_, i) => i + 1);
    const noSpendDays = s.noSpendDays || [];

    gridEl.innerHTML = days.map(d => {
      const isMarked = noSpendDays.includes(d);
      return `
        <button onclick="window.GamificationModule.toggleNoSpendDay(${d})" class="challenge-day h-8 rounded-lg border text-xs font-bold transition-all ${isMarked ? 'completed' : 'bg-aura-cream border-aura-border text-aura-muted hover:border-aura-primary'}">
          ${d}
        </button>
      `;
    }).join('');
  },

  toggleNoSpendDay(day) {
    const s = window.AppState.get();
    if (!s.noSpendDays) s.noSpendDays = [];

    const idx = s.noSpendDays.indexOf(day);
    if (idx > -1) {
      s.noSpendDays.splice(idx, 1);
    } else {
      s.noSpendDays.push(day);
      s.streak = (s.streak || 5) + 1;
      window.playChime('coin');
      if (window.confetti) {
        window.confetti({ particleCount: 30, spread: 40 });
      }
    }

    window.AppState.save();
    this.render();
  }
};
