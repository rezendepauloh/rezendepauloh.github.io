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
      { id: 'real-return', path: 'fisher', label: { pt: 'Rentab. Real', en: 'Real Return' } },
      { id: 'cdb-lci', path: 'cdb-lci', label: { pt: 'CDB vs LCI/LCA', en: 'CDB vs LCI/LCA' } },
      { id: 'clt', path: 'clt', label: { pt: 'Salário CLT', en: 'CLT Net Salary' } },
      { id: 'fire', path: 'fire', label: { pt: 'Reserva & FIRE', en: 'Emergency & FIRE' } },
      { id: 'markup', path: 'markup', label: { pt: 'Markup & Equil.', en: 'Markup & B/E' } },
      { id: 'rates', path: 'taxas', label: { pt: 'Conversor Taxas', en: 'Rate Converter' } },
      { id: 'fixed-income', path: 'renda-fixa', label: { pt: 'Renda Fixa (CDB/LCI)', en: 'Fixed Income (CDB/LCI)' } }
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
      rrFormula: 'Fórmula Aplicada',
      finSearchLabel: 'Filtrar simuladores',
      finSearchPlaceholder: 'Buscar simulador (ex.: juros, cdb, clt, fire, markup, taxas)...',
      finFavsOnly: 'Favoritos',
      finEmpty: 'Nenhum simulador encontrado com esse filtro.',
      cdbTitle: 'Comparador CDB vs LCI / LCA (Equivalência de IR)',
      cdbSubtitle: 'Descubra qual título rende mais líquido aplicando a tabela regressiva de IR da renda fixa brasileira.',
      cdbCdi: 'CDI Atual (% a.a.)',
      cdbPct: 'Taxa do CDB (% do CDI)',
      lciPct: 'Taxa da LCI/LCA (% do CDI)',
      cdbDays: 'Prazo do Resgate',
      cdbOutNet: 'CDB Líquido (% a.a.)',
      lciOutNet: 'LCI/LCA Isenta (% a.a.)',
      cdbEquiv: 'LCI Equivalente ao CDB',
      lciEquiv: 'CDB Equivalente à LCI',
      cdbWinCdb: (diff) => `✓ O CDB vence por +${diff} p.p. ao ano (líquido de IR).`,
      cdbWinLci: (diff) => `✓ A LCI/LCA vence por +${diff} p.p. ao ano (isenta de IR).`,
      cdbTie: '≈ Empate técnico entre o CDB líquido e a LCI/LCA.',
      cltTitle: 'Salário Líquido CLT (INSS + IRRF Progressivo)',
      cltSubtitle: 'Cálculo por faixas progressivas de INSS e IRRF, escolhendo automaticamente a opção mais vantajosa entre deduções legais e desconto simplificado.',
      cltGross: 'Salário Bruto (R$)',
      cltDeps: 'Dependentes',
      cltOther: 'Outros Descontos (R$)',
      cltOutNet: 'Salário Líquido',
      cltOutInss: 'INSS Progressivo',
      cltOutIrrf: 'IRRF Retido',
      cltOutEff: 'Alíquota Efetiva Total',
      cltModeSimp: 'Regime IRRF aplicado: Desconto Simplificado mensal (mais vantajoso).',
      cltModeLegal: 'Regime IRRF aplicado: Deduções Legais (INSS + dependentes).',
      fireTitle: 'Reserva de Emergência & Meta FIRE',
      fireSubtitle: 'Dimensione sua reserva de liquidez (6 a 12 meses) e o patrimônio necessário para independência financeira pela taxa segura de retirada (SWR).',
      fireCost: 'Custo de Vida Mensal (R$)',
      fireMonths: 'Meses de Reserva',
      fireSwr: 'Taxa Retirada Anual (% SWR)',
      fireSave: 'Aporte Mensal (R$)',
      fireOutRes: 'Reserva Ideal',
      fireOutResTime: 'Tempo p/ Reserva',
      fireOutNum: 'Patrimônio FIRE',
      fireOutMult: 'Multiplicador Anual',
      fireMonthsUnit: (m) => `${m} meses`,
      mkTitle: 'Margem, Markup & Ponto de Equilíbrio (Contábil)',
      mkSubtitle: 'Forme o preço de venda corretamente a partir do custo unitário, impostos/comissões, margem desejada e custos fixos mensais.',
      mkCost: 'Custo Variável Unit. (R$)',
      mkTax: 'Impostos + Taxas (%)',
      mkMargin: 'Margem de Lucro Alvo (%)',
      mkFixed: 'Custos Fixos Mensais (R$)',
      mkOutPrice: 'Preço de Venda Sugerido',
      mkOutMult: 'Markup Multiplicador',
      mkOutMc: 'Margem de Contribuição',
      mkOutBe: 'Ponto de Equilíbrio',
      mkInvalid: 'Impostos + Margem ≥ 100%',
      mkUnits: (u) => `${u} unid./mês`,
      rtTitle: 'Conversor de Taxas Equivalentes',
      rtSubtitle: 'Converta taxas compostas entre anual (% a.a.), mensal (% a.m.) e diária útil (252 dias úteis / ano) instantaneamente.',
      rtVal: 'Taxa (%)',
      rtUnit: 'Período da Taxa',
      rtDays: 'Base Dias Úteis / Ano',
      rtOutYear: 'Taxa Anual (% a.a.)',
      rtOutMonth: 'Taxa Mensal (% a.m.)',
      rtOutDay: 'Taxa Diária (% a.d.)',
      rtOutSemi: 'Taxa Semestral (% a.s.)',
      fiTitle: 'Simulador de Renda Fixa (CDB, LCI/LCA, Pré & IPCA+)',
      fiSubtitle: 'Calcule o rendimento aproximado bruto e líquido com tabela regressiva de IR (22,5% a 15%), IOF para prazos menores que 30 dias e opção de aportes mensais.',
      fiType: 'Tipo de Investimento',
      fiInitial: 'Montante Inicial (R$)',
      fiMonthly: 'Aporte Mensal (R$)',
      fiBaseCdi: 'CDI Atual (% a.a.)',
      fiBaseIpca: 'IPCA Estimado (% a.a.)',
      fiRateCdi: 'Taxa (% do CDI)',
      fiRatePre: 'Taxa Prefixada (% a.a.)',
      fiRateIpca: 'Juro Real + (% a.a.)',
      fiTerm: 'Tempo de Aplicação',
      fiUnit: 'Unidade do Prazo',
      fiOutInvested: 'Total Investido',
      fiOutGross: 'Valor Bruto Final',
      fiOutGrossProfit: 'Rendimento Bruto',
      fiOutTax: 'IR + IOF Retido',
      fiOutNetProfit: 'Rendimento Líquido',
      fiOutNet: 'Valor Líquido Final',
      fiSummaryExempt: (days, grossAa, netPct) => `✓ Isento de IR e IOF (${days} dias) · Taxa efetiva: ${grossAa}% a.a. · Rentabilidade líquida no período: +${netPct}%.`,
      fiSummaryTaxed: (days, irPct, iofText, grossAa, netAa, netPct) => `IR regressivo: ${irPct}% (${days} dias)${iofText} · Bruto: ${grossAa}% a.a. · Líquido equiv.: ${netAa}% a.a. (+${netPct}% no período).`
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
      rrFormula: 'Formula Used',
      finSearchLabel: 'Filter simulators',
      finSearchPlaceholder: 'Search simulator (e.g., compound, cdb, clt, fire, markup, rates)...',
      finFavsOnly: 'Favorites',
      finEmpty: 'No simulators match that filter.',
      cdbTitle: 'CDB vs LCI / LCA Comparator (Tax Equivalence)',
      cdbSubtitle: 'Compare taxable fixed-income (progressive Brazilian IR table) against tax-exempt LCI/LCA.',
      cdbCdi: 'Current CDI (% p.a.)',
      cdbPct: 'CDB Rate (% of CDI)',
      lciPct: 'LCI/LCA Rate (% of CDI)',
      cdbDays: 'Holding Period',
      cdbOutNet: 'Net CDB (% p.a.)',
      lciOutNet: 'Tax-Free LCI/LCA (% p.a.)',
      cdbEquiv: 'Equivalent LCI for CDB',
      lciEquiv: 'Equivalent CDB for LCI',
      cdbWinCdb: (diff) => `✓ CDB wins by +${diff} p.p. per year (after tax).`,
      cdbWinLci: (diff) => `✓ LCI/LCA wins by +${diff} p.p. per year (tax-free).`,
      cdbTie: '≈ Tie between net CDB and LCI/LCA.',
      cltTitle: 'Brazil CLT Net Salary (INSS + IRRF)',
      cltSubtitle: 'Progressive INSS & IRRF brackets, automatically picking the lower tax between legal deductions and simplified discount.',
      cltGross: 'Gross Salary (R$)',
      cltDeps: 'Dependents',
      cltOther: 'Other Deductions (R$)',
      cltOutNet: 'Net Salary',
      cltOutInss: 'Progressive INSS',
      cltOutIrrf: 'Withheld IRRF',
      cltOutEff: 'Total Effective Rate',
      cltModeSimp: 'IRRF regime used: Monthly Simplified Discount (lower tax).',
      cltModeLegal: 'IRRF regime used: Legal Deductions (INSS + dependents).',
      fireTitle: 'Emergency Fund & FIRE Target',
      fireSubtitle: 'Size your liquid emergency fund (6–12 months) and financial independence portfolio using your Safe Withdrawal Rate.',
      fireCost: 'Monthly Living Cost',
      fireMonths: 'Reserve Months',
      fireSwr: 'Safe Withdrawal Rate (% SWR)',
      fireSave: 'Monthly Savings',
      fireOutRes: 'Target Reserve',
      fireOutResTime: 'Time to Reserve',
      fireOutNum: 'FIRE Portfolio',
      fireOutMult: 'Annual Multiplier',
      fireMonthsUnit: (m) => `${m} months`,
      mkTitle: 'Margin, Markup & Break-Even (Accounting)',
      mkSubtitle: 'Calculate selling price from unit variable cost, taxes/fees, target profit margin, and monthly fixed costs.',
      mkCost: 'Unit Variable Cost',
      mkTax: 'Taxes + Fees (%)',
      mkMargin: 'Target Profit Margin (%)',
      mkFixed: 'Monthly Fixed Costs',
      mkOutPrice: 'Suggested Selling Price',
      mkOutMult: 'Markup Multiplier',
      mkOutMc: 'Contribution Margin',
      mkOutBe: 'Break-Even Point',
      mkInvalid: 'Taxes + Margin ≥ 100%',
      mkUnits: (u) => `${u} units/mo`,
      rtTitle: 'Equivalent Interest Rate Converter',
      rtSubtitle: 'Convert compound interest rates between annual, monthly, semi-annual, and business-day (252 d/yr) rates instantly.',
      rtVal: 'Rate (%)',
      rtUnit: 'Rate Period',
      rtDays: 'Business Days / Year',
      rtOutYear: 'Annual Rate (% p.a.)',
      rtOutMonth: 'Monthly Rate (% p.m.)',
      rtOutDay: 'Daily Rate (% p.d.)',
      rtOutSemi: 'Semi-Annual (% p.s.)',
      fiTitle: 'Fixed Income Simulator (CDB, LCI/LCA, Fixed & IPCA+)',
      fiSubtitle: 'Estimate gross and net returns using the Brazilian regressive income tax table (22.5% to 15%), IOF under 30 days, and optional monthly contributions.',
      fiType: 'Investment Type',
      fiInitial: 'Initial Amount',
      fiMonthly: 'Monthly Contribution',
      fiBaseCdi: 'Current CDI (% p.a.)',
      fiBaseIpca: 'Estimated IPCA (% p.a.)',
      fiRateCdi: 'Rate (% of CDI)',
      fiRatePre: 'Fixed Rate (% p.a.)',
      fiRateIpca: 'Real Spread + (% p.a.)',
      fiTerm: 'Holding Period',
      fiUnit: 'Period Unit',
      fiOutInvested: 'Total Invested',
      fiOutGross: 'Gross Final Value',
      fiOutGrossProfit: 'Gross Profit',
      fiOutTax: 'IR + IOF Tax',
      fiOutNetProfit: 'Net Profit',
      fiOutNet: 'Net Final Value',
      fiSummaryExempt: (days, grossAa, netPct) => `✓ Tax-exempt LCI/LCA (${days} days) · Effective rate: ${grossAa}% p.a. · Net return in period: +${netPct}%.`,
      fiSummaryTaxed: (days, irPct, iofText, grossAa, netAa, netPct) => `Regressive IR: ${irPct}% (${days} days)${iofText} · Gross: ${grossAa}% p.a. · Net equiv.: ${netAa}% p.a. (+${netPct}% in period).`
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

