// ============================================================================
// ~/financas — Compound Interest, SAC vs Price, and Real Return (Fisher)
// ============================================================================

import { createWorkspaceShell } from './shell.js';

let rerenderAll = null;

const shell = createWorkspaceShell({
  nav: {
    pageId: 'finance',
    groupLabel: { pt: 'FINANÇAS // SIMULADORES', en: 'FINANCE // SIMULATORS' },
    sections: [
      { id: 'compound', path: 'juros', label: { pt: 'Juros Compostos', en: 'Compound Interest' } },
      { id: 'amort', path: 'sac-price', label: { pt: 'SAC vs Price', en: 'SAC vs Price' } },
      { id: 'real-return', path: 'fisher', label: { pt: 'Rentab. Real', en: 'Real Return' } }
    ]
  },
  translations: {
    pt: {
      docTitle: 'Finanças & Contabilidade — Paulo Henrique Rezende | ~/financas',
      finSideSub: 'TI & Ciências Contábeis',
      finBadge: 'FINANÇAS // SIMULADORES',
      finKicker: 'TI × CONTABILIDADE & FINANÇAS',
      finSubLoc: 'Matemática financeira aplicada · 100% local',
      finTitlePrefix: 'Finanças',
      finSubtitle: 'Simuladores financeiros e contábeis desenvolvidos na interseção entre Engenharia de Software e Ciências Contábeis.',
      cmpTitle: 'Juros Compostos & Evolução Patrimonial',
      cmpSubtitle: 'Simule aportes mensais e visualize ano a ano o poder dos juros compostos sobre o capital investido.',
      cmpInit: 'Valor Inicial (R$)',
      cmpMonthly: 'Aporte Mensal (R$)',
      cmpRate: 'Taxa Anual (% a.a.)',
      cmpYears: 'Período (Anos)',
      cmpKpiTotal: 'Patrimônio Final',
      cmpKpiInvested: 'Total Investido',
      cmpKpiInterest: 'Juros Acumulados',
      cmpKpiPassive: 'Renda Mensal Estimada',
      cmpChartLabel: 'EVOLUÇÃO ANUAL (CAPITAL VS JUROS)',
      cmpLegCap: 'Investido',
      cmpLegInt: 'Juros',
      amTitle: 'Simulador de Financiamento: SAC vs Price',
      amSubtitle: 'Compare parcela inicial, parcela final, total de juros e economia real entre os sistemas SAC e Tabela Price.',
      amPrincipal: 'Valor Financiado (R$)',
      amRate: 'Taxa Anual (% a.a.)',
      amMonths: 'Prazo (Meses)',
      amFirst: '1ª Parcela',
      amLast: 'Última Parcela',
      amInterest: 'Total em Juros',
      amTotal: 'Total Pago',
      amScheduleSummary: 'Ver primeiras 12 parcelas (SAC vs Price)',
      amThSac: 'Parcela SAC',
      amThSacBal: 'Saldo SAC',
      amThPr: 'Parcela Price',
      amThPrBal: 'Saldo Price',
      amSavingMsg: (val) => `✓ Economia estimada no sistema SAC em relação à Tabela Price: ${val}`,
      rrTitle: 'Rentabilidade Real (Equação de Fisher)',
      rrSubtitle: 'Calcule o ganho real acima da inflação (IPCA) sem cair na armadilha da subtração simples.',
      rrNom: 'Retorno Nominal (% a.a.)',
      rrInf: 'Inflação / IPCA (% a.a.)',
      rrTax: 'Alíquota IR (% sobre ganho)',
      rrNetNom: 'Retorno Líquido (pós-IR)',
      rrReal: 'Ganho Real Anual (Fisher)',
      rrReal10y: 'Poder de Compra em 10 Anos',
      rrFormula: 'Fórmula Aplicada'
    },
    en: {
      docTitle: 'Finance & Accounting — Paulo Henrique Rezende | ~/financas',
      finSideSub: 'IT & Accounting',
      finBadge: 'FINANCE // SIMULATORS',
      finKicker: 'SOFTWARE ENG × ACCOUNTING',
      finSubLoc: 'Applied financial math · 100% local',
      finTitlePrefix: 'Finance',
      finSubtitle: 'Financial and accounting simulators built at the intersection of Software Engineering and Accounting.',
      cmpTitle: 'Compound Interest & Wealth Growth',
      cmpSubtitle: 'Simulate monthly contributions and visualize year-by-year compounding over principal.',
      cmpInit: 'Initial Deposit',
      cmpMonthly: 'Monthly Contribution',
      cmpRate: 'Annual Rate (% p.a.)',
      cmpYears: 'Period (Years)',
      cmpKpiTotal: 'Final Balance',
      cmpKpiInvested: 'Total Invested',
      cmpKpiInterest: 'Total Interest',
      cmpKpiPassive: 'Est. Monthly Income',
      cmpChartLabel: 'YEARLY GROWTH (PRINCIPAL VS INTEREST)',
      cmpLegCap: 'Principal',
      cmpLegInt: 'Interest',
      amTitle: 'Loan Amortization: SAC vs Price',
      amSubtitle: 'Compare first installment, last installment, total interest, and savings between SAC and fixed-payment Price.',
      amPrincipal: 'Loan Amount',
      amRate: 'Annual Rate (% p.a.)',
      amMonths: 'Term (Months)',
      amFirst: '1st Payment',
      amLast: 'Last Payment',
      amInterest: 'Total Interest',
      amTotal: 'Total Paid',
      amScheduleSummary: 'View first 12 installments (SAC vs Price)',
      amThSac: 'SAC Payment',
      amThSacBal: 'SAC Balance',
      amThPr: 'Price Payment',
      amThPrBal: 'Price Balance',
      amSavingMsg: (val) => `✓ Estimated total savings with SAC over Price: ${val}`,
      rrTitle: 'Real Return Calculator (Fisher Equation)',
      rrSubtitle: 'Compute true inflation-adjusted return (after tax & inflation) without simple-subtraction distortion.',
      rrNom: 'Nominal Return (% p.a.)',
      rrInf: 'Inflation / CPI (% p.a.)',
      rrTax: 'Tax Rate (% on gains)',
      rrNetNom: 'Net Nominal Return',
      rrReal: 'Annual Real Return (Fisher)',
      rrReal10y: '10-Year Purchasing Power',
      rrFormula: 'Formula Used'
    }
  },
  onLangChange: () => { if (typeof rerenderAll === 'function') rerenderAll(); },
  onThemeChange: () => { if (typeof rerenderAll === 'function') rerenderAll(); }
});

