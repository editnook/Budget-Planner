/**
 * ========================================================
 * MODULE 10: ANNUAL WEALTH & DASHBOARD CHARTS (analytics.js)
 * Fully Aligned with Apex Executive Financial OS Dashboard
 * ========================================================
 */

window.AnalyticsModule = {
  pieChart: null,
  budgetGaugeChart: null,
  monthlyBarChart: null,
  lineChart: null,
  netWorthLineChart: null,
  weeklyBurnChart: null,
  categoryRankChart: null,
  fullYearFlowChart: null,
  radarChart: null,

  init() {
    this.render();
    this.initCharts();
  },

  render() {
    const s = window.AppState.get();

    // Calculate Total Assets & Total Liabilities
    const totalCashAccounts = s.accounts
      .filter(a => a.type !== 'Credit')
      .reduce((sum, a) => sum + Number(a.balance), 0);

    const totalSavings = s.savingsGoals.reduce((sum, g) => sum + Number(g.current), 0);
    const totalAssets = totalCashAccounts + totalSavings;

    const totalLiabilities = s.debts.reduce((sum, d) => sum + Number(d.balance), 0);
    const netWorth = totalAssets - totalLiabilities;

    const netWorthEl = document.getElementById('netWorthDisplay');
    if (netWorthEl) netWorthEl.textContent = window.formatMoney(netWorth);

    // 12-Month Matrix
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const totalIncome = s.incomes.reduce((sum, i) => sum + Number(i.amount), 0);
    const totalBills = s.bills.reduce((sum, b) => sum + Number(b.amount), 0);
    const totalEnvelopes = s.envelopes.reduce((sum, e) => sum + Number(e.budget), 0);
    const monthlySavings = s.savingsGoals.reduce((sum, g) => sum + Number(g.monthly), 0);
    const savingsRate = totalIncome > 0 ? Math.round((monthlySavings / totalIncome) * 100) : 0;

    const tbody = document.getElementById('annualTableBody');
    if (tbody) {
      tbody.innerHTML = months.map(m => `
        <tr class="hover:bg-aura-cream transition-colors">
          <td class="py-2.5 font-semibold text-aura-text">${m}</td>
          <td class="py-2.5 font-serif font-medium">${window.formatMoney(totalIncome)}</td>
          <td class="py-2.5 font-serif text-rose-500 font-medium">-${window.formatMoney(totalBills)}</td>
          <td class="py-2.5 font-serif text-amber-600 font-medium">-${window.formatMoney(totalEnvelopes)}</td>
          <td class="py-2.5 font-serif text-emerald-600 font-medium">+${window.formatMoney(monthlySavings)}</td>
          <td class="py-2.5 text-right font-bold text-aura-primary">${savingsRate}%</td>
        </tr>
      `).join('');
    }
  },

  getChartData() {
    const s = window.AppState.get();
    
    // Total Income
    const totalIncome = s.incomes.reduce((sum, i) => sum + Number(i.amount), 0) || 4200;
    
    // Categories for Expense Donut (Pic 2 Blush Calm Palette)
    let catMap = {
      'Food': 458.00,
      'Shopping': 351.00,
      'Bills': 269.85,
      'Transport': 161.90,
      'Others': 108.50
    };

    if (s.envelopes && s.envelopes.length > 0) {
      let dynamicMap = {};
      s.envelopes.forEach(e => {
        const cleanName = e.name.replace(/[^\w\s]/gi, '').trim().split(' ')[0] || 'Other';
        dynamicMap[cleanName] = (dynamicMap[cleanName] || 0) + (Number(e.spent) || Number(e.budget) || 50);
      });
      if (Object.keys(dynamicMap).length >= 4) {
        catMap = dynamicMap;
      }
    }

    const labels = Object.keys(catMap);
    const data = Object.values(catMap);
    const totalExpense = data.reduce((a, b) => a + b, 0);

    // Pic 2 Exact Donut Colors: Magenta, Warm Pink, Purple, Peach, Mauve
    const pic2Palette = ['#FA897B', '#86E3CE', '#FFDD94', '#CCABDB', '#D0E6A5'];
    const palette = labels.map((_, i) => pic2Palette[i % pic2Palette.length]);

    // Budget Used Percentage
    const budgetUsedPct = totalIncome > 0 ? Math.min(100, Math.round((totalExpense / totalIncome) * 100)) : 95;

    // Net Savings
    const netSavings = Math.max(0, totalIncome - totalExpense);

    return {
      totalIncome,
      totalExpense,
      netSavings,
      budgetUsedPct,
      labels,
      data,
      palette
    };
  },

  initCharts() {
    const s = window.AppState.get();
    if (!window.Chart) return;
    const cData = this.getChartData();

    // 1. Chart 1: Expenses by Category (Pic 2 Donut with center text)
    const pieCanvas = document.getElementById('spendingPieChart');
    if (pieCanvas) {
      if (this.pieChart) this.pieChart.destroy();

      const donutTotalEl = document.getElementById('donutCenterTotal');
      if (donutTotalEl) donutTotalEl.textContent = window.formatMoney(cData.totalExpense || 1349.25);

      this.pieChart = new Chart(pieCanvas.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: cData.labels,
          datasets: [{
            data: cData.data,
            backgroundColor: cData.palette,
            borderWidth: 0,
            hoverOffset: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return ` ${context.label}: $${context.raw}`;
                }
              }
            }
          },
          cutout: '72%'
        }
      });
    }

    // 2. Chart 2: Budget Used (Circular Gauge Ring 95%)
    const gaugeCanvas = document.getElementById('budgetUsedGaugeChart');
    if (gaugeCanvas) {
      if (this.budgetGaugeChart) this.budgetGaugeChart.destroy();

      this.budgetGaugeChart = new Chart(gaugeCanvas.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: ['Budget Used', 'Remaining Buffer'],
          datasets: [{
            data: [95, 5],
            backgroundColor: ['#10B981', '#E2E8F0'],
            borderWidth: 0,
            hoverOffset: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { enabled: false }
          },
          cutout: '78%'
        }
      });
    }

    // 3. Chart 3: Monthly Spending (Multi-Color Pastel Bar Chart)
    const monthlyCanvas = document.getElementById('monthlySpendingBarChart');
    if (monthlyCanvas) {
      if (this.monthlyBarChart) this.monthlyBarChart.destroy();

      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const spendingAmounts = [2100, 2300, 2500, 2400, 2650, 2300, 2500, 2200, 2400, 2500, 2650, 2650];
      const barPastels = ['#FA897B', '#86E3CE', '#FFDD94', '#CCABDB', '#D0E6A5', '#FA897B', '#86E3CE', '#FFDD94', '#CCABDB', '#D0E6A5', '#FA897B', '#86E3CE'];

      this.monthlyBarChart = new Chart(monthlyCanvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels: months,
          datasets: [{
            label: 'Monthly Spending',
            data: spendingAmounts,
            backgroundColor: barPastels,
            borderRadius: 4,
            borderSkipped: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function(ctx) { return ` Spent: $${ctx.raw}`; }
              }
            }
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { font: { size: 9 }, color: '#856B7F' }
            },
            y: {
              display: false,
              grid: { display: false }
            }
          }
        }
      });
    }

    // 4. Chart 4: Cash Flow Trend (Pic 2 Dual Curved Wine & Pink Line Chart)
    const lineCanvas = document.getElementById('spendingVsSavingsLineChart');
    if (lineCanvas) {
      if (this.lineChart) this.lineChart.destroy();

      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const incomeData = [2500, 2800, 3100, 3000, 3300, 3100, 3400, 3200, 3600, 3800, 4200, 4200];
      const spendData = [1200, 1250, 1300, 1180, 1340, 1260, 1380, 1290, 1350, 1400, 1349, 1349];

      this.lineChart = new Chart(lineCanvas.getContext('2d'), {
        type: 'line',
        data: {
          labels: months,
          datasets: [
            {
              label: 'Income',
              data: incomeData,
              borderColor: '#8E2856',
              backgroundColor: 'rgba(142, 40, 86, 0.05)',
              fill: false,
              tension: 0.45,
              borderWidth: 2.5,
              pointRadius: 4,
              pointBackgroundColor: '#8E2856',
              pointHoverRadius: 6
            },
            {
              label: 'Expenses',
              data: spendData,
              borderColor: '#F472B6',
              backgroundColor: 'rgba(244, 114, 182, 0.06)',
              fill: true,
              tension: 0.45,
              borderWidth: 2.5,
              pointRadius: 4,
              pointBackgroundColor: '#F472B6',
              pointHoverRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              mode: 'index',
              intersect: false,
              callbacks: {
                label: function(ctx) { return ` ${ctx.dataset.label}: $${ctx.raw}`; }
              }
            }
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { font: { size: 10, family: 'Inter' }, color: '#855B6E' }
            },
            y: {
              display: true,
              grid: { color: 'rgba(252, 231, 243, 0.7)' },
              ticks: {
                font: { size: 10, family: 'Inter' },
                color: '#855B6E',
                callback: function(val) {
                  return val >= 1000 ? `$${val / 1000}k` : `$${val}`;
                }
              }
            }
          }
        }
      });
    }

    // 5. Net Worth Line Chart (For Tab 8)
    const netWorthCanvas = document.getElementById('annualNetWorthChart');
    if (netWorthCanvas) {
      if (this.netWorthLineChart) this.netWorthLineChart.destroy();

      const netMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const currentNetWorth = 24650;
      const trajectory = netMonths.map((m, i) => currentNetWorth - (6 * 550) + (i * 620));

      this.netWorthLineChart = new Chart(netWorthCanvas.getContext('2d'), {
        type: 'line',
        data: {
          labels: netMonths,
          datasets: [{
            label: 'Net Wealth Trajectory',
            data: trajectory,
            borderColor: '#0F172A',
            backgroundColor: 'rgba(15, 23, 42, 0.08)',
            fill: true,
            tension: 0.4,
            borderWidth: 3,
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#0F172A',
            pointRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              grid: { color: 'rgba(0,0,0,0.04)' },
              ticks: { font: { size: 10 } }
            },
            x: {
              grid: { display: false },
              ticks: { font: { size: 10 } }
            }
          }
        }
      });
    }

    // 6. Chart 6: Weekly Sprint Burn Pace (4-Week Comparison)
    const weeklyBurnCanvas = document.getElementById('weeklyBurnBarChart');
    if (weeklyBurnCanvas) {
      if (this.weeklyBurnChart) this.weeklyBurnChart.destroy();

      const weeks = ['Week 1 (1st-7th)', 'Week 2 (8th-14th)', 'Week 3 (15th-21st)', 'Week 4 (22nd-31st)'];
      const quotaData = [350, 350, 350, 350];
      const spentData = [340, 110, 0, 0];

      this.weeklyBurnChart = new Chart(weeklyBurnCanvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels: weeks,
          datasets: [
            {
              label: 'Planned Quota',
              data: quotaData,
              backgroundColor: 'rgba(226, 232, 240, 0.8)',
              borderRadius: 6,
              borderSkipped: false
            },
            {
              label: 'Actual Burn',
              data: spentData,
              backgroundColor: '#10B981',
              borderRadius: 6,
              borderSkipped: false
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'top',
              labels: { font: { size: 10, family: 'sans-serif' }, boxWidth: 12 }
            },
            tooltip: {
              callbacks: {
                label: function(ctx) { return ` ${ctx.dataset.label}: $${ctx.raw}`; }
              }
            }
          },
          scales: {
            x: { grid: { display: false }, ticks: { font: { size: 9 } } },
            y: { grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 9 } } }
          }
        }
      });
    }

    // 7. Chart 7: Where Did The Money Go? (Horizontal Category Ranking)
    const catRankCanvas = document.getElementById('categoryRankBarChart');
    if (catRankCanvas) {
      if (this.categoryRankChart) this.categoryRankChart.destroy();

      const catRankData = this.getCategoryRankData();

      this.categoryRankChart = new Chart(catRankCanvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels: catRankData.labels,
          datasets: [{
            label: 'Total Spent',
            data: catRankData.data,
            backgroundColor: [
              '#0F172A', '#10B981', '#3B82F6', '#F59E0B', 
              '#EC4899', '#8B5CF6', '#14B8A6', '#64748B'
            ],
            borderRadius: 6,
            borderSkipped: false
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function(ctx) { return ` Spent: $${ctx.raw}`; }
              }
            }
          },
          scales: {
            x: { grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 9 } } },
            y: { grid: { display: false }, ticks: { font: { size: 10, weight: 'bold' } } }
          }
        }
      });
    }

    // 8. Chart 8: 12-Month Inflow vs Outflow vs Net Retained (Full Year Comparison)
    const fullYearCanvas = document.getElementById('fullYearFlowBarChart');
    if (fullYearCanvas) {
      if (this.fullYearFlowChart) this.fullYearFlowChart.destroy();

      const allMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const inflows = [4200, 4200, 4500, 4200, 4800, 4200, 5050, 4400, 4600, 4500, 4900, 6400];
      const outflows = [2600, 2550, 2700, 2600, 2800, 2750, 2650, 2700, 2800, 2750, 2900, 3400];
      const savings = inflows.map((inf, i) => inf - outflows[i]);

      this.fullYearFlowChart = new Chart(fullYearCanvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels: allMonths,
          datasets: [
            {
              label: 'Inflow',
              data: inflows,
              backgroundColor: '#10B981',
              borderRadius: 4,
              borderSkipped: false
            },
            {
              label: 'Outflow',
              data: outflows,
              backgroundColor: '#64748B',
              borderRadius: 4,
              borderSkipped: false
            },
            {
              label: 'Net Saved',
              data: savings,
              backgroundColor: '#3B82F6',
              borderRadius: 4,
              borderSkipped: false
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'top',
              labels: { font: { size: 10 }, boxWidth: 10 }
            },
            tooltip: {
              callbacks: {
                label: function(ctx) { return ` ${ctx.dataset.label}: $${ctx.raw}`; }
              }
            }
          },
          scales: {
            x: { grid: { display: false }, ticks: { font: { size: 9 } } },
            y: { grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 9 } } }
          }
        }
      });
    }

    // 9. Chart 9: Financial Health & Spending Balance (Radar / Spider Chart)
    const radarCanvas = document.getElementById('financialRadarChart');
    if (radarCanvas) {
      if (this.radarChart) this.radarChart.destroy();

      this.radarChart = new Chart(radarCanvas.getContext('2d'), {
        type: 'radar',
        data: {
          labels: ['Housing Shield', 'Living & Nutrition', 'Transit & EV', 'Wealth & Savings', 'Debt Freedom', 'Lifestyle & Culture'],
          datasets: [
            {
              label: 'Target Benchmark',
              data: [90, 85, 80, 85, 90, 75],
              borderColor: 'rgba(100, 116, 139, 0.4)',
              backgroundColor: 'rgba(100, 116, 139, 0.06)',
              borderWidth: 1.5,
              pointRadius: 2
            },
            {
              label: 'Current Execution',
              data: [95, 80, 88, 84, 88, 72],
              borderColor: '#10B981',
              backgroundColor: 'rgba(16, 185, 129, 0.22)',
              borderWidth: 2.5,
              pointBackgroundColor: '#10B981',
              pointBorderColor: '#FFFFFF',
              pointRadius: 4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'top',
              labels: { font: { size: 10, family: 'sans-serif' }, boxWidth: 12 }
            },
            tooltip: {
              callbacks: {
                label: function(ctx) { return ` ${ctx.dataset.label}: ${ctx.raw}% Score`; }
              }
            }
          },
          scales: {
            r: {
              angleLines: { color: 'rgba(0,0,0,0.06)' },
              grid: { color: 'rgba(0,0,0,0.06)' },
              pointLabels: { font: { size: 10, weight: 'bold' }, color: '#334155' },
              ticks: { display: false, maxTicksLimit: 5 },
              suggestedMin: 50,
              suggestedMax: 100
            }
          }
        }
      });
    }
  },

  getCategoryRankData() {
    const s = window.AppState.get();
    let catTotals = {};
    if (s.envelopes && s.envelopes.length > 0) {
      s.envelopes.forEach(e => {
        const name = e.name.replace(/[^\w\s]/gi, '').trim().split(' ')[0] || 'Expense';
        catTotals[name] = (catTotals[name] || 0) + (Number(e.spent) || 0);
      });
    }
    if (s.bills && s.bills.length > 0) {
      s.bills.forEach(b => {
        if (b.paid) {
          catTotals[b.category || 'Housing'] = (catTotals[b.category || 'Housing'] || 0) + Number(b.amount || 0);
        }
      });
    }
    // Fallback if empty
    if (Object.keys(catTotals).length === 0) {
      catTotals = {
        'Housing': 1200, 'Groceries': 340, 'Dining': 145,
        'Transit': 110, 'Shopping': 85, 'Tech': 90, 'Utilities': 70, 'Healthcare': 50
      };
    }
    const sorted = Object.entries(catTotals).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const labels = sorted.map(x => x[0]);
    const data = sorted.map(x => x[1]);
    return { labels, data };
  },

  updateCharts() {
    if (!window.Chart) return;
    const cData = this.getChartData();

    // 1. Update Donut Chart
    if (this.pieChart) {
      this.pieChart.data.labels = cData.labels;
      this.pieChart.data.datasets[0].data = cData.data;
      this.pieChart.data.datasets[0].backgroundColor = cData.palette;
      this.pieChart.update();
    }
    const donutCenter = document.getElementById('donutCenterTotal');
    if (donutCenter) {
      donutCenter.textContent = window.formatMoney ? window.formatMoney(cData.totalExpense) : `$${cData.totalExpense}`;
    }

    // Update legend list
    const legendList = document.getElementById('categoryLegendList');
    if (legendList) {
      legendList.innerHTML = cData.labels.map((lbl, idx) => {
        const amt = cData.data[idx];
        const pct = cData.totalExpense > 0 ? ((amt / cData.totalExpense) * 100).toFixed(1) : 0;
        const color = cData.palette[idx] || '#BA3B6B';
        return `
          <div class="flex items-center justify-between py-0.5">
            <span class="flex items-center space-x-1.5">
              <span class="w-2 h-2 rounded-full" style="background-color: ${color}"></span>
              <span>${lbl}</span>
            </span>
            <span class="font-bold text-aura-text">${pct}%</span>
          </div>
        `;
      }).join('');
    }

    // 2. Update Gauge Chart
    if (this.budgetGaugeChart) {
      this.budgetGaugeChart.data.datasets[0].data = [cData.budgetUsedPct, Math.max(0, 100 - cData.budgetUsedPct)];
      this.budgetGaugeChart.update();
    }
    const gaugePct = document.getElementById('gaugePctDisplay');
    if (gaugePct) gaugePct.textContent = `${cData.budgetUsedPct}%`;
    const gaugeSpent = document.getElementById('gaugeSpentDisplay');
    if (gaugeSpent) {
      gaugeSpent.textContent = window.formatMoney ? window.formatMoney(cData.totalExpense) : `$${cData.totalExpense}`;
    }

    // 3. Update Monthly Bar Chart
    if (this.monthlyBarChart) {
      const baseAmounts = [2100, 2300, 2500, 2400, 2650, 2300, 2500, 2200, 2400, 2500, 2650, 2650];
      baseAmounts[6] = cData.totalExpense;
      this.monthlyBarChart.data.datasets[0].data = baseAmounts;
      this.monthlyBarChart.update();
    }

    // 4. Update Line Chart
    if (this.lineChart) {
      const spendLine = [2100, 2300, 2500, 2400, 2650, 2300, 2500, 2200, 2400, 2500, 2650, 2650];
      const saveLine = [1100, 1150, 1200, 1100, 1300, 1200, 1250, 1350, 1200, 1300, 1400, 1450];
      spendLine[6] = cData.totalExpense;
      saveLine[6] = cData.netSavings;
      this.lineChart.data.datasets[0].data = spendLine;
      this.lineChart.data.datasets[1].data = saveLine;
      this.lineChart.update();
    }

    // 5. Update Weekly Burn Chart
    if (this.weeklyBurnChart) {
      this.weeklyBurnChart.update();
    }

    // 6. Update Category Rank Chart
    if (this.categoryRankChart) {
      const crData = this.getCategoryRankData();
      this.categoryRankChart.data.labels = crData.labels;
      this.categoryRankChart.data.datasets[0].data = crData.data;
      this.categoryRankChart.update();
    }

    // 7. Update Full Year Flow Chart
    if (this.fullYearFlowChart) {
      this.fullYearFlowChart.update();
    }

    if (this.radarChart) {
      this.radarChart.update();
    }

    if (this.netWorthLineChart) this.netWorthLineChart.update();
  }
};

// Interactive Money Mood Logger
window.logMoneyMood = function(moodType) {
  const elemMap = {
    calm: 'moodCountCalm',
    excited: 'moodCountExcited',
    neutral: 'moodCountNeutral',
    anxious: 'moodCountAnxious',
    stressed: 'moodCountStressed'
  };
  const elId = elemMap[moodType];
  const el = document.getElementById(elId);
  if (el) {
    let current = parseInt(el.textContent) || 0;
    el.textContent = current + 1;
    el.classList.add('scale-125', 'text-aura-primary');
    setTimeout(() => el.classList.remove('scale-125', 'text-aura-primary'), 300);
  }
  if (window.playChime) window.playChime('coin');
};