// ============================================================================
// 04: CDB vs LCI/LCA (Tax Equivalence)
// ============================================================================

function initCdbVsLci() {
  const cdiEl = document.getElementById('cdb-cdi');
  const cdbEl = document.getElementById('cdb-pct');
  const lciEl = document.getElementById('lci-pct');
  const irEl = document.getElementById('cdb-days');
  if (!cdiEl) return () => {};

  function update() {
    const cdi = Math.max(0, Number(cdiEl.value) || 0);
    const cdbPct = Math.max(0, Number(cdbEl.value) || 0);
    const lciPct = Math.max(0, Number(lciEl.value) || 0);
    const ir = (Number(irEl.value) || 15) / 100;

    const cdbGross = cdi * (cdbPct / 100);
    const cdbNet = cdbGross * (1 - ir);
    const lciNet = cdi * (lciPct / 100);
    const equivLciPct = cdbPct * (1 - ir);
    const equivCdbPct = lciPct / (1 - ir);

    document.getElementById('cdb-out-net').textContent = `${cdbNet.toFixed(2)}%`;
    document.getElementById('lci-out-net').textContent = `${lciNet.toFixed(2)}%`;
    document.getElementById('cdb-out-equiv').textContent = `${equivLciPct.toFixed(1)}% CDI`;
    document.getElementById('lci-out-equiv').textContent = `${equivCdbPct.toFixed(1)}% CDI`;

    const verdict = document.getElementById('cdb-verdict');
    const diff = cdbNet - lciNet;
    const d = shell.getDict();
    if (Math.abs(diff) < 0.01) verdict.textContent = d.cdbTie;
    else if (diff > 0) verdict.textContent = d.cdbWinCdb(diff.toFixed(2));
    else verdict.textContent = d.cdbWinLci(Math.abs(diff).toFixed(2));
  }

  [cdiEl, cdbEl, lciEl, irEl].forEach((el) => el.addEventListener('input', update));
  irEl.addEventListener('change', update);
  update();
  return update;
}