function fmtMoney(val) {
  const isEn = shell.getLang() === 'en';
  return new Intl.NumberFormat(isEn ? 'en-US' : 'pt-BR', {
    style: 'currency',
    currency: isEn ? 'USD' : 'BRL'
  }).format(val);
}

// ============================================================================
// 01: Compound Interest + Canvas Chart
// ============================================================================

function initCompound() {
  const initEl = document.getElementById('cmp-init');
  const monEl = document.getElementById('cmp-monthly');
  const rateEl = document.getElementById('cmp-rate');
  const yrsEl = document.getElementById('cmp-years');
  const canvas = document.getElementById('cmp-chart');
  if (!initEl || !canvas) return () => {};

  const ctx = canvas.getContext('2d');

  function update() {
    const P = Math.max(0, Number(initEl.value) || 0);
    const M = Math.max(0, Number(monEl.value) || 0);
    const annual = Math.max(0, Number(rateEl.value) || 0) / 100;
    const years = Math.max(1, Math.min(50, Math.round(Number(yrsEl.value) || 1)));
    const monthlyRate = Math.pow(1 + annual, 1 / 12) - 1;

    let balance = P;
    let invested = P;
    const series = [];

    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + monthlyRate) + M;
        invested += M;
      }
      series.push({ year: y, invested, interest: Math.max(0, balance - invested), total: balance });
    }

    const totalInt = Math.max(0, balance - invested);
    const estMonthlyPassive = balance * monthlyRate;

    document.getElementById('cmp-out-total').textContent = fmtMoney(balance);
    document.getElementById('cmp-out-invested').textContent = fmtMoney(invested);
    document.getElementById('cmp-out-interest').textContent = fmtMoney(totalInt);
    document.getElementById('cmp-out-passive').textContent = `${fmtMoney(estMonthlyPassive)}/m`;

    // Draw Canvas Stacked Bar Chart
    const cs = getComputedStyle(document.documentElement);
    const bg = cs.getPropertyValue('--field-bg').trim() || '#0e0e14';
    const brand = cs.getPropertyValue('--brand').trim() || '#9ece6a';
    const accent = cs.getPropertyValue('--accent-2').trim() || '#7aa2f7';
    const muted = cs.getPropertyValue('--text-muted').trim() || '#939bc2';
    const gridCol = cs.getPropertyValue('--border-subtle').trim() || '#292e42';

    const W = canvas.width;
    const H = canvas.height;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const padL = 16;
    const padR = 16;
    const padT = 18;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = Math.max(1, series[series.length - 1]?.total || 1);

    // Horizontal grid lines
    ctx.strokeStyle = gridCol;
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const y = padT + (plotH * g) / 4;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();
    }

    const step = plotW / series.length;
    const barW = Math.max(4, step * 0.68);
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';

    const labelEvery = series.length > 20 ? 5 : series.length > 10 ? 2 : 1;

    series.forEach((pt, idx) => {
      const x = padL + idx * step + (step - barW) / 2;
      const capH = (pt.invested / maxVal) * plotH;
      const intH = (pt.interest / maxVal) * plotH;

      ctx.fillStyle = accent;
      ctx.fillRect(x, padT + plotH - capH, barW, capH);

      ctx.fillStyle = brand;
      ctx.fillRect(x, padT + plotH - capH - intH, barW, intH);

      if (pt.year === 1 || pt.year === years || pt.year % labelEvery === 0) {
        ctx.fillStyle = muted;
        ctx.fillText(`${pt.year}a`, x + barW / 2, H - 8);
      }
    });
  }

  [initEl, monEl, rateEl, yrsEl].forEach((el) => el.addEventListener('input', update));
  update();
  return update;
}