// ============================================================================
// 05: Salário Líquido CLT (INSS + IRRF Progressivo)
// ============================================================================

function calcInss(gross) {
  const brackets = [
    [1518.00, 0.075],
    [2793.88, 0.09],
    [4190.83, 0.12],
    [8157.41, 0.14]
  ];
  let total = 0;
  let prev = 0;
  for (const [limit, rate] of brackets) {
    if (gross <= prev) break;
    total += (Math.min(gross, limit) - prev) * rate;
    prev = limit;
  }
  return total;
}

function calcIrrfFromBase(base) {
  if (base <= 2259.20) return 0;
  if (base <= 2826.65) return Math.max(0, base * 0.075 - 169.44);
  if (base <= 3751.05) return Math.max(0, base * 0.15 - 381.44);
  if (base <= 4664.68) return Math.max(0, base * 0.225 - 662.77);
  return Math.max(0, base * 0.275 - 896.00);
}

function initCltNet() {
  const grossEl = document.getElementById('clt-gross');
  const depsEl = document.getElementById('clt-deps');
  const otherEl = document.getElementById('clt-other');
  if (!grossEl) return () => {};

  function update() {
    const gross = Math.max(0, Number(grossEl.value) || 0);
    const deps = Math.max(0, Math.floor(Number(depsEl.value) || 0));
    const other = Math.max(0, Number(otherEl.value) || 0);

    const inss = calcInss(gross);
    const baseLegal = Math.max(0, gross - inss - deps * 189.59);
    const baseSimp = Math.max(0, gross - 564.80);
    const irrfLegal = calcIrrfFromBase(baseLegal);
    const irrfSimp = calcIrrfFromBase(baseSimp);
    const useSimp = irrfSimp < irrfLegal;
    const irrf = useSimp ? irrfSimp : irrfLegal;

    const net = Math.max(0, gross - inss - irrf - other);
    const eff = gross > 0 ? ((inss + irrf) / gross) * 100 : 0;

    document.getElementById('clt-out-net').textContent = fmtMoney(net);
    document.getElementById('clt-out-inss').textContent = fmtMoney(inss);
    document.getElementById('clt-out-irrf').textContent = fmtMoney(irrf);
    document.getElementById('clt-out-eff').textContent = `${eff.toFixed(1)}%`;
    document.getElementById('clt-note').textContent = useSimp ? shell.getDict().cltModeSimp : shell.getDict().cltModeLegal;
  }

  [grossEl, depsEl, otherEl].forEach((el) => el.addEventListener('input', update));
  update();
  return update;
}

// ============================================================================
// 06: Reserva de Emergência & Meta FIRE
// ============================================================================

function initFire() {
  const costEl = document.getElementById('fire-cost');
  const monthsEl = document.getElementById('fire-months');
  const swrEl = document.getElementById('fire-swr');
  const saveEl = document.getElementById('fire-save');
  if (!costEl) return () => {};

  function update() {
    const cost = Math.max(0, Number(costEl.value) || 0);
    const months = Math.max(1, Number(monthsEl.value) || 6);
    const swr = Math.max(0.5, Number(swrEl.value) || 4) / 100;
    const save = Math.max(1, Number(saveEl.value) || 1);

    const reserve = cost * months;
    const resMonths = Math.ceil(reserve / save);
    const fireNum = (cost * 12) / swr;
    const mult = 1 / swr;

    document.getElementById('fire-out-res').textContent = fmtMoney(reserve);
    document.getElementById('fire-out-restime').textContent = shell.getDict().fireMonthsUnit(resMonths);
    document.getElementById('fire-out-num').textContent = fmtMoney(fireNum);
    document.getElementById('fire-out-mult').textContent = `${mult.toFixed(1)}×`;
  }

  [costEl, monthsEl, swrEl, saveEl].forEach((el) => el.addEventListener('input', update));
  update();
  return update;
}