// ============================================================================
// 02: SAC vs Price Simulator
// ============================================================================

function initAmort() {
  const prinEl = document.getElementById('am-principal');
  const rateEl = document.getElementById('am-rate');
  const monEl = document.getElementById('am-months');
  const tbody = document.getElementById('am-table-body');
  const savEl = document.getElementById('am-savings');
  if (!prinEl || !tbody) return () => {};

  function update() {
    const P = Math.max(100, Number(prinEl.value) || 0);
    const annual = Math.max(0.01, Number(rateEl.value) || 0.01) / 100;
    const n = Math.max(1, Math.min(480, Math.round(Number(monEl.value) || 1)));
    const i = Math.pow(1 + annual, 1 / 12) - 1;

    // SAC
    const amortSac = P / n;
    let balSac = P;
    let totalSac = 0;
    let firstSac = 0;
    let lastSac = 0;

    // Price
    const pmtPrice = P * (i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
    let balPr = P;
    const totalPrice = pmtPrice * n;

    const rowsHtml = [];
    for (let m = 1; m <= n; m++) {
      const intSac = balSac * i;
      const pmtSac = amortSac + intSac;
      balSac = Math.max(0, balSac - amortSac);
      totalSac += pmtSac;
      if (m === 1) firstSac = pmtSac;
      if (m === n) lastSac = pmtSac;

      const intPr = balPr * i;
      const amortPr = pmtPrice - intPr;
      balPr = Math.max(0, balPr - amortPr);

      if (m <= 12) {
        rowsHtml.push(`
          <tr>
            <td>${m}</td>
            <td>${fmtMoney(pmtSac)}</td>
            <td>${fmtMoney(balSac)}</td>
            <td>${fmtMoney(pmtPrice)}</td>
            <td>${fmtMoney(balPr)}</td>
          </tr>
        `);
      }
    }

    document.getElementById('am-sac-first').textContent = fmtMoney(firstSac);
    document.getElementById('am-sac-last').textContent = fmtMoney(lastSac);
    document.getElementById('am-sac-int').textContent = fmtMoney(totalSac - P);
    document.getElementById('am-sac-total').textContent = fmtMoney(totalSac);

    document.getElementById('am-pr-first').textContent = fmtMoney(pmtPrice);
    document.getElementById('am-pr-last').textContent = fmtMoney(pmtPrice);
    document.getElementById('am-pr-int').textContent = fmtMoney(totalPrice - P);
    document.getElementById('am-pr-total').textContent = fmtMoney(totalPrice);

    const diff = Math.max(0, totalPrice - totalSac);
    savEl.textContent = shell.getDict().amSavingMsg(fmtMoney(diff));
    tbody.innerHTML = rowsHtml.join('');
  }

  [prinEl, rateEl, monEl].forEach((el) => el.addEventListener('input', update));
  update();
  return update;
}

// ============================================================================
// 03: Real Return (Fisher Equation)
// ============================================================================

function initRealReturn() {
  const nomEl = document.getElementById('rr-nom');
  const infEl = document.getElementById('rr-inf');
  const taxEl = document.getElementById('rr-tax');
  if (!nomEl) return () => {};

  function update() {
    const nom = (Number(nomEl.value) || 0) / 100;
    const inf = (Number(infEl.value) || 0) / 100;
    const tax = Math.max(0, Math.min(100, Number(taxEl.value) || 0)) / 100;

    const netNom = nom * (1 - tax);
    const real = ((1 + netNom) / (1 + inf)) - 1;
    const gain10y = (Math.pow(1 + real, 10) - 1) * 100;

    document.getElementById('rr-out-net').textContent = `${(netNom * 100).toFixed(2)}% a.a.`;
    document.getElementById('rr-out-real').textContent = `${(real * 100).toFixed(2)}% a.a.`;
    document.getElementById('rr-out-10y').textContent = `${gain10y >= 0 ? '+' : ''}${gain10y.toFixed(1)}%`;
  }

  [nomEl, infEl, taxEl].forEach((el) => el.addEventListener('input', update));
  update();
  return update;
}

const u1 = initCompound();
const u2 = initAmort();
const u3 = initRealReturn();
rerenderAll = () => { u1(); u2(); u3(); };