// ============================================================================
// 07: Margem, Markup & Ponto de Equilíbrio (Contábil)
// ============================================================================

function initMarkup() {
  const costEl = document.getElementById('mk-cost');
  const taxEl = document.getElementById('mk-tax');
  const marginEl = document.getElementById('mk-margin');
  const fixedEl = document.getElementById('mk-fixed');
  if (!costEl) return () => {};

  function update() {
    const cost = Math.max(0, Number(costEl.value) || 0);
    const tax = Math.max(0, Number(taxEl.value) || 0) / 100;
    const margin = Math.max(0, Number(marginEl.value) || 0) / 100;
    const fixed = Math.max(0, Number(fixedEl.value) || 0);

    const denom = 1 - tax - margin;
    if (denom <= 0.001) {
      document.getElementById('mk-out-price').textContent = shell.getDict().mkInvalid;
      document.getElementById('mk-out-mult').textContent = '—';
      document.getElementById('mk-out-mc').textContent = '—';
      document.getElementById('mk-out-be').textContent = '—';
      return;
    }

    const mult = 1 / denom;
    const price = cost * mult;
    const mcUnit = price * (1 - tax) - cost;
    const beUnits = mcUnit > 0 ? Math.ceil(fixed / mcUnit) : 0;

    document.getElementById('mk-out-price').textContent = fmtMoney(price);
    document.getElementById('mk-out-mult').textContent = `${mult.toFixed(2)}×`;
    document.getElementById('mk-out-mc').textContent = fmtMoney(mcUnit);
    document.getElementById('mk-out-be').textContent = shell.getDict().mkUnits(beUnits);
  }

  [costEl, taxEl, marginEl, fixedEl].forEach((el) => el.addEventListener('input', update));
  update();
  return update;
}

// ============================================================================
// 08: Conversor de Taxas Equivalentes
// ============================================================================

function initRateConverter() {
  const valEl = document.getElementById('rt-val');
  const unitEl = document.getElementById('rt-unit');
  const daysEl = document.getElementById('rt-days');
  if (!valEl) return () => {};

  function update() {
    const val = Math.max(0, Number(valEl.value) || 0) / 100;
    const unit = unitEl.value;
    const days = Math.max(200, Math.min(365, Number(daysEl.value) || 252));

    let annual = val;
    if (unit === 'month') annual = Math.pow(1 + val, 12) - 1;
    else if (unit === 'day') annual = Math.pow(1 + val, days) - 1;

    const monthly = Math.pow(1 + annual, 1 / 12) - 1;
    const daily = Math.pow(1 + annual, 1 / days) - 1;
    const semi = Math.pow(1 + annual, 1 / 2) - 1;

    document.getElementById('rt-out-year').textContent = `${(annual * 100).toFixed(3)}%`;
    document.getElementById('rt-out-month').textContent = `${(monthly * 100).toFixed(4)}%`;
    document.getElementById('rt-out-day').textContent = `${(daily * 100).toFixed(5)}%`;
    document.getElementById('rt-out-semi').textContent = `${(semi * 100).toFixed(3)}%`;
  }

  [valEl, unitEl, daysEl].forEach((el) => el.addEventListener('input', update));
  unitEl.addEventListener('change', update);
  update();
  return update;
}

// ============================================================================
// Search & Favorites (localStorage: phr-fin-favs)
// ============================================================================

function initFinanceFavorites() {
  const FAV_KEY = 'phr-fin-favs';
  const searchInput = document.getElementById('fin-search');
  const favFilterBtn = document.getElementById('fin-fav-filter');
  const favCountEl = document.getElementById('fin-fav-count');
  const emptyEl = document.getElementById('fin-empty');
  const sections = [...document.querySelectorAll('.fin-tool-section')];
  const favBtns = [...document.querySelectorAll('[data-fav-fin]')];

  let favs = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    if (Array.isArray(saved)) favs = new Set(saved);
  } catch (_) {}

  let onlyFavs = false;
  const saveFavs = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch (_) {} };

  function applyFilter() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;
    favBtns.forEach((btn) => {
      const isFav = favs.has(btn.dataset.favFin);
      btn.setAttribute('aria-pressed', String(isFav));
      btn.textContent = isFav ? '★' : '☆';
    });
    if (favCountEl) favCountEl.textContent = String(favs.size);
    if (favFilterBtn) favFilterBtn.setAttribute('aria-pressed', String(onlyFavs));

    sections.forEach((sec) => {
      const id = sec.dataset.finId;
      const hay = `${sec.textContent} ${sec.dataset.finTags || ''}`.toLowerCase();
      const show = (!onlyFavs || favs.has(id)) && (!q || hay.includes(q));
      sec.hidden = !show;
      if (show) visible++;
    });
    if (emptyEl) emptyEl.hidden = visible > 0;
  }

  favBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.favFin;
      if (favs.has(id)) favs.delete(id);
      else favs.add(id);
      shell.sfx.click();
      saveFavs();
      applyFilter();
    });
  });

  favFilterBtn?.addEventListener('click', () => { onlyFavs = !onlyFavs; shell.sfx.click(); applyFilter(); });
  searchInput?.addEventListener('input', applyFilter);
  applyFilter();
}

// 9. SIMULADOR DE RENDA FIXA (CDB, LCI/LCA, PRÉ & IPCA+)
const IOF_TABLE = [
  100, 96, 93, 90, 86, 83, 80, 76, 73, 70,
  66, 63, 60, 56, 53, 50, 46, 43, 40, 36,
  33, 30, 26, 23, 20, 16, 13, 10, 6, 3, 0
];

function getRegressiveIrRate(days) {
  if (days <= 180) return 0.225;
  if (days <= 360) return 0.20;
  if (days <= 720) return 0.175;
  return 0.15;
}

function getIofRate(days) {
  const d = Math.max(0, Math.floor(days));
  if (d >= 30) return 0;
  return (IOF_TABLE[d] ?? 0) / 100;
}

function initFixedIncome() {
  const typeEl = document.getElementById('fi-type');
  const initEl = document.getElementById('fi-initial');
  const monEl = document.getElementById('fi-monthly');
  const baseEl = document.getElementById('fi-base');
  const rateEl = document.getElementById('fi-rate');
  const termEl = document.getElementById('fi-term');
  const unitEl = document.getElementById('fi-unit');
  const baseLabelEl = document.getElementById('fi-base-label');
  const rateLabelEl = document.getElementById('fi-rate-label');
  const summaryEl = document.getElementById('fi-summary');
  if (!typeEl || !initEl) return () => {};

  function syncLabels() {
    const d = shell.getDict();
    const t = typeEl.value;
    const baseField = baseEl?.closest('.form-field');
    if (t === 'pre' || t === 'lci-pre') {
      if (baseField) baseField.hidden = true;
      if (rateLabelEl) rateLabelEl.textContent = d.fiRatePre;
    } else if (t === 'ipca') {
      if (baseField) baseField.hidden = false;
      if (baseLabelEl) baseLabelEl.textContent = d.fiBaseIpca;
      if (rateLabelEl) rateLabelEl.textContent = d.fiRateIpca;
    } else {
      if (baseField) baseField.hidden = false;
      if (baseLabelEl) baseLabelEl.textContent = d.fiBaseCdi;
      if (rateLabelEl) rateLabelEl.textContent = d.fiRateCdi;
    }
  }

  function update() {
    syncLabels();
    const t = typeEl.value;
    const isExempt = t === 'lci-cdi' || t === 'lci-pre';
    const initial = Math.max(0, Number(initEl.value) || 0);
    const monthly = Math.max(0, Number(monEl.value) || 0);
    const base = Math.max(0, Number(baseEl.value) || 0);
    const rate = Math.max(0, Number(rateEl.value) || 0);
    const term = Math.max(1, Number(termEl.value) || 1);
    const unit = unitEl.value;

    const totalDays = unit === 'days'
      ? Math.round(term)
      : unit === 'years'
        ? Math.round(term * 365)
        : Math.round(term * 30);

    let annualGross = 0;
    if (t === 'cdb-cdi' || t === 'lci-cdi') {
      annualGross = (base / 100) * (rate / 100);
    } else if (t === 'pre' || t === 'lci-pre') {
      annualGross = rate / 100;
    } else if (t === 'ipca') {
      annualGross = (1 + base / 100) * (1 + rate / 100) - 1;
    }

    const dailyRate = Math.pow(1 + annualGross, 1 / 365) - 1;

    function calcTranche(amount, daysHeld) {
      if (amount <= 0 || daysHeld <= 0) return { invested: amount, gross: amount, iof: 0, ir: 0 };
      const gross = amount * Math.pow(1 + dailyRate, daysHeld);
      const profit = Math.max(0, gross - amount);
      if (isExempt) return { invested: amount, gross, iof: 0, ir: 0 };
      const iof = profit * getIofRate(daysHeld);
      const ir = (profit - iof) * getRegressiveIrRate(daysHeld);
      return { invested: amount, gross, iof, ir };
    }

    let totalInvested = 0;
    let totalGross = 0;
    let totalIof = 0;
    let totalIr = 0;

    const first = calcTranche(initial, totalDays);
    totalInvested += first.invested;
    totalGross += first.gross;
    totalIof += first.iof;
    totalIr += first.ir;

    if (monthly > 0 && totalDays > 30) {
      const numDeposits = Math.floor((totalDays - 1) / 30);
      for (let m = 1; m <= numDeposits; m++) {
        const tr = calcTranche(monthly, totalDays - m * 30);
        totalInvested += tr.invested;
        totalGross += tr.gross;
        totalIof += tr.iof;
        totalIr += tr.ir;
      }
    }

    const grossProfit = Math.max(0, totalGross - totalInvested);
    const totalTax = totalIof + totalIr;
    const netTotal = totalGross - totalTax;
    const netProfit = Math.max(0, netTotal - totalInvested);
    const netReturnPct = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;
    const equivNetAa = totalInvested > 0 && totalDays > 0
      ? (Math.pow(netTotal / totalInvested, 365 / totalDays) - 1) * 100
      : 0;

    document.getElementById('fi-out-invested').textContent = fmtMoney(totalInvested);
    document.getElementById('fi-out-gross').textContent = fmtMoney(totalGross);
    document.getElementById('fi-out-gross-profit').textContent = fmtMoney(grossProfit);
    document.getElementById('fi-out-tax').textContent = isExempt ? fmtMoney(0) : `-${fmtMoney(totalTax)}`;
    document.getElementById('fi-out-net-profit').textContent = fmtMoney(netProfit);
    document.getElementById('fi-out-net').textContent = fmtMoney(netTotal);

    if (summaryEl) {
      const d = shell.getDict();
      const grossAaStr = (annualGross * 100).toFixed(2);
      const netAaStr = equivNetAa.toFixed(2);
      const netPctStr = netReturnPct.toFixed(2);
      if (isExempt) {
        summaryEl.textContent = d.fiSummaryExempt(totalDays, grossAaStr, netPctStr);
      } else {
        const irPct = (getRegressiveIrRate(totalDays) * 100).toFixed(1);
        const iofRate = getIofRate(totalDays);
        const iofText = iofRate > 0 ? ` + IOF ${(iofRate * 100).toFixed(0)}%` : '';
        summaryEl.textContent = d.fiSummaryTaxed(totalDays, irPct, iofText, grossAaStr, netAaStr, netPctStr);
      }
    }
  }

  typeEl.addEventListener('change', () => {
    const t = typeEl.value;
    if (t === 'cdb-cdi') { baseEl.value = '13.15'; rateEl.value = '110'; }
    else if (t === 'lci-cdi') { baseEl.value = '13.15'; rateEl.value = '93'; }
    else if (t === 'pre') { rateEl.value = '13.5'; }
    else if (t === 'lci-pre') { rateEl.value = '11.2'; }
    else if (t === 'ipca') { baseEl.value = '4.5'; rateEl.value = '6.5'; }
    update();
  });

  [initEl, monEl, baseEl, rateEl, termEl, unitEl].forEach((el) => {
    el?.addEventListener('input', update);
    el?.addEventListener('change', update);
  });

  update();
  return update;
}

initFinanceFavorites();
const u1 = initCompound();
const u2 = initAmort();
const u3 = initRealReturn();
const u4 = initCdbVsLci();
const u5 = initCltNet();
const u6 = initFire();
const u7 = initMarkup();
const u8 = initRateConverter();
const u9 = initFixedIncome();
rerenderAll = () => { u1(); u2(); u3(); u4(); u5(); u6(); u7(); u8(); u9(); };
